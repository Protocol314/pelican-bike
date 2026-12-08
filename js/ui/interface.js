// pelican-bike | interface
(function (PB) {
  'use strict';
  PB.modules.interface = function (ctx) {
    const { $, state, controls, keys } = ctx;
    function modeUI(){const ground=state.mode==='ride';$('#modeSubtitle').textContent=ground?'Pelican riding a bicycle':'Bicycle riding a pelican';document.body.dataset.mode=state.mode;$('#stage').setAttribute('aria-label',ground?'Interactive 3D pelican riding a bicycle':'Interactive 3D bicycle riding a pelican');$('#modeCode').textContent=ground?'01 / CYCLING':'02 / FLIGHT';$('#swapText').textContent='Swap';$('#controlTitle').textContent=ground?'Cycling controls':'Flight controls';$('#speedLabel').textContent=ground?'Cycling speed':'Airspeed';$('#speedTelemetryLabel').textContent=ground?'Cycling speed':'Airspeed';$('#heightLabel').textContent='Target altitude';$('#flapLabel').textContent='Wingbeat intensity';$('#wingLabel').textContent=ground?'Cadence':'Wingbeat';$('#keyHint').textContent=ground?'accelerate / brake':'climb / dive';controls.height.disabled=ground;controls.flap.disabled=ground;document.querySelectorAll('.mobile [data-key]').forEach(b=>{if(b.dataset.key==='ArrowUp')b.setAttribute('aria-label',ground?'Accelerate':'Climb');if(b.dataset.key==='ArrowDown')b.setAttribute('aria-label',ground?'Brake':'Descend')})}
    function selectView(v){state.view=v;document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===v);b.setAttribute('aria-pressed',b.dataset.view===v?'true':'false')})}
    function refreshControls(){ $('#speedOut').value=controls.speed.value+' km/h';$('#heightOut').value=controls.height.value+' m';$('#flapOut').value=controls.flap.value+'%'}
    Object.values(controls).forEach(c=>c.addEventListener('input',refreshControls));document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>selectView(b.dataset.view)));
    function setPaused(v){state.paused=v;$('#pause').textContent=v?'Resume':'Pause';$('#pause').setAttribute('aria-pressed',String(v));keys.clear()}
    Object.assign(ctx, { modeUI, selectView, refreshControls, setPaused });
  };
})(window.PelicanBike);
