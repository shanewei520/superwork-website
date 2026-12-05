(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scenes = new Map();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
      const renderer = scenes.get(entry.target);
      if (renderer) renderer.visible = entry.isIntersecting;
    }
    schedule();
  }, {threshold:0.05});
  document.querySelectorAll('main>section,footer').forEach(section => observer.observe(section));
  const displaySeen=new WeakSet();
  const displayObserver=new IntersectionObserver(entries=>{
    for(const entry of entries) {
      if(!entry.isIntersecting || reduced.matches || displaySeen.has(entry.target))continue;
      displaySeen.add(entry.target);
      entry.target.animate([{clipPath:'inset(0 0 100% 0)',transform:'translateY(14px)'},{clipPath:'inset(0)',transform:'translateY(0)'}],{duration:850,easing:'cubic-bezier(.2,.8,.2,1)'});
    }
  },{threshold:.5});
  document.querySelectorAll('.finale-wordmark').forEach(display=>displayObserver.observe(display));

  // Original particle surfaces: a flowing fabric for connections, an open wave at the close.
  // Fixed topology, capped pixel ratio and visibility gating keep the cost predictable.
  class ParticleSurface {
    constructor(canvas) {
      this.canvas = canvas; this.ctx = canvas.getContext('2d');
      this.mode = canvas.dataset.particles; this.visible = false; this.time = 0;
      this.resize = this.resize.bind(this);
      this.sizeObserver = new ResizeObserver(this.resize); this.sizeObserver.observe(canvas);
    }
    resize() {
      const box = this.canvas.getBoundingClientRect();
      this.w = box.width; this.h = box.height;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      this.canvas.width = Math.round(this.w * ratio); this.canvas.height = Math.round(this.h * ratio);
      this.ctx.setTransform(ratio,0,0,ratio,0,0); this.draw();
    }
    draw() {
      const {ctx,w,h,time:t} = this;
      if(!w || !h) return;
      ctx.clearRect(0,0,w,h);
      if(this.mode === 'vault') { this.drawVault(); return; }
      const cols = w < 600 ? 66 : 115, rows = w < 600 ? 27 : 40;
      const closing = this.mode === 'wave';
      for(let row = 0; row < rows; row++) {
        const v = row / (rows - 1);
        for(let col = 0; col < cols; col++) {
          const u = col / (cols - 1), x = u*w;
          const ripple = Math.sin(u*7.4 + t*.5 + v*2.4) * Math.cos(u*2.2 - t*.25 + v*1.5);
          const y = closing
            ? h*.7 + (v-.5)*h*.38 + ripple*h*.12 + Math.sin(u*5.3-t*.36)*h*.08
            : h*.5 + (v-.5)*h*.63 + ripple*h*.16;
          const edge = Math.pow(Math.sin(Math.PI*u),.65) * Math.pow(Math.sin(Math.PI*v),.4);
          const shine = .35 + .65*Math.pow(.5+.5*Math.sin(u*8 - t*.7 + v*3),3);
          ctx.fillStyle = `rgba(167,227,190,${edge*(.25+shine*.7)})`;
          ctx.beginPath(); ctx.arc(x,y, (.6+shine*.85)*(w < 600 ? .85 : 1),0,Math.PI*2); ctx.fill();
        }
      }
      if(!closing) this.drawRoutes();
    }
    drawVault() {
      const {ctx,w,h,time:t}=this, r=Math.min(w*.34,h*.405), cx=w*.5, cy=h*.5;
      const angle=t*.15, tilt=.35;
      function point(lat,lon,scale=1) {
        const a=lon+angle, x=Math.cos(lat)*Math.cos(a), y=Math.sin(lat), z=Math.cos(lat)*Math.sin(a);
        return {x:cx+x*r*scale,y:cy+(y*Math.cos(tilt)-z*Math.sin(tilt))*r*scale,z};
      }
      // Draw rear and front hemispheres separately for legible depth.
      for(const front of [false,true]) {
        for(let meridian=0;meridian<18;meridian++) {
          const lon=meridian/18*Math.PI*2;
          ctx.beginPath();let drawing=false;
          for(let step=0;step<=70;step++) {
            const p=point(-Math.PI/2+step/70*Math.PI,lon);
            if((p.z>=0)!==front){drawing=false;continue;}
            drawing?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);drawing=true;
          }
          ctx.strokeStyle=front?'rgba(63,114,80,.23)':'rgba(63,114,80,.07)';ctx.lineWidth=.7;ctx.stroke();
        }
        for(let band=1;band<10;band++) {
          const lat=-Math.PI/2+band/10*Math.PI;
          ctx.beginPath();let drawing=false;
          for(let step=0;step<=110;step++) {
            const p=point(lat,step/110*Math.PI*2);
            if((p.z>=0)!==front){drawing=false;continue;}
            drawing?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);drawing=true;
          }
          ctx.strokeStyle=front?'rgba(63,114,80,.29)':'rgba(63,114,80,.08)';ctx.stroke();
        }
      }
      // Two orbital tracks keep the centre calm while revealing the sphere's volume.
      for(let track=0;track<2;track++) {
        ctx.beginPath();
        for(let step=0;step<=120;step++) {
          const a=step/120*Math.PI*2, x=Math.cos(a)*r*1.18, y=Math.sin(a)*r*.46;
          const rotation=track===0?-.45:.7;
          const px=cx+x*Math.cos(rotation)-y*Math.sin(rotation),py=cy+x*Math.sin(rotation)+y*Math.cos(rotation);
          step?ctx.lineTo(px,py):ctx.moveTo(px,py);
        }
        ctx.strokeStyle='rgba(63,114,80,.16)';ctx.lineWidth=.8;ctx.stroke();
        for(let tail=0;tail<18;tail++) {
          const a=t*(track===0?.37:-.29)+track*2-tail*.014,x=Math.cos(a)*r*1.18,y=Math.sin(a)*r*.46,rotation=track===0?-.45:.7;
          ctx.fillStyle=`rgba(49,110,70,${(1-tail/18)*.7})`;ctx.beginPath();ctx.arc(cx+x*Math.cos(rotation)-y*Math.sin(rotation),cy+x*Math.sin(rotation)+y*Math.cos(rotation),tail===0?2.5:1,0,Math.PI*2);ctx.fill();
        }
      }
    }
    drawRoutes() {
      const {ctx,w,h,time:t} = this;
      const positions = w < 600 ? [[.16,.17],[.1,.7],[.86,.17],[.9,.7]] : [[.2,.27],[.13,.72],[.85,.3],[.88,.72]];
      positions.forEach(([u,v], index) => {
        const x=u*w,y=v*h,cx=w*.5,cy=h*.5;
        ctx.strokeStyle='rgba(168,229,192,.14)';ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+(cx-x)*.5,y,cx,cy,cx,cy);ctx.stroke();
        const phase = (t*.19+index*.24)%1;
        for(let j=0;j<12;j++) {
          const k=(phase+j*.006)%1, inv=1-k;
          const bx=inv*inv*inv*x+3*inv*inv*k*(x+(cx-x)*.5)+3*inv*k*k*cx+k*k*k*cx;
          const by=inv*inv*inv*y+3*inv*inv*k*y+3*inv*k*k*cy+k*k*k*cy;
          ctx.fillStyle=`rgba(199,255,217,${(1-j/12)*.8})`;
          ctx.beginPath();ctx.arc(bx,by,1.3,0,Math.PI*2);ctx.fill();
        }
      });
    }
  }
  document.querySelectorAll('[data-particles]').forEach(canvas => {
    const renderer = new ParticleSurface(canvas);
    scenes.set(canvas.closest('section,footer'),renderer);
  });
  let frame = 0, lastTime = 0;
  function schedule() {
    if (!frame && !reduced.matches && !document.hidden && [...scenes.values()].some(r=>r.visible)) {
      lastTime=performance.now(); frame=requestAnimationFrame(tick);
    }
  }
  function tick(now) {
    frame=0;
    if(reduced.matches || document.hidden) return;
    const delta=Math.min((now-lastTime)/1000,.05); lastTime=now;
    let active=false;
    for(const renderer of scenes.values()) if(renderer.visible) { renderer.time+=delta;renderer.draw();active=true; }
    if(active) frame=requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => {
    for(const renderer of scenes.values()) { renderer.time=0;renderer.draw(); }
    if(!reduced.matches) schedule();
  });
})();
