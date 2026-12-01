const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
(async () => {
  const D = +process.argv[2] || 6.2;
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('PAGE ERROR', e.message));
  await p.goto('file://' + path.resolve(__dirname, 'talk.html')); await p.waitForFunction(() => window.READY);
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', path.join(__dirname, 'talk_silent.mp4')], { stdio: ['pipe', 'ignore', 'ignore'] });
  for (let f = 0; f < Math.round(D * 30); f++) { await p.evaluate(f => seek(f / 30), f); const buf = await p.screenshot({ type: 'jpeg', quality: 93 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
})();
