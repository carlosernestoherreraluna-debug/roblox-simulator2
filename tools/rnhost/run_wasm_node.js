const f=require('./hermes_wasm/bin/rnhost.js');const fs=require('fs');
f({print:l=>console.log(l.slice(0,300)),printErr:l=>console.log(l.slice(0,300))}).then(m=>{
 m.FS.writeFile('/pre.js',fs.readFileSync('host/pre.js'));
 m.FS.writeFile('/b.js',fs.readFileSync('c3/base/assets/index.android.bundle'));
 m.FS.writeFile('/post.js',fs.readFileSync('host/post_full.js'));
 const t=Date.now();m.callMain(['/pre.js','/b.js','/post.js']);console.log('ms',Date.now()-t);
});
