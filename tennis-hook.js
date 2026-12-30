(() => {
 'use strict';
 const art=document.querySelector('.abstract-art'),ball=document.getElementById('rolling-tennis');
 if(!art||!ball)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let canvas=ball.querySelector('canvas'),gl,renderer='webgl',program,rotationLoc,frame=0,lastAngle=-100,angle=0,last=0,visible=false;
 let yaw=0,pitch=.15,dragging=false,previousX=0,previousY=0,previousTime=0,velocityYaw=0,velocityPitch=0;
 const vertex='attribute vec2 a_position; varying vec2 v_uv; void main(){v_uv=a_position;gl_Position=vec4(a_position,0.0,1.0);}';
 const fragment=`precision highp float;
 varying vec2 v_uv; uniform mat3 u_rotation;
 float hash(vec3 p){p=fract(p*.3183099+vec3(.17,.31,.53));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){
  vec2 p=v_uv*1.085;float rr=dot(p,p);if(rr>1.009)discard;
  vec3 n=vec3(p.x,p.y,sqrt(max(0.0,1.0-rr))),q=u_rotation*n;
  float grain=noise(n*146.0),fiber=noise(n*430.0);
  float wave=(q.x*q.x-q.y*q.y)/max(.025,q.x*q.x+q.y*q.y);
  float dist=abs(q.z-.73*wave)/(1.0+1.1*(1.0-abs(q.z)));
  float seam=1.0-smoothstep(.017,.027,dist);
  // Keep the approved green and lighting independent of rotation and backdrop.
  vec3 frost=vec3(.80,.90,.62)*(.996+.008*grain);
  vec3 albedo=mix(frost,vec3(.93,.96,.86),seam);
  vec3 light=normalize(vec3(-.48,.72,1.05));
  float diffuse=max(0.0,dot(n,light));
  float shade=.78+.22*diffuse;
  vec3 color=albedo*shade;
  color*=.996+.008*fiber;
  // Fixed environment reflections add glass depth without cycling the green hue.
  float shine=pow(max(0.0,dot(n,normalize(vec3(-.48,.68,1.2)))),32.0);
  float glint=pow(max(0.0,dot(n,normalize(vec3(-.58,.78,1.0)))),110.0);
  float rim=pow(1.0-n.z,3.0);
  float caustic=exp(-pow((p.y+.52+.12*p.x)/.10,2.0))*(1.0-smoothstep(.45,.9,abs(p.x)));
  color=mix(color,vec3(1.0,.995,.96),shine*.30+glint*.30);
  color=mix(color,vec3(.95,1.0,.86),caustic*.13);
  color=mix(color,vec3(.98,1.0,.94),rim*.50);
  float edge=1.0-smoothstep(.990,1.004,rr);
  gl_FragColor=vec4(color*edge,edge);
 }`;
 function setup(){
  try{
   gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true,depth:false});
   if(!gl)throw Error('fallback');
   const shader=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('fallback');return s};
   program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('fallback');gl.useProgram(program);
   const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
   const pos=gl.getAttribLocation(program,'a_position');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);rotationLoc=gl.getUniformLocation(program,'u_rotation');gl.clearColor(0,0,0,0);
  }catch{
   renderer='canvas';const fresh=document.createElement('canvas');fresh.setAttribute('aria-hidden','true');canvas.replaceWith(fresh);canvas=fresh;gl=null;
  }
  ball.dataset.renderer=renderer;ball.dataset.material='frosted-glass';ball.dataset.color='#c5dc97';
 }
 function matrix(angle){
  const ax=.35+pitch,ay=.48+angle+yaw,az=-.18;
  const sx=Math.sin(ax),cx=Math.cos(ax),sy=Math.sin(ay),cy=Math.cos(ay),sz=Math.sin(az),cz=Math.cos(az);
  return new Float32Array([cy*cz,cy*sz,-sy,sx*sy*cz-cx*sz,sx*sy*sz+cx*cz,sx*cy,cx*sy*cz+sx*sz,cx*sy*sz-sx*cz,cx*cy]);
 }
 function draw(angle){
  if(Math.abs(angle-lastAngle)<.0002)return;lastAngle=angle;
  ball.dataset.rotation=(angle+yaw).toFixed(3);ball.dataset.tilt=pitch.toFixed(3);
  if(gl){gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniformMatrix3fv(rotationLoc,false,matrix(angle));gl.drawArrays(gl.TRIANGLES,0,6)}
  else{
   const ctx=canvas.getContext('2d'),w=canvas.width,r=w*.46,c=w/2;ctx.clearRect(0,0,w,w);ctx.save();ctx.translate(c,c);ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.clip();const g=ctx.createRadialGradient(-r*.35,-r*.45,r*.05,0,0,r*1.3);g.addColorStop(0,'#e0edbd');g.addColorStop(.32,'#c8df98');g.addColorStop(.75,'#aecb80');g.addColorStop(1,'#a3bd7a');ctx.fillStyle=g;ctx.fillRect(-r,-r,r*2,r*2);
   const reflection=ctx.createRadialGradient(-r*.35,-r*.45,r*.02,-r*.35,-r*.4,r*.65);reflection.addColorStop(0,'#ffffffaa');reflection.addColorStop(.4,'#ffffff24');reflection.addColorStop(1,'#ffffff00');ctx.fillStyle=reflection;ctx.fillRect(-r,-r,r*2,r*2);ctx.beginPath();ctx.arc(0,0,r*.965,0,Math.PI*2);ctx.strokeStyle='#f6ffef80';ctx.lineWidth=r*.016;ctx.stroke();
   ctx.save();ctx.rotate(angle+yaw);ctx.strokeStyle='#ecf2dc';ctx.lineWidth=r*.04;[-1,1].forEach(side=>{ctx.beginPath();ctx.moveTo(side*r*.70,-r);ctx.bezierCurveTo(-side*r*.35,-r*.6,-side*r*.35,r*.6,side*r*.70,r);ctx.stroke()});ctx.restore();
   for(let i=0;i<2600;i++){const a=Math.sin(i*127.1+31.7)*43758.5453,b=Math.sin(i*269.5+17.3)*15587.777,x=(a-Math.floor(a))*r*2-r,y=(b-Math.floor(b))*r*2-r;ctx.fillStyle=i%2?'#ffffff0c':'#79934c08';ctx.fillRect(x,y,Math.max(1,w/260),Math.max(1,w/260))}ctx.restore();
  }
 }
 function resize(){
  const pixels=Math.round(ball.clientWidth*Math.min(devicePixelRatio||1,2));
  if(canvas.width!==pixels){canvas.width=pixels;canvas.height=pixels;lastAngle=-100}
  draw(angle);schedule();
 }
 function schedule(){if(visible&&!document.hidden&&!reduced.matches&&!frame)frame=requestAnimationFrame(tick)}
 function tick(now){
  frame=0;if(!visible||document.hidden||reduced.matches){last=0;return}
  if(last&&!dragging){const dt=Math.min((now-last)/1000,.08);angle+=dt*.23;yaw+=velocityYaw*dt;pitch=Math.max(-1.15,Math.min(1.15,pitch+velocityPitch*dt));velocityYaw*=Math.exp(-dt*4);velocityPitch*=Math.exp(-dt*4)}last=now;
  draw(angle);schedule();
 }
 function stop(){cancelAnimationFrame(frame);frame=0;last=0}
 setup();ball.dataset.motion='3d-orbit';ball.dataset.exit='none';ball.style.opacity='1';resize();
 ball.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'&&event.button!==0)return;event.preventDefault();dragging=true;previousX=event.clientX;previousY=event.clientY;previousTime=event.timeStamp;velocityYaw=0;velocityPitch=0;ball.setPointerCapture(event.pointerId);ball.classList.add('is-dragging');ball.focus({preventScroll:true})});
 ball.addEventListener('pointermove',event=>{if(!dragging)return;const dx=event.clientX-previousX,dy=event.clientY-previousY,dt=Math.max(.008,(event.timeStamp-previousTime)/1000);yaw+=dx*.012;pitch=Math.max(-1.15,Math.min(1.15,pitch+dy*.009));velocityYaw=Math.max(-2,Math.min(2,dx*.012/dt));velocityPitch=Math.max(-1.5,Math.min(1.5,dy*.009/dt));previousX=event.clientX;previousY=event.clientY;previousTime=event.timeStamp;lastAngle=-100;draw(angle)});
 function release(){dragging=false;ball.classList.remove('is-dragging');last=0;schedule()}
 ball.addEventListener('pointerup',release);ball.addEventListener('pointercancel',()=>{velocityYaw=0;velocityPitch=0;release()});ball.addEventListener('lostpointercapture',release);
 ball.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(event.key))return;event.preventDefault();velocityYaw=0;velocityPitch=0;if(event.key==='Home'){angle=0;yaw=0;pitch=.15}else if(event.key==='ArrowLeft')yaw-=.28;else if(event.key==='ArrowRight')yaw+=.28;else pitch=Math.max(-1.15,Math.min(1.15,pitch+(event.key==='ArrowDown'?.20:-.20)));lastAngle=-100;draw(angle)});
 new ResizeObserver(resize).observe(ball);
 new IntersectionObserver(entries=>entries.forEach(e=>{visible=e.isIntersecting;ball.dataset.visible=String(visible);if(visible)schedule();else stop()}),{threshold:.02}).observe(art);
 art.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=art.getBoundingClientRect();art.style.setProperty('--glass-x',((e.clientX-r.left)/r.width*8-4).toFixed(2)+'px');art.style.setProperty('--glass-y',((e.clientY-r.top)/r.height*6-3).toFixed(2)+'px')},{passive:true});
 art.addEventListener('pointerleave',()=>{art.style.setProperty('--glass-x','0px');art.style.setProperty('--glass-y','0px')});
 reduced.addEventListener('change',()=>{stop();draw(angle);schedule()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else{lastAngle=-100;draw(angle);schedule()}});
})();
