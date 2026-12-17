var SkiaWeb = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // entry.ts
  var entry_exports = {};
  __export(entry_exports, {
    JsiSkApi: () => JsiSkApi,
    JsiSkCanvas: () => JsiSkCanvas,
    Recorder: () => Recorder,
    createDrawingContext: () => createDrawingContext,
    replay: () => replay
  });

  // package/src/skia/web/Host.ts
  var throwNotImplementedOnRNWeb = () => {
    if (typeof jest !== "undefined") {
      return jest.fn();
    }
    throw new Error("Not implemented on React Native Web");
  };
  var Host = class {
    CanvasKit;
    constructor(CanvasKit) {
      this.CanvasKit = CanvasKit;
    }
  };
  var BaseHostObject = class extends Host {
    __typename__;
    ref;
    constructor(CanvasKit, ref, typename) {
      super(CanvasKit);
      this.ref = ref;
      this.__typename__ = typename;
    }
    dispose() {
      this[Symbol.dispose]();
    }
    [Symbol.dispose]() {
      if (this.ref !== null && typeof this.ref === "object" && "delete" in this.ref && typeof this.ref.delete === "function") {
        const ref = this.ref;
        if (typeof ref.isDeleted === "function" && ref.isDeleted()) {
          return;
        }
        this.ref.delete();
      }
    }
  };
  var HostObject = class extends BaseHostObject {
    static fromValue(value) {
      return value.ref;
    }
  };
  var getEnum = (CanvasKit, name, v) => {
    const e = CanvasKit[name];
    if (typeof e !== "function") {
      throw new Error(`${name} is not an number`);
    }
    const result = Object.values(e).find(
      (entry) => entry !== null && typeof entry === "object" && "value" in entry && entry.value === v
    );
    if (!result) {
      throw new Error(
        `Enum ${name} does not have value ${v} on React Native Web`
      );
    }
    return result;
  };
  var optEnum = (CanvasKit, name, v) => {
    return v === void 0 ? void 0 : getEnum(CanvasKit, name, v);
  };

  // package/src/skia/web/JsiSkPoint.ts
  var JsiSkPoint = class _JsiSkPoint extends BaseHostObject {
    static fromValue(point) {
      if (point instanceof _JsiSkPoint) {
        return point.ref;
      }
      return new Float32Array([point.x, point.y]);
    }
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Point");
    }
    get x() {
      return this.ref[0];
    }
    get y() {
      return this.ref[1];
    }
  };

  // package/src/skia/web/JsiSkColorFilter.ts
  var JsiSkColorFilter = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "ColorFilter");
    }
  };

  // package/src/skia/web/JsiSkImageFilter.ts
  var JsiSkImageFilter = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "ImageFilter");
    }
  };

  // package/src/skia/web/JsiSkMaskFilter.ts
  var JsiSkMaskFilter = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "MaskFilter");
    }
  };

  // package/src/skia/web/JsiSkPathEffect.ts
  var JsiSkPathEffect = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "PathEffect");
    }
  };

  // package/src/skia/web/JsiSkShader.ts
  var JsiSkShader = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Shader");
    }
  };

  // package/src/skia/web/JsiSkPaint.ts
  var kBlendModePlusDarker = 1001;
  var kBlendModePlusLighter = 1002;
  var plusDarkerSkSL = `
    vec4 main(vec4 src, vec4 dst) {
        float outAlpha = src.a + dst.a - src.a * dst.a;
        vec3 srcUnpremul = src.a > 0.0 ? src.rgb / src.a : vec3(0.0);
        vec3 dstUnpremul = dst.a > 0.0 ? dst.rgb / dst.a : vec3(0.0);
        vec3 blended = max(vec3(0.0), srcUnpremul + dstUnpremul - vec3(1.0));
        return vec4(blended * outAlpha, outAlpha);
    }
`;
  var plusLighterSkSL = `
    vec4 main(vec4 src, vec4 dst) {
        float outAlpha = src.a + dst.a - src.a * dst.a;
        vec3 srcUnpremul = src.a > 0.0 ? src.rgb / src.a : vec3(0.0);
        vec3 dstUnpremul = dst.a > 0.0 ? dst.rgb / dst.a : vec3(0.0);
        vec3 blended = min(vec3(1.0), srcUnpremul + dstUnpremul);
        return vec4(blended * outAlpha, outAlpha);
    }
`;
  var blenderCache = /* @__PURE__ */ new WeakMap();
  var getBlenderCache = (ck) => {
    let cache = blenderCache.get(ck);
    if (!cache) {
      cache = { plusDarker: null, plusLighter: null };
      blenderCache.set(ck, cache);
    }
    return cache;
  };
  var JsiSkPaint = class _JsiSkPaint extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Paint");
    }
    copy() {
      return new _JsiSkPaint(this.CanvasKit, this.ref.copy());
    }
    assign(paint) {
      const previous = this.ref;
      this.ref = paint.ref.copy();
      previous.delete();
    }
    reset() {
      const previous = this.ref;
      this.ref = new this.CanvasKit.Paint();
      previous.delete();
    }
    getAlphaf() {
      return this.getColor()[3];
    }
    getColor() {
      return this.ref.getColor();
    }
    getStrokeCap() {
      return this.ref.getStrokeCap().value;
    }
    getStrokeJoin() {
      return this.ref.getStrokeJoin().value;
    }
    getStrokeMiter() {
      return this.ref.getStrokeMiter();
    }
    getStrokeWidth() {
      return this.ref.getStrokeWidth();
    }
    setAlphaf(alpha) {
      this.ref.setAlphaf(alpha);
    }
    setAntiAlias(aa) {
      this.ref.setAntiAlias(aa);
    }
    setDither(dither) {
      this.ref.setDither(dither);
    }
    setBlendMode(blendMode) {
      if (blendMode === kBlendModePlusDarker) {
        const cache = getBlenderCache(this.CanvasKit);
        if (!cache.plusDarker) {
          const effect = this.CanvasKit.RuntimeEffect.MakeForBlender(plusDarkerSkSL);
          if (effect) {
            cache.plusDarker = effect.makeBlender([]);
          }
        }
        if (cache.plusDarker) {
          this.ref.setBlender(cache.plusDarker);
        }
      } else if (blendMode === kBlendModePlusLighter) {
        const cache = getBlenderCache(this.CanvasKit);
        if (!cache.plusLighter) {
          const effect = this.CanvasKit.RuntimeEffect.MakeForBlender(plusLighterSkSL);
          if (effect) {
            cache.plusLighter = effect.makeBlender([]);
          }
        }
        if (cache.plusLighter) {
          this.ref.setBlender(cache.plusLighter);
        }
      } else {
        this.ref.setBlendMode(getEnum(this.CanvasKit, "BlendMode", blendMode));
      }
    }
    setColor(color) {
      this.ref.setColor(color);
    }
    setColorFilter(filter) {
      this.ref.setColorFilter(filter ? JsiSkColorFilter.fromValue(filter) : null);
    }
    setImageFilter(filter) {
      this.ref.setImageFilter(filter ? JsiSkImageFilter.fromValue(filter) : null);
    }
    setMaskFilter(filter) {
      this.ref.setMaskFilter(filter ? JsiSkMaskFilter.fromValue(filter) : null);
    }
    setPathEffect(effect) {
      this.ref.setPathEffect(effect ? JsiSkPathEffect.fromValue(effect) : null);
    }
    setShader(shader) {
      this.ref.setShader(shader ? JsiSkShader.fromValue(shader) : null);
    }
    setStrokeCap(cap) {
      this.ref.setStrokeCap(getEnum(this.CanvasKit, "StrokeCap", cap));
    }
    setStrokeJoin(join) {
      this.ref.setStrokeJoin(getEnum(this.CanvasKit, "StrokeJoin", join));
    }
    setStrokeMiter(limit) {
      this.ref.setStrokeMiter(limit);
    }
    setStrokeWidth(width) {
      this.ref.setStrokeWidth(width);
    }
    setStyle(style) {
      this.ref.setStyle({ value: style });
    }
  };

  // package/src/skia/web/JsiSkRect.ts
  var JsiSkRect = class _JsiSkRect extends BaseHostObject {
    static fromValue(CanvasKit, rect) {
      if (rect instanceof _JsiSkRect) {
        return rect.ref;
      }
      return CanvasKit.XYWHRect(rect.x, rect.y, rect.width, rect.height);
    }
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Rect");
    }
    setXYWH(x, y, width, height) {
      this.ref[0] = x;
      this.ref[1] = y;
      this.ref[2] = x + width;
      this.ref[3] = y + height;
    }
    get x() {
      return this.ref[0];
    }
    get y() {
      return this.ref[1];
    }
    get width() {
      return this.ref[2] - this.ref[0];
    }
    get height() {
      return this.ref[3] - this.ref[1];
    }
  };

  // package/src/skia/web/JsiSkColor.ts
  var alphaf = (c) => (c >> 24 & 255) / 255;
  var red = (c) => c >> 16 & 255;
  var green = (c) => c >> 8 & 255;
  var blue = (c) => c & 255;
  var CSSColorTable = {
    transparent: Float32Array.of(0, 0, 0, 0),
    aliceblue: Float32Array.of(240, 248, 255, 1),
    antiquewhite: Float32Array.of(250, 235, 215, 1),
    aqua: Float32Array.of(0, 255, 255, 1),
    aquamarine: Float32Array.of(127, 255, 212, 1),
    azure: Float32Array.of(240, 255, 255, 1),
    beige: Float32Array.of(245, 245, 220, 1),
    bisque: Float32Array.of(255, 228, 196, 1),
    black: Float32Array.of(0, 0, 0, 1),
    blanchedalmond: Float32Array.of(255, 235, 205, 1),
    blue: Float32Array.of(0, 0, 255, 1),
    blueviolet: Float32Array.of(138, 43, 226, 1),
    brown: Float32Array.of(165, 42, 42, 1),
    burlywood: Float32Array.of(222, 184, 135, 1),
    cadetblue: Float32Array.of(95, 158, 160, 1),
    chartreuse: Float32Array.of(127, 255, 0, 1),
    chocolate: Float32Array.of(210, 105, 30, 1),
    coral: Float32Array.of(255, 127, 80, 1),
    cornflowerblue: Float32Array.of(100, 149, 237, 1),
    cornsilk: Float32Array.of(255, 248, 220, 1),
    crimson: Float32Array.of(220, 20, 60, 1),
    cyan: Float32Array.of(0, 255, 255, 1),
    darkblue: Float32Array.of(0, 0, 139, 1),
    darkcyan: Float32Array.of(0, 139, 139, 1),
    darkgoldenrod: Float32Array.of(184, 134, 11, 1),
    darkgray: Float32Array.of(169, 169, 169, 1),
    darkgreen: Float32Array.of(0, 100, 0, 1),
    darkgrey: Float32Array.of(169, 169, 169, 1),
    darkkhaki: Float32Array.of(189, 183, 107, 1),
    darkmagenta: Float32Array.of(139, 0, 139, 1),
    darkolivegreen: Float32Array.of(85, 107, 47, 1),
    darkorange: Float32Array.of(255, 140, 0, 1),
    darkorchid: Float32Array.of(153, 50, 204, 1),
    darkred: Float32Array.of(139, 0, 0, 1),
    darksalmon: Float32Array.of(233, 150, 122, 1),
    darkseagreen: Float32Array.of(143, 188, 143, 1),
    darkslateblue: Float32Array.of(72, 61, 139, 1),
    darkslategray: Float32Array.of(47, 79, 79, 1),
    darkslategrey: Float32Array.of(47, 79, 79, 1),
    darkturquoise: Float32Array.of(0, 206, 209, 1),
    darkviolet: Float32Array.of(148, 0, 211, 1),
    deeppink: Float32Array.of(255, 20, 147, 1),
    deepskyblue: Float32Array.of(0, 191, 255, 1),
    dimgray: Float32Array.of(105, 105, 105, 1),
    dimgrey: Float32Array.of(105, 105, 105, 1),
    dodgerblue: Float32Array.of(30, 144, 255, 1),
    firebrick: Float32Array.of(178, 34, 34, 1),
    floralwhite: Float32Array.of(255, 250, 240, 1),
    forestgreen: Float32Array.of(34, 139, 34, 1),
    fuchsia: Float32Array.of(255, 0, 255, 1),
    gainsboro: Float32Array.of(220, 220, 220, 1),
    ghostwhite: Float32Array.of(248, 248, 255, 1),
    gold: Float32Array.of(255, 215, 0, 1),
    goldenrod: Float32Array.of(218, 165, 32, 1),
    gray: Float32Array.of(128, 128, 128, 1),
    green: Float32Array.of(0, 128, 0, 1),
    greenyellow: Float32Array.of(173, 255, 47, 1),
    grey: Float32Array.of(128, 128, 128, 1),
    honeydew: Float32Array.of(240, 255, 240, 1),
    hotpink: Float32Array.of(255, 105, 180, 1),
    indianred: Float32Array.of(205, 92, 92, 1),
    indigo: Float32Array.of(75, 0, 130, 1),
    ivory: Float32Array.of(255, 255, 240, 1),
    khaki: Float32Array.of(240, 230, 140, 1),
    lavender: Float32Array.of(230, 230, 250, 1),
    lavenderblush: Float32Array.of(255, 240, 245, 1),
    lawngreen: Float32Array.of(124, 252, 0, 1),
    lemonchiffon: Float32Array.of(255, 250, 205, 1),
    lightblue: Float32Array.of(173, 216, 230, 1),
    lightcoral: Float32Array.of(240, 128, 128, 1),
    lightcyan: Float32Array.of(224, 255, 255, 1),
    lightgoldenrodyellow: Float32Array.of(250, 250, 210, 1),
    lightgray: Float32Array.of(211, 211, 211, 1),
    lightgreen: Float32Array.of(144, 238, 144, 1),
    lightgrey: Float32Array.of(211, 211, 211, 1),
    lightpink: Float32Array.of(255, 182, 193, 1),
    lightsalmon: Float32Array.of(255, 160, 122, 1),
    lightseagreen: Float32Array.of(32, 178, 170, 1),
    lightskyblue: Float32Array.of(135, 206, 250, 1),
    lightslategray: Float32Array.of(119, 136, 153, 1),
    lightslategrey: Float32Array.of(119, 136, 153, 1),
    lightsteelblue: Float32Array.of(176, 196, 222, 1),
    lightyellow: Float32Array.of(255, 255, 224, 1),
    lime: Float32Array.of(0, 255, 0, 1),
    limegreen: Float32Array.of(50, 205, 50, 1),
    linen: Float32Array.of(250, 240, 230, 1),
    magenta: Float32Array.of(255, 0, 255, 1),
    maroon: Float32Array.of(128, 0, 0, 1),
    mediumaquamarine: Float32Array.of(102, 205, 170, 1),
    mediumblue: Float32Array.of(0, 0, 205, 1),
    mediumorchid: Float32Array.of(186, 85, 211, 1),
    mediumpurple: Float32Array.of(147, 112, 219, 1),
    mediumseagreen: Float32Array.of(60, 179, 113, 1),
    mediumslateblue: Float32Array.of(123, 104, 238, 1),
    mediumspringgreen: Float32Array.of(0, 250, 154, 1),
    mediumturquoise: Float32Array.of(72, 209, 204, 1),
    mediumvioletred: Float32Array.of(199, 21, 133, 1),
    midnightblue: Float32Array.of(25, 25, 112, 1),
    mintcream: Float32Array.of(245, 255, 250, 1),
    mistyrose: Float32Array.of(255, 228, 225, 1),
    moccasin: Float32Array.of(255, 228, 181, 1),
    navajowhite: Float32Array.of(255, 222, 173, 1),
    navy: Float32Array.of(0, 0, 128, 1),
    oldlace: Float32Array.of(253, 245, 230, 1),
    olive: Float32Array.of(128, 128, 0, 1),
    olivedrab: Float32Array.of(107, 142, 35, 1),
    orange: Float32Array.of(255, 165, 0, 1),
    orangered: Float32Array.of(255, 69, 0, 1),
    orchid: Float32Array.of(218, 112, 214, 1),
    palegoldenrod: Float32Array.of(238, 232, 170, 1),
    palegreen: Float32Array.of(152, 251, 152, 1),
    paleturquoise: Float32Array.of(175, 238, 238, 1),
    palevioletred: Float32Array.of(219, 112, 147, 1),
    papayawhip: Float32Array.of(255, 239, 213, 1),
    peachpuff: Float32Array.of(255, 218, 185, 1),
    peru: Float32Array.of(205, 133, 63, 1),
    pink: Float32Array.of(255, 192, 203, 1),
    plum: Float32Array.of(221, 160, 221, 1),
    powderblue: Float32Array.of(176, 224, 230, 1),
    purple: Float32Array.of(128, 0, 128, 1),
    rebeccapurple: Float32Array.of(102, 51, 153, 1),
    red: Float32Array.of(255, 0, 0, 1),
    rosybrown: Float32Array.of(188, 143, 143, 1),
    royalblue: Float32Array.of(65, 105, 225, 1),
    saddlebrown: Float32Array.of(139, 69, 19, 1),
    salmon: Float32Array.of(250, 128, 114, 1),
    sandybrown: Float32Array.of(244, 164, 96, 1),
    seagreen: Float32Array.of(46, 139, 87, 1),
    seashell: Float32Array.of(255, 245, 238, 1),
    sienna: Float32Array.of(160, 82, 45, 1),
    silver: Float32Array.of(192, 192, 192, 1),
    skyblue: Float32Array.of(135, 206, 235, 1),
    slateblue: Float32Array.of(106, 90, 205, 1),
    slategray: Float32Array.of(112, 128, 144, 1),
    slategrey: Float32Array.of(112, 128, 144, 1),
    snow: Float32Array.of(255, 250, 250, 1),
    springgreen: Float32Array.of(0, 255, 127, 1),
    steelblue: Float32Array.of(70, 130, 180, 1),
    tan: Float32Array.of(210, 180, 140, 1),
    teal: Float32Array.of(0, 128, 128, 1),
    thistle: Float32Array.of(216, 191, 216, 1),
    tomato: Float32Array.of(255, 99, 71, 1),
    turquoise: Float32Array.of(64, 224, 208, 1),
    violet: Float32Array.of(238, 130, 238, 1),
    wheat: Float32Array.of(245, 222, 179, 1),
    white: Float32Array.of(255, 255, 255, 1),
    whitesmoke: Float32Array.of(245, 245, 245, 1),
    yellow: Float32Array.of(255, 255, 0, 1),
    yellowgreen: Float32Array.of(154, 205, 50, 1)
  };
  var clampCSSByte = (j) => {
    const i = Math.round(j);
    return i < 0 ? 0 : i > 255 ? 255 : i;
  };
  var clampCSSFloat = (f) => {
    return f < 0 ? 0 : f > 1 ? 1 : f;
  };
  var parseCSSInt = (str) => {
    if (str[str.length - 1] === "%") {
      return clampCSSByte(parseFloat(str) / 100 * 255);
    }
    return clampCSSByte(parseInt(str));
  };
  var parseCSSFloat = (str) => {
    if (str === void 0) {
      return 1;
    }
    if (str[str.length - 1] === "%") {
      return clampCSSFloat(parseFloat(str) / 100);
    }
    return clampCSSFloat(parseFloat(str));
  };
  var CSSHueToRGB = (m1, m2, h) => {
    if (h < 0) {
      h += 1;
    } else if (h > 1) {
      h -= 1;
    }
    if (h * 6 < 1) {
      return m1 + (m2 - m1) * h * 6;
    }
    if (h * 2 < 1) {
      return m2;
    }
    if (h * 3 < 2) {
      return m1 + (m2 - m1) * (2 / 3 - h) * 6;
    }
    return m1;
  };
  var parseCSSColor = (cssStr) => {
    var str = cssStr.replace(/ /g, "").toLowerCase();
    if (str in CSSColorTable) {
      const cl = CSSColorTable[str];
      if (cl) {
        return Float32Array.of(...cl);
      }
      return null;
    }
    if (str[0] === "#") {
      if (str.length === 4) {
        var iv = parseInt(str.substr(1), 16);
        if (!(iv >= 0 && iv <= 4095)) {
          return null;
        }
        return [
          (iv & 3840) >> 4 | (iv & 3840) >> 8,
          iv & 240 | (iv & 240) >> 4,
          iv & 15 | (iv & 15) << 4,
          1
        ];
      } else if (str.length === 7) {
        var iv = parseInt(str.substr(1), 16);
        if (!(iv >= 0 && iv <= 16777215)) {
          return null;
        }
        return [(iv & 16711680) >> 16, (iv & 65280) >> 8, iv & 255, 1];
      } else if (str.length === 9) {
        var iv = parseInt(str.substr(1), 16);
        if (!(iv >= 0 && iv <= 4294967295)) {
          return null;
        }
        return [
          (iv & 4278190080) >> 24 & 255,
          (iv & 16711680) >> 16,
          (iv & 65280) >> 8,
          (iv & 255) / 255
        ];
      }
      return null;
    }
    var op = str.indexOf("("), ep = str.indexOf(")");
    if (op !== -1 && ep + 1 === str.length) {
      var fname = str.substr(0, op);
      var params = str.substr(op + 1, ep - (op + 1)).split(",");
      var alpha = 1;
      switch (fname) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-expect-error
        case "rgba":
          if (params.length !== 4) {
            return null;
          }
          alpha = parseCSSFloat(params.pop());
        // Fall through.
        case "rgb":
          if (params.length !== 3) {
            return null;
          }
          return [
            parseCSSInt(params[0]),
            parseCSSInt(params[1]),
            parseCSSInt(params[2]),
            alpha
          ];
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-expect-error
        case "hsla":
          if (params.length !== 4) {
            return null;
          }
          alpha = parseCSSFloat(params.pop());
        // Fall through.
        case "hsl":
          if (params.length !== 3) {
            return null;
          }
          var h = (parseFloat(params[0]) % 360 + 360) % 360 / 360;
          var s = parseCSSFloat(params[1]);
          var l = parseCSSFloat(params[2]);
          var m2 = l <= 0.5 ? l * (s + 1) : l + s - l * s;
          var m1 = l * 2 - m2;
          return [
            clampCSSByte(CSSHueToRGB(m1, m2, h + 1 / 3) * 255),
            clampCSSByte(CSSHueToRGB(m1, m2, h) * 255),
            clampCSSByte(CSSHueToRGB(m1, m2, h - 1 / 3) * 255),
            alpha
          ];
        default:
          return null;
      }
    }
    return null;
  };
  var Color = (color) => {
    if (color instanceof Float32Array) {
      return color;
    } else if (Array.isArray(color)) {
      return new Float32Array(color);
    } else if (typeof color === "string") {
      const r = parseCSSColor(color);
      const rgba = r === null ? CSSColorTable.black : r;
      return Float32Array.of(
        rgba[0] / 255,
        rgba[1] / 255,
        rgba[2] / 255,
        rgba[3]
      );
    } else {
      return Float32Array.of(
        red(color) / 255,
        green(color) / 255,
        blue(color) / 255,
        alphaf(color)
      );
    }
  };

  // package/src/skia/types/Vertices/Vertices.tsx
  var VertexMode = /* @__PURE__ */ ((VertexMode2) => {
    VertexMode2[VertexMode2["Triangles"] = 0] = "Triangles";
    VertexMode2[VertexMode2["TriangleStrip"] = 1] = "TriangleStrip";
    VertexMode2[VertexMode2["TriangleFan"] = 2] = "TriangleFan";
    return VertexMode2;
  })(VertexMode || {});

  // package/src/skia/types/Shader/Shader.ts
  var isVector = (obj) => {
    "worklet";
    return obj.x !== void 0 && obj.y !== void 0;
  };
  function processValue(values, value) {
    "worklet";
    if (typeof value === "number") {
      values.push(value);
    } else if (Array.isArray(value)) {
      value.forEach((v) => processValue(values, v));
    } else if (isVector(value)) {
      values.push(value.x, value.y);
    } else if (value instanceof Float32Array) {
      values.push(...value);
    }
  }
  var processUniforms = (source, uniforms, builder) => {
    "worklet";
    const result = [];
    const uniformsCount = source.getUniformCount();
    for (let i = 0; i < uniformsCount; i++) {
      const name = source.getUniformName(i);
      const value = uniforms[name];
      if (value === void 0) {
        throw new Error(
          `The runtime effect has the uniform value "${name}" declared, but it is missing from the uniforms property of the Runtime effect.`
        );
      }
      if (builder === void 0) {
        processValue(result, value);
      } else {
        const uniformValue = [];
        processValue(uniformValue, value);
        builder.setUniform(name, uniformValue);
        result.push(...uniformValue);
      }
    }
    return result;
  };

  // package/src/skia/types/Image/Image.ts
  var isCubicSampling = (sampling) => {
    "worklet";
    return "B" in sampling && "C" in sampling;
  };
  var MitchellCubicSampling = { B: 1 / 3, C: 1 / 3 };
  var CatmullRomCubicSampling = { B: 0, C: 1 / 2 };

  // package/src/skia/types/ImageFilter/ImageFilter.ts
  var TileMode = /* @__PURE__ */ ((TileMode2) => {
    TileMode2[TileMode2["Clamp"] = 0] = "Clamp";
    TileMode2[TileMode2["Repeat"] = 1] = "Repeat";
    TileMode2[TileMode2["Mirror"] = 2] = "Mirror";
    TileMode2[TileMode2["Decal"] = 3] = "Decal";
    return TileMode2;
  })(TileMode || {});

  // package/src/skia/types/ImageFilter/ImageFilterFactory.ts
  var ColorChannel = /* @__PURE__ */ ((ColorChannel2) => {
    ColorChannel2[ColorChannel2["R"] = 0] = "R";
    ColorChannel2[ColorChannel2["G"] = 1] = "G";
    ColorChannel2[ColorChannel2["B"] = 2] = "B";
    ColorChannel2[ColorChannel2["A"] = 3] = "A";
    return ColorChannel2;
  })(ColorChannel || {});

  // package/src/skia/types/Font/Font.ts
  var fontStyle = (weight, width, slant) => ({ weight, width, slant });
  var FontStyle = {
    Normal: fontStyle(400 /* Normal */, 5 /* Normal */, 0 /* Upright */),
    Bold: fontStyle(700 /* Bold */, 5 /* Normal */, 0 /* Upright */),
    Italic: fontStyle(400 /* Normal */, 5 /* Normal */, 1 /* Italic */),
    BoldItalic: fontStyle(700 /* Bold */, 5 /* Normal */, 1 /* Italic */)
  };

  // package/src/skia/types/Paint/Paint.ts
  var PaintStyle = /* @__PURE__ */ ((PaintStyle2) => {
    PaintStyle2[PaintStyle2["Fill"] = 0] = "Fill";
    PaintStyle2[PaintStyle2["Stroke"] = 1] = "Stroke";
    return PaintStyle2;
  })(PaintStyle || {});
  var StrokeCap = /* @__PURE__ */ ((StrokeCap2) => {
    StrokeCap2[StrokeCap2["Butt"] = 0] = "Butt";
    StrokeCap2[StrokeCap2["Round"] = 1] = "Round";
    StrokeCap2[StrokeCap2["Square"] = 2] = "Square";
    return StrokeCap2;
  })(StrokeCap || {});
  var StrokeJoin = /* @__PURE__ */ ((StrokeJoin2) => {
    StrokeJoin2[StrokeJoin2["Miter"] = 0] = "Miter";
    StrokeJoin2[StrokeJoin2["Round"] = 1] = "Round";
    StrokeJoin2[StrokeJoin2["Bevel"] = 2] = "Bevel";
    return StrokeJoin2;
  })(StrokeJoin || {});

  // package/src/skia/types/Paint/BlendMode.ts
  var BlendMode = /* @__PURE__ */ ((BlendMode2) => {
    BlendMode2[BlendMode2["Clear"] = 0] = "Clear";
    BlendMode2[BlendMode2["Src"] = 1] = "Src";
    BlendMode2[BlendMode2["Dst"] = 2] = "Dst";
    BlendMode2[BlendMode2["SrcOver"] = 3] = "SrcOver";
    BlendMode2[BlendMode2["DstOver"] = 4] = "DstOver";
    BlendMode2[BlendMode2["SrcIn"] = 5] = "SrcIn";
    BlendMode2[BlendMode2["DstIn"] = 6] = "DstIn";
    BlendMode2[BlendMode2["SrcOut"] = 7] = "SrcOut";
    BlendMode2[BlendMode2["DstOut"] = 8] = "DstOut";
    BlendMode2[BlendMode2["SrcATop"] = 9] = "SrcATop";
    BlendMode2[BlendMode2["DstATop"] = 10] = "DstATop";
    BlendMode2[BlendMode2["Xor"] = 11] = "Xor";
    BlendMode2[BlendMode2["Plus"] = 12] = "Plus";
    BlendMode2[BlendMode2["Modulate"] = 13] = "Modulate";
    BlendMode2[BlendMode2["Screen"] = 14] = "Screen";
    BlendMode2[BlendMode2["Overlay"] = 15] = "Overlay";
    BlendMode2[BlendMode2["Darken"] = 16] = "Darken";
    BlendMode2[BlendMode2["Lighten"] = 17] = "Lighten";
    BlendMode2[BlendMode2["ColorDodge"] = 18] = "ColorDodge";
    BlendMode2[BlendMode2["ColorBurn"] = 19] = "ColorBurn";
    BlendMode2[BlendMode2["HardLight"] = 20] = "HardLight";
    BlendMode2[BlendMode2["SoftLight"] = 21] = "SoftLight";
    BlendMode2[BlendMode2["Difference"] = 22] = "Difference";
    BlendMode2[BlendMode2["Exclusion"] = 23] = "Exclusion";
    BlendMode2[BlendMode2["Multiply"] = 24] = "Multiply";
    BlendMode2[BlendMode2["Hue"] = 25] = "Hue";
    BlendMode2[BlendMode2["Saturation"] = 26] = "Saturation";
    BlendMode2[BlendMode2["Color"] = 27] = "Color";
    BlendMode2[BlendMode2["Luminosity"] = 28] = "Luminosity";
    BlendMode2[BlendMode2["PlusDarker"] = 1001] = "PlusDarker";
    BlendMode2[BlendMode2["PlusLighter"] = 1002] = "PlusLighter";
    return BlendMode2;
  })(BlendMode || {});

  // package/src/skia/types/Path/Path.ts
  var FillType = /* @__PURE__ */ ((FillType2) => {
    FillType2[FillType2["Winding"] = 0] = "Winding";
    FillType2[FillType2["EvenOdd"] = 1] = "EvenOdd";
    FillType2[FillType2["InverseWinding"] = 2] = "InverseWinding";
    FillType2[FillType2["InverseEvenOdd"] = 3] = "InverseEvenOdd";
    return FillType2;
  })(FillType || {});
  var isPath = (obj) => {
    "worklet";
    return obj !== null && obj.__typename__ === "Path";
  };

  // package/src/skia/types/MaskFilter.ts
  var BlurStyle = /* @__PURE__ */ ((BlurStyle2) => {
    BlurStyle2[BlurStyle2["Normal"] = 0] = "Normal";
    BlurStyle2[BlurStyle2["Solid"] = 1] = "Solid";
    BlurStyle2[BlurStyle2["Outer"] = 2] = "Outer";
    BlurStyle2[BlurStyle2["Inner"] = 3] = "Inner";
    return BlurStyle2;
  })(BlurStyle || {});

  // package/src/skia/types/Matrix4.ts
  var exhaustiveCheck = (a) => {
    "worklet";
    throw new Error(`Unexhaustive handling for ${a}`);
  };
  var Matrix4 = () => {
    "worklet";
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  };
  var translate = (x, y, z = 0) => {
    "worklet";
    return [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1];
  };
  var perspective = (p) => {
    "worklet";
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -1 / p, 1];
  };
  var normalizeVec = (vec) => {
    "worklet";
    const [x, y, z] = vec;
    const length = Math.sqrt(x * x + y * y + z * z);
    if (length === 0) {
      return [0, 0, 0];
    }
    return [x / length, y / length, z / length];
  };
  var rotatedUnitSinCos = (axisVec, sinAngle, cosAngle) => {
    "worklet";
    const x = axisVec[0];
    const y = axisVec[1];
    const z = axisVec[2];
    const c = cosAngle;
    const s = sinAngle;
    const t = 1 - c;
    return [
      t * x * x + c,
      t * x * y - s * z,
      t * x * z + s * y,
      0,
      t * x * y + s * z,
      t * y * y + c,
      t * y * z - s * x,
      0,
      t * x * z - s * y,
      t * y * z + s * x,
      t * z * z + c,
      0,
      0,
      0,
      0,
      1
    ];
  };
  var multiply4 = (a, b) => {
    "worklet";
    const result = new Array(16).fill(0);
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        result[i * 4 + j] = a[i * 4] * b[j] + a[i * 4 + 1] * b[j + 4] + a[i * 4 + 2] * b[j + 8] + a[i * 4 + 3] * b[j + 12];
      }
    }
    return result;
  };
  var skewX = (angle) => {
    "worklet";
    return [1, Math.tan(angle), 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  };
  var skewY = (angle) => {
    "worklet";
    return [1, 0, 0, 0, Math.tan(angle), 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  };
  var toMatrix3 = (m) => {
    "worklet";
    return [m[0], m[1], m[3], m[4], m[5], m[7], m[12], m[13], m[15]];
  };
  var rotate = (axis, value) => {
    "worklet";
    return rotatedUnitSinCos(
      normalizeVec(axis),
      Math.sin(value),
      Math.cos(value)
    );
  };
  var pivot = (m, p) => {
    "worklet";
    return multiply4(translate(p.x, p.y), multiply4(m, translate(-p.x, -p.y)));
  };
  var scale = (sx, sy, sz = 1, p) => {
    "worklet";
    const m4 = [sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0, 0, 0, 0, 1];
    if (p) {
      return pivot(m4, p);
    }
    return m4;
  };
  var processTransform3d = (transforms) => {
    "worklet";
    return transforms.reduce((acc, val) => {
      const key = Object.keys(val)[0];
      const transform = val;
      if (key === "translateX") {
        const value = transform[key];
        return multiply4(acc, translate(value, 0, 0));
      }
      if (key === "translate") {
        const [x, y, z = 0] = transform[key];
        return multiply4(acc, translate(x, y, z));
      }
      if (key === "translateY") {
        const value = transform[key];
        return multiply4(acc, translate(0, value, 0));
      }
      if (key === "translateZ") {
        const value = transform[key];
        return multiply4(acc, translate(0, 0, value));
      }
      if (key === "scale") {
        const value = transform[key];
        return multiply4(acc, scale(value, value, 1));
      }
      if (key === "scaleX") {
        const value = transform[key];
        return multiply4(acc, scale(value, 1, 1));
      }
      if (key === "scaleY") {
        const value = transform[key];
        return multiply4(acc, scale(1, value, 1));
      }
      if (key === "skewX") {
        const value = transform[key];
        return multiply4(acc, skewX(value));
      }
      if (key === "skewY") {
        const value = transform[key];
        return multiply4(acc, skewY(value));
      }
      if (key === "rotateX") {
        const value = transform[key];
        return multiply4(acc, rotate([1, 0, 0], value));
      }
      if (key === "rotateY") {
        const value = transform[key];
        return multiply4(acc, rotate([0, 1, 0], value));
      }
      if (key === "perspective") {
        const value = transform[key];
        return multiply4(acc, perspective(value));
      }
      if (key === "rotate" || key === "rotateZ") {
        const value = transform[key];
        return multiply4(acc, rotate([0, 0, 1], value));
      }
      if (key === "matrix") {
        const value = transform[key];
        return multiply4(acc, value);
      }
      return exhaustiveCheck(key);
    }, Matrix4());
  };

  // package/src/skia/types/Matrix.ts
  var processTransform = (m, transforms) => {
    "worklet";
    const m3 = processTransform3d(transforms);
    m.concat(m3);
    return m;
  };

  // package/src/skia/types/PathEffect.ts
  var Path1DEffectStyle = /* @__PURE__ */ ((Path1DEffectStyle2) => {
    Path1DEffectStyle2[Path1DEffectStyle2["Translate"] = 0] = "Translate";
    Path1DEffectStyle2[Path1DEffectStyle2["Rotate"] = 1] = "Rotate";
    Path1DEffectStyle2[Path1DEffectStyle2["Morph"] = 2] = "Morph";
    return Path1DEffectStyle2;
  })(Path1DEffectStyle || {});

  // package/src/skia/types/Point.ts
  var PointMode = /* @__PURE__ */ ((PointMode2) => {
    PointMode2[PointMode2["Points"] = 0] = "Points";
    PointMode2[PointMode2["Lines"] = 1] = "Lines";
    PointMode2[PointMode2["Polygon"] = 2] = "Polygon";
    return PointMode2;
  })(PointMode || {});

  // package/src/skia/types/RRect.ts
  var isRRect = (def) => {
    "worklet";
    return typeof def === "object" && def !== null && // eslint-disable-next-line @typescript-eslint/no-explicit-any
    typeof def.rect === "object";
  };

  // package/src/skia/types/NativeBuffer/NativeBufferFactory.ts
  var CanvasKitWebGLBuffer = class {
  };
  var isNativeBufferWeb = (buffer) => buffer instanceof HTMLVideoElement || buffer instanceof HTMLCanvasElement || buffer instanceof ImageBitmap || buffer instanceof OffscreenCanvas || typeof VideoFrame !== "undefined" && buffer instanceof VideoFrame || buffer instanceof HTMLImageElement || buffer instanceof SVGImageElement || buffer instanceof CanvasKitWebGLBuffer;

  // package/src/skia/web/JsiSkRRect.ts
  var JsiSkRRect = class extends BaseHostObject {
    [Symbol.dispose]() {
    }
    static fromValue(CanvasKit, rect) {
      if (rect instanceof JsiSkRect) {
        return rect.ref;
      }
      if ("topLeft" in rect && "topRight" in rect && "bottomRight" in rect && "bottomLeft" in rect) {
        return Float32Array.of(
          rect.rect.x,
          rect.rect.y,
          rect.rect.x + rect.rect.width,
          rect.rect.y + rect.rect.height,
          rect.topLeft.x,
          rect.topLeft.y,
          rect.topRight.x,
          rect.topRight.y,
          rect.bottomRight.x,
          rect.bottomRight.y,
          rect.bottomLeft.x,
          rect.bottomLeft.y
        );
      }
      return CanvasKit.RRectXY(
        JsiSkRect.fromValue(CanvasKit, rect.rect),
        rect.rx,
        rect.ry
      );
    }
    constructor(CanvasKit, rect, rx, ry) {
      if (rx === Infinity || ry === Infinity) {
        rx = ry = 0;
      }
      if (rect.width < rx + rx || rect.height < ry + ry) {
        const scale2 = Math.min(rect.width / (rx + rx), rect.height / (ry + ry));
        rx *= scale2;
        ry *= scale2;
      }
      const ref = CanvasKit.RRectXY(JsiSkRect.fromValue(CanvasKit, rect), rx, ry);
      super(CanvasKit, ref, "RRect");
    }
    get rx() {
      return this.ref[4];
    }
    get ry() {
      return this.ref[5];
    }
    get rect() {
      return new JsiSkRect(
        this.CanvasKit,
        Float32Array.of(this.ref[0], this.ref[1], this.ref[2], this.ref[3])
      );
    }
  };

  // package/src/skia/web/JsiSkMatrix.ts
  var isMatrixHostObject = (obj) => !Array.isArray(obj);
  var JsiSkMatrix = class _JsiSkMatrix extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Matrix");
    }
    preMultiply(matrix) {
      this.ref.set(this.CanvasKit.Matrix.multiply(this.ref, matrix));
    }
    postMultiply(matrix) {
      this.ref.set(this.CanvasKit.Matrix.multiply(matrix, this.ref));
    }
    concat(matrix) {
      this.preMultiply(
        // eslint-disable-next-line no-nested-ternary
        isMatrixHostObject(matrix) ? _JsiSkMatrix.fromValue(matrix) : matrix.length === 16 ? toMatrix3(matrix) : [...matrix]
      );
      return this;
    }
    translate(x, y) {
      this.preMultiply(this.CanvasKit.Matrix.translated(x, y));
      return this;
    }
    postTranslate(x, y) {
      this.postMultiply(this.CanvasKit.Matrix.translated(x, y));
      return this;
    }
    scale(x, y) {
      this.preMultiply(this.CanvasKit.Matrix.scaled(x, y ?? x));
      return this;
    }
    postScale(x, y) {
      this.postMultiply(this.CanvasKit.Matrix.scaled(x, y ?? x));
      return this;
    }
    skew(x, y) {
      this.preMultiply(this.CanvasKit.Matrix.skewed(x, y));
      return this;
    }
    postSkew(x, y) {
      this.postMultiply(this.CanvasKit.Matrix.skewed(x, y));
      return this;
    }
    rotate(value) {
      this.preMultiply(this.CanvasKit.Matrix.rotated(value));
      return this;
    }
    postRotate(value) {
      this.postMultiply(this.CanvasKit.Matrix.rotated(value));
      return this;
    }
    identity() {
      this.ref.set(this.CanvasKit.Matrix.identity());
      return this;
    }
    get() {
      return Array.from(this.ref);
    }
  };

  // package/src/skia/web/JsiSkImage.ts
  var toBase64String = (bytes) => {
    if (typeof Buffer !== "undefined") {
      return Buffer.from(bytes).toString("base64");
    } else {
      var CHUNK_SIZE = 32768;
      var index = 0;
      var { length } = bytes;
      var result = "";
      var slice;
      while (index < length) {
        slice = bytes.slice(index, Math.min(index + CHUNK_SIZE, length));
        result += String.fromCharCode.apply(null, slice);
        index += CHUNK_SIZE;
      }
      return btoa(result);
    }
  };
  var JsiSkImage = class _JsiSkImage extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Image");
    }
    height() {
      return this.ref.height();
    }
    width() {
      return this.ref.width();
    }
    getImageInfo() {
      const info = this.ref.getImageInfo();
      return {
        width: info.width,
        height: info.height,
        colorType: info.colorType.value,
        alphaType: info.alphaType.value
      };
    }
    makeShaderOptions(tx, ty, fm, mm, localMatrix) {
      return new JsiSkShader(
        this.CanvasKit,
        this.ref.makeShaderOptions(
          getEnum(this.CanvasKit, "TileMode", tx),
          getEnum(this.CanvasKit, "TileMode", ty),
          getEnum(this.CanvasKit, "FilterMode", fm),
          getEnum(this.CanvasKit, "MipmapMode", mm),
          localMatrix ? JsiSkMatrix.fromValue(localMatrix) : void 0
        )
      );
    }
    makeShaderCubic(tx, ty, B, C, localMatrix) {
      return new JsiSkShader(
        this.CanvasKit,
        this.ref.makeShaderCubic(
          getEnum(this.CanvasKit, "TileMode", tx),
          getEnum(this.CanvasKit, "TileMode", ty),
          B,
          C,
          localMatrix ? JsiSkMatrix.fromValue(localMatrix) : void 0
        )
      );
    }
    encodeToBytes(fmt, quality) {
      let result;
      if (fmt !== void 0 && quality !== void 0) {
        result = this.ref.encodeToBytes(
          getEnum(this.CanvasKit, "ImageFormat", fmt),
          Math.max(quality, 1)
        );
      } else if (fmt !== void 0) {
        result = this.ref.encodeToBytes(
          getEnum(this.CanvasKit, "ImageFormat", fmt)
        );
      } else {
        result = this.ref.encodeToBytes();
      }
      if (!result) {
        throw new Error("encodeToBytes failed");
      }
      return result;
    }
    encodeToBase64(fmt, quality) {
      const bytes = this.encodeToBytes(fmt, quality);
      return toBase64String(bytes);
    }
    // TODO: this is leaking on Web
    // Add signature with allocated buffer
    readPixels(srcX, srcY, imageInfo) {
      const info = this.getImageInfo();
      const pxInfo = {
        colorSpace: this.CanvasKit.ColorSpace.SRGB,
        width: imageInfo?.width ?? info.width,
        height: imageInfo?.height ?? info.height,
        alphaType: getEnum(
          this.CanvasKit,
          "AlphaType",
          (imageInfo ?? info).alphaType
        ),
        colorType: getEnum(
          this.CanvasKit,
          "ColorType",
          (imageInfo ?? info).colorType
        )
      };
      return this.ref.readPixels(srcX ?? 0, srcY ?? 0, pxInfo);
    }
    makeNonTextureImage() {
      const partialInfo = this.ref.getImageInfo();
      const colorSpace = this.ref.getColorSpace();
      const info = {
        ...partialInfo,
        colorSpace
      };
      const pixels = this.ref.readPixels(0, 0, info);
      if (!pixels) {
        throw new Error("Could not read pixels from image");
      }
      const img = this.CanvasKit.MakeImage(info, pixels, info.width * 4);
      if (!img) {
        throw new Error("Could not create image from bytes");
      }
      return new _JsiSkImage(this.CanvasKit, img);
    }
    getNativeTextureUnstable() {
      console.warn("getBackendTexture is not implemented on Web");
      return null;
    }
  };

  // package/src/skia/web/JsiSkVertices.ts
  var JsiSkVertices = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Vertices");
    }
    bounds() {
      return new JsiSkRect(this.CanvasKit, this.ref.bounds());
    }
    uniqueID() {
      return this.ref.uniqueID();
    }
  };

  // package/src/skia/web/JsiSkPath.ts
  var CommandCount = {
    [0 /* Move */]: 3,
    [1 /* Line */]: 3,
    [2 /* Quad */]: 5,
    [3 /* Conic */]: 6,
    [4 /* Cubic */]: 7,
    [5 /* Close */]: 1
  };
  var toMatrix3x3 = (m) => {
    let matrix = m instanceof JsiSkMatrix ? Array.from(JsiSkMatrix.fromValue(m)) : m;
    if (matrix.length === 16) {
      matrix = [
        matrix[0],
        matrix[1],
        matrix[3],
        matrix[4],
        matrix[5],
        matrix[7],
        matrix[12],
        matrix[13],
        matrix[15]
      ];
    } else if (matrix.length !== 9) {
      throw new Error(`Invalid matrix length: ${matrix.length}`);
    }
    return matrix;
  };
  var JsiSkPath = class _JsiSkPath extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Path");
    }
    /** Returns an immutable CK Path snapshot for read-only operations. */
    asPath() {
      return this.ref.snapshot();
    }
    /** Extract an immutable CK Path from a JsiSkPath value (for CK interop). */
    static pathFromValue(value) {
      return _JsiSkPath.fromValue(value).snapshot();
    }
    // ---- Query methods (use snapshot for read-only) ----
    countPoints() {
      return this.ref.countPoints();
    }
    computeTightBounds() {
      const path = this.asPath();
      const result = new JsiSkRect(this.CanvasKit, path.computeTightBounds());
      path.delete();
      return result;
    }
    contains(x, y) {
      const path = this.asPath();
      const result = path.contains(x, y);
      path.delete();
      return result;
    }
    copy() {
      const path = this.asPath();
      const result = new _JsiSkPath(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder(path)
      );
      path.delete();
      return result;
    }
    equals(other) {
      const p1 = this.asPath();
      const p2 = _JsiSkPath.fromValue(other).snapshot();
      const result = p1.equals(p2);
      p1.delete();
      p2.delete();
      return result;
    }
    getBounds() {
      return new JsiSkRect(this.CanvasKit, this.ref.getBounds());
    }
    getFillType() {
      const path = this.asPath();
      const result = path.getFillType().value;
      path.delete();
      return result;
    }
    getPoint(index) {
      const path = this.asPath();
      const result = new JsiSkPoint(this.CanvasKit, path.getPoint(index));
      path.delete();
      return result;
    }
    isEmpty() {
      return this.ref.isEmpty();
    }
    isVolatile() {
      return false;
    }
    getLastPt() {
      const count = this.ref.countPoints();
      if (count === 0) {
        return { x: 0, y: 0 };
      }
      const path = this.asPath();
      const pt = path.getPoint(count - 1);
      path.delete();
      return { x: pt[0], y: pt[1] };
    }
    toSVGString() {
      const path = this.asPath();
      const result = path.toSVGString();
      path.delete();
      return result;
    }
    isInterpolatable(path2) {
      const p1 = this.asPath();
      const p2 = _JsiSkPath.fromValue(path2).snapshot();
      const result = this.CanvasKit.Path.CanInterpolate(p1, p2);
      p1.delete();
      p2.delete();
      return result;
    }
    interpolate(end, weight) {
      const p1 = this.asPath();
      const p2 = _JsiSkPath.fromValue(end).snapshot();
      const path = this.CanvasKit.Path.MakeFromPathInterpolation(p1, p2, weight);
      p1.delete();
      p2.delete();
      if (path === null) {
        return null;
      }
      const result = new _JsiSkPath(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder(path)
      );
      path.delete();
      return result;
    }
    toCmds() {
      const path = this.asPath();
      const cmds = path.toCmds();
      path.delete();
      const result = cmds.reduce((acc, cmd, i) => {
        if (i === 0) {
          acc.push([]);
        }
        const current = acc[acc.length - 1];
        if (current.length === 0) {
          current.push(cmd);
          const length = CommandCount[current[0]];
          if (current.length === length && i !== cmds.length - 1) {
            acc.push([]);
          }
        } else {
          const length = CommandCount[current[0]];
          if (current.length < length) {
            current.push(cmd);
          }
          if (current.length === length && i !== cmds.length - 1) {
            acc.push([]);
          }
        }
        return acc;
      }, []);
      return result;
    }
  };

  // package/src/skia/web/JsiSkTypeface.ts
  var JsiSkTypeface = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Typeface");
    }
    get bold() {
      console.warn(
        "Typeface.bold is deprecated and will be removed in a future release. The property will return false."
      );
      return false;
    }
    get italic() {
      console.warn(
        "Typeface.italic is deprecated and will be removed in a future release. The property will return false."
      );
      return false;
    }
    getGlyphIDs(str, numCodePoints) {
      return Array.from(this.ref.getGlyphIDs(str, numCodePoints));
    }
  };

  // package/src/skia/web/JsiSkFont.ts
  var JsiSkFont = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Font");
    }
    measureText(text, paint) {
      const glyphs = this.ref.getGlyphIDs(text);
      if (glyphs.length === 0) {
        return new JsiSkRect(this.CanvasKit, this.CanvasKit.XYWHRect(0, 0, 0, 0));
      }
      const skPaint = paint ? JsiSkPaint.fromValue(paint) : null;
      const bounds = this.ref.getGlyphBounds(glyphs, skPaint);
      const advances = this.ref.getGlyphWidths(glyphs, skPaint);
      let left = 0;
      let top = 0;
      let right = 0;
      let bottom = 0;
      let isEmpty = true;
      let xPos = 0;
      for (let i = 0; i < glyphs.length; i++) {
        const l = bounds[i * 4] + xPos;
        const t = bounds[i * 4 + 1];
        const r = bounds[i * 4 + 2] + xPos;
        const b = bounds[i * 4 + 3];
        xPos += advances[i];
        if (l >= r || t >= b) {
          continue;
        }
        if (isEmpty) {
          left = l;
          top = t;
          right = r;
          bottom = b;
          isEmpty = false;
        } else {
          left = Math.min(left, l);
          top = Math.min(top, t);
          right = Math.max(right, r);
          bottom = Math.max(bottom, b);
        }
      }
      return new JsiSkRect(
        this.CanvasKit,
        this.CanvasKit.LTRBRect(left, top, right, bottom)
      );
    }
    getTextWidth(text, paint) {
      const ids = this.getGlyphIDs(text);
      const widths = this.getGlyphWidths(ids, paint);
      return widths.reduce((a, b) => a + b, 0);
    }
    getMetrics() {
      const result = this.ref.getMetrics();
      return {
        ascent: result.ascent,
        descent: result.descent,
        leading: result.leading,
        bounds: result.bounds ? new JsiSkRect(this.CanvasKit, result.bounds) : void 0
      };
    }
    getGlyphIDs(str, numCodePoints) {
      return [...this.ref.getGlyphIDs(str, numCodePoints)];
    }
    // TODO: Fix return value in the C++ implementation, it return float32
    getGlyphWidths(glyphs, paint) {
      return [
        ...this.ref.getGlyphWidths(
          glyphs,
          paint ? JsiSkPaint.fromValue(paint) : null
        )
      ];
    }
    getGlyphIntercepts(glyphs, positions, top, bottom) {
      return [
        ...this.ref.getGlyphIntercepts(
          glyphs,
          positions.map((p) => Array.from(JsiSkPoint.fromValue(p))).flat(),
          top,
          bottom
        )
      ];
    }
    getScaleX() {
      return this.ref.getScaleX();
    }
    getSize() {
      return this.ref.getSize();
    }
    getSkewX() {
      return this.ref.getSkewX();
    }
    isEmbolden() {
      return this.ref.isEmbolden();
    }
    getTypeface() {
      const tf = this.ref.getTypeface();
      return tf ? new JsiSkTypeface(this.CanvasKit, tf) : null;
    }
    setEdging(edging) {
      this.ref.setEdging(getEnum(this.CanvasKit, "FontEdging", edging));
    }
    setEmbeddedBitmaps(embeddedBitmaps) {
      this.ref.setEmbeddedBitmaps(embeddedBitmaps);
    }
    setHinting(hinting) {
      this.ref.setHinting(getEnum(this.CanvasKit, "FontHinting", hinting));
    }
    setLinearMetrics(linearMetrics) {
      this.ref.setLinearMetrics(linearMetrics);
    }
    setScaleX(sx) {
      this.ref.setScaleX(sx);
    }
    setSize(points) {
      this.ref.setSize(points);
    }
    setSkewX(sx) {
      this.ref.setSkewX(sx);
    }
    setEmbolden(embolden) {
      this.ref.setEmbolden(embolden);
    }
    setSubpixel(subpixel) {
      this.ref.setSubpixel(subpixel);
    }
    setTypeface(face) {
      this.ref.setTypeface(face ? JsiSkTypeface.fromValue(face) : null);
    }
  };

  // package/src/skia/web/JsiSkTextBlob.ts
  var JsiSkTextBlob = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "TextBlob");
    }
  };

  // package/src/skia/web/JsiSkPicture.ts
  var JsiSkPicture = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Picture");
    }
    makeShader(tmx, tmy, mode, localMatrix, tileRect) {
      return new JsiSkShader(
        this.CanvasKit,
        this.ref.makeShader(
          getEnum(this.CanvasKit, "TileMode", tmx),
          getEnum(this.CanvasKit, "TileMode", tmy),
          getEnum(this.CanvasKit, "FilterMode", mode),
          localMatrix ? JsiSkMatrix.fromValue(localMatrix) : void 0,
          tileRect ? JsiSkRect.fromValue(this.CanvasKit, tileRect) : void 0
        )
      );
    }
    serialize() {
      return this.ref.serialize();
    }
  };

  // package/src/skia/web/JsiSkRSXform.ts
  var JsiSkRSXform = class _JsiSkRSXform extends BaseHostObject {
    static fromValue(rsxform) {
      if (rsxform instanceof _JsiSkRSXform) {
        return rsxform.ref;
      }
      return Float32Array.of(rsxform.scos, rsxform.ssin, rsxform.tx, rsxform.ty);
    }
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "RSXform");
    }
    set(scos, ssin, tx, ty) {
      this.ref[0] = scos;
      this.ref[1] = ssin;
      this.ref[2] = tx;
      this.ref[3] = ty;
    }
    get scos() {
      return this.ref[0];
    }
    get ssin() {
      return this.ref[1];
    }
    get tx() {
      return this.ref[2];
    }
    get ty() {
      return this.ref[3];
    }
  };

  // package/src/skia/web/JsiSkCanvas.ts
  var JsiSkCanvas = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Canvas");
    }
    drawRect(rect, paint) {
      this.ref.drawRect(
        JsiSkRect.fromValue(this.CanvasKit, rect),
        JsiSkPaint.fromValue(paint)
      );
    }
    drawImage(image, x, y, paint) {
      this.ref.drawImage(
        JsiSkImage.fromValue(image),
        x,
        y,
        paint ? JsiSkPaint.fromValue(paint) : paint
      );
    }
    drawImageRect(img, src, dest, paint, fastSample) {
      this.ref.drawImageRect(
        JsiSkImage.fromValue(img),
        JsiSkRect.fromValue(this.CanvasKit, src),
        JsiSkRect.fromValue(this.CanvasKit, dest),
        JsiSkPaint.fromValue(paint),
        fastSample
      );
    }
    drawImageCubic(img, left, top, B, C, paint) {
      this.ref.drawImageCubic(
        JsiSkImage.fromValue(img),
        left,
        top,
        B,
        C,
        paint ? JsiSkPaint.fromValue(paint) : paint
      );
    }
    drawImageOptions(img, left, top, fm, mm, paint) {
      this.ref.drawImageOptions(
        JsiSkImage.fromValue(img),
        left,
        top,
        getEnum(this.CanvasKit, "FilterMode", fm),
        getEnum(this.CanvasKit, "MipmapMode", mm),
        paint ? JsiSkPaint.fromValue(paint) : paint
      );
    }
    drawImageNine(img, center, dest, filter, paint) {
      this.ref.drawImageNine(
        JsiSkImage.fromValue(img),
        Array.from(JsiSkRect.fromValue(this.CanvasKit, center)),
        JsiSkRect.fromValue(this.CanvasKit, dest),
        getEnum(this.CanvasKit, "FilterMode", filter),
        paint ? JsiSkPaint.fromValue(paint) : paint
      );
    }
    drawImageRectCubic(img, src, dest, B, C, paint) {
      this.ref.drawImageRectCubic(
        JsiSkImage.fromValue(img),
        JsiSkRect.fromValue(this.CanvasKit, src),
        JsiSkRect.fromValue(this.CanvasKit, dest),
        B,
        C,
        paint ? JsiSkPaint.fromValue(paint) : paint
      );
    }
    drawImageRectOptions(img, src, dest, fm, mm, paint) {
      this.ref.drawImageRectOptions(
        JsiSkImage.fromValue(img),
        JsiSkRect.fromValue(this.CanvasKit, src),
        JsiSkRect.fromValue(this.CanvasKit, dest),
        getEnum(this.CanvasKit, "FilterMode", fm),
        getEnum(this.CanvasKit, "MipmapMode", mm),
        paint ? JsiSkPaint.fromValue(paint) : paint
      );
    }
    drawPaint(paint) {
      this.ref.drawPaint(JsiSkPaint.fromValue(paint));
    }
    drawLine(x0, y0, x1, y1, paint) {
      this.ref.drawLine(x0, y0, x1, y1, JsiSkPaint.fromValue(paint));
    }
    drawCircle(cx, cy, radius, paint) {
      this.ref.drawCircle(cx, cy, radius, JsiSkPaint.fromValue(paint));
    }
    drawVertices(verts, mode, paint) {
      this.ref.drawVertices(
        JsiSkVertices.fromValue(verts),
        getEnum(this.CanvasKit, "BlendMode", mode),
        JsiSkPaint.fromValue(paint)
      );
    }
    drawPatch(cubics, colors, texs, mode, paint) {
      const defaultPaint = paint ? null : new this.CanvasKit.Paint();
      try {
        this.ref.drawPatch(
          cubics.map(({ x, y }) => [x, y]).flat(),
          colors,
          texs ? texs.flatMap((p) => Array.from(JsiSkPoint.fromValue(p))) : texs,
          mode !== void 0 && mode !== null ? getEnum(this.CanvasKit, "BlendMode", mode) : null,
          paint ? JsiSkPaint.fromValue(paint) : defaultPaint
        );
      } finally {
        defaultPaint?.delete();
      }
    }
    restoreToCount(saveCount) {
      this.ref.restoreToCount(saveCount);
    }
    getTotalMatrix() {
      return new JsiSkMatrix(
        this.CanvasKit,
        Float32Array.of(...this.ref.getTotalMatrix())
      );
    }
    drawPoints(mode, points, paint) {
      this.ref.drawPoints(
        getEnum(this.CanvasKit, "PointMode", mode),
        points.map(({ x, y }) => [x, y]).flat(),
        JsiSkPaint.fromValue(paint)
      );
    }
    drawArc(oval, startAngle, sweepAngle, useCenter, paint) {
      this.ref.drawArc(
        JsiSkRect.fromValue(this.CanvasKit, oval),
        startAngle,
        sweepAngle,
        useCenter,
        JsiSkPaint.fromValue(paint)
      );
    }
    drawRRect(rrect, paint) {
      this.ref.drawRRect(
        JsiSkRRect.fromValue(this.CanvasKit, rrect),
        JsiSkPaint.fromValue(paint)
      );
    }
    drawDRRect(outer, inner, paint) {
      this.ref.drawDRRect(
        JsiSkRRect.fromValue(this.CanvasKit, outer),
        JsiSkRRect.fromValue(this.CanvasKit, inner),
        JsiSkPaint.fromValue(paint)
      );
    }
    drawOval(oval, paint) {
      this.ref.drawOval(
        JsiSkRect.fromValue(this.CanvasKit, oval),
        JsiSkPaint.fromValue(paint)
      );
    }
    drawPath(path, paint) {
      const p = JsiSkPath.pathFromValue(path);
      this.ref.drawPath(p, JsiSkPaint.fromValue(paint));
      p.delete();
    }
    drawText(str, x, y, paint, font) {
      this.ref.drawText(
        str,
        x,
        y,
        JsiSkPaint.fromValue(paint),
        JsiSkFont.fromValue(font)
      );
    }
    drawTextBlob(blob, x, y, paint) {
      this.ref.drawTextBlob(
        JsiSkTextBlob.fromValue(blob),
        x,
        y,
        JsiSkPaint.fromValue(paint)
      );
    }
    drawGlyphs(glyphs, positions, x, y, font, paint) {
      this.ref.drawGlyphs(
        glyphs,
        positions.map((p) => [p.x, p.y]).flat(),
        x,
        y,
        JsiSkFont.fromValue(font),
        JsiSkPaint.fromValue(paint)
      );
    }
    drawSvg(svg, _width, _height) {
      const image = this.CanvasKit.MakeImageFromCanvasImageSource(
        svg.ref
      );
      this.ref.drawImage(image, 0, 0);
    }
    save() {
      return this.ref.save();
    }
    saveLayer(paint, bounds, backdrop, flags) {
      return this.ref.saveLayer(
        paint ? JsiSkPaint.fromValue(paint) : void 0,
        bounds ? JsiSkRect.fromValue(this.CanvasKit, bounds) : bounds,
        backdrop ? JsiSkImageFilter.fromValue(backdrop) : backdrop,
        flags
      );
    }
    restore() {
      this.ref.restore();
    }
    rotate(rotationInDegrees, rx, ry) {
      this.ref.rotate(rotationInDegrees, rx, ry);
    }
    scale(sx, sy) {
      this.ref.scale(sx, sy);
    }
    skew(sx, sy) {
      this.ref.skew(sx, sy);
    }
    translate(dx, dy) {
      this.ref.translate(dx, dy);
    }
    drawColor(color, blendMode) {
      this.ref.drawColor(
        color,
        blendMode !== void 0 ? getEnum(this.CanvasKit, "BlendMode", blendMode) : void 0
      );
    }
    clear(color) {
      this.ref.clear(color);
    }
    clipPath(path, op, doAntiAlias) {
      const p = JsiSkPath.pathFromValue(path);
      this.ref.clipPath(p, getEnum(this.CanvasKit, "PathOp", op), doAntiAlias);
      p.delete();
    }
    clipRect(rect, op, doAntiAlias) {
      this.ref.clipRect(
        JsiSkRect.fromValue(this.CanvasKit, rect),
        getEnum(this.CanvasKit, "PathOp", op),
        doAntiAlias
      );
    }
    clipRRect(rrect, op, doAntiAlias) {
      this.ref.clipRRect(
        JsiSkRRect.fromValue(this.CanvasKit, rrect),
        getEnum(this.CanvasKit, "PathOp", op),
        doAntiAlias
      );
    }
    concat(m) {
      this.ref.concat(Array.isArray(m) ? m : JsiSkMatrix.fromValue(m));
    }
    drawPicture(skp) {
      this.ref.drawPicture(JsiSkPicture.fromValue(skp));
    }
    drawAtlas(atlas, srcs, dsts, paint, blendMode, colors, sampling) {
      const src = srcs.flatMap(
        (s) => Array.from(JsiSkRect.fromValue(this.CanvasKit, s))
      );
      const dst = dsts.flatMap((s) => Array.from(JsiSkRSXform.fromValue(s)));
      let cls;
      if (colors) {
        cls = new Uint32Array(colors.length);
        for (let i = 0; i < colors.length; i++) {
          const [r, g, b, a] = colors[i];
          cls[i] = this.CanvasKit.ColorAsInt(r * 255, g * 255, b * 255, a * 255);
        }
      }
      let ckSampling = {
        filter: this.CanvasKit.FilterMode.Linear,
        mipmap: this.CanvasKit.MipmapMode.None
      };
      if (sampling && isCubicSampling(sampling)) {
        ckSampling = sampling;
      } else if (sampling) {
        ckSampling = {
          filter: getEnum(this.CanvasKit, "FilterMode", sampling.filter),
          mipmap: sampling.mipmap !== void 0 ? getEnum(this.CanvasKit, "MipmapMode", sampling.mipmap) : this.CanvasKit.MipmapMode.None
        };
      }
      this.ref.drawAtlas(
        JsiSkImage.fromValue(atlas),
        src,
        dst,
        JsiSkPaint.fromValue(paint),
        blendMode !== void 0 ? getEnum(this.CanvasKit, "BlendMode", blendMode) : this.CanvasKit.BlendMode.DstOver,
        cls,
        ckSampling
      );
    }
    readPixels(srcX, srcY, imageInfo) {
      const pxInfo = {
        width: imageInfo.width,
        height: imageInfo.height,
        colorSpace: this.CanvasKit.ColorSpace.SRGB,
        alphaType: getEnum(this.CanvasKit, "AlphaType", imageInfo.alphaType),
        colorType: getEnum(this.CanvasKit, "ColorType", imageInfo.colorType)
      };
      return this.ref.readPixels(srcX, srcY, pxInfo);
    }
  };

  // package/src/skia/web/JsiSkSurface.ts
  var JsiSkSurface = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Surface");
    }
    [Symbol.dispose]() {
      this.ref.dispose();
    }
    flush(_sync) {
      this.ref.flush();
    }
    width() {
      return this.ref.width();
    }
    height() {
      return this.ref.height();
    }
    getCanvas() {
      return new JsiSkCanvas(this.CanvasKit, this.ref.getCanvas());
    }
    makeImageSnapshot(bounds, outputImage) {
      const image = this.ref.makeImageSnapshot(
        bounds ? Array.from(JsiSkRect.fromValue(this.CanvasKit, bounds)) : void 0
      );
      if (outputImage) {
        outputImage.ref = image;
      }
      return new JsiSkImage(this.CanvasKit, image);
    }
    getNativeTextureUnstable() {
      console.warn("getBackendTexture is not implemented on Web");
      return null;
    }
  };

  // package/src/skia/web/JsiSkSurfaceFactory.ts
  var JsiSkSurfaceFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    Make(width, height) {
      return new JsiSkSurface(
        this.CanvasKit,
        this.CanvasKit.MakeSurface(width, height)
      );
    }
    MakeOffscreen(width, height) {
      const OC = globalThis.OffscreenCanvas;
      let surface;
      if (OC === void 0) {
        return this.Make(width, height);
      } else {
        const offscreen = new OC(width, height);
        const webglContext = this.CanvasKit.GetWebGLContext(offscreen);
        const grContext = this.CanvasKit.MakeWebGLContext(webglContext);
        if (!grContext) {
          throw new Error("Could not make a graphics context");
        }
        surface = this.CanvasKit.MakeRenderTarget(grContext, width, height);
      }
      if (!surface) {
        return null;
      }
      return new JsiSkSurface(this.CanvasKit, surface);
    }
    MakeFromNativeTexture(_pointer) {
      return throwNotImplementedOnRNWeb();
    }
  };

  // package/src/skia/web/JsiSkContourMeasure.ts
  var JsiSkContourMeasure = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "ContourMeasure");
    }
    getPosTan(distance) {
      const posTan = this.ref.getPosTan(distance);
      return [
        new JsiSkPoint(this.CanvasKit, posTan.slice(0, 2)),
        new JsiSkPoint(this.CanvasKit, posTan.slice(2))
      ];
    }
    getSegment(startD, stopD, startWithMoveTo) {
      const segment = this.ref.getSegment(startD, stopD, startWithMoveTo);
      const builder = new this.CanvasKit.PathBuilder(segment);
      segment.delete();
      return new JsiSkPath(this.CanvasKit, builder);
    }
    isClosed() {
      return this.ref.isClosed();
    }
    length() {
      return this.ref.length();
    }
  };

  // package/src/skia/web/JsiSkContourMeasureIter.ts
  var JsiSkContourMeasureIter = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "ContourMeasureIter");
    }
    next() {
      const result = this.ref.next();
      if (result === null) {
        return null;
      }
      return new JsiSkContourMeasure(this.CanvasKit, result);
    }
  };

  // package/src/skia/web/JsiSkPictureRecorder.ts
  var JsiSkPictureRecorder = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "PictureRecorder");
    }
    beginRecording(bounds) {
      return new JsiSkCanvas(
        this.CanvasKit,
        this.ref.beginRecording(
          bounds ? JsiSkRect.fromValue(this.CanvasKit, bounds) : Float32Array.of(0, 0, 2e6, 2e6)
        )
      );
    }
    finishRecordingAsPicture() {
      return new JsiSkPicture(
        this.CanvasKit,
        this.ref.finishRecordingAsPicture()
      );
    }
  };

  // package/src/skia/web/JsiSkPictureFactory.ts
  var JsiSkPictureFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakePicture(bytes) {
      const pic = this.CanvasKit.MakePicture(bytes);
      if (pic === null) {
        return null;
      }
      return new JsiSkPicture(this.CanvasKit, pic);
    }
  };

  // package/src/skia/web/JsiSkPathFactory.ts
  var pinT = (t) => Math.min(Math.max(t, 0), 1);
  var JsiSkPathFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    Make() {
      return new JsiSkPath(this.CanvasKit, new this.CanvasKit.PathBuilder());
    }
    MakeFromSVGString(str) {
      const path = this.CanvasKit.Path.MakeFromSVGString(str);
      if (path === null) {
        return null;
      }
      const result = new JsiSkPath(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder(path)
      );
      path.delete();
      return result;
    }
    MakeFromOp(one, two, op) {
      const p1 = JsiSkPath.fromValue(
        one
      ).snapshot();
      const p2 = JsiSkPath.fromValue(
        two
      ).snapshot();
      const path = this.CanvasKit.Path.MakeFromOp(
        p1,
        p2,
        getEnum(this.CanvasKit, "PathOp", op)
      );
      p1.delete();
      p2.delete();
      if (path === null) {
        return null;
      }
      const result = new JsiSkPath(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder(path)
      );
      path.delete();
      return result;
    }
    MakeFromCmds(cmds) {
      const path = this.CanvasKit.Path.MakeFromCmds(cmds.flat());
      if (path === null) {
        return null;
      }
      const result = new JsiSkPath(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder(path)
      );
      path.delete();
      return result;
    }
    MakeFromText(_text, _x, _y, _font) {
      return throwNotImplementedOnRNWeb();
    }
    // Static shape factories
    Rect(rect, isCCW) {
      const builder = new this.CanvasKit.PathBuilder();
      builder.addRect(JsiSkRect.fromValue(this.CanvasKit, rect), isCCW);
      return new JsiSkPath(this.CanvasKit, builder);
    }
    Oval(rect, isCCW, startIndex) {
      const builder = new this.CanvasKit.PathBuilder();
      builder.addOval(
        JsiSkRect.fromValue(this.CanvasKit, rect),
        isCCW,
        startIndex
      );
      return new JsiSkPath(this.CanvasKit, builder);
    }
    Circle(x, y, r) {
      const builder = new this.CanvasKit.PathBuilder();
      builder.addCircle(x, y, r);
      return new JsiSkPath(this.CanvasKit, builder);
    }
    RRect(rrect, isCCW) {
      const builder = new this.CanvasKit.PathBuilder();
      builder.addRRect(JsiSkRRect.fromValue(this.CanvasKit, rrect), isCCW);
      return new JsiSkPath(this.CanvasKit, builder);
    }
    Line(p1, p2) {
      const builder = new this.CanvasKit.PathBuilder();
      const pt1 = JsiSkPoint.fromValue(p1);
      const pt2 = JsiSkPoint.fromValue(p2);
      builder.moveTo(pt1[0], pt1[1]);
      builder.lineTo(pt2[0], pt2[1]);
      return new JsiSkPath(this.CanvasKit, builder);
    }
    Polygon(points, close) {
      const builder = new this.CanvasKit.PathBuilder();
      builder.addPolygon(
        points.map((p) => Array.from(JsiSkPoint.fromValue(p))).flat(),
        close
      );
      return new JsiSkPath(this.CanvasKit, builder);
    }
    // Static path operations
    Stroke(srcPath, opts) {
      const path = JsiSkPath.fromValue(
        srcPath
      ).snapshot();
      const result = path.makeStroked(
        opts === void 0 ? void 0 : {
          width: opts.width,
          // eslint-disable-next-line camelcase
          miter_limit: opts.miter_limit,
          precision: opts.precision,
          join: optEnum(this.CanvasKit, "StrokeJoin", opts.join),
          cap: optEnum(this.CanvasKit, "StrokeCap", opts.cap)
        }
      );
      path.delete();
      if (result === null) {
        return null;
      }
      const r = new JsiSkPath(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder(result)
      );
      result.delete();
      return r;
    }
    Trim(srcPath, start, end, isComplement) {
      const startT = pinT(start);
      const stopT = pinT(end);
      const path = JsiSkPath.fromValue(
        srcPath
      ).snapshot();
      if (startT <= 0 && stopT >= 1 && !isComplement) {
        const r2 = new JsiSkPath(
          this.CanvasKit,
          new this.CanvasKit.PathBuilder(path)
        );
        path.delete();
        return r2;
      }
      const result = path.makeTrimmed(startT, stopT, isComplement);
      path.delete();
      if (result === null) {
        return null;
      }
      const r = new JsiSkPath(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder(result)
      );
      result.delete();
      return r;
    }
    Simplify(srcPath) {
      const path = JsiSkPath.fromValue(
        srcPath
      ).snapshot();
      const result = path.makeSimplified();
      path.delete();
      if (result === null) {
        return null;
      }
      const r = new JsiSkPath(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder(result)
      );
      result.delete();
      return r;
    }
    Dash(srcPath, on, off, phase) {
      const path = JsiSkPath.fromValue(
        srcPath
      ).snapshot();
      const result = path.makeDashed(on, off, phase);
      path.delete();
      if (result === null) {
        return null;
      }
      const r = new JsiSkPath(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder(result)
      );
      result.delete();
      return r;
    }
    AsWinding(srcPath) {
      const path = JsiSkPath.fromValue(
        srcPath
      ).snapshot();
      const result = path.makeAsWinding();
      path.delete();
      if (result === null) {
        return null;
      }
      const r = new JsiSkPath(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder(result)
      );
      result.delete();
      return r;
    }
    Interpolate(start, end, weight) {
      const p1 = JsiSkPath.fromValue(
        start
      ).snapshot();
      const p2 = JsiSkPath.fromValue(
        end
      ).snapshot();
      const path = this.CanvasKit.Path.MakeFromPathInterpolation(p1, p2, weight);
      p1.delete();
      p2.delete();
      if (path === null) {
        return null;
      }
      const r = new JsiSkPath(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder(path)
      );
      path.delete();
      return r;
    }
  };

  // package/src/skia/web/JsiSkPathBuilder.ts
  var JsiSkPathBuilder = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "PathBuilder");
    }
    // Movement methods
    moveTo(x, y) {
      this.ref.moveTo(x, y);
      return this;
    }
    rMoveTo(x, y) {
      this.ref.rMoveTo(x, y);
      return this;
    }
    lineTo(x, y) {
      this.ref.lineTo(x, y);
      return this;
    }
    rLineTo(x, y) {
      this.ref.rLineTo(x, y);
      return this;
    }
    // Curve methods
    quadTo(x1, y1, x2, y2) {
      this.ref.quadTo(x1, y1, x2, y2);
      return this;
    }
    rQuadTo(x1, y1, x2, y2) {
      this.ref.rQuadTo(x1, y1, x2, y2);
      return this;
    }
    conicTo(x1, y1, x2, y2, w) {
      this.ref.conicTo(x1, y1, x2, y2, w);
      return this;
    }
    rConicTo(x1, y1, x2, y2, w) {
      this.ref.rConicTo(x1, y1, x2, y2, w);
      return this;
    }
    cubicTo(x1, y1, x2, y2, x3, y3) {
      this.ref.cubicTo(x1, y1, x2, y2, x3, y3);
      return this;
    }
    rCubicTo(x1, y1, x2, y2, x3, y3) {
      this.ref.rCubicTo(x1, y1, x2, y2, x3, y3);
      return this;
    }
    close() {
      this.ref.close();
      return this;
    }
    // Arc methods
    arcToOval(oval, startAngleInDegrees, sweepAngleInDegrees, forceMoveTo) {
      this.ref.arcToOval(
        JsiSkRect.fromValue(this.CanvasKit, oval),
        startAngleInDegrees,
        sweepAngleInDegrees,
        forceMoveTo
      );
      return this;
    }
    arcToRotated(rx, ry, xAxisRotateInDegrees, useSmallArc, isCCW, x, y) {
      this.ref.arcToRotated(
        rx,
        ry,
        xAxisRotateInDegrees,
        useSmallArc,
        isCCW,
        x,
        y
      );
      return this;
    }
    rArcTo(rx, ry, xAxisRotateInDegrees, useSmallArc, isCCW, dx, dy) {
      this.ref.rArcTo(rx, ry, xAxisRotateInDegrees, useSmallArc, isCCW, dx, dy);
      return this;
    }
    arcToTangent(x1, y1, x2, y2, radius) {
      this.ref.arcToTangent(x1, y1, x2, y2, radius);
      return this;
    }
    // Shape methods
    addRect(rect, isCCW) {
      this.ref.addRect(JsiSkRect.fromValue(this.CanvasKit, rect), isCCW);
      return this;
    }
    addOval(oval, isCCW, startIndex) {
      this.ref.addOval(
        JsiSkRect.fromValue(this.CanvasKit, oval),
        isCCW,
        startIndex
      );
      return this;
    }
    addArc(oval, startAngleInDegrees, sweepAngleInDegrees) {
      this.ref.addArc(
        JsiSkRect.fromValue(this.CanvasKit, oval),
        startAngleInDegrees,
        sweepAngleInDegrees
      );
      return this;
    }
    addRRect(rrect, isCCW) {
      this.ref.addRRect(JsiSkRRect.fromValue(this.CanvasKit, rrect), isCCW);
      return this;
    }
    addCircle(x, y, r, isCCW) {
      this.ref.addCircle(x, y, r, isCCW);
      return this;
    }
    addPoly(points, close) {
      this.ref.addPolygon(
        points.map((p) => Array.from(JsiSkPoint.fromValue(p))).flat(),
        close
      );
      return this;
    }
    addPath(src, matrix, extend = false) {
      const srcPath = JsiSkPath.pathFromValue(src);
      const args = [
        srcPath,
        ...matrix ? JsiSkMatrix.fromValue(matrix) : [],
        extend
      ];
      this.ref.addPath(...args);
      srcPath.delete();
      return this;
    }
    // Configuration methods
    setFillType(fill) {
      this.ref.setFillType(getEnum(this.CanvasKit, "FillType", fill));
      return this;
    }
    setIsVolatile(_isVolatile) {
      return this;
    }
    reset() {
      const newBuilder = new this.CanvasKit.PathBuilder();
      if (this.ref !== null && typeof this.ref === "object" && "delete" in this.ref && typeof this.ref.delete === "function") {
        this.ref.delete();
      }
      this.ref = newBuilder;
      return this;
    }
    offset(dx, dy) {
      this.ref.offset(dx, dy);
      return this;
    }
    transform(m) {
      const matrix = toMatrix3x3(m);
      this.ref.transform(matrix);
      return this;
    }
    // Query methods
    computeBounds() {
      return new JsiSkRect(this.CanvasKit, this.ref.getBounds());
    }
    isEmpty() {
      return this.ref.isEmpty();
    }
    getLastPt() {
      const count = this.ref.countPoints();
      if (count === 0) {
        return { x: 0, y: 0 };
      }
      const path = this.ref.snapshot();
      const pt = path.getPoint(count - 1);
      path.delete();
      return { x: pt[0], y: pt[1] };
    }
    countPoints() {
      return this.ref.countPoints();
    }
    // Build methods
    build() {
      const path = this.ref.snapshot();
      const builder = new this.CanvasKit.PathBuilder(path);
      path.delete();
      return new JsiSkPath(this.CanvasKit, builder);
    }
    detach() {
      const path = this.ref.detach();
      const builder = new this.CanvasKit.PathBuilder(path);
      path.delete();
      return new JsiSkPath(this.CanvasKit, builder);
    }
  };

  // package/src/skia/web/JsiSkPathBuilderFactory.ts
  var JsiSkPathBuilderFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    Make() {
      return new JsiSkPathBuilder(
        this.CanvasKit,
        new this.CanvasKit.PathBuilder()
      );
    }
    MakeFromPath(path) {
      const srcBuilder = JsiSkPath.fromValue(path);
      const srcPath = srcBuilder.snapshot();
      const builder = new this.CanvasKit.PathBuilder(srcPath);
      srcPath.delete();
      return new JsiSkPathBuilder(this.CanvasKit, builder);
    }
  };

  // package/src/skia/web/JsiSkColorFilterFactory.ts
  var JsiSkColorFilterFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakeMatrix(cMatrix) {
      return new JsiSkColorFilter(
        this.CanvasKit,
        this.CanvasKit.ColorFilter.MakeMatrix(cMatrix)
      );
    }
    MakeBlend(color, mode) {
      return new JsiSkColorFilter(
        this.CanvasKit,
        this.CanvasKit.ColorFilter.MakeBlend(
          color,
          getEnum(this.CanvasKit, "BlendMode", mode)
        )
      );
    }
    MakeCompose(outer, inner) {
      return new JsiSkColorFilter(
        this.CanvasKit,
        this.CanvasKit.ColorFilter.MakeCompose(
          JsiSkColorFilter.fromValue(outer),
          JsiSkColorFilter.fromValue(inner)
        )
      );
    }
    MakeLerp(t, dst, src) {
      return new JsiSkColorFilter(
        this.CanvasKit,
        this.CanvasKit.ColorFilter.MakeLerp(
          t,
          JsiSkColorFilter.fromValue(dst),
          JsiSkColorFilter.fromValue(src)
        )
      );
    }
    MakeLinearToSRGBGamma() {
      return new JsiSkColorFilter(
        this.CanvasKit,
        this.CanvasKit.ColorFilter.MakeLinearToSRGBGamma()
      );
    }
    MakeSRGBToLinearGamma() {
      return new JsiSkColorFilter(
        this.CanvasKit,
        this.CanvasKit.ColorFilter.MakeSRGBToLinearGamma()
      );
    }
    MakeLumaColorFilter() {
      return new JsiSkColorFilter(
        this.CanvasKit,
        this.CanvasKit.ColorFilter.MakeLuma()
      );
    }
  };

  // package/src/skia/web/JsiSkTypefaceFactory.tsx
  var JsiSkTypefaceFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakeFreeTypeFaceFromData(data) {
      const tf = this.CanvasKit.Typeface.MakeFreeTypeFaceFromData(
        JsiSkTypeface.fromValue(data)
      );
      if (tf === null) {
        return null;
      }
      return new JsiSkTypeface(this.CanvasKit, tf);
    }
  };

  // package/src/skia/web/JsiSkMaskFilterFactory.ts
  var JsiSkMaskFilterFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakeBlur(style, sigma, respectCTM) {
      return new JsiSkMaskFilter(
        this.CanvasKit,
        this.CanvasKit.MaskFilter.MakeBlur(
          getEnum(this.CanvasKit, "BlurStyle", style),
          sigma,
          respectCTM
        )
      );
    }
  };

  // package/src/skia/web/JsiSkRuntimeEffect.ts
  var JsiSkRuntimeEffect = class extends HostObject {
    constructor(CanvasKit, ref, sksl) {
      super(CanvasKit, ref, "RuntimeEffect");
      this.sksl = sksl;
    }
    sksl;
    source() {
      return this.sksl;
    }
    makeShader(uniforms, localMatrix) {
      return new JsiSkShader(
        this.CanvasKit,
        this.ref.makeShader(
          uniforms,
          localMatrix !== void 0 ? JsiSkMatrix.fromValue(localMatrix) : localMatrix
        )
      );
    }
    makeShaderWithChildren(uniforms, children, localMatrix) {
      return new JsiSkShader(
        this.CanvasKit,
        this.ref.makeShaderWithChildren(
          uniforms,
          children?.map((child) => JsiSkShader.fromValue(child)),
          localMatrix !== void 0 ? JsiSkMatrix.fromValue(localMatrix) : localMatrix
        )
      );
    }
    getUniform(index) {
      return this.ref.getUniform(index);
    }
    getUniformCount() {
      return this.ref.getUniformCount();
    }
    getUniformFloatCount() {
      return this.ref.getUniformFloatCount();
    }
    getUniformName(index) {
      return this.ref.getUniformName(index);
    }
  };

  // package/src/skia/web/JsiSkRuntimeEffectFactory.ts
  var JsiSkRuntimeEffectFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    Make(sksl) {
      const re = this.CanvasKit.RuntimeEffect.Make(sksl);
      if (re === null) {
        return null;
      }
      return new JsiSkRuntimeEffect(this.CanvasKit, re, sksl);
    }
  };

  // package/src/skia/web/JsiSkImageFilterFactory.ts
  var JsiSkImageFilterFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakeRuntimeShaderWithChildren(_builder, _sampleRadius, _childShaderNames, _inputs) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeArithmetic(_k1, _k2, _k3, _k4, _enforcePMColor, _background, _foreground, _cropRect) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeCrop(_rect, _tileMode, _input) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeEmpty() {
      throw throwNotImplementedOnRNWeb();
    }
    MakeImage(_image, _srcRect, _dstRect, _filterMode, _mipmap) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeMagnifier(_lensBounds, _zoomAmount, _inset, _filterMode, _mipmap, _input, _cropRect) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeMatrixConvolution(_kernelSizeX, _kernelSizeY, _kernel, _gain, _bias, _kernelOffsetX, _kernelOffsetY, _tileMode, _convolveAlpha, _input, _cropRect) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeMatrixTransform(_matrix, _filterMode, _mipmap, _input) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeMerge(_filters, _cropRect) {
      throw throwNotImplementedOnRNWeb();
    }
    MakePicture(_picture, _targetRect) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeTile(_src, _dst, _input) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeDistantLitDiffuse(_direction, _lightColor, _surfaceScale, _kd, _input, _cropRect) {
      throw throwNotImplementedOnRNWeb();
    }
    MakePointLitDiffuse(_location, _lightColor, _surfaceScale, _kd, _input, _cropRect) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeSpotLitDiffuse(_location, _target, _falloffExponent, _cutoffAngle, _lightColor, _surfaceScale, _kd, _input, _cropRect) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeDistantLitSpecular(_direction, _lightColor, _surfaceScale, _ks, _shininess, _input, _cropRect) {
      throw throwNotImplementedOnRNWeb();
    }
    MakePointLitSpecular(_location, _lightColor, _surfaceScale, _ks, _shininess, _input, _cropRect) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeSpotLitSpecular(_location, _target, _falloffExponent, _cutoffAngle, _lightColor, _surfaceScale, _ks, _shininess, _input, _cropRect) {
      throw throwNotImplementedOnRNWeb();
    }
    MakeOffset(dx, dy, input, cropRect) {
      const inputFilter = input === null || input === void 0 ? null : JsiSkImageFilter.fromValue(input);
      if (cropRect) {
        console.warn(
          "cropRect is not supported on React Native Web for MakeOffset"
        );
      }
      const filter = this.CanvasKit.ImageFilter.MakeOffset(dx, dy, inputFilter);
      return new JsiSkImageFilter(this.CanvasKit, filter);
    }
    MakeDisplacementMap(channelX, channelY, scale2, in1, input, cropRect) {
      const inputFilter = input === null || input === void 0 ? null : JsiSkImageFilter.fromValue(input);
      if (cropRect) {
        console.warn(
          "cropRect is not supported on React Native Web for MakeDisplacementMap"
        );
      }
      const filter = this.CanvasKit.ImageFilter.MakeDisplacementMap(
        getEnum(this.CanvasKit, "ColorChannel", channelX),
        getEnum(this.CanvasKit, "ColorChannel", channelY),
        scale2,
        JsiSkImageFilter.fromValue(in1),
        inputFilter
      );
      return new JsiSkImageFilter(this.CanvasKit, filter);
    }
    MakeShader(shader, dither, cropRect) {
      if (dither !== void 0) {
        console.warn(
          "dither parameter is not supported on React Native Web for MakeShader"
        );
      }
      if (cropRect) {
        console.warn(
          "cropRect is not supported on React Native Web for MakeShader"
        );
      }
      const filter = this.CanvasKit.ImageFilter.MakeShader(
        JsiSkImageFilter.fromValue(shader)
      );
      return new JsiSkImageFilter(this.CanvasKit, filter);
    }
    MakeBlur(sigmaX, sigmaY, mode, input, cropRect) {
      if (cropRect) {
        console.warn(
          "cropRect is not supported on React Native Web for MakeBlur"
        );
      }
      return new JsiSkImageFilter(
        this.CanvasKit,
        this.CanvasKit.ImageFilter.MakeBlur(
          sigmaX,
          sigmaY,
          getEnum(this.CanvasKit, "TileMode", mode),
          input === null || input === void 0 ? null : JsiSkImageFilter.fromValue(input)
        )
      );
    }
    MakeColorFilter(colorFilter, input, cropRect) {
      if (cropRect) {
        console.warn(
          "cropRect is not supported on React Native Web for MakeColorFilter"
        );
      }
      return new JsiSkImageFilter(
        this.CanvasKit,
        this.CanvasKit.ImageFilter.MakeColorFilter(
          JsiSkColorFilter.fromValue(colorFilter),
          input === null || input === void 0 ? null : JsiSkImageFilter.fromValue(input)
        )
      );
    }
    MakeCompose(outer, inner) {
      return new JsiSkImageFilter(
        this.CanvasKit,
        this.CanvasKit.ImageFilter.MakeCompose(
          outer === null ? null : JsiSkImageFilter.fromValue(outer),
          inner === null ? null : JsiSkImageFilter.fromValue(inner)
        )
      );
    }
    MakeDropShadow(dx, dy, sigmaX, sigmaY, color, input, cropRect) {
      const inputFilter = input === null || input === void 0 ? null : JsiSkImageFilter.fromValue(input);
      if (cropRect) {
        console.warn(
          "cropRect is not supported on React Native Web for MakeDropShadow"
        );
      }
      const filter = this.CanvasKit.ImageFilter.MakeDropShadow(
        dx,
        dy,
        sigmaX,
        sigmaY,
        color,
        inputFilter
      );
      return new JsiSkImageFilter(this.CanvasKit, filter);
    }
    MakeDropShadowOnly(dx, dy, sigmaX, sigmaY, color, input, cropRect) {
      const inputFilter = input === null || input === void 0 ? null : JsiSkImageFilter.fromValue(input);
      if (cropRect) {
        console.warn(
          "cropRect is not supported on React Native Web for MakeDropShadowOnly"
        );
      }
      const filter = this.CanvasKit.ImageFilter.MakeDropShadowOnly(
        dx,
        dy,
        sigmaX,
        sigmaY,
        color,
        inputFilter
      );
      return new JsiSkImageFilter(this.CanvasKit, filter);
    }
    MakeErode(rx, ry, input, cropRect) {
      const inputFilter = input === null || input === void 0 ? null : JsiSkImageFilter.fromValue(input);
      if (cropRect) {
        console.warn(
          "cropRect is not supported on React Native Web for MakeErode"
        );
      }
      const filter = this.CanvasKit.ImageFilter.MakeErode(rx, ry, inputFilter);
      return new JsiSkImageFilter(this.CanvasKit, filter);
    }
    MakeDilate(rx, ry, input, cropRect) {
      const inputFilter = input === null || input === void 0 ? null : JsiSkImageFilter.fromValue(input);
      if (cropRect) {
        console.warn(
          "cropRect is not supported on React Native Web for MakeDilate"
        );
      }
      const filter = this.CanvasKit.ImageFilter.MakeDilate(rx, ry, inputFilter);
      return new JsiSkImageFilter(this.CanvasKit, filter);
    }
    MakeBlend(mode, background, foreground, cropRect) {
      const inputFilter = foreground === null || foreground === void 0 ? null : JsiSkImageFilter.fromValue(foreground);
      if (cropRect) {
        console.warn(
          "cropRect is not supported on React Native Web for MakeBlend"
        );
      }
      const filter = this.CanvasKit.ImageFilter.MakeBlend(
        getEnum(this.CanvasKit, "BlendMode", mode),
        JsiSkImageFilter.fromValue(background),
        inputFilter
      );
      return new JsiSkImageFilter(this.CanvasKit, filter);
    }
    MakeRuntimeShader(_builder, _childShaderName, _input) {
      return throwNotImplementedOnRNWeb();
    }
  };

  // package/src/skia/web/JsiSkShaderFactory.ts
  var JsiSkShaderFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakeLinearGradient(start, end, colors, pos, mode, localMatrix, flags) {
      return new JsiSkShader(
        this.CanvasKit,
        this.CanvasKit.Shader.MakeLinearGradient(
          JsiSkPoint.fromValue(start),
          JsiSkPoint.fromValue(end),
          colors,
          pos,
          getEnum(this.CanvasKit, "TileMode", mode),
          localMatrix === void 0 ? void 0 : JsiSkMatrix.fromValue(localMatrix),
          flags
        )
      );
    }
    MakeRadialGradient(center, radius, colors, pos, mode, localMatrix, flags) {
      return new JsiSkShader(
        this.CanvasKit,
        this.CanvasKit.Shader.MakeRadialGradient(
          JsiSkPoint.fromValue(center),
          radius,
          colors,
          pos,
          getEnum(this.CanvasKit, "TileMode", mode),
          localMatrix === void 0 ? void 0 : JsiSkMatrix.fromValue(localMatrix),
          flags
        )
      );
    }
    MakeTwoPointConicalGradient(start, startRadius, end, endRadius, colors, pos, mode, localMatrix, flags) {
      return new JsiSkShader(
        this.CanvasKit,
        this.CanvasKit.Shader.MakeTwoPointConicalGradient(
          JsiSkPoint.fromValue(start),
          startRadius,
          JsiSkPoint.fromValue(end),
          endRadius,
          colors,
          pos,
          getEnum(this.CanvasKit, "TileMode", mode),
          localMatrix === void 0 ? void 0 : JsiSkMatrix.fromValue(localMatrix),
          flags
        )
      );
    }
    MakeSweepGradient(cx, cy, colors, pos, mode, localMatrix, flags, startAngleInDegrees, endAngleInDegrees) {
      return new JsiSkShader(
        this.CanvasKit,
        this.CanvasKit.Shader.MakeSweepGradient(
          cx,
          cy,
          colors,
          pos,
          getEnum(this.CanvasKit, "TileMode", mode),
          localMatrix === void 0 || localMatrix === null ? void 0 : JsiSkMatrix.fromValue(localMatrix),
          flags,
          startAngleInDegrees,
          endAngleInDegrees
        )
      );
    }
    MakeTurbulence(baseFreqX, baseFreqY, octaves, seed, tileW, tileH) {
      return new JsiSkShader(
        this.CanvasKit,
        this.CanvasKit.Shader.MakeTurbulence(
          baseFreqX,
          baseFreqY,
          octaves,
          seed,
          tileW,
          tileH
        )
      );
    }
    MakeFractalNoise(baseFreqX, baseFreqY, octaves, seed, tileW, tileH) {
      return new JsiSkShader(
        this.CanvasKit,
        this.CanvasKit.Shader.MakeFractalNoise(
          baseFreqX,
          baseFreqY,
          octaves,
          seed,
          tileW,
          tileH
        )
      );
    }
    MakeBlend(mode, one, two) {
      return new JsiSkShader(
        this.CanvasKit,
        this.CanvasKit.Shader.MakeBlend(
          getEnum(this.CanvasKit, "BlendMode", mode),
          JsiSkShader.fromValue(one),
          JsiSkShader.fromValue(two)
        )
      );
    }
    MakeColor(color) {
      return new JsiSkShader(
        this.CanvasKit,
        this.CanvasKit.Shader.MakeColor(color, this.CanvasKit.ColorSpace.SRGB)
      );
    }
  };

  // package/src/skia/web/JsiSkPathEffectFactory.ts
  var JsiSkPathEffectFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakeCorner(radius) {
      const pe = this.CanvasKit.PathEffect.MakeCorner(radius);
      if (pe === null) {
        return null;
      }
      return new JsiSkPathEffect(this.CanvasKit, pe);
    }
    MakeDash(intervals, phase) {
      const pe = this.CanvasKit.PathEffect.MakeDash(intervals, phase);
      return new JsiSkPathEffect(this.CanvasKit, pe);
    }
    MakeDiscrete(segLength, dev, seedAssist) {
      const pe = this.CanvasKit.PathEffect.MakeDiscrete(
        segLength,
        dev,
        seedAssist
      );
      return new JsiSkPathEffect(this.CanvasKit, pe);
    }
    MakeCompose(_outer, _inner) {
      return throwNotImplementedOnRNWeb();
    }
    MakeSum(_outer, _inner) {
      return throwNotImplementedOnRNWeb();
    }
    MakeLine2D(width, matrix) {
      const pe = this.CanvasKit.PathEffect.MakeLine2D(
        width,
        JsiSkMatrix.fromValue(matrix)
      );
      if (pe === null) {
        return null;
      }
      return new JsiSkPathEffect(this.CanvasKit, pe);
    }
    MakePath1D(path, advance, phase, style) {
      const p = JsiSkPath.pathFromValue(path);
      const pe = this.CanvasKit.PathEffect.MakePath1D(
        p,
        advance,
        phase,
        getEnum(this.CanvasKit, "Path1DEffect", style)
      );
      p.delete();
      if (pe === null) {
        return null;
      }
      return new JsiSkPathEffect(this.CanvasKit, pe);
    }
    MakePath2D(matrix, path) {
      const p = JsiSkPath.pathFromValue(path);
      const pe = this.CanvasKit.PathEffect.MakePath2D(
        JsiSkMatrix.fromValue(matrix),
        p
      );
      p.delete();
      if (pe === null) {
        return null;
      }
      return new JsiSkPathEffect(this.CanvasKit, pe);
    }
  };

  // package/src/skia/web/JsiSkData.ts
  var JsiSkData = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Data");
    }
  };

  // package/src/skia/web/JsiSkDataFactory.ts
  var JsiSkDataFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    fromURI(uri) {
      return fetch(uri).then((response) => response.arrayBuffer()).then((data) => new JsiSkData(this.CanvasKit, data));
    }
    /**
     * Creates a new Data object from a byte array.
     * @param bytes An array of bytes representing the data
     */
    fromBytes(bytes) {
      return new JsiSkData(this.CanvasKit, bytes);
    }
    /**
     * Creates a new Data object from a base64 encoded string.
     * @param base64 A Base64 encoded string representing the data
     */
    fromBase64(base64) {
      const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
      return this.fromBytes(bytes);
    }
  };

  // package/src/skia/web/JsiSkImageFactory.ts
  var JsiSkImageFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakeNull() {
      return new JsiSkImage(this.CanvasKit, null);
    }
    MakeImageFromViewTag(viewTag) {
      const view = viewTag;
      console.log(view);
      return Promise.resolve(null);
    }
    MakeImageFromNativeBuffer(buffer, surface, image) {
      if (!isNativeBufferWeb(buffer)) {
        throw new Error("Invalid NativeBuffer");
      }
      if (!surface) {
        let img;
        if (buffer instanceof HTMLImageElement || buffer instanceof HTMLVideoElement || buffer instanceof ImageBitmap) {
          img = this.CanvasKit.MakeLazyImageFromTextureSource(buffer);
        } else if (buffer instanceof CanvasKitWebGLBuffer) {
          img = buffer.toImage();
        } else {
          img = this.CanvasKit.MakeImageFromCanvasImageSource(buffer);
        }
        return new JsiSkImage(this.CanvasKit, img);
      } else if (!image) {
        const img = surface.makeImageFromTextureSource(buffer);
        return new JsiSkImage(this.CanvasKit, img);
      } else {
        const img = surface.updateTextureFromSource(
          image,
          buffer
        );
        return new JsiSkImage(this.CanvasKit, img);
      }
    }
    MakeImageFromEncoded(encoded) {
      const image = this.CanvasKit.MakeImageFromEncoded(
        JsiSkData.fromValue(encoded)
      );
      if (image === null) {
        return null;
      }
      return new JsiSkImage(this.CanvasKit, image);
    }
    MakeImageFromNativeTextureUnstable() {
      return throwNotImplementedOnRNWeb();
    }
    MakeImage(info, data, bytesPerRow) {
      const image = this.CanvasKit.MakeImage(
        {
          alphaType: getEnum(this.CanvasKit, "AlphaType", info.alphaType),
          colorSpace: this.CanvasKit.ColorSpace.SRGB,
          colorType: getEnum(this.CanvasKit, "ColorType", info.colorType),
          height: info.height,
          width: info.width
        },
        JsiSkData.fromValue(data),
        bytesPerRow
      );
      if (image === null) {
        return null;
      }
      return new JsiSkImage(this.CanvasKit, image);
    }
    MakeImageFromNativeTexture(_pointer) {
      return throwNotImplementedOnRNWeb();
    }
    MakeNativeTextureFromImage(_image) {
      return throwNotImplementedOnRNWeb();
    }
  };

  // package/src/skia/web/JsiSkSVG.ts
  var JsiSkSVG = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "SVG");
    }
    width() {
      return this.ref.width;
    }
    height() {
      return this.ref.height;
    }
    [Symbol.dispose]() {
      if (this.ref.parentNode) {
        this.ref.parentNode.removeChild(this.ref);
      }
    }
  };

  // package/src/skia/web/JsiSkSVGFactory.ts
  var JsiSkSVGFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakeFromData(data) {
      const decoder = new TextDecoder("utf-8");
      const str = decoder.decode(data.ref);
      return this.MakeFromString(str);
    }
    MakeFromString(str) {
      const parser = new DOMParser();
      const svgDoc = parser.parseFromString(str, "image/svg+xml");
      const svgElement = svgDoc.documentElement;
      const attrWidth = svgElement.getAttribute("width");
      const attrHeight = svgElement.getAttribute("height");
      let width = attrWidth ? parseFloat(attrWidth) : null;
      let height = attrHeight ? parseFloat(attrHeight) : null;
      const svgDataUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(str);
      const img = new Image();
      img.src = svgDataUrl;
      img.style.display = "none";
      img.alt = "SVG Image";
      if (!width || !height) {
        const viewBox = svgElement.getAttribute("viewBox");
        if (viewBox) {
          const viewBoxValues = viewBox.split(" ");
          if (viewBoxValues.length === 4) {
            width = width || parseFloat(viewBoxValues[2]);
            height = height || parseFloat(viewBoxValues[3]);
          }
        }
      }
      if (width && height) {
        img.width = width;
        img.height = height;
      }
      img.onerror = (e) => {
        console.error("SVG failed to load", e);
      };
      document.body.appendChild(img);
      return new JsiSkSVG(this.CanvasKit, img);
    }
  };

  // package/src/skia/web/JsiSkTextBlobFactory.ts
  var JsiSkTextBlobFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakeFromText(str, font) {
      return new JsiSkTextBlob(
        this.CanvasKit,
        this.CanvasKit.TextBlob.MakeFromText(str, JsiSkFont.fromValue(font))
      );
    }
    MakeFromGlyphs(glyphs, font) {
      return new JsiSkTextBlob(
        this.CanvasKit,
        this.CanvasKit.TextBlob.MakeFromGlyphs(glyphs, JsiSkFont.fromValue(font))
      );
    }
    MakeFromRSXform(str, rsxforms, font) {
      return new JsiSkTextBlob(
        this.CanvasKit,
        this.CanvasKit.TextBlob.MakeFromRSXform(
          str,
          rsxforms.map((f) => Array.from(JsiSkRSXform.fromValue(f))).flat(),
          JsiSkFont.fromValue(font)
        )
      );
    }
    MakeFromRSXformGlyphs(glyphs, rsxforms, font) {
      const transforms = rsxforms.flatMap(
        (s) => Array.from(JsiSkRSXform.fromValue(s))
      );
      return new JsiSkTextBlob(
        this.CanvasKit,
        this.CanvasKit.TextBlob.MakeFromRSXformGlyphs(
          glyphs,
          transforms,
          JsiSkFont.fromValue(font)
        )
      );
    }
  };

  // package/src/skia/web/JsiSkVerticesFactory.ts
  var concat = (...arrays) => {
    let totalLength = 0;
    for (const arr of arrays) {
      totalLength += arr.length;
    }
    const result = new Float32Array(totalLength);
    let offset = 0;
    for (const arr of arrays) {
      result.set(arr, offset);
      offset += arr.length;
    }
    return result;
  };
  var MakeVertices = (CanvasKit, mode, positions, textureCoordinates, colors, indices, isVolatile) => new JsiSkVertices(
    CanvasKit,
    CanvasKit.MakeVertices(
      getEnum(CanvasKit, "VertexMode", mode),
      positions.map(({ x, y }) => [x, y]).flat(),
      (textureCoordinates || []).map(({ x, y }) => [x, y]).flat(),
      !colors ? null : colors.reduce((a, c) => concat(a, c)),
      indices,
      isVolatile
    )
  );

  // package/src/skia/web/JsiSkTypefaceFontProvider.ts
  var JsiSkTypefaceFontProvider = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "FontMgr");
    }
    matchFamilyStyle(_name, _style) {
      return throwNotImplementedOnRNWeb();
    }
    countFamilies() {
      return this.ref.countFamilies();
    }
    getFamilyName(index) {
      return this.ref.getFamilyName(index);
    }
    registerFont(typeface, familyName) {
      const strLen = lengthBytesUTF8(familyName) + 1;
      const strPtr = this.CanvasKit._malloc(strLen);
      stringToUTF8(this.CanvasKit, familyName, strPtr, strLen);
      this.ref._registerFont(typeface.ref, strPtr);
    }
  };
  var lengthBytesUTF8 = (str) => {
    const encoder = new TextEncoder();
    const utf8 = encoder.encode(str);
    return utf8.length;
  };
  var stringToUTF8 = (CanvasKit, str, outPtr, maxBytesToWrite) => {
    const encoder = new TextEncoder();
    const utf8 = encoder.encode(str);
    const heap = CanvasKit.HEAPU8;
    if (utf8.length > maxBytesToWrite) {
      throw new Error("Not enough space to write UTF8 encoded string");
    }
    for (let i = 0; i < utf8.length; i++) {
      heap[outPtr + i] = utf8[i];
    }
    if (utf8.length < maxBytesToWrite) {
      heap[outPtr + utf8.length] = 0;
    }
  };

  // package/src/skia/web/JsiSkTypefaceFontProviderFactory.ts
  var JsiSkTypefaceFontProviderFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    Make() {
      const tf = this.CanvasKit.TypefaceFontProvider.Make();
      return new JsiSkTypefaceFontProvider(this.CanvasKit, tf);
    }
  };

  // package/src/skia/web/JsiSkFontMgr.ts
  var JsiSkFontMgr = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "FontMgr");
    }
    dispose() {
      this[Symbol.dispose]();
    }
    countFamilies() {
      return this.ref.countFamilies();
    }
    getFamilyName(index) {
      return this.ref.getFamilyName(index);
    }
    matchFamilyStyle(_familyName, _fontStyle) {
      return throwNotImplementedOnRNWeb();
    }
  };

  // package/src/skia/web/JsiSkFontMgrFactory.ts
  var JsiSkFontMgrFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    System() {
      const fontMgr = this.CanvasKit.TypefaceFontProvider.Make();
      if (!fontMgr) {
        throw new Error("Couldn't create system font manager");
      }
      return new JsiSkFontMgr(this.CanvasKit, fontMgr);
    }
  };

  // package/src/skia/web/JsiSkAnimatedImage.ts
  var JsiSkAnimatedImage = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "AnimatedImage");
    }
    decodeNextFrame() {
      return this.ref.decodeNextFrame();
    }
    currentFrameDuration() {
      return this.ref.currentFrameDuration();
    }
    getFrameCount() {
      return this.ref.getFrameCount();
    }
    getCurrentFrame() {
      const image = this.ref.makeImageAtCurrentFrame();
      if (image === null) {
        return null;
      }
      return new JsiSkImage(this.CanvasKit, image);
    }
  };

  // package/src/skia/web/JsiSkAnimatedImageFactory.ts
  var JsiSkAnimatedImageFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakeAnimatedImageFromEncoded(encoded) {
      const image = this.CanvasKit.MakeAnimatedImageFromEncoded(
        JsiSkData.fromValue(encoded)
      );
      if (image === null) {
        return null;
      }
      return new JsiSkAnimatedImage(this.CanvasKit, image);
    }
  };

  // package/src/skia/web/JsiSkParagraph.ts
  var JsiSkParagraph = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "Paragraph");
    }
    getMinIntrinsicWidth() {
      return this.ref.getMinIntrinsicWidth();
    }
    getMaxIntrinsicWidth() {
      return this.ref.getMaxIntrinsicWidth();
    }
    getLongestLine() {
      return this.ref.getLongestLine();
    }
    layout(width) {
      this.ref.layout(width);
    }
    paint(canvas, x, y) {
      canvas.ref.drawParagraph(this.ref, x, y);
    }
    getHeight() {
      return this.ref.getHeight();
    }
    getMaxWidth() {
      return this.ref.getMaxWidth();
    }
    getGlyphPositionAtCoordinate(x, y) {
      return this.ref.getGlyphPositionAtCoordinate(x, y).pos;
    }
    getRectsForPlaceholders() {
      return this.ref.getRectsForPlaceholders().map(({ rect, dir }) => ({
        rect: new JsiSkRect(this.CanvasKit, rect),
        direction: dir.value
      }));
    }
    getRectsForRange(start, end) {
      return this.ref.getRectsForRange(
        start,
        end,
        { value: 0 },
        { value: 0 }
        /** kTight */
      ).map(({ rect }) => new JsiSkRect(this.CanvasKit, rect));
    }
    getLineMetrics() {
      return this.ref.getLineMetrics();
    }
    getPath(_lineNumber) {
      return throwNotImplementedOnRNWeb();
    }
    extendedVisit(_visitor) {
      return throwNotImplementedOnRNWeb();
    }
  };

  // package/src/skia/web/JsiSkTextStyle.ts
  var JsiSkTextStyle = class {
    static toTextStyle(value) {
      return {
        backgroundColor: value.backgroundColor,
        color: value.color,
        decoration: value.decoration,
        decorationColor: value.decorationColor,
        decorationStyle: value.decorationStyle !== void 0 ? { value: value.decorationStyle } : void 0,
        decorationThickness: value.decorationThickness,
        fontFamilies: value.fontFamilies,
        fontSize: value.fontSize,
        fontStyle: value.fontStyle ? {
          slant: value.fontStyle.slant !== void 0 ? { value: value.fontStyle.slant } : void 0,
          weight: value.fontStyle.weight !== void 0 ? { value: value.fontStyle.weight } : void 0,
          width: value.fontStyle.width !== void 0 ? { value: value.fontStyle.width } : void 0
        } : void 0,
        fontFeatures: value.fontFeatures,
        foregroundColor: value.foregroundColor,
        fontVariations: value.fontVariations,
        halfLeading: value.halfLeading,
        heightMultiplier: value.heightMultiplier,
        letterSpacing: value.letterSpacing,
        locale: value.locale,
        shadows: value.shadows ? value.shadows.map((shadow) => ({
          blurRadius: shadow.blurRadius,
          color: shadow.color,
          offset: shadow.offset ? [shadow.offset.x, shadow.offset.y] : void 0
        })) : void 0,
        textBaseline: value.textBaseline !== void 0 ? { value: value.textBaseline } : void 0,
        wordSpacing: value.wordSpacing
      };
    }
  };

  // package/src/skia/web/JsiSkParagraphBuilder.ts
  var JsiSkParagraphBuilder = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "ParagraphBuilder");
    }
    addPlaceholder(width = 0, height = 0, alignment = 0 /* Baseline */, baseline = 0 /* Alphabetic */, offset = 0) {
      this.ref.addPlaceholder(
        width,
        height,
        { value: alignment },
        { value: baseline },
        offset
      );
      return this;
    }
    addText(text) {
      this.ref.addText(text);
      return this;
    }
    build() {
      return new JsiSkParagraph(this.CanvasKit, this.ref.build());
    }
    reset() {
      this.ref.reset();
    }
    pushStyle(style, foregroundPaint, backgroundPaint) {
      const textStyle = JsiSkTextStyle.toTextStyle(style);
      if (foregroundPaint || backgroundPaint) {
        const fg = foregroundPaint ? JsiSkPaint.fromValue(foregroundPaint) : this.makePaint(textStyle.color ?? Float32Array.of(0, 0, 0, 1));
        const bg = backgroundPaint ? JsiSkPaint.fromValue(backgroundPaint) : this.makePaint(
          textStyle.backgroundColor ?? Float32Array.of(0, 0, 0, 0)
        );
        this.ref.pushPaintStyle(new this.CanvasKit.TextStyle(textStyle), fg, bg);
      } else {
        this.ref.pushStyle(new this.CanvasKit.TextStyle(textStyle));
      }
      return this;
    }
    pop() {
      this.ref.pop();
      return this;
    }
    makePaint(color) {
      const paint = new this.CanvasKit.Paint();
      paint.setColor(color);
      return paint;
    }
  };

  // package/src/skia/web/JsiSkParagraphStyle.ts
  var JsiSkParagraphStyle = class {
    static toParagraphStyle(ck, value) {
      const textStyle = { color: ck.BLACK };
      if (value.textStyle) {
        Object.entries(JsiSkTextStyle.toTextStyle(value.textStyle)).forEach(
          ([key, v]) => {
            if (v !== void 0) {
              textStyle[key] = v;
            }
          }
        );
      }
      const ps = new ck.ParagraphStyle({ textStyle });
      ps.disableHinting = value.disableHinting ?? ps.disableHinting;
      ps.ellipsis = value.ellipsis ?? ps.ellipsis;
      ps.heightMultiplier = value.heightMultiplier ?? ps.heightMultiplier;
      ps.maxLines = value.maxLines ?? ps.maxLines;
      ps.replaceTabCharacters = value.replaceTabCharacters ?? ps.replaceTabCharacters;
      ps.textAlign = value.textAlign !== void 0 ? { value: value.textAlign } : ps.textAlign;
      ps.textDirection = value.textDirection !== void 0 ? { value: value.textDirection === 1 /* LTR */ ? 1 : 0 } : ps.textDirection;
      ps.textHeightBehavior = value.textHeightBehavior !== void 0 ? { value: value.textHeightBehavior } : ps.textHeightBehavior;
      ps.strutStyle = ps.strutStyle ?? {};
      ps.strutStyle.fontFamilies = value.strutStyle?.fontFamilies ?? ps.strutStyle.fontFamilies;
      ps.strutStyle.fontSize = value.strutStyle?.fontSize ?? ps.strutStyle.fontSize;
      ps.strutStyle.heightMultiplier = value.strutStyle?.heightMultiplier ?? ps.strutStyle.heightMultiplier;
      ps.strutStyle.leading = value.strutStyle?.leading ?? ps.strutStyle.leading;
      ps.strutStyle.forceStrutHeight = value.strutStyle?.forceStrutHeight ?? ps.strutStyle.forceStrutHeight;
      ps.strutStyle.fontStyle = ps.strutStyle.fontStyle ?? {};
      ps.strutStyle.fontStyle.slant = value.strutStyle?.fontStyle?.slant !== void 0 ? { value: value.strutStyle.fontStyle.slant } : ps.strutStyle.fontStyle.slant;
      ps.strutStyle.fontStyle.width = value.strutStyle?.fontStyle?.width !== void 0 ? { value: value.strutStyle.fontStyle.width } : ps.strutStyle.fontStyle.width;
      ps.strutStyle.fontStyle.weight = value.strutStyle?.fontStyle?.weight !== void 0 ? { value: value.strutStyle.fontStyle.weight } : ps.strutStyle.fontStyle.weight;
      ps.strutStyle.halfLeading = value.strutStyle?.halfLeading ?? ps.strutStyle.halfLeading;
      ps.strutStyle.strutEnabled = value.strutStyle?.strutEnabled ?? ps.strutStyle.strutEnabled;
      return ps;
    }
  };

  // package/src/skia/web/JsiSkParagraphBuilderFactory.ts
  var JsiSkParagraphBuilderFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    Make(paragraphStyle, typefaceProvider) {
      const style = new this.CanvasKit.ParagraphStyle(
        JsiSkParagraphStyle.toParagraphStyle(this.CanvasKit, paragraphStyle ?? {})
      );
      if (typefaceProvider === void 0) {
        throw new Error(
          "SkTypefaceFontProvider is required on React Native Web."
        );
      }
      const fontCollection = this.CanvasKit.FontCollection.Make();
      fontCollection.setDefaultFontManager(
        JsiSkTypefaceFontProvider.fromValue(typefaceProvider)
      );
      fontCollection.enableFontFallback();
      return new JsiSkParagraphBuilder(
        this.CanvasKit,
        this.CanvasKit.ParagraphBuilder.MakeFromFontCollection(
          style,
          fontCollection
        )
      );
    }
  };

  // package/src/skia/web/JsiSkNativeBufferFactory.ts
  var JsiSkNativeBufferFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    MakeFromImage(image) {
      const info = image.getImageInfo();
      const uint8ClampedArray = new Uint8ClampedArray(image.readPixels());
      const imageData = new ImageData(uint8ClampedArray, info.width, info.height);
      const canvas = new OffscreenCanvas(info.width, info.height);
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Failed to get 2d context from canvas");
      }
      ctx.putImageData(imageData, 0, 0);
      return canvas;
    }
    MakeTestBuffer(width, height) {
      const pixels = new Uint8ClampedArray(width * height * 4);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4;
          pixels[i + 0] = Math.floor(x * 255 / Math.max(width - 1, 1));
          pixels[i + 1] = Math.floor(y * 255 / Math.max(height - 1, 1));
          pixels[i + 2] = x + y & 32 ? 220 : 30;
          pixels[i + 3] = 255;
        }
      }
      const canvas = new OffscreenCanvas(width, height);
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Failed to get 2d context from canvas");
      }
      ctx.putImageData(new ImageData(pixels, width, height), 0, 0);
      return canvas;
    }
    Release(_nativeBuffer) {
    }
  };

  // package/src/skia/web/CanvasKitWebGLBufferImpl.ts
  var CanvasKitWebGLBufferImpl = class extends CanvasKitWebGLBuffer {
    constructor(surface, source) {
      super();
      this.surface = surface;
      this.source = source;
    }
    surface;
    source;
    image = null;
    toImage() {
      if (this.image === null) {
        this.image = this.surface.makeImageFromTextureSource(this.source);
      }
      if (this.image === null) {
        throw new Error("Failed to create image from texture source");
      }
      this.surface.updateTextureFromSource(this.image, this.source);
      return this.image;
    }
  };

  // package/src/skia/web/JsiVideo.ts
  var createVideo = async (CanvasKit, url) => {
    const video = document.createElement("video");
    return new Promise((resolve, reject) => {
      video.src = url;
      video.style.display = "none";
      video.crossOrigin = "anonymous";
      video.volume = 0;
      video.addEventListener("loadedmetadata", () => {
        document.body.appendChild(video);
        resolve(new JsiVideo(new JsiSkImageFactory(CanvasKit), video));
      });
      video.addEventListener("error", () => {
        reject(new Error(`Failed to load video from URL: ${url}`));
      });
    });
  };
  var JsiVideo = class {
    constructor(ImageFactory, videoElement) {
      this.ImageFactory = ImageFactory;
      this.videoElement = videoElement;
      document.body.appendChild(this.videoElement);
    }
    ImageFactory;
    videoElement;
    __typename__ = "Video";
    webglBuffer = null;
    duration() {
      return this.videoElement.duration * 1e3;
    }
    framerate() {
      return throwNotImplementedOnRNWeb();
    }
    currentTime() {
      return this.videoElement.currentTime * 1e3;
    }
    setSurface(surface) {
      this.webglBuffer = new CanvasKitWebGLBufferImpl(surface, this.videoElement);
    }
    nextImage() {
      return this.ImageFactory.MakeImageFromNativeBuffer(
        this.webglBuffer ? this.webglBuffer : this.videoElement
      );
    }
    seek(time) {
      if (isNaN(time)) {
        throw new Error(`Invalid time: ${time}`);
      }
      this.videoElement.currentTime = time / 1e3;
    }
    rotation() {
      return 0;
    }
    size() {
      return {
        width: this.videoElement.videoWidth,
        height: this.videoElement.videoHeight
      };
    }
    pause() {
      this.videoElement.pause();
    }
    play() {
      this.videoElement.play();
    }
    setVolume(volume) {
      this.videoElement.volume = volume;
    }
    setLooping(looping) {
      this.videoElement.loop = looping;
    }
    isPlaying() {
      return !this.videoElement.paused && !this.videoElement.ended;
    }
    [Symbol.dispose]() {
      if (this.videoElement.parentNode) {
        this.videoElement.parentNode.removeChild(this.videoElement);
      }
    }
    dispose() {
      this[Symbol.dispose]();
    }
  };

  // package/src/skia/web/JsiSkottieAnimation.ts
  var JsiSkottieAnimation = class extends HostObject {
    constructor(CanvasKit, ref) {
      super(CanvasKit, ref, "SkottieAnimation");
    }
    getOpacityProps() {
      return this.ref.getOpacityProps();
    }
    getTextProps() {
      return this.ref.getTextProps();
    }
    getColorProps() {
      return this.ref.getColorProps().map(({ key, value }) => ({ key, value: Color(value) }));
    }
    getTransformProps() {
      return this.ref.getTransformProps().map(({ key, value }) => ({
        key,
        value: {
          anchor: { x: value.anchor[0], y: value.anchor[1] },
          position: { x: value.position[0], y: value.position[1] },
          scale: { x: value.scale[0], y: value.scale[1] },
          rotation: value.rotation,
          skew: value.skew,
          skewAxis: value.skew_axis
        }
      }));
    }
    setColor(key, color) {
      return this.ref.setColor(key, color);
    }
    setText(key, text, size2) {
      return this.ref.setText(key, text, size2);
    }
    setOpacity(key, opacity) {
      return this.ref.setOpacity(key, opacity);
    }
    setTransform(key, anchor, position, scale2, rotation, skew, skewAxis) {
      const a = Float32Array.of(anchor.x, anchor.y);
      const p = Float32Array.of(position.x, position.y);
      const s = Float32Array.of(scale2.x, scale2.y);
      return this.ref.setTransform(key, a, p, s, rotation, skew, skewAxis);
    }
    getSlotInfo() {
      return this.ref.getSlotInfo();
    }
    setColorSlot(key, color) {
      return this.ref.setColorSlot(key, color);
    }
    setScalarSlot(key, scalar) {
      return this.ref.setScalarSlot(key, scalar);
    }
    setVec2Slot(key, vec2) {
      return this.ref.setVec2Slot(key, Float32Array.of(vec2.x, vec2.y));
    }
    setTextSlot(key, text) {
      const txt = {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        typeface: text.typeface && text.typeface instanceof JsiSkTypeface ? text.typeface.ref : null,
        text: text.text ?? "",
        textSize: text.textSize ?? 0,
        minTextSize: text.minTextSize ?? 0,
        maxTextSize: text.maxTextSize ?? Number.MAX_VALUE,
        strokeWidth: text.strokeWidth ?? 0,
        lineHeight: text.lineHeight ?? 0,
        lineShift: text.lineShift ?? 0,
        ascent: text.ascent,
        maxLines: text.maxLines,
        // TODO: implement
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-expect-error
        horizAlign: this.CanvasKit.TextAlign.Left,
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-expect-error
        vertAlign: this.CanvasKit.VerticalTextAlign.Top,
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-expect-error
        strokeJoin: this.CanvasKit.StrokeJoin.Miter,
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-expect-error
        direction: this.CanvasKit.TextDirection.LTR,
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        linebreak: this.CanvasKit.LineBreakType.HardLineBreak,
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        resize: this.CanvasKit.ResizePolicy.None,
        boundingBox: text.boundingBox ? this.CanvasKit.XYWHRect(
          text.boundingBox.x,
          text.boundingBox.y,
          text.boundingBox.width,
          text.boundingBox.height
        ) : [0, 0, 0, 0],
        fillColor: text.fillColor ? Color(text.fillColor) : this.CanvasKit.TRANSPARENT,
        strokeColor: text.strokeColor ? Color(text.strokeColor) : this.CanvasKit.TRANSPARENT
      };
      return this.ref.setTextSlot(key, txt);
    }
    setImageSlot(key, assetName) {
      return this.ref.setImageSlot(key, assetName);
    }
    getColorSlot(key) {
      const color = this.ref.getColorSlot(key);
      return color;
    }
    getScalarSlot(key) {
      return this.ref.getScalarSlot(key);
    }
    getVec2Slot(key) {
      const vec2 = this.ref.getVec2Slot(key);
      if (!vec2) {
        return null;
      }
      return { x: vec2[0], y: vec2[1] };
    }
    getTextSlot(key) {
      const result = this.ref.getTextSlot(key);
      const textSlot = {};
      if (result) {
        if (result.typeface) {
          textSlot.typeface = new JsiSkTypeface(this.CanvasKit, result.typeface);
        }
        if (result.text) {
          textSlot.text = result.text;
        }
        if (result.textSize !== void 0) {
          textSlot.textSize = result.textSize;
        }
        if (result.minTextSize !== void 0) {
          textSlot.minTextSize = result.minTextSize;
        }
        if (result.maxTextSize !== void 0) {
          textSlot.maxTextSize = result.maxTextSize;
        }
        if (result.strokeWidth !== void 0) {
          textSlot.strokeWidth = result.strokeWidth;
        }
        if (result.lineHeight !== void 0) {
          textSlot.lineHeight = result.lineHeight;
        }
        if (result.lineShift !== void 0) {
          textSlot.lineShift = result.lineShift;
        }
        if (result.ascent !== void 0) {
          textSlot.ascent = result.ascent;
        }
        if (result.maxLines !== void 0) {
          textSlot.maxLines = result.maxLines;
        }
      }
      return textSlot;
    }
    duration() {
      return this.ref.duration();
    }
    fps() {
      return this.ref.fps();
    }
    render(canvas, dstRect) {
      const [width, height] = this.ref.size();
      this.ref.render(
        canvas.ref,
        dstRect && dstRect instanceof JsiSkRect ? dstRect.ref : Float32Array.of(0, 0, width, height)
      );
    }
    seekFrame(frame, damageRect) {
      const result = this.ref.seekFrame(frame);
      if (damageRect && damageRect instanceof JsiSkRect) {
        damageRect.ref[0] = result[0];
        damageRect.ref[1] = result[1];
        damageRect.ref[2] = result[2];
        damageRect.ref[3] = result[3];
      }
    }
    size() {
      const [width, height] = this.ref.size();
      return { width, height };
    }
    version() {
      return this.ref.version();
    }
  };

  // package/src/skia/web/JsiSkottieFactory.ts
  var JsiSkottieFactory = class extends Host {
    constructor(CanvasKit) {
      super(CanvasKit);
    }
    Make(json, assets) {
      const rawAssets = {};
      for (const [key, value] of Object.entries(assets ?? {})) {
        rawAssets[key] = value.ref;
      }
      const animation = this.CanvasKit.MakeManagedAnimation(json, rawAssets);
      if (!animation) {
        throw new Error("Failed to create SkottieAnimation");
      }
      return new JsiSkottieAnimation(this.CanvasKit, animation);
    }
  };

  // package/src/skia/web/JsiSkia.ts
  var JsiSkApi = (CanvasKit) => ({
    Point: (x, y) => new JsiSkPoint(CanvasKit, Float32Array.of(x, y)),
    RuntimeShaderBuilder: (_) => {
      return throwNotImplementedOnRNWeb();
    },
    RRectXY: (rect, rx, ry) => new JsiSkRRect(CanvasKit, rect, rx, ry),
    RSXform: (scos, ssin, tx, ty) => new JsiSkRSXform(CanvasKit, Float32Array.of(scos, ssin, tx, ty)),
    RSXformFromRadians: (scale2, r, tx, ty, px, py) => {
      const s = Math.sin(r) * scale2;
      const c = Math.cos(r) * scale2;
      return new JsiSkRSXform(
        CanvasKit,
        Float32Array.of(c, s, tx - c * px + s * py, ty - s * px - c * py)
      );
    },
    Color,
    ContourMeasureIter: (path, forceClosed, resScale) => (() => {
      const p = JsiSkPath.pathFromValue(path);
      const iter = new JsiSkContourMeasureIter(
        CanvasKit,
        new CanvasKit.ContourMeasureIter(p, forceClosed, resScale)
      );
      p.delete();
      return iter;
    })(),
    Paint: () => {
      const paint = new JsiSkPaint(CanvasKit, new CanvasKit.Paint());
      paint.setAntiAlias(true);
      return paint;
    },
    PictureRecorder: () => new JsiSkPictureRecorder(CanvasKit, new CanvasKit.PictureRecorder()),
    Picture: new JsiSkPictureFactory(CanvasKit),
    Path: new JsiSkPathFactory(CanvasKit),
    PathBuilder: new JsiSkPathBuilderFactory(CanvasKit),
    Matrix: (matrix) => new JsiSkMatrix(
      CanvasKit,
      matrix ? Float32Array.of(...matrix) : Float32Array.of(...CanvasKit.Matrix.identity())
    ),
    ColorFilter: new JsiSkColorFilterFactory(CanvasKit),
    Font: (typeface, size2) => new JsiSkFont(
      CanvasKit,
      new CanvasKit.Font(
        typeface === void 0 ? null : JsiSkTypeface.fromValue(typeface),
        size2
      )
    ),
    Typeface: new JsiSkTypefaceFactory(CanvasKit),
    MaskFilter: new JsiSkMaskFilterFactory(CanvasKit),
    RuntimeEffect: new JsiSkRuntimeEffectFactory(CanvasKit),
    ImageFilter: new JsiSkImageFilterFactory(CanvasKit),
    Shader: new JsiSkShaderFactory(CanvasKit),
    PathEffect: new JsiSkPathEffectFactory(CanvasKit),
    MakeVertices: MakeVertices.bind(null, CanvasKit),
    Data: new JsiSkDataFactory(CanvasKit),
    Image: new JsiSkImageFactory(CanvasKit),
    AnimatedImage: new JsiSkAnimatedImageFactory(CanvasKit),
    SVG: new JsiSkSVGFactory(CanvasKit),
    TextBlob: new JsiSkTextBlobFactory(CanvasKit),
    XYWHRect: (x, y, width, height) => {
      return new JsiSkRect(CanvasKit, CanvasKit.XYWHRect(x, y, width, height));
    },
    Surface: new JsiSkSurfaceFactory(CanvasKit),
    TypefaceFontProvider: new JsiSkTypefaceFontProviderFactory(CanvasKit),
    FontMgr: new JsiSkFontMgrFactory(CanvasKit),
    ParagraphBuilder: new JsiSkParagraphBuilderFactory(CanvasKit),
    NativeBuffer: new JsiSkNativeBufferFactory(CanvasKit),
    Skottie: new JsiSkottieFactory(CanvasKit),
    Video: createVideo.bind(null, CanvasKit),
    Recorder: () => {
      return throwNotImplementedOnRNWeb();
    },
    getNativeDevice: () => {
      return throwNotImplementedOnRNWeb();
    }
  });

  // package/src/renderer/typeddash.ts
  var exhaustiveCheck2 = (a) => {
    "worklet";
    throw new Error(`Unexhaustive handling for ${a}`);
  };

  // package/src/sksg/utils.ts
  var isSharedValue = (value) => {
    "worklet";
    return value?._isReanimatedSharedValue === true;
  };
  var isSharedValueSelector = (value) => {
    "worklet";
    if (!value || typeof value !== "object") {
      return false;
    }
    const obj = value;
    return isSharedValue(obj.__sv) && typeof obj.__key === "string";
  };
  var composeDeclarations = (filters, composer) => {
    "worklet";
    const len = filters.length;
    if (len <= 1) {
      return filters[0];
    }
    return filters.reduceRight(
      (inner, outer) => inner ? composer(outer, inner) : outer
    );
  };

  // package/src/sksg/Node.ts
  var isColorFilter = (type) => {
    "worklet";
    return type === "skBlendColorFilter" /* BlendColorFilter */ || type === "skMatrixColorFilter" /* MatrixColorFilter */ || type === "skLerpColorFilter" /* LerpColorFilter */ || type === "skLumaColorFilter" /* LumaColorFilter */ || type === "skSRGBToLinearGammaColorFilter" /* SRGBToLinearGammaColorFilter */ || type === "skLinearToSRGBGammaColorFilter" /* LinearToSRGBGammaColorFilter */;
  };
  var isPathEffect = (type) => {
    "worklet";
    return type === "skDiscretePathEffect" /* DiscretePathEffect */ || type === "skDashPathEffect" /* DashPathEffect */ || type === "skPath1DPathEffect" /* Path1DPathEffect */ || type === "skPath2DPathEffect" /* Path2DPathEffect */ || type === "skCornerPathEffect" /* CornerPathEffect */ || type === "skSumPathEffect" /* SumPathEffect */ || type === "skLine2DPathEffect" /* Line2DPathEffect */;
  };
  var isImageFilter = (type) => {
    "worklet";
    return type === "skImageFilter" /* ImageFilter */ || type === "skOffsetImageFilter" /* OffsetImageFilter */ || type === "skDisplacementMapImageFilter" /* DisplacementMapImageFilter */ || type === "skBlurImageFilter" /* BlurImageFilter */ || type === "skDropShadowImageFilter" /* DropShadowImageFilter */ || type === "skMorphologyImageFilter" /* MorphologyImageFilter */ || type === "skBlendImageFilter" /* BlendImageFilter */ || type === "skRuntimeShaderImageFilter" /* RuntimeShaderImageFilter */;
  };
  var isShader = (type) => {
    "worklet";
    return type === "skShader" /* Shader */ || type === "skImageShader" /* ImageShader */ || type === "skColorShader" /* ColorShader */ || type === "skTurbulence" /* Turbulence */ || type === "skFractalNoise" /* FractalNoise */ || type === "skLinearGradient" /* LinearGradient */ || type === "skRadialGradient" /* RadialGradient */ || type === "skSweepGradient" /* SweepGradient */ || type === "skTwoPointConicalGradient" /* TwoPointConicalGradient */;
  };

  // package/src/sksg/Recorder/Core.ts
  var materializeCommand = (command) => {
    "worklet";
    const newProps = { ...command.props };
    if (command.animatedProps) {
      for (const key in command.animatedProps) {
        const entry = command.animatedProps[key];
        if (isSharedValueSelector(entry)) {
          const group = entry.__sv.value;
          newProps[key] = group && typeof group === "object" ? group[entry.__key] : void 0;
        } else {
          newProps[key] = entry.value;
        }
      }
    }
    return { ...command, props: newProps };
  };
  var isCommand = (command, type) => {
    "worklet";
    return command.type === type;
  };
  var isGroup = (command) => {
    "worklet";
    return command.type === 0 /* Group */;
  };
  var isDrawCommand = (command, type) => {
    "worklet";
    return command.type === type;
  };

  // package/src/sksg/Recorder/Recorder.ts
  var Recorder = class {
    commands = [];
    cursors = [];
    animationValues = /* @__PURE__ */ new Set();
    constructor() {
      this.cursors.push(this.commands);
    }
    getRecording() {
      return {
        commands: this.commands,
        paintPool: [],
        animationValues: this.animationValues
      };
    }
    processProps(props) {
      const animatedProps = {};
      let hasAnimatedProps = false;
      for (const key in props) {
        const prop = props[key];
        if (isSharedValue(prop)) {
          this.animationValues.add(prop);
          animatedProps[key] = prop;
          hasAnimatedProps = true;
        } else if (isSharedValueSelector(prop)) {
          this.animationValues.add(prop.__sv);
          animatedProps[key] = prop;
          hasAnimatedProps = true;
        }
      }
      return {
        props,
        animatedProps: hasAnimatedProps ? animatedProps : void 0
      };
    }
    add(command) {
      if (command.props) {
        const { animatedProps } = this.processProps(
          command.props
        );
        if (animatedProps) {
          command.animatedProps = animatedProps;
        }
      }
      this.cursors[this.cursors.length - 1].push(command);
    }
    saveGroup(props) {
      const children = [];
      const group = { type: 0 /* Group */, children };
      if (props) {
        group.props = props;
      }
      this.add(group);
      this.cursors.push(children);
    }
    restoreGroup() {
      this.cursors.pop();
    }
    savePaint(props, standalone) {
      this.add({ type: 1 /* SavePaint */, props, standalone });
    }
    restorePaint() {
      this.add({ type: 2 /* RestorePaint */ });
    }
    restorePaintDeclaration() {
      this.add({ type: 16 /* RestorePaintDeclaration */ });
    }
    materializePaint() {
      this.add({ type: 13 /* MaterializePaint */ });
    }
    pushPathEffect(pathEffectType, props) {
      if (!isPathEffect(pathEffectType)) {
        throw new Error("Invalid color filter type: " + pathEffectType);
      }
      this.add({
        type: 8 /* PushPathEffect */,
        pathEffectType,
        props
      });
    }
    pushImageFilter(imageFilterType, props) {
      if (!isImageFilter(imageFilterType)) {
        throw new Error("Invalid color filter type: " + imageFilterType);
      }
      this.add({
        type: 7 /* PushImageFilter */,
        imageFilterType,
        props
      });
    }
    pushColorFilter(colorFilterType, props) {
      if (!isColorFilter(colorFilterType)) {
        throw new Error("Invalid color filter type: " + colorFilterType);
      }
      this.add({
        type: 5 /* PushColorFilter */,
        colorFilterType,
        props
      });
    }
    pushShader(shaderType, props, children) {
      if (!isShader(shaderType) && !(shaderType === "skBlend" /* Blend */)) {
        throw new Error("Invalid color filter type: " + shaderType);
      }
      this.add({ type: 9 /* PushShader */, shaderType, props, children });
    }
    pushBlurMaskFilter(props) {
      this.add({ type: 6 /* PushBlurMaskFilter */, props });
    }
    composePathEffect() {
      this.add({ type: 12 /* ComposePathEffect */ });
    }
    composeColorFilter() {
      this.add({ type: 10 /* ComposeColorFilter */ });
    }
    composeImageFilter() {
      this.add({ type: 11 /* ComposeImageFilter */ });
    }
    saveCTM(props) {
      this.add({ type: 3 /* SaveCTM */, props });
    }
    restoreCTM() {
      this.add({ type: 4 /* RestoreCTM */ });
    }
    drawPaint() {
      this.add({ type: 20 /* DrawPaint */ });
    }
    saveLayer() {
      this.add({ type: 15 /* SaveLayer */ });
    }
    saveBackdropFilter() {
      this.add({ type: 14 /* SaveBackdropFilter */ });
    }
    drawBox(boxProps, shadows) {
      shadows.forEach((shadow) => {
        if (shadow.props) {
          if (shadow.props) {
            const { animatedProps } = this.processProps(
              shadow.props
            );
            if (animatedProps) {
              shadow.animatedProps = animatedProps;
            }
          }
        }
      });
      this.add({ type: 17 /* DrawBox */, props: boxProps, shadows });
    }
    drawImage(props) {
      this.add({ type: 18 /* DrawImage */, props });
    }
    drawCircle(props) {
      this.add({ type: 19 /* DrawCircle */, props });
    }
    drawPoints(props) {
      this.add({ type: 21 /* DrawPoints */, props });
    }
    drawPath(props) {
      this.add({ type: 22 /* DrawPath */, props });
    }
    drawRect(props) {
      this.add({ type: 23 /* DrawRect */, props });
    }
    drawRRect(props) {
      this.add({ type: 24 /* DrawRRect */, props });
    }
    drawOval(props) {
      this.add({ type: 25 /* DrawOval */, props });
    }
    drawLine(props) {
      this.add({ type: 26 /* DrawLine */, props });
    }
    drawPatch(props) {
      this.add({ type: 27 /* DrawPatch */, props });
    }
    drawVertices(props) {
      this.add({ type: 28 /* DrawVertices */, props });
    }
    drawDiffRect(props) {
      this.add({ type: 29 /* DrawDiffRect */, props });
    }
    drawText(props) {
      this.add({ type: 30 /* DrawText */, props });
    }
    drawTextPath(props) {
      this.add({ type: 31 /* DrawTextPath */, props });
    }
    drawTextBlob(props) {
      this.add({ type: 32 /* DrawTextBlob */, props });
    }
    drawGlyphs(props) {
      this.add({ type: 33 /* DrawGlyphs */, props });
    }
    drawPicture(props) {
      this.add({ type: 34 /* DrawPicture */, props });
    }
    drawImageSVG(props) {
      this.add({ type: 35 /* DrawImageSVG */, props });
    }
    drawParagraph(props) {
      this.add({ type: 36 /* DrawParagraph */, props });
    }
    drawAtlas(props) {
      this.add({ type: 37 /* DrawAtlas */, props });
    }
    drawSkottie(props) {
      this.add({ type: 38 /* DrawSkottie */, props });
    }
  };

  // package/src/sksg/Recorder/FrameScope.ts
  var isDisposable = (value) => {
    "worklet";
    return value !== null && typeof value === "object" && typeof value.dispose === "function";
  };
  var createFrameScope = (Skia) => {
    "worklet";
    const disposables = [];
    const track = (value) => {
      if (isDisposable(value)) {
        disposables.push(value);
      }
      return value;
    };
    const wrap = (obj) => {
      const cache = /* @__PURE__ */ new Map();
      return new Proxy(obj, {
        get(target, prop) {
          if (cache.has(prop)) {
            return cache.get(prop);
          }
          const value = target[prop];
          let wrapped = value;
          if (typeof value === "function") {
            wrapped = (...args) => track(value.apply(target, args));
          } else if (value !== null && typeof value === "object") {
            wrapped = wrap(value);
          }
          cache.set(prop, wrapped);
          return wrapped;
        }
      });
    };
    const dispose = () => {
      for (let i = 0; i < disposables.length; i++) {
        disposables[i].dispose();
      }
      disposables.length = 0;
    };
    return { Skia: wrap(Skia), track, dispose };
  };

  // package/src/sksg/Recorder/DrawingContext.ts
  var createDrawingContext = (Skia, paintPool, canvas) => {
    "worklet";
    const { Skia: frameSkia, track, dispose } = createFrameScope(Skia);
    const paints = [];
    const colorFilters = [];
    const shaders = [];
    const imageFilters = [];
    const pathEffects = [];
    const paintDeclarations = [];
    const opacities = [];
    let nextPaintIndex = 1;
    if (paintPool.length === 0) {
      paintPool.push(Skia.Paint());
    } else {
      paintPool[0].reset();
      paintPool[0].setAntiAlias(true);
    }
    paints.push(paintPool[0]);
    opacities.push(1);
    const savePaint = () => {
      if (nextPaintIndex >= paintPool.length) {
        paintPool.push(Skia.Paint());
      }
      const nextPaint = paintPool[nextPaintIndex];
      nextPaint.assign(getCurrentPaint());
      paints.push(nextPaint);
      opacities.push(opacities[opacities.length - 1]);
      nextPaintIndex++;
    };
    const pushPaint = (paint) => {
      paints.push(track(paint.copy()));
      opacities.push(opacities[opacities.length - 1]);
    };
    const getOpacity = () => {
      return opacities[opacities.length - 1];
    };
    const setOpacity = (newOpacity) => {
      opacities[opacities.length - 1] = Math.max(0, Math.min(1, newOpacity));
    };
    const saveBackdropFilter = () => {
      let imageFilter = null;
      const imgf = imageFilters.pop();
      if (imgf) {
        imageFilter = imgf;
      } else {
        const cf = colorFilters.pop();
        if (cf) {
          imageFilter = frameSkia.ImageFilter.MakeColorFilter(cf, null);
        }
      }
      canvas.saveLayer(void 0, null, imageFilter);
      canvas.restore();
    };
    const getCurrentPaint = () => {
      return paints[paints.length - 1];
    };
    const restorePaint = () => {
      opacities.pop();
      return paints.pop();
    };
    const materializePaint = () => {
      if (colorFilters.length > 0) {
        getCurrentPaint().setColorFilter(
          colorFilters.reduceRight(
            (inner, outer) => inner ? frameSkia.ColorFilter.MakeCompose(outer, inner) : outer
          )
        );
      }
      if (shaders.length > 0) {
        getCurrentPaint().setShader(shaders[shaders.length - 1]);
      }
      if (imageFilters.length > 0) {
        getCurrentPaint().setImageFilter(
          imageFilters.reduceRight(
            (inner, outer) => inner ? frameSkia.ImageFilter.MakeCompose(outer, inner) : outer
          )
        );
      }
      if (pathEffects.length > 0) {
        getCurrentPaint().setPathEffect(
          pathEffects.reduceRight(
            (inner, outer) => inner ? frameSkia.PathEffect.MakeCompose(outer, inner) : outer
          )
        );
      }
      colorFilters.length = 0;
      shaders.length = 0;
      imageFilters.length = 0;
      pathEffects.length = 0;
    };
    return {
      // Public fields
      Skia: frameSkia,
      canvas,
      track,
      dispose,
      paints,
      colorFilters,
      shaders,
      imageFilters,
      pathEffects,
      paintDeclarations,
      paintPool,
      // Public methods
      savePaint,
      pushPaint,
      saveBackdropFilter,
      get paint() {
        return paints[paints.length - 1];
      },
      // the "getter" for the current paint
      restorePaint,
      materializePaint,
      getOpacity,
      setOpacity
    };
  };

  // package/src/dom/nodes/datatypes/Enum.ts
  var enumKey = (k) => {
    "worklet";
    return k.charAt(0).toUpperCase() + k.slice(1);
  };

  // package/src/dom/nodes/datatypes/Path.ts
  var processPath = (Skia, rawPath) => {
    "worklet";
    const path = typeof rawPath === "string" ? Skia.Path.MakeFromSVGString(rawPath) : rawPath;
    if (!path) {
      throw new Error("Invalid path: " + rawPath);
    }
    return path;
  };
  var isPathDef = (def) => {
    "worklet";
    return typeof def === "string" || isPath(def);
  };

  // package/src/dom/nodes/datatypes/Fitting.ts
  var size = (width = 0, height = 0) => {
    "worklet";
    return { width, height };
  };
  var rect2rect = (src, dst) => {
    "worklet";
    const scaleX = dst.width / src.width;
    const scaleY = dst.height / src.height;
    const translateX = dst.x - src.x * scaleX;
    const translateY = dst.y - src.y * scaleY;
    return [{ translateX }, { translateY }, { scaleX }, { scaleY }];
  };
  var inscribe = ({ width, height }, rect) => {
    "worklet";
    const halfWidthDelta = (rect.width - width) / 2;
    const halfHeightDelta = (rect.height - height) / 2;
    return {
      x: rect.x + halfWidthDelta,
      y: rect.y + halfHeightDelta,
      width,
      height
    };
  };
  var applyBoxFit = (fit, input, output) => {
    "worklet";
    let src = size(), dst = size();
    if (input.height <= 0 || input.width <= 0 || output.height <= 0 || output.width <= 0) {
      return { src, dst };
    }
    switch (fit) {
      case "fill":
        src = input;
        dst = output;
        break;
      case "contain":
        src = input;
        if (output.width / output.height > src.width / src.height) {
          dst = size(src.width * output.height / src.height, output.height);
        } else {
          dst = size(output.width, src.height * output.width / src.width);
        }
        break;
      case "cover":
        if (output.width / output.height > input.width / input.height) {
          src = size(input.width, input.width * output.height / output.width);
        } else {
          src = size(input.height * output.width / output.height, input.height);
        }
        dst = output;
        break;
      case "fitWidth":
        src = size(input.width, input.width * output.height / output.width);
        dst = size(output.width, src.height * output.width / src.width);
        break;
      case "fitHeight":
        src = size(input.height * output.width / output.height, input.height);
        dst = size(src.width * output.height / src.height, output.height);
        break;
      case "none":
        src = size(
          Math.min(input.width, output.width),
          Math.min(input.height, output.height)
        );
        dst = src;
        break;
      case "scaleDown":
        src = input;
        dst = input;
        const aspectRatio = input.width / input.height;
        if (dst.height > output.height) {
          dst = size(output.height * aspectRatio, output.height);
        }
        if (dst.width > output.width) {
          dst = size(output.width, output.width / aspectRatio);
        }
        break;
      default:
        exhaustiveCheck2(fit);
    }
    return { src, dst };
  };
  var fitRects = (fit, rect, { x, y, width, height }) => {
    "worklet";
    const sizes = applyBoxFit(
      fit,
      { width: rect.width, height: rect.height },
      { width, height }
    );
    const src = inscribe(sizes.src, rect);
    const dst = inscribe(sizes.dst, {
      x,
      y,
      width,
      height
    });
    return { src, dst };
  };

  // package/src/dom/nodes/datatypes/Radius.ts
  var processRadius = (Skia, radius) => {
    "worklet";
    if (typeof radius === "number") {
      return Skia.Point(radius, radius);
    }
    return radius;
  };

  // package/src/dom/nodes/datatypes/Rect.ts
  var isRRectCtor = (def) => {
    "worklet";
    return def.rect === void 0;
  };
  var isRectCtor = (def) => {
    "worklet";
    return def.rect === void 0;
  };
  var processRect = (Skia, def) => {
    "worklet";
    if (isRectCtor(def)) {
      return Skia.XYWHRect(def.x ?? 0, def.y ?? 0, def.width, def.height);
    } else {
      return def.rect;
    }
  };
  var processRRect = (Skia, def) => {
    "worklet";
    if (isRRectCtor(def)) {
      const r = processRadius(Skia, def.r ?? 0);
      return Skia.RRectXY(
        Skia.XYWHRect(def.x ?? 0, def.y ?? 0, def.width, def.height),
        r.x,
        r.y
      );
    } else {
      return def.rect;
    }
  };
  var inflate = (Skia, box, dx, dy, tx = 0, ty = 0) => {
    "worklet";
    return Skia.RRectXY(
      Skia.XYWHRect(
        box.rect.x - dx + tx,
        box.rect.y - dy + ty,
        box.rect.width + 2 * dx,
        box.rect.height + 2 * dy
      ),
      box.rx + dx,
      box.ry + dy
    );
  };
  var deflate = (Skia, box, dx, dy, tx = 0, ty = 0) => {
    "worklet";
    return inflate(Skia, box, -dx, -dy, tx, ty);
  };

  // package/src/dom/nodes/datatypes/Circle.ts
  var isCircleScalarDef = (def) => {
    "worklet";
    return def.cx !== void 0;
  };
  var processCircle = (def) => {
    "worklet";
    if (isCircleScalarDef(def)) {
      return { c: { x: def.cx, y: def.cy }, r: def.r };
    }
    return { ...def, c: def.c ?? { x: 0, y: 0 } };
  };

  // package/src/dom/nodes/datatypes/Transform.ts
  var processTransformProps = (m3, props) => {
    "worklet";
    const { transform, origin, matrix } = props;
    if (matrix) {
      if (origin) {
        m3.translate(origin.x, origin.y);
        m3.concat(matrix);
        m3.translate(-origin.x, -origin.y);
      } else {
        m3.concat(matrix);
      }
    } else if (transform) {
      if (origin) {
        m3.translate(origin.x, origin.y);
      }
      processTransform(m3, transform);
      if (origin) {
        m3.translate(-origin.x, -origin.y);
      }
    }
  };
  var processTransformProps2 = (Skia, props) => {
    "worklet";
    const { transform, origin, matrix } = props;
    if (matrix) {
      const m3 = Skia.Matrix();
      if (origin) {
        m3.translate(origin.x, origin.y);
        m3.concat(matrix);
        m3.translate(-origin.x, -origin.y);
      } else {
        m3.concat(matrix);
      }
      return m3;
    } else if (transform) {
      const m3 = Skia.Matrix();
      if (origin) {
        m3.translate(origin.x, origin.y);
      }
      processTransform(m3, transform);
      if (origin) {
        m3.translate(-origin.x, -origin.y);
      }
      return m3;
    }
    return null;
  };

  // package/src/dom/nodes/datatypes/Gradient.ts
  var processColor = (Skia, color) => {
    "worklet";
    if (typeof color === "string" || typeof color === "number") {
      return Skia.Color(color);
    } else if (Array.isArray(color) || color instanceof Float32Array) {
      return color instanceof Float32Array ? color : new Float32Array(color);
    } else {
      throw new Error(
        `Invalid color type: ${typeof color}. Expected number, string, or array.`
      );
    }
  };
  var processGradientProps = (Skia, { colors, positions, mode, flags, ...transform }) => {
    "worklet";
    const localMatrix = Skia.Matrix();
    processTransformProps(localMatrix, transform);
    return {
      colors: colors.map((color) => processColor(Skia, color)),
      positions: positions ?? null,
      mode: TileMode[enumKey(mode ?? "clamp")],
      flags,
      localMatrix
    };
  };
  var getRect = (Skia, props) => {
    "worklet";
    const { x, y, width, height } = props;
    if (props.rect) {
      return props.rect;
    } else if (width !== void 0 && height !== void 0) {
      return Skia.XYWHRect(x ?? 0, y ?? 0, width, height);
    } else {
      return void 0;
    }
  };

  // package/src/renderer/processors/math/Math.ts
  var clamp = (value, lowerBound, upperBound) => {
    "worklet";
    return Math.min(Math.max(lowerBound, value), upperBound);
  };
  var saturate = (value) => {
    "worklet";
    return clamp(value, 0, 1);
  };

  // package/src/sksg/Recorder/commands/Drawing.ts
  var drawLine = (ctx, props) => {
    "worklet";
    const { p1, p2 } = props;
    ctx.canvas.drawLine(p1.x, p1.y, p2.x, p2.y, ctx.paint);
  };
  var drawOval = (ctx, props) => {
    "worklet";
    const rect = processRect(ctx.Skia, props);
    ctx.canvas.drawOval(rect, ctx.paint);
  };
  var drawImage = (ctx, props) => {
    "worklet";
    const { image, sampling } = props;
    if (image) {
      const fit = props.fit ?? "contain";
      const rect = processRect(ctx.Skia, props);
      const { src, dst } = fitRects(
        fit,
        {
          x: 0,
          y: 0,
          width: image.width(),
          height: image.height()
        },
        rect
      );
      if (sampling && isCubicSampling(sampling)) {
        ctx.canvas.drawImageRectCubic(
          image,
          src,
          dst,
          sampling.B,
          sampling.C,
          ctx.paint
        );
      } else {
        ctx.canvas.drawImageRectOptions(
          image,
          src,
          dst,
          sampling?.filter ?? 1 /* Linear */,
          sampling?.mipmap ?? 0 /* None */,
          ctx.paint
        );
      }
    }
  };
  var drawPoints = (ctx, props) => {
    "worklet";
    const { points, mode } = props;
    ctx.canvas.drawPoints(PointMode[enumKey(mode)], points, ctx.paint);
  };
  var drawVertices = (ctx, props) => {
    "worklet";
    const { mode, textures, colors, indices, blendMode } = props;
    const vertexMode = mode ? VertexMode[enumKey(mode)] : 0 /* Triangles */;
    const vertices = ctx.Skia.MakeVertices(
      vertexMode,
      props.vertices,
      textures,
      colors ? colors.map((c) => processColor(ctx.Skia, c)) : void 0,
      indices
    );
    const defaultBlendMode = colors ? 4 /* DstOver */ : 3 /* SrcOver */;
    const blend = blendMode ? BlendMode[enumKey(blendMode)] : defaultBlendMode;
    ctx.canvas.drawVertices(vertices, blend, ctx.paint);
  };
  var drawDiffRect = (ctx, props) => {
    "worklet";
    const { outer, inner } = props;
    ctx.canvas.drawDRRect(outer, inner, ctx.paint);
  };
  var drawTextPath = (ctx, props) => {
    "worklet";
    const path = processPath(ctx.Skia, props.path);
    const { font, initialOffset } = props;
    if (font) {
      let { text } = props;
      const ids = font.getGlyphIDs(text);
      const widths = font.getGlyphWidths(ids);
      const rsx = [];
      const meas = ctx.Skia.ContourMeasureIter(path, false, 1);
      let cont = ctx.track(meas.next());
      let dist = initialOffset;
      for (let i = 0; i < text.length && cont; i++) {
        const width = widths[i];
        dist += width / 2;
        if (dist > cont.length()) {
          cont = ctx.track(meas.next());
          if (!cont) {
            text = text.substring(0, i);
            break;
          }
          dist = width / 2;
        }
        const [p, t] = cont.getPosTan(dist);
        const adjustedX = p.x - width / 2 * t.x;
        const adjustedY = p.y - width / 2 * t.y;
        rsx.push(ctx.Skia.RSXform(t.x, t.y, adjustedX, adjustedY));
        dist += width / 2;
      }
      const derived = ctx.Skia.TextBlob.MakeFromRSXform(text, rsx, font);
      ctx.canvas.drawTextBlob(derived, 0, 0, ctx.paint);
    }
  };
  var drawText = (ctx, props) => {
    "worklet";
    const { text, x, y, font } = props;
    if (font != null) {
      ctx.canvas.drawText(text, x, y, ctx.paint, font);
    }
  };
  var drawPatch = (ctx, props) => {
    "worklet";
    const { texture, blendMode, patch } = props;
    const defaultBlendMode = props.colors ? 4 /* DstOver */ : 3 /* SrcOver */;
    const mode = blendMode ? BlendMode[enumKey(blendMode)] : defaultBlendMode;
    const points = [
      patch[0].pos,
      patch[0].c2,
      patch[1].c1,
      patch[1].pos,
      patch[1].c2,
      patch[2].c1,
      patch[2].pos,
      patch[2].c2,
      patch[3].c1,
      patch[3].pos,
      patch[3].c2,
      patch[0].c1
    ];
    const colors = props.colors ? props.colors.map((c) => processColor(ctx.Skia, c)) : void 0;
    ctx.canvas.drawPatch(points, colors, texture, mode, ctx.paint);
  };
  var drawPath = (ctx, props) => {
    "worklet";
    const {
      start: trimStart,
      end: trimEnd,
      fillType,
      stroke,
      ...pathProps
    } = props;
    const start = Math.fround(saturate(trimStart));
    const end = Math.fround(saturate(trimEnd));
    const hasStartOffset = start !== 0;
    const hasEndOffset = end !== 1;
    const hasStrokeOptions = stroke !== void 0;
    const hasFillType = !!fillType;
    let path = processPath(ctx.Skia, pathProps.path);
    if (hasStartOffset || hasEndOffset) {
      const trimmed = ctx.Skia.Path.Trim(path, start, end, false);
      if (trimmed) {
        path = trimmed;
      }
    }
    if (hasFillType) {
      const builder = ctx.Skia.PathBuilder.MakeFromPath(path);
      builder.setFillType(FillType[enumKey(fillType)]);
      path = ctx.track(builder.build());
    }
    if (hasStrokeOptions) {
      const stroked = ctx.Skia.Path.Stroke(path, stroke);
      if (stroked) {
        path = stroked;
      }
    }
    ctx.canvas.drawPath(path, ctx.paint);
  };
  var drawRect = (ctx, props) => {
    "worklet";
    const derived = processRect(ctx.Skia, props);
    ctx.canvas.drawRect(derived, ctx.paint);
  };
  var drawRRect = (ctx, props) => {
    "worklet";
    const derived = processRRect(ctx.Skia, props);
    ctx.canvas.drawRRect(derived, ctx.paint);
  };
  var drawTextBlob = (ctx, props) => {
    "worklet";
    const { blob, x, y } = props;
    ctx.canvas.drawTextBlob(blob, x, y, ctx.paint);
  };
  var drawGlyphs = (ctx, props) => {
    "worklet";
    const derived = props.glyphs.reduce(
      (acc, glyph) => {
        const { id, pos } = glyph;
        acc.glyphs.push(id);
        acc.positions.push(pos);
        return acc;
      },
      { glyphs: [], positions: [] }
    );
    const { glyphs, positions } = derived;
    const { x, y, font } = props;
    if (font) {
      ctx.canvas.drawGlyphs(glyphs, positions, x, y, font, ctx.paint);
    }
  };
  var drawImageSVG = (ctx, props) => {
    "worklet";
    const { canvas } = ctx;
    const { svg } = props;
    const { x, y, width, height } = props.rect ? props.rect : { x: props.x, y: props.y, width: props.width, height: props.height };
    if (svg === null) {
      return;
    }
    canvas.save();
    if (x !== void 0 && y !== void 0) {
      canvas.translate(x, y);
    }
    canvas.drawSvg(svg, width, height);
    canvas.restore();
  };
  var drawParagraph = (ctx, props) => {
    "worklet";
    const { paragraph, x, y, width } = props;
    if (paragraph) {
      paragraph.layout(width);
      paragraph.paint(ctx.canvas, x, y);
    }
  };
  var drawPicture = (ctx, props) => {
    "worklet";
    const { picture } = props;
    ctx.canvas.drawPicture(picture);
  };
  var drawAtlas = (ctx, props) => {
    "worklet";
    const { image, sprites, transforms, colors, colorBlendMode, sampling } = props;
    const blend = colorBlendMode ? BlendMode[enumKey(colorBlendMode)] : void 0;
    if (image) {
      ctx.canvas.drawAtlas(
        image,
        sprites,
        transforms,
        ctx.paint,
        blend,
        colors,
        sampling
      );
    }
  };
  var drawCircle = (ctx, props) => {
    "worklet";
    const { c } = processCircle(props);
    const { r } = props;
    ctx.canvas.drawCircle(c.x, c.y, r, ctx.paint);
  };
  var drawSkottie = (ctx, props) => {
    "worklet";
    const { animation, frame } = props;
    if (animation) {
      props.animation.seekFrame(frame);
      props.animation.render(ctx.canvas);
    }
  };

  // package/src/sksg/Recorder/commands/Box.ts
  var isBoxCommand = (command) => {
    "worklet";
    return command.type === 17 /* DrawBox */;
  };
  var drawBox = (ctx, command) => {
    "worklet";
    const shadows = command.shadows.map((shadow) => {
      return materializeCommand(shadow).props;
    });
    const { paint, Skia, canvas } = ctx;
    const { box: defaultBox } = command.props;
    const opacity = paint.getAlphaf();
    const box = isRRect(defaultBox) ? defaultBox : Skia.RRectXY(defaultBox, 0, 0);
    shadows.filter((shadow) => !shadow.inner).map((shadow) => {
      const { color = "black", blur, spread = 0, dx = 0, dy = 0 } = shadow;
      const lPaint = Skia.Paint();
      lPaint.setColor(processColor(Skia, color));
      lPaint.setAlphaf(lPaint.getAlphaf() * opacity);
      lPaint.setMaskFilter(
        Skia.MaskFilter.MakeBlur(0 /* Normal */, blur, true)
      );
      canvas.drawRRect(inflate(Skia, box, spread, spread, dx, dy), lPaint);
    });
    canvas.drawRRect(box, paint);
    shadows.filter((shadow) => shadow.inner).map((shadow) => {
      const { color = "black", blur, spread = 0, dx = 0, dy = 0 } = shadow;
      const delta = Skia.Point(10 + Math.abs(dx), 10 + Math.abs(dy));
      canvas.save();
      canvas.clipRRect(box, 1 /* Intersect */, false);
      const lPaint = Skia.Paint();
      lPaint.setColor(Skia.Color(color));
      lPaint.setAlphaf(lPaint.getAlphaf() * opacity);
      lPaint.setMaskFilter(
        Skia.MaskFilter.MakeBlur(0 /* Normal */, blur, true)
      );
      const inner = deflate(Skia, box, spread, spread, dx, dy);
      const outer = inflate(Skia, box, delta.x, delta.y);
      canvas.drawDRRect(outer, inner, lPaint);
      canvas.restore();
    });
  };

  // package/src/sksg/Recorder/commands/ColorFilters.ts
  var isPushColorFilter = (command) => {
    "worklet";
    return command.type === 5 /* PushColorFilter */;
  };
  var isColorFilter2 = (command, type) => {
    "worklet";
    return command.colorFilterType === type;
  };
  var composeColorFilters = (ctx) => {
    "worklet";
    if (ctx.colorFilters.length > 1) {
      const outer = ctx.colorFilters.pop();
      const inner = ctx.colorFilters.pop();
      ctx.colorFilters.push(ctx.Skia.ColorFilter.MakeCompose(outer, inner));
    }
  };
  var pushColorFilter = (ctx, command) => {
    "worklet";
    let cf;
    if (isColorFilter2(command, "skBlendColorFilter" /* BlendColorFilter */)) {
      const { props } = command;
      const { mode } = props;
      const color = processColor(ctx.Skia, props.color);
      cf = ctx.Skia.ColorFilter.MakeBlend(color, BlendMode[enumKey(mode)]);
    } else if (isColorFilter2(command, "skMatrixColorFilter" /* MatrixColorFilter */)) {
      const { matrix } = command.props;
      cf = ctx.Skia.ColorFilter.MakeMatrix(matrix);
    } else if (isColorFilter2(command, "skLerpColorFilter" /* LerpColorFilter */)) {
      const { props } = command;
      const { t } = props;
      const second = ctx.colorFilters.pop();
      const first = ctx.colorFilters.pop();
      if (!first || !second) {
        throw new Error("LerpColorFilter requires two color filters");
      }
      cf = ctx.Skia.ColorFilter.MakeLerp(t, first, second);
    } else if (isColorFilter2(command, "skLumaColorFilter" /* LumaColorFilter */)) {
      cf = ctx.Skia.ColorFilter.MakeLumaColorFilter();
    } else if (isColorFilter2(command, "skLinearToSRGBGammaColorFilter" /* LinearToSRGBGammaColorFilter */)) {
      cf = ctx.Skia.ColorFilter.MakeLinearToSRGBGamma();
    } else if (isColorFilter2(command, "skSRGBToLinearGammaColorFilter" /* SRGBToLinearGammaColorFilter */)) {
      cf = ctx.Skia.ColorFilter.MakeSRGBToLinearGamma();
    }
    if (!cf) {
      throw new Error(`Unknown color filter type: ${command.colorFilterType}`);
    }
    ctx.colorFilters.push(cf);
  };

  // package/src/sksg/Recorder/commands/CTM.ts
  var computeClip = (Skia, clip) => {
    "worklet";
    if (clip) {
      if (isPathDef(clip)) {
        return { clipPath: processPath(Skia, clip) };
      } else if (isRRect(clip)) {
        return { clipRRect: clip };
      } else {
        return { clipRect: clip };
      }
    }
    return void 0;
  };
  var saveCTM = (ctx, props) => {
    "worklet";
    const { canvas, Skia } = ctx;
    const {
      clip: rawClip,
      invertClip,
      matrix,
      transform,
      origin,
      layer
    } = props;
    const hasTransform = matrix !== void 0 || transform !== void 0;
    const clip = computeClip(Skia, rawClip);
    const hasClip = clip !== void 0;
    const op = invertClip ? 0 /* Difference */ : 1 /* Intersect */;
    const m3 = processTransformProps2(Skia, { matrix, transform, origin });
    const shouldSave = hasTransform || hasClip || !!layer;
    if (shouldSave) {
      if (layer) {
        if (typeof layer === "boolean") {
          canvas.saveLayer();
        } else {
          canvas.saveLayer(layer);
        }
      } else {
        canvas.save();
      }
    }
    if (m3) {
      canvas.concat(m3);
    }
    if (clip) {
      if ("clipRect" in clip) {
        canvas.clipRect(clip.clipRect, op, true);
      } else if ("clipRRect" in clip) {
        canvas.clipRRect(clip.clipRRect, op, true);
      } else {
        canvas.clipPath(clip.clipPath, op, true);
      }
    }
  };

  // package/src/sksg/Recorder/commands/ImageFilters.ts
  var MorphologyOperator = /* @__PURE__ */ ((MorphologyOperator2) => {
    MorphologyOperator2[MorphologyOperator2["Erode"] = 0] = "Erode";
    MorphologyOperator2[MorphologyOperator2["Dilate"] = 1] = "Dilate";
    return MorphologyOperator2;
  })(MorphologyOperator || {});
  var Black = Float32Array.of(0, 0, 0, 1);
  var AlphaSaturate = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    255,
    0
  ];
  var MakeInnerShadow = (Skia, shadowOnly, dx, dy, sigmaX, sigmaY, color, input) => {
    "worklet";
    const sourceGraphic = Skia.ImageFilter.MakeColorFilter(
      Skia.ColorFilter.MakeBlend(Black, 2 /* Dst */),
      null
    );
    const sourceAlpha = Skia.ImageFilter.MakeColorFilter(
      Skia.ColorFilter.MakeBlend(Black, 5 /* SrcIn */),
      null
    );
    const coverage = Skia.ImageFilter.MakeColorFilter(
      Skia.ColorFilter.MakeMatrix(AlphaSaturate),
      null
    );
    const f1 = Skia.ImageFilter.MakeColorFilter(
      Skia.ColorFilter.MakeBlend(color, 7 /* SrcOut */),
      coverage
    );
    const f2 = Skia.ImageFilter.MakeOffset(dx, dy, f1);
    const f3 = Skia.ImageFilter.MakeBlur(sigmaX, sigmaY, 3 /* Decal */, f2);
    const f4 = Skia.ImageFilter.MakeBlend(5 /* SrcIn */, sourceAlpha, f3);
    if (shadowOnly) {
      return f4;
    }
    return Skia.ImageFilter.MakeCompose(
      input,
      Skia.ImageFilter.MakeBlend(3 /* SrcOver */, sourceGraphic, f4)
    );
  };
  var declareBlurImageFilter = (ctx, props) => {
    "worklet";
    const { mode, blur } = props;
    const sigma = processRadius(ctx.Skia, blur);
    const imgf = ctx.Skia.ImageFilter.MakeBlur(
      sigma.x,
      sigma.y,
      TileMode[enumKey(mode)],
      null
    );
    ctx.imageFilters.push(imgf);
  };
  var declareMorphologyImageFilter = (ctx, props) => {
    "worklet";
    const { operator } = props;
    const r = processRadius(ctx.Skia, props.radius);
    let imgf;
    if (MorphologyOperator[enumKey(operator)] === 0 /* Erode */) {
      imgf = ctx.Skia.ImageFilter.MakeErode(r.x, r.y, null);
    } else {
      imgf = ctx.Skia.ImageFilter.MakeDilate(r.x, r.y, null);
    }
    ctx.imageFilters.push(imgf);
  };
  var declareOffsetImageFilter = (ctx, props) => {
    "worklet";
    const { x, y } = props;
    const imgf = ctx.Skia.ImageFilter.MakeOffset(x, y, null);
    ctx.imageFilters.push(imgf);
  };
  var declareDropShadowImageFilter = (ctx, props) => {
    "worklet";
    const { dx, dy, blur, shadowOnly, color: cl, inner } = props;
    const color = processColor(ctx.Skia, cl);
    let factory;
    if (inner) {
      factory = MakeInnerShadow.bind(null, ctx.Skia, shadowOnly);
    } else {
      factory = shadowOnly ? ctx.Skia.ImageFilter.MakeDropShadowOnly.bind(ctx.Skia.ImageFilter) : ctx.Skia.ImageFilter.MakeDropShadow.bind(ctx.Skia.ImageFilter);
    }
    const imgf = factory(dx, dy, blur, blur, color, null);
    ctx.imageFilters.push(imgf);
  };
  var declareBlendImageFilter = (ctx, props) => {
    "worklet";
    const blend = BlendMode[enumKey(props.mode)];
    const imageFilters = ctx.imageFilters.splice(0, ctx.imageFilters.length);
    const composer = ctx.Skia.ImageFilter.MakeBlend.bind(
      ctx.Skia.ImageFilter,
      blend
    );
    ctx.imageFilters.push(composeDeclarations(imageFilters, composer));
  };
  var declareDisplacementMapImageFilter = (ctx, props) => {
    "worklet";
    const { channelX, channelY, scale: scale2 } = props;
    const shader = ctx.shaders.pop();
    if (!shader) {
      throw new Error("DisplacementMap expects a shader as child");
    }
    const map = ctx.Skia.ImageFilter.MakeShader(shader);
    const imgf = ctx.Skia.ImageFilter.MakeDisplacementMap(
      ColorChannel[enumKey(channelX)],
      ColorChannel[enumKey(channelY)],
      scale2,
      map,
      null
    );
    ctx.imageFilters.push(imgf);
  };
  var declareRuntimeShaderImageFilter = (ctx, props) => {
    "worklet";
    const { source, uniforms } = props;
    const rtb = ctx.Skia.RuntimeShaderBuilder(source);
    if (uniforms) {
      processUniforms(source, uniforms, rtb);
    }
    const imgf = ctx.Skia.ImageFilter.MakeRuntimeShader(rtb, null, null);
    ctx.imageFilters.push(imgf);
  };
  var declareImageFilter = (ctx, props) => {
    "worklet";
    const { filter } = props;
    ctx.imageFilters.push(filter);
  };
  var composeImageFilters = (ctx) => {
    "worklet";
    if (ctx.imageFilters.length > 1) {
      const outer = ctx.imageFilters.pop();
      const inner = ctx.imageFilters.pop();
      ctx.imageFilters.push(ctx.Skia.ImageFilter.MakeCompose(outer, inner));
    }
  };
  var setBlurMaskFilter = (ctx, props) => {
    "worklet";
    const { blur, style, respectCTM } = props;
    const mf = ctx.Skia.MaskFilter.MakeBlur(
      BlurStyle[enumKey(style)],
      blur,
      respectCTM
    );
    ctx.paint.setMaskFilter(mf);
  };
  var isPushImageFilter = (command) => {
    "worklet";
    return command.type === 7 /* PushImageFilter */;
  };
  var isImageFilter2 = (command, type) => {
    "worklet";
    return command.imageFilterType === type;
  };
  var pushImageFilter = (ctx, command) => {
    "worklet";
    if (isImageFilter2(command, "skImageFilter" /* ImageFilter */)) {
      declareImageFilter(ctx, command.props);
    } else if (isImageFilter2(command, "skBlurImageFilter" /* BlurImageFilter */)) {
      declareBlurImageFilter(ctx, command.props);
    } else if (isImageFilter2(command, "skMorphologyImageFilter" /* MorphologyImageFilter */)) {
      declareMorphologyImageFilter(ctx, command.props);
    } else if (isImageFilter2(command, "skBlendImageFilter" /* BlendImageFilter */)) {
      declareBlendImageFilter(ctx, command.props);
    } else if (isImageFilter2(command, "skDisplacementMapImageFilter" /* DisplacementMapImageFilter */)) {
      declareDisplacementMapImageFilter(ctx, command.props);
    } else if (isImageFilter2(command, "skDropShadowImageFilter" /* DropShadowImageFilter */)) {
      declareDropShadowImageFilter(ctx, command.props);
    } else if (isImageFilter2(command, "skOffsetImageFilter" /* OffsetImageFilter */)) {
      declareOffsetImageFilter(ctx, command.props);
    } else if (isImageFilter2(command, "skRuntimeShaderImageFilter" /* RuntimeShaderImageFilter */)) {
      declareRuntimeShaderImageFilter(ctx, command.props);
    } else {
      throw new Error("Invalid image filter type: " + command.imageFilterType);
    }
  };

  // package/src/sksg/Recorder/commands/Paint.ts
  var setPaintProperties = (Skia, ctx, {
    opacity,
    color,
    blendMode,
    strokeWidth,
    style,
    strokeJoin,
    strokeCap,
    strokeMiter,
    antiAlias,
    dither
  }, standalone) => {
    "worklet";
    const { paint } = ctx;
    if (opacity !== void 0) {
      if (standalone) {
        paint.setAlphaf(paint.getAlphaf() * opacity);
      } else {
        ctx.setOpacity(ctx.getOpacity() * opacity);
      }
    }
    if (color !== void 0) {
      paint.setShader(null);
      paint.setColor(processColor(Skia, color));
    }
    if (blendMode !== void 0) {
      paint.setBlendMode(BlendMode[enumKey(blendMode)]);
    }
    if (strokeWidth !== void 0) {
      paint.setStrokeWidth(strokeWidth);
    }
    if (style !== void 0) {
      paint.setStyle(PaintStyle[enumKey(style)]);
    }
    if (strokeJoin !== void 0) {
      paint.setStrokeJoin(StrokeJoin[enumKey(strokeJoin)]);
    }
    if (strokeCap !== void 0) {
      paint.setStrokeCap(StrokeCap[enumKey(strokeCap)]);
    }
    if (strokeMiter !== void 0) {
      paint.setStrokeMiter(strokeMiter);
    }
    if (antiAlias !== void 0) {
      paint.setAntiAlias(antiAlias);
    }
    if (dither !== void 0) {
      paint.setDither(dither);
    }
  };

  // package/src/sksg/Recorder/commands/PathEffects.ts
  var declareDiscretePathEffect = (ctx, props) => {
    "worklet";
    const { length, deviation, seed } = props;
    const pe = ctx.Skia.PathEffect.MakeDiscrete(length, deviation, seed);
    ctx.pathEffects.push(pe);
  };
  var declarePath2DPathEffect = (ctx, props) => {
    "worklet";
    const { matrix } = props;
    const path = processPath(ctx.Skia, props.path);
    const pe = ctx.Skia.PathEffect.MakePath2D(matrix, path);
    if (pe === null) {
      throw new Error("Path2DPathEffect: invalid path");
    }
    ctx.pathEffects.push(pe);
  };
  var declareDashPathEffect = (ctx, props) => {
    "worklet";
    const { intervals, phase } = props;
    const pe = ctx.Skia.PathEffect.MakeDash(intervals, phase);
    ctx.pathEffects.push(pe);
  };
  var declareCornerPathEffect = (ctx, props) => {
    "worklet";
    const { r } = props;
    const pe = ctx.Skia.PathEffect.MakeCorner(r);
    if (pe === null) {
      throw new Error("CornerPathEffect: couldn't create path effect");
    }
    ctx.pathEffects.push(pe);
  };
  var declareSumPathEffect = (ctx) => {
    "worklet";
    const pes = ctx.pathEffects.splice(0, ctx.pathEffects.length);
    const pe = composeDeclarations(
      pes,
      ctx.Skia.PathEffect.MakeSum.bind(ctx.Skia.PathEffect)
    );
    ctx.pathEffects.push(pe);
  };
  var declareLine2DPathEffect = (ctx, props) => {
    "worklet";
    const { width, matrix } = props;
    const pe = ctx.Skia.PathEffect.MakeLine2D(width, matrix);
    if (pe === null) {
      throw new Error("Line2DPathEffect: could not create path effect");
    }
    ctx.pathEffects.push(pe);
  };
  var declarePath1DPathEffect = (ctx, props) => {
    "worklet";
    const { advance, phase, style } = props;
    const path = processPath(ctx.Skia, props.path);
    const pe = ctx.Skia.PathEffect.MakePath1D(
      path,
      advance,
      phase,
      Path1DEffectStyle[enumKey(style)]
    );
    if (pe === null) {
      throw new Error("Path1DPathEffect: could not create path effect");
    }
    ctx.pathEffects.push(pe);
  };
  var isPushPathEffect = (command) => {
    "worklet";
    return command.type === 8 /* PushPathEffect */;
  };
  var isPathEffect2 = (command, type) => {
    "worklet";
    return command.pathEffectType === type;
  };
  var composePathEffects = (ctx) => {
    "worklet";
    if (ctx.pathEffects.length > 1) {
      const outer = ctx.pathEffects.pop();
      const inner = ctx.pathEffects.pop();
      ctx.pathEffects.push(ctx.Skia.PathEffect.MakeCompose(outer, inner));
    }
  };
  var pushPathEffect = (ctx, command) => {
    "worklet";
    if (isPathEffect2(command, "skDiscretePathEffect" /* DiscretePathEffect */)) {
      declareDiscretePathEffect(ctx, command.props);
    } else if (isPathEffect2(command, "skDashPathEffect" /* DashPathEffect */)) {
      declareDashPathEffect(ctx, command.props);
    } else if (isPathEffect2(command, "skPath1DPathEffect" /* Path1DPathEffect */)) {
      declarePath1DPathEffect(ctx, command.props);
    } else if (isPathEffect2(command, "skPath2DPathEffect" /* Path2DPathEffect */)) {
      declarePath2DPathEffect(ctx, command.props);
    } else if (isPathEffect2(command, "skCornerPathEffect" /* CornerPathEffect */)) {
      declareCornerPathEffect(ctx, command.props);
    } else if (isPathEffect2(command, "skSumPathEffect" /* SumPathEffect */)) {
      declareSumPathEffect(ctx);
    } else if (isPathEffect2(command, "skLine2DPathEffect" /* Line2DPathEffect */)) {
      declareLine2DPathEffect(ctx, command.props);
    } else {
      throw new Error("Invalid image filter type: " + command.imageFilterType);
    }
  };

  // package/src/sksg/Recorder/commands/Shaders.ts
  var declareShader = (ctx, props, children) => {
    "worklet";
    const { source, uniforms, ...transform } = props;
    const m3 = ctx.Skia.Matrix();
    processTransformProps(m3, transform);
    const shader = ctx.track(
      source.makeShaderWithChildren(
        processUniforms(source, uniforms),
        ctx.shaders.splice(0, children),
        m3
      )
    );
    ctx.shaders.push(shader);
  };
  var declareColorShader = (ctx, props) => {
    "worklet";
    const { color } = props;
    const shader = ctx.Skia.Shader.MakeColor(processColor(ctx.Skia, color));
    ctx.shaders.push(shader);
  };
  var declareFractalNoiseShader = (ctx, props) => {
    "worklet";
    const { freqX, freqY, octaves, seed, tileWidth, tileHeight } = props;
    const shader = ctx.Skia.Shader.MakeFractalNoise(
      freqX,
      freqY,
      octaves,
      seed,
      tileWidth,
      tileHeight
    );
    ctx.shaders.push(shader);
  };
  var declareTwoPointConicalGradientShader = (ctx, props) => {
    "worklet";
    const { startR, endR, start, end } = props;
    const { colors, positions, mode, localMatrix, flags } = processGradientProps(
      ctx.Skia,
      props
    );
    const shader = ctx.Skia.Shader.MakeTwoPointConicalGradient(
      start,
      startR,
      end,
      endR,
      colors,
      positions,
      mode,
      localMatrix,
      flags
    );
    ctx.shaders.push(shader);
  };
  var declareRadialGradientShader = (ctx, props) => {
    "worklet";
    const { c, r } = props;
    const { colors, positions, mode, localMatrix, flags } = processGradientProps(
      ctx.Skia,
      props
    );
    const shader = ctx.Skia.Shader.MakeRadialGradient(
      c,
      r,
      colors,
      positions,
      mode,
      localMatrix,
      flags
    );
    ctx.shaders.push(shader);
  };
  var declareSweepGradientShader = (ctx, props) => {
    "worklet";
    const { c, start, end } = props;
    const { colors, positions, mode, localMatrix, flags } = processGradientProps(
      ctx.Skia,
      props
    );
    const shader = ctx.Skia.Shader.MakeSweepGradient(
      c.x,
      c.y,
      colors,
      positions,
      mode,
      localMatrix,
      flags,
      start,
      end
    );
    ctx.shaders.push(shader);
  };
  var declareLinearGradientShader = (ctx, props) => {
    "worklet";
    const { start, end } = props;
    const { colors, positions, mode, localMatrix, flags } = processGradientProps(
      ctx.Skia,
      props
    );
    const shader = ctx.Skia.Shader.MakeLinearGradient(
      start,
      end,
      colors,
      positions ?? null,
      mode,
      localMatrix,
      flags
    );
    ctx.shaders.push(shader);
  };
  var declareTurbulenceShader = (ctx, props) => {
    "worklet";
    const { freqX, freqY, octaves, seed, tileWidth, tileHeight } = props;
    const shader = ctx.Skia.Shader.MakeTurbulence(
      freqX,
      freqY,
      octaves,
      seed,
      tileWidth,
      tileHeight
    );
    ctx.shaders.push(shader);
  };
  var declareImageShader = (ctx, props) => {
    "worklet";
    const { fit, image, tx, ty, sampling, ...imageShaderProps } = props;
    if (!image) {
      return;
    }
    const rct = getRect(ctx.Skia, imageShaderProps);
    const m3 = ctx.Skia.Matrix();
    if (rct) {
      const rects = fitRects(
        fit,
        { x: 0, y: 0, width: image.width(), height: image.height() },
        rct
      );
      const [x, y, sx, sy] = rect2rect(rects.src, rects.dst);
      m3.translate(x.translateX, y.translateY);
      m3.scale(sx.scaleX, sy.scaleY);
    }
    const lm = ctx.Skia.Matrix();
    lm.concat(m3);
    processTransformProps(lm, imageShaderProps);
    let shader;
    if (sampling && isCubicSampling(sampling)) {
      shader = ctx.track(
        image.makeShaderCubic(
          TileMode[enumKey(tx)],
          TileMode[enumKey(ty)],
          sampling.B,
          sampling.C,
          lm
        )
      );
    } else {
      shader = ctx.track(
        image.makeShaderOptions(
          TileMode[enumKey(tx)],
          TileMode[enumKey(ty)],
          sampling?.filter ?? 1 /* Linear */,
          sampling?.mipmap ?? 0 /* None */,
          lm
        )
      );
    }
    ctx.shaders.push(shader);
  };
  var declareBlend = (ctx, props) => {
    "worklet";
    const blend = BlendMode[enumKey(props.mode)];
    const shaders = ctx.shaders.splice(0, ctx.shaders.length);
    if (shaders.length > 0) {
      const composer = ctx.Skia.Shader.MakeBlend.bind(ctx.Skia.Shader, blend);
      ctx.shaders.push(composeDeclarations(shaders, composer));
    }
  };
  var isPushShader = (command) => {
    "worklet";
    return command.type === 9 /* PushShader */;
  };
  var isShader2 = (command, type) => {
    "worklet";
    return command.shaderType === type;
  };
  var pushShader = (ctx, command) => {
    "worklet";
    if (isShader2(command, "skShader" /* Shader */)) {
      declareShader(ctx, command.props, command.children);
    } else if (isShader2(command, "skImageShader" /* ImageShader */)) {
      declareImageShader(ctx, command.props);
    } else if (isShader2(command, "skColorShader" /* ColorShader */)) {
      declareColorShader(ctx, command.props);
    } else if (isShader2(command, "skTurbulence" /* Turbulence */)) {
      declareTurbulenceShader(ctx, command.props);
    } else if (isShader2(command, "skFractalNoise" /* FractalNoise */)) {
      declareFractalNoiseShader(ctx, command.props);
    } else if (isShader2(command, "skLinearGradient" /* LinearGradient */)) {
      declareLinearGradientShader(ctx, command.props);
    } else if (isShader2(command, "skRadialGradient" /* RadialGradient */)) {
      declareRadialGradientShader(ctx, command.props);
    } else if (isShader2(command, "skSweepGradient" /* SweepGradient */)) {
      declareSweepGradientShader(ctx, command.props);
    } else if (isShader2(command, "skTwoPointConicalGradient" /* TwoPointConicalGradient */)) {
      declareTwoPointConicalGradientShader(ctx, command.props);
    } else if (isShader2(command, "skBlend" /* Blend */)) {
      declareBlend(ctx, command.props);
    } else {
      throw new Error(`Unknown shader type: ${command.shaderType}`);
    }
  };

  // package/src/sksg/Recorder/Player.ts
  var getZIndex = (command) => {
    "worklet";
    const materialized = materializeCommand(command);
    const { zIndex } = materialized.props ?? {};
    if (typeof zIndex !== "number" || Number.isNaN(zIndex)) {
      return 0;
    }
    return zIndex;
  };
  var flushPendingGroups = (ctx, pendingGroups, playFn) => {
    "worklet";
    if (pendingGroups.length === 0) {
      return;
    }
    pendingGroups.sort(
      (a, b) => a.zIndex === b.zIndex ? a.order - b.order : a.zIndex - b.zIndex
    ).forEach(({ command }) => {
      playFn(ctx, command);
    });
    pendingGroups.length = 0;
  };
  var playGroup = (ctx, group, playFn) => {
    "worklet";
    const pending = [];
    group.children.forEach((child) => {
      if (isGroup(child)) {
        pending.push({
          command: child,
          zIndex: getZIndex(child),
          order: pending.length
        });
        return;
      }
      flushPendingGroups(ctx, pending, playFn);
      playFn(ctx, child);
    });
    flushPendingGroups(ctx, pending, playFn);
  };
  var play = (ctx, _command) => {
    if (isGroup(_command)) {
      playGroup(ctx, _command, play);
      return;
    }
    const command = materializeCommand(_command);
    if (isCommand(command, 14 /* SaveBackdropFilter */)) {
      ctx.saveBackdropFilter();
    } else if (isCommand(command, 15 /* SaveLayer */)) {
      ctx.materializePaint();
      const paint = ctx.paintDeclarations.pop();
      ctx.canvas.saveLayer(paint);
    } else if (isDrawCommand(command, 1 /* SavePaint */)) {
      if (command.props.paint) {
        ctx.pushPaint(command.props.paint);
      } else {
        const { standalone } = command;
        ctx.savePaint();
        if (standalone) {
          const freshPaint = ctx.Skia.Paint();
          ctx.paint.assign(freshPaint);
        }
        setPaintProperties(ctx.Skia, ctx, command.props, standalone);
      }
    } else if (isCommand(command, 2 /* RestorePaint */)) {
      ctx.restorePaint();
    } else if (isCommand(command, 10 /* ComposeColorFilter */)) {
      composeColorFilters(ctx);
    } else if (isCommand(command, 16 /* RestorePaintDeclaration */)) {
      ctx.materializePaint();
      const paint = ctx.restorePaint();
      if (!paint) {
        throw new Error("No paint declaration to push");
      }
      ctx.paintDeclarations.push(paint);
    } else if (isCommand(command, 13 /* MaterializePaint */)) {
      ctx.materializePaint();
    } else if (isPushColorFilter(command)) {
      pushColorFilter(ctx, command);
    } else if (isPushShader(command)) {
      pushShader(ctx, command);
    } else if (isPushImageFilter(command)) {
      pushImageFilter(ctx, command);
    } else if (isPushPathEffect(command)) {
      pushPathEffect(ctx, command);
    } else if (isCommand(command, 12 /* ComposePathEffect */)) {
      composePathEffects(ctx);
    } else if (isCommand(command, 11 /* ComposeImageFilter */)) {
      composeImageFilters(ctx);
    } else if (isDrawCommand(command, 6 /* PushBlurMaskFilter */)) {
      setBlurMaskFilter(ctx, command.props);
    } else if (isDrawCommand(command, 3 /* SaveCTM */)) {
      saveCTM(ctx, command.props);
    } else if (isCommand(command, 4 /* RestoreCTM */)) {
      ctx.canvas.restore();
    } else {
      const paint = ctx.track(ctx.paint.copy());
      paint.setAlphaf(paint.getAlphaf() * ctx.getOpacity());
      const paints = [paint, ...ctx.paintDeclarations];
      ctx.paintDeclarations = [];
      paints.forEach((p) => {
        ctx.paints.push(p);
        if (isBoxCommand(command)) {
          drawBox(ctx, command);
        } else if (isCommand(command, 20 /* DrawPaint */)) {
          ctx.canvas.drawPaint(ctx.paint);
        } else if (isDrawCommand(command, 18 /* DrawImage */)) {
          drawImage(ctx, command.props);
        } else if (isDrawCommand(command, 19 /* DrawCircle */)) {
          drawCircle(ctx, command.props);
        } else if (isDrawCommand(command, 21 /* DrawPoints */)) {
          drawPoints(ctx, command.props);
        } else if (isDrawCommand(command, 22 /* DrawPath */)) {
          drawPath(ctx, command.props);
        } else if (isDrawCommand(command, 23 /* DrawRect */)) {
          drawRect(ctx, command.props);
        } else if (isDrawCommand(command, 24 /* DrawRRect */)) {
          drawRRect(ctx, command.props);
        } else if (isDrawCommand(command, 25 /* DrawOval */)) {
          drawOval(ctx, command.props);
        } else if (isDrawCommand(command, 26 /* DrawLine */)) {
          drawLine(ctx, command.props);
        } else if (isDrawCommand(command, 27 /* DrawPatch */)) {
          drawPatch(ctx, command.props);
        } else if (isDrawCommand(command, 28 /* DrawVertices */)) {
          drawVertices(ctx, command.props);
        } else if (isDrawCommand(command, 29 /* DrawDiffRect */)) {
          drawDiffRect(ctx, command.props);
        } else if (isDrawCommand(command, 30 /* DrawText */)) {
          drawText(ctx, command.props);
        } else if (isDrawCommand(command, 31 /* DrawTextPath */)) {
          drawTextPath(ctx, command.props);
        } else if (isDrawCommand(command, 32 /* DrawTextBlob */)) {
          drawTextBlob(ctx, command.props);
        } else if (isDrawCommand(command, 33 /* DrawGlyphs */)) {
          drawGlyphs(ctx, command.props);
        } else if (isDrawCommand(command, 34 /* DrawPicture */)) {
          drawPicture(ctx, command.props);
        } else if (isDrawCommand(command, 35 /* DrawImageSVG */)) {
          drawImageSVG(ctx, command.props);
        } else if (isDrawCommand(command, 36 /* DrawParagraph */)) {
          drawParagraph(ctx, command.props);
        } else if (isDrawCommand(command, 37 /* DrawAtlas */)) {
          drawAtlas(ctx, command.props);
        } else if (isDrawCommand(command, 38 /* DrawSkottie */)) {
          drawSkottie(ctx, command.props);
        } else {
          console.warn(`Unknown command: ${command.type}`);
        }
        ctx.paints.pop();
      });
    }
  };
  function replay(ctx, commands) {
    "worklet";
    commands.forEach((command) => {
      play(ctx, command);
    });
  }
  return __toCommonJS(entry_exports);
})();
