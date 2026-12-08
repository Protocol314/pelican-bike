// pelican-bike | state
(function (PB) {
  'use strict';
  PB.modules.state = function (ctx) {
    const { $, GROUND_Y } = ctx;
    // Default and reset both start in cycling mode, with a visible coastal road.
    function initialState() {
      return {speed:22, alt:GROUND_Y, heading:0, bank:0, pitch:0, t:0,
        wheel:0, crankPhase:0, flapPhase:0, paused:false, x:0, z:0,
        view:'orbit', mode:'ride', roadHeading:0, roadAlong:0, lane:1.10,
        roadX:0, roadZ:-1.10, heightAccumulator:undefined, lastHeight:undefined,
        speedInput:22, lastSpeed:22};
    }
    const state=initialState();
    const controls={speed:$('#speed'), height:$('#height'), flap:$('#flap')};
    const keys=new Set();
    const smooth=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)};
    Object.assign(ctx, { state, controls, keys, initialState, smooth });
  };
})(window.PelicanBike);
