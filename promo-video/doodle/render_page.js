// node render_page.js page.html out.mp4 [--stills dir t1 t2...]
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
(async () => {
  const [page, out, flag, dir, ...ts] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('PAGE ERROR', e.message));
  await p.goto('file://' + path.resolve(__dirname, page)); await p.waitForFunction(() => window.READY);
  if (flag === '--stills') { for (const t of ts) { await p.evaluate(t => seek(+t), t); await p.screenshot({ path: `${dir}/s${t}.png` }); } await b.close(); return; }
  const N = Math.round(await p.evaluate(() => window.DUR) * 30);
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', path.resolve(__dirname, out)], { stdio: ['pipe', 'ignore', 'ignore'] });
  for (let f = 0; f < N; f++) { await p.evaluate(f => seek(f / 30), f); const buf = await p.screenshot({ type: 'jpeg', quality: 93 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
})();
