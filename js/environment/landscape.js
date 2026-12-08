// pelican-bike | landscape
(function (PB) {
  'use strict';
  PB.modules.landscape = function (ctx) {
    const { T, scene, TAU, mat, ball, curved, ellBetween } = ctx;
    // Island geometry and cloud clusters are seeded for a repeatable scene.
    let seed=314159;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
    const sand=mat(0xe6d3a1,.95),rock=mat(0x7d9189,.92),grass=mat(0x799d76,.93),trunk=mat(0x8b7560,.96),leaf=mat(0x557c63,.91),leaf2=mat(0x86a66e,.92);
    function palm(g,x,y,z,s){const p=new T.Group();p.position.set(x,y,z);p.scale.setScalar(s);g.add(p);curved(p,trunk,[[0,0,0],[.08,.48,0],[.22,.96,.07],[.21,1.48,.15]],.055);for(let k=0;k<7;k++){const a=k*TAU/7;const end=[.21+Math.cos(a)*.73,1.19,.15+Math.sin(a)*.73];ellBetween(p,k%2?leaf:leaf2,[.21,1.51,.15],end,.10,.14)}ball(p,leaf,.21,1.48,.15,.15,.12,.15)}
    const islands=[];for(let i=0;i<12;i++){const g=new T.Group(),s=1.7+rnd()*4.8;const angle=i*TAU/12+.4,dist=28+rnd()*50;g.position.set(Math.cos(angle)*dist,-.12,Math.sin(angle)*dist);const base=[g.position.x,g.position.z];ball(g,sand,0,-.05,0,s,.44,s*.66);ball(g,rock,-.10,.15,.03,s*.79,.62,s*.55);ball(g,grass,-.15,.43,.02,s*.69,.38,s*.47);for(let j=0;j<Math.floor(s*.75);j++){palm(g,(rnd()-.5)*s*.9,.68,(rnd()-.5)*s*.43,.75+rnd()*.65)}scene.add(g);islands.push({g,base})}
    const clouds=[];const cloudMat=new T.MeshLambertMaterial({color:0xf2f5ee});for(let i=0;i<26;i++){const g=new T.Group();const a=i*TAU/26,dist=28+rnd()*108;g.position.set(Math.cos(a)*dist,18+rnd()*35,Math.sin(a)*dist);const base=[g.position.x,g.position.z];const s=2+rnd()*5;for(let j=0;j<5;j++){ball(g,cloudMat,(j-2)*s*.61,(rnd()-.5)*s*.3,(rnd()-.5)*s*.55,s*(.58+rnd()*.32),s*(.25+rnd()*.23),s*(.42+rnd()*.32))}scene.add(g);clouds.push({g,base})}
    Object.assign(ctx, { islands, clouds });
  };
})(window.PelicanBike);
