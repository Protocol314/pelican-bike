// pelican-bike | Application lifecycle
(function(PB){
  'use strict';
  PB.start=function(){
    const T=window.THREE;
    const ctx={T,$:s=>document.querySelector(s),TAU:Math.PI*2,clamp:T.MathUtils.clamp,mix:T.MathUtils.lerp};
    const order=['scene','geometry','ocean','landscape','materials','pelican','bicycle','causeway','state','rig','interface','tokenSwap','motion','camera','input'];
    for(const name of order) PB.modules[name](ctx);
    const {$,state,refreshControls,updateRig,initTokens,updateCamera,placeRoad,setPaused,renderer,scene,camera,getExchange,renderExchange,getBenchmarkState,beginSwap}=ctx;
    placeRoad();refreshControls();updateRig(0,true);initTokens();updateCamera(1,true);
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)setPaused(true);
    window.pelicanBenchmark={getState:getBenchmarkState,swap:beginSwap};
    let prev=performance.now();
    function frame(now){
      const dt=Math.min((now-prev)/1000,.045);prev=now;
      if(!state.paused){if(getExchange())renderExchange(dt);else updateRig(dt)}
      updateCamera(dt);renderer.render(scene,camera);requestAnimationFrame(frame);
    }
    renderer.render(scene,camera);$('#loading').hidden=true;requestAnimationFrame(frame);
  };
})(window.PelicanBike);
