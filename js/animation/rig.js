// pelican-bike | rig
(function (PB) {
  'use strict';
  PB.modules.rig = function (ctx) {
    const { T, state, controls, unitY, aircraft, bankRig, bike, bird, rear, front, crank, pedals, wings, tail, legs, BIKE_SCALE, BIRD_SCALE } = ctx;
    function segment(mesh,a,b,r){mesh.position.copy(a).add(b).multiplyScalar(.5);const dir=new T.Vector3().subVectors(b,a);mesh.quaternion.setFromUnitVectors(unitY,dir.clone().normalize());mesh.scale.set(r,Math.max(.001,dir.length()),r)}
    function posePair(mode){const s=state,ground=mode==='ride',f=Number(controls.flap.value)/100,phase=s.flapPhase,beat=Math.sin(phase),amp=.10+f*.65;
      bankRig.rotation.set(ground?s.bank*.65:s.bank+.028*beat,0,ground?0:s.pitch+.024*Math.sin(phase+.7));
      bike.position.set(ground?0:-.21,ground?0:.50,0);bike.scale.setScalar(ground?BIKE_SCALE:1);bike.rotation.set(0,0,0);
      bird.position.set(ground?-.58:0,ground?2.54:0,0);bird.scale.setScalar(ground?BIRD_SCALE:1);bird.rotation.set(0,0,ground?.30:0);
      rear.rotation.z=s.wheel;front.rotation.z=s.wheel;crank.rotation.z=s.crankPhase;for(const p of pedals)p.rotation.z=-crank.rotation.z;
      for(const w of wings){if(ground){w.pivot.rotation.set(w.s*1.11,w.s*.65,0);w.tip.rotation.set(-w.s*2.44,w.s*.12,0)}else{w.pivot.rotation.set(-w.s*(beat*amp+.10),w.s*(.04+.05*Math.cos(phase)),0);w.tip.rotation.set(-w.s*(Math.sin(phase-.65)*amp*.45+.10),w.s*.07*Math.sin(phase),0)}}
      tail.rotation.z=ground?-.22:.06*Math.sin(phase-.6)-s.pitch*.4;
      aircraft.updateMatrixWorld(true);
      for(const leg of legs){const side=leg.s,hip=new T.Vector3(-.49,-.28,side*.30);let ankle,knee,orientation;
        if(ground){const pedal=pedals[side===-1?0:1];const p=pedal.getWorldPosition(new T.Vector3());p.y+=.048;ankle=bird.worldToLocal(p);knee=hip.clone().lerp(ankle,.52);knee.x+=.34;knee.z+=side*.07;orientation=-bird.rotation.z}
        else{knee=new T.Vector3(-.74,-.45,side*.30);ankle=new T.Vector3(-1.01,-.45,side*.30);orientation=0}
        segment(leg.thigh,hip,knee,.068);segment(leg.shin,knee,ankle,.045);leg.knee.position.copy(knee);leg.foot.position.copy(ankle);leg.foot.rotation.set(0,ground?0:Math.PI,orientation);
      }aircraft.updateMatrixWorld(true);
    }
    Object.assign(ctx, { posePair });
  };
})(window.PelicanBike);
