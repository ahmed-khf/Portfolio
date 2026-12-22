// Orthographic cutaway. Each ring is a set of short metal strips.
// Rotate two radii around an axis, project them, then paint far faces first.
function drawInstrument(canvas, opening) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scale = Math.min(2, window.devicePixelRatio || 1);
  const width = Math.round(Math.min(canvas.clientWidth, 800) * scale);
  if (!width) return;
  canvas.width = width;
  canvas.height = Math.round(width * .78);
  ctx.scale(width / 600, width / 600);
  ctx.translate(300, 233);
  const shadow = ctx.createRadialGradient(0,0,2,0,0,178);
  shadow.addColorStop(0,'#30221338');
  shadow.addColorStop(1,'#30221300');
  ctx.save();
  ctx.translate(0,201);
  ctx.scale(1.35,.12);
  ctx.fillStyle = shadow;
  ctx.fillRect(-180,-180,360,360);
  ctx.restore();
  const faces = [];
  const turn = Math.PI * 2;
  function part(radius, bore, depth, offset, copper = false, angle = 0) {
    const tilt = .33 + angle + .07 * opening;
    const roll = -.14 - .22 * opening;
    const {sin, cos} = Math;
    // The cross-section includes narrow chamfers to catch the light.
    const top = depth / 2;
    const bevel = Math.min(2, depth / 4);
    const profile = [[radius-bevel,-top],[radius,-top+bevel],[radius,top-bevel],
      [radius-bevel,top],[bore+bevel,top],[bore,top-bevel],[bore,-top+bevel],[bore+bevel,-top]];
    function point(t, r, h) {
      const x = r * cos(t);
      const y = r * sin(t) * sin(tilt) - (offset+h) * cos(tilt);
      return [x*cos(roll)-y*sin(roll),x*sin(roll)+y*cos(roll),
        r * sin(t) * cos(tilt) + (offset+h) * sin(tilt)];
    }
    function slice(t) { return profile.map(([r,h]) => point(t,r,h)); }
    let left = slice(0);
    for (let i=1; i<=144; i++) {
      const t = turn * i / 144;
      const right = slice(t);
      const band = .5 + .26*cos(3*t+.6) + .15*cos(7*t-1) + .09*cos(13*t);
      const light = .55 + .26*sin(2*t) + .14*cos(4*t);
      const levels = [.45, band, .95, light, .86, .65-.49*band, .27, .24];
      for (let j = 0; j < 8; j++) {
        const k = (j+1)%8;
        const quad = [left[j],right[j],right[k],left[k]];
        const shade = levels[j];
        const color = copper
          ? [126+161*shade,32+114*shade,2+18*shade]
          : [61+202*shade,57+199*shade,53+196*shade];
        faces.push({quad, color:'rgb('+color.map(Math.round).join(',')+')',
          z:(quad[0][2]+quad[1][2]+quad[2][2]+quad[3][2]) / 4});
      }
      left = right;
    }
  }
  const gap = 50 + 66 * opening;
  part(184, 162, 19, -gap);
  part(21, 0, gap*2+33, 0);
  part(138, 20, 44, 0, true);
  part(48, 20, 10, 27);
  part(35, 20, 9, 36);
  part(182, 160, 19, gap);
  part(33, 0, 13, gap+16);
  faces.sort((a,b) => a.z-b.z);
  ctx.lineWidth = .85;
  ctx.lineJoin = 'round';
  for (const {quad, color} of faces) {
    ctx.beginPath();
    for(const [x,y] of quad) ctx.lineTo(x,y);
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle = color;
    ctx.fill();
    ctx.stroke();
  }
}

// Both numbers are from recorded tests. No estimates between settings.
const cutaway = document.querySelector('#cutaway');
const choices = document.querySelectorAll('input[name="sensors"]');
const answer = document.querySelector('#correct');
let opening = 1;
let frame;
function choose() {
  const enabled = choices[1].checked;
  answer.textContent = enabled ? '2,642 correct with rotation' : '2,441 correct with acceleration alone';
  const target = Number(enabled);
  cancelAnimationFrame(frame);
  const start = performance.now();
  const from = opening;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(now) {
    const t = still ? 1 : Math.min(1, Math.max(0, (now - start)/480));
    opening = from + (target-from)*(1-(1-t)**3);
    drawInstrument(cutaway,opening);
    if (t < 1) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}
if (cutaway && cutaway.getContext('2d')) {
  for (const control of choices) control.addEventListener('change',choose);
  document.querySelector('#comparison').classList.add('active');
  if ('ResizeObserver' in window) new ResizeObserver(() => drawInstrument(cutaway,opening)).observe(cutaway);
  choose();
}
