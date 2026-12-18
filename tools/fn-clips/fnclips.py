#!/usr/bin/env python3
"""fn-clips: convierte una grabación de una skin en un clip de bucle sin fondo.

Uso:  python fnclips.py entrada/po.mp4            (un video)
      python fnclips.py entrada                   (todos los videos de la carpeta)
Salida: clips/<nombre>.mp4 (fondo liso)  +  clips/<nombre>.webm (transparente)  +  clips/index.json

Solo procesa videos que ya grabaste (OBS, grabador de Windows, etc.). No toca el juego.
"""
import argparse, glob, json, os, shutil, subprocess, sys, tempfile, time
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

def sh(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: raise RuntimeError(' '.join(cmd[:3]) + '...\n' + r.stderr[-800:])
    return r.stdout

def hex2rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def extract(video, tmp, a):
    d = os.path.join(tmp, 'src'); os.makedirs(d)
    vf = f"fps={a.fps},scale=-2:{a.work_h}"
    cmd = ['ffmpeg', '-v', 'error', '-y', '-ss', str(a.skip)]
    if a.max_seconds: cmd += ['-t', str(a.max_seconds)]
    cmd += ['-i', video, '-vf', vf, os.path.join(d, '%04d.png')]
    sh(cmd)
    return sorted(glob.glob(os.path.join(d, '*.png')))

def clean_alpha(alphas, close_r=18):
    """Arregla huecos y partes que 'desaparecen' (p. ej. zonas del color del fondo)."""
    A = np.stack(alphas).astype(np.float32) / 255.0          # T,H,W
    T = len(A)
    # 1) estabilidad en el tiempo: mediana de 5 cuadros + máximo con vecinos inmediatos
    med = np.empty_like(A)
    for t in range(T):
        lo, hi = max(0, t-2), min(T, t+3)
        med[t] = np.median(A[lo:hi], axis=0)
    nb = np.stack([A[max(0, t-1):t+2].max(0) for t in range(T)])
    A = np.maximum(med, nb * 0.85)
    out = []
    for t in range(T):
        m = A[t] > 0.5
        m = ndi.binary_closing(m, structure=np.ones((3, 3)), iterations=4)   # une pedazos pequeños
        r = close_r
        dil = ndi.distance_transform_edt(~m) <= r                             # cierre grande: tapa muescas de hasta ~2r px
        m2 = ndi.distance_transform_edt(dil) > r
        m2 |= m
        filled = ndi.binary_fill_holes(m2)                                    # rellena huecos interiores
        lab, n = ndi.label(filled)
        if n > 1:                                                             # quita manchas sueltas lejos del personaje
            sizes = ndi.sum(filled, lab, range(1, n + 1))
            big = 1 + int(np.argmax(sizes))
            near = ndi.binary_dilation(lab == big, iterations=25)
            keep = np.zeros_like(filled)
            for i in range(1, n + 1):
                if i == big or (sizes[i-1] > 0.002 * filled.size and (near & (lab == i)).any()):
                    keep |= (lab == i)
            filled = keep
        hole_fix = filled & ~(A[t] > 0.5)                                                # lo que estaba "desaparecido" dentro del cuerpo
        a = A[t].copy()
        a[hole_fix] = 1.0
        a[~ndi.binary_dilation(filled, iterations=3)] = 0.0                   # fuera del cuerpo: transparente
        out.append(np.clip(a, 0, 1))
    return out

def run_matting(frames, tmp, a):
    from rembg import remove, new_session
    sess = new_session(a.model)
    rgbs, alphas = [], []
    t0 = time.time()
    for i, f in enumerate(frames):
        im = Image.open(f).convert('RGB')
        o = remove(im, session=sess)
        rgbs.append(np.asarray(im)); alphas.append(np.asarray(o)[:, :, 3])
        if i % 20 == 0: print(f'  quitando fondo {i+1}/{len(frames)}  ({time.time()-t0:.0f}s)', flush=True)
    return rgbs, alphas

def fixed_crop(alphas, margin):
    ys, xs = [], []
    for a in alphas:
        m = a > 0.5
        if m.any():
            r = np.where(m.any(1))[0]; c = np.where(m.any(0))[0]
            ys.append((r[0], r[-1])); xs.append((c[0], c[-1]))
    y0 = int(np.percentile([y[0] for y in ys], 2)); y1 = int(np.percentile([y[1] for y in ys], 98))
    x0 = int(np.percentile([x[0] for x in xs], 2)); x1 = int(np.percentile([x[1] for x in xs], 98))
    H, W = alphas[0].shape
    mh, mw = int((y1-y0) * margin), int((x1-x0) * margin)
    return max(0, x0-mw), max(0, y0-mh), min(W, x1+mw), min(H, y1+mh)

def make_rgba(rgb, alpha):
    prem = rgb.astype(np.float32) * alpha[..., None]
    return prem, alpha

def find_loop(rgbs, alphas, fps, lo, hi, xfade):
    """Busca el par de cuadros (i,j) cuya pose sea casi idéntica -> bucle sin salto."""
    n = len(rgbs)
    small = []
    for rgb, a in zip(rgbs, alphas):
        im = Image.fromarray((rgb * a[..., None]).astype(np.uint8)).resize((40, 56), Image.BILINEAR)
        sa = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).resize((40, 56)), dtype=np.float32) / 255
        small.append(np.concatenate([np.asarray(im, dtype=np.float32).ravel() / 255, sa.ravel() * 2]))
    S = np.stack(small)
    best = None
    for i in range(xfade, n):
        for j in range(i + int(lo * fps), min(n - 1, i + int(hi * fps)) + 1):
            d = np.abs(S[i] - S[j]).mean()
            # misma velocidad de movimiento en el punto de unión
            d += 0.7 * np.abs((S[min(i+1, n-1)] - S[i]) - (S[min(j+1, n-1)] - S[j])).mean()
            d -= 0.0004 * (j - i)                                  # prefiere bucles un poco más largos
            if best is None or d < best[0]: best = (d, i, j)
    return best

