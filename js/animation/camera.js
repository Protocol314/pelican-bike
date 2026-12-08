// pelican-bike | camera
(function (PB) {
  'use strict';
  PB.modules.camera = function (ctx) {
    const { T, clamp, mix, smooth, state, camera, renderer, sky, unitY, selectView, getExchange, SWAP_TIME } = ctx;
    const target=new T.Vector3(),camPos=new T.Vector3();
    let az=.47,el=.30,radius=10.2,drag=false,lastX=0,lastY=0;
    const stage=renderer.domElement;
    const touchPoints=new Map();let pinch=0;stage.addEventListener('pointerdown',e=>{stage.focus({preventScroll:true});stage.setPointerCapture(e.pointerId);touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY});if(touchPoints.size===2){const [a,b]=[...touchPoints.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y);drag=false}else{drag=true;lastX=e.clientX;lastY=e.clientY}});stage.addEventListener('pointermove',e=>{if(!touchPoints.has(e.pointerId))return;touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY});if(touchPoints.size===2){const [a,b]=[...touchPoints.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch>0)radius=clamp(radius*pinch/d,4.6,19);pinch=d;return}if(!drag)return;if(state.view!=='orbit')selectView('orbit');az-=(e.clientX-lastX)*.006;el=clamp(el+(e.clientY-lastY)*.005,-.32,1.12);lastX=e.clientX;lastY=e.clientY});function endPointer(e){touchPoints.delete(e.pointerId);drag=false;pinch=0;if(touchPoints.size===1){const a=[...touchPoints.values()][0];lastX=a.x;lastY=a.y;drag=true}}stage.addEventListener('pointerup',endPointer);stage.addEventListener('pointercancel',endPointer);stage.addEventListener('wheel',e=>{e.preventDefault();radius=clamp(radius*Math.exp(e.deltaY*.001),4.6,19)},{passive:false});
    function updateCamera(dt,force=false){const s=state,exchange=getExchange();const k=force?1:1-Math.exp(-dt*5);let a=az,e=el,r=radius;if(s.view==='side'){a=0;e=.16;r=radius*1.04}if(s.view==='chase'){a=-1.05;e=.38;r=radius*1.15}const ep=exchange?exchange.elapsed/SWAP_TIME:0;const role=exchange?mix(exchange.from==='ride'?1:0,exchange.to==='ride'?1:0,smooth(ep)):s.mode==='ride'?1:0;const expand=exchange?Math.sin(Math.PI*ep):0;r*=mix(1,.82,role)+expand*.32;const screenFit=Math.max(1,.90/(camera.aspect||1));r*=Math.min(screenFit,2.15);const offset=new T.Vector3(Math.sin(a)*Math.cos(e)*r,Math.sin(e)*r+.20,Math.cos(a)*Math.cos(e)*r).applyAxisAngle(unitY,s.heading);target.set(s.x+.12,s.alt+mix(.64,1.55,role)+expand*.20,s.z);camPos.copy(target).add(offset);if(force)camera.position.copy(camPos);else camera.position.lerp(camPos,k);camera.lookAt(target);sky.position.copy(camera.position)}
    function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,2))}window.addEventListener('resize',resize);
    function resetCamera(){az=.47;el=.30;radius=10.2;drag=false;touchPoints.clear();pinch=0;selectView('orbit');}
    window.addEventListener('blur',()=>{drag=false;touchPoints.clear();pinch=0});
    Object.assign(ctx, { updateCamera, resetCamera });
  };
})(window.PelicanBike);
