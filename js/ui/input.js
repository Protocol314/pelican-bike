// pelican-bike | input
(function (PB) {
  'use strict';
  PB.modules.input = function (ctx) {
    const { $, state, controls, keys, renderer, road, placeRoad, initialState, beginSwap, resetTokens, resetCamera, setPaused, refreshControls, updateRig, updateCamera } = ctx;
    const stage=renderer.domElement;
    $('#pause').onclick=()=>setPaused(!state.paused);
    $('#swap').onclick=()=>{stage.focus({preventScroll:true});beginSwap()};
    $('#reset').onclick=()=>{
      Object.assign(state,initialState());
      road.visible=true;road.position.y=0;placeRoad();
      $('#swapPanel').dataset.revealed='false';resetTokens();
      controls.speed.value=22;controls.height.value=7;controls.flap.value=75;
      resetCamera();setPaused(false);refreshControls();updateRig(0,true);updateCamera(1,true);
    };
    $('#toggle').onclick=()=>{const hidden=$('#panel').classList.toggle('collapsed');$('#toggle').textContent=hidden?'Show controls':'Hide controls';$('#toggle').setAttribute('aria-expanded',String(!hidden))};
    const keyMap={a:'ArrowLeft',d:'ArrowRight',w:'ArrowUp',s:'ArrowDown'};function normalizedKey(k){return keyMap[k.toLowerCase()]||k}
    window.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA'].includes(document.activeElement?.tagName))return;const k=normalizedKey(e.key);if(k.toLowerCase()==='t'){e.preventDefault();if(!e.repeat)beginSwap()}else if(k===' '){if(document.activeElement?.tagName==='BUTTON')return;e.preventDefault();if(!e.repeat)setPaused(!state.paused)}else if(k.startsWith('Arrow')){e.preventDefault();keys.add(k)}});window.addEventListener('keyup',e=>keys.delete(normalizedKey(e.key)));window.addEventListener('blur',()=>{keys.clear()});document.querySelectorAll('[data-key]').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>keys.delete(b.dataset.key)))});
  };
})(window.PelicanBike);