def composite(prem_frames_alpha, bg):
    out = []
    for prem, a in prem_frames_alpha:
        c = prem + (1 - a[..., None]) * np.array(bg, dtype=np.float32)
        out.append(np.clip(c, 0, 255).astype(np.uint8))
    return out

def write_video(frames_rgb, frames_rgba, out_base, fps, width, crf, tmp):
    h, w = frames_rgb[0].shape[:2]
    outw = width - (width % 2); outh = int(round(h * outw / w)); outh -= outh % 2
    d1 = os.path.join(tmp, 'o_rgb'); d2 = os.path.join(tmp, 'o_rgba')
    for d in (d1, d2): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    for k, (f, g) in enumerate(zip(frames_rgb, frames_rgba)):
        Image.fromarray(f).save(os.path.join(d1, f'{k:04d}.png'))
        Image.fromarray(g, 'RGBA').save(os.path.join(d2, f'{k:04d}.png'))
    sh(['ffmpeg', '-v', 'error', '-y', '-framerate', str(fps), '-i', os.path.join(d1, '%04d.png'),
        '-vf', f'scale={outw}:{outh}:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-crf', str(crf),
        '-preset', 'slow', '-movflags', '+faststart', '-an', out_base + '.mp4'])
    sh(['ffmpeg', '-v', 'error', '-y', '-framerate', str(fps), '-i', os.path.join(d2, '%04d.png'),
        '-vf', f'scale={outw}:{outh}:flags=lanczos,format=yuva420p', '-c:v', 'libvpx-vp9', '-b:v', '0',
        '-crf', str(crf + 10), '-auto-alt-ref', '0', '-an', out_base + '.webm'])

def process(video, a):
    name = a.name or os.path.splitext(os.path.basename(video))[0]
    print(f'== {name}')
    tmp = tempfile.mkdtemp(prefix='fnclips_')
    try:
        frames = extract(video, tmp, a)
        if len(frames) < 30: raise SystemExit('El video es muy corto (se necesitan al menos 2 segundos).')
        ck = os.path.join(a.out, '.cache'); os.makedirs(ck, exist_ok=True)
        cf = os.path.join(ck, f'{name}_{a.fps}_{a.skip}_{a.max_seconds}_{a.work_h}_{a.model}.npz')
        if os.path.exists(cf):
            z = np.load(cf); rgbs = list(z['rgb']); al = list(z['al']); print('  (usando el recorte de fondo guardado)')
        else:
            rgbs, al = run_matting(frames, tmp, a)
            np.savez_compressed(cf, rgb=np.stack(rgbs), al=np.stack(al))
        print('  limpiando bordes y partes que desaparecen...')
        alphas = clean_alpha(al, a.close)
        x0, y0, x1, y1 = fixed_crop(alphas, a.margin)
        rgbs = [r[y0:y1, x0:x1] for r in rgbs]; alphas = [x[y0:y1, x0:x1] for x in alphas]
        print('  buscando el mejor punto de bucle...')
        d, i, j = find_loop(rgbs, alphas, a.fps, a.min_loop, a.max_loop, a.xfade)
        print(f'  bucle: cuadros {i}-{j} ({(j-i)/a.fps:.1f}s), diferencia {d:.4f}')
        K = a.xfade
        seq = []
        for t in range(i, j):
            prem, alpha = make_rgba(rgbs[t], alphas[t])
            if t >= j - K:                       # fundido de la cola hacia lo que venía antes del inicio
                w = (t - (j - K) + 1) / (K + 1)
                p2, a2 = make_rgba(rgbs[i - K + (t - (j - K))], alphas[i - K + (t - (j - K))])
                prem = prem * (1 - w) + p2 * w; alpha = alpha * (1 - w) + a2 * w
            seq.append((prem, alpha))
        bg = hex2rgb(a.bg)
        rgb_frames = composite(seq, bg)
        rgba_frames = []
        for prem, alpha in seq:
            col = np.where(alpha[..., None] > 1e-3, prem / np.maximum(alpha[..., None], 1e-3), 0)
            rgba_frames.append(np.dstack([np.clip(col, 0, 255), alpha * 255]).astype(np.uint8))
        os.makedirs(a.out, exist_ok=True)
        base = os.path.join(a.out, name)
        write_video(rgb_frames, rgba_frames, base, a.fps, a.width, a.crf, tmp)
        # junta de unión: diferencia entre el último y el primer cuadro
        seam = float(np.abs(rgb_frames[-1].astype(np.float32) - rgb_frames[0].astype(np.float32)).mean())
        print(f'  salto del bucle (0 = perfecto): {seam:.2f}')
        idx_path = os.path.join(a.out, 'index.json')
        idx = json.load(open(idx_path)) if os.path.exists(idx_path) else []
        idx = [e for e in idx if e['nombre'] != name]
        idx.append({'nombre': name, 'mp4': name + '.mp4', 'webm': name + '.webm',
                    'fecha': time.strftime('%Y-%m-%d'), 'segundos': round((j - i) / a.fps, 2)})
        json.dump(idx, open(idx_path, 'w'), ensure_ascii=False, indent=2)
        print(f'  listo: {base}.mp4 ({os.path.getsize(base + ".mp4")//1024} KB) y .webm ({os.path.getsize(base + ".webm")//1024} KB)')
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('entrada', help='video o carpeta con videos')
    p.add_argument('--out', default='clips'); p.add_argument('--name')
    p.add_argument('--fps', type=int, default=12); p.add_argument('--width', type=int, default=480)
    p.add_argument('--bg', default='#0b0826', help='color de fondo del MP4')
    p.add_argument('--skip', type=float, default=1.5, help='segundos a saltar al inicio (intro/transiciones)')
    p.add_argument('--max-seconds', type=float, default=14, help='máximo de segundos a analizar')
    p.add_argument('--min-loop', type=float, default=2.0); p.add_argument('--max-loop', type=float, default=7.0)
    p.add_argument('--xfade', type=int, default=4, help='cuadros de fundido en la unión')
    p.add_argument('--margin', type=float, default=0.06); p.add_argument('--crf', type=int, default=26)
    p.add_argument('--work-h', type=int, default=720, help='altura de trabajo (más alto = más calidad y más lento)')
    p.add_argument('--model', default='birefnet-general-lite', help='birefnet-general-lite (mejor con ropa del color del fondo, ~8 s/cuadro en CPU) o isnet-general-use (rápido, 1 s/cuadro)')
    p.add_argument('--close', type=int, default=18, help='radio para tapar partes que desaparecen (más alto = tapa huecos más grandes)')
    a = p.parse_args()
    if not shutil.which('ffmpeg'): sys.exit('Falta ffmpeg. Instálalo (winget install ffmpeg) y vuelve a intentar.')
    vids = sorted(sum([glob.glob(os.path.join(a.entrada, e)) for e in ('*.mp4', '*.mov', '*.mkv', '*.webm')], [])) \
        if os.path.isdir(a.entrada) else [a.entrada]
    if not vids: sys.exit('No encontré videos.')
    for v in vids: process(v, a)

if __name__ == '__main__':
    main()
