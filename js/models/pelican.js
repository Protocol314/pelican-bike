// pelican-bike | pelican
(function (PB) {
  'use strict';
  PB.modules.pelican = function (ctx) {
    const { T, scene, TAU, mix, ball, tube, ellBetween, flatBetween, curved, ivory, warm, white, feather, dark, dark2, bill, billLight, pouch, beakEdge, eyeWhite, eyeBlack, iris, feetMat } = ctx;
    // Pelican's local forward axis is +X. The body, bike, tail and wing pivots share a flight rig.
    const aircraft=new T.Group();scene.add(aircraft);const bankRig=new T.Group();aircraft.add(bankRig);const bird=new T.Group();bankRig.add(bird);
    ball(bird,ivory,-.13,0,0,1.22,.58,.65);ball(bird,white,.24,.04,0,.92,.57,.62);ball(bird,warm,-.23,-.23,0,.97,.36,.53);
    // S-shaped neck is modeled as overlapping elliptical volumes.
    ellBetween(bird,ivory,[.52,-.05,0],[.99,.65,0],.29,.35);ellBetween(bird,white,[.88,.38,0],[1.16,.93,0],.25,.28);ball(bird,white,1.19,.83,0,.43,.38,.34);ball(bird,ivory,1.34,.79,0,.30,.28,.30);
    // Long, flattened upper bill and a separate expandable throat pouch, using lofted ellipses.
    function loft(parent,m,stations){const count=24,verts=[],indices=[];for(const [x,y,ry,rz] of stations){for(let i=0;i<count;i++){const a=TAU*i/count;verts.push(x,y+Math.cos(a)*ry,Math.sin(a)*rz)}}for(let j=0;j<stations.length-1;j++){for(let i=0;i<count;i++){const a=j*count+i,b=j*count+(i+1)%count,c=(j+1)*count+i,d=(j+1)*count+(i+1)%count;indices.push(a,b,c,b,d,c)}}const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(verts,3));geometry.setIndex(indices);geometry.computeVertexNormals();const o=new T.Mesh(geometry,m);parent.add(o);return o}
    loft(bird,billLight,[[1.38,.76,.025,.21],[1.56,.765,.085,.235],[1.85,.76,.07,.20],[2.20,.73,.055,.135],[2.55,.69,.055,.085],[2.78,.64,.047,.041],[2.83,.625,.006,.006]]);
    loft(bird,pouch,[[1.38,.68,.07,.20],[1.55,.60,.18,.22],[1.82,.54,.22,.19],[2.13,.56,.15,.135],[2.45,.59,.085,.085],[2.72,.60,.035,.035],[2.83,.625,.006,.006]]);
    for(const side of [-1,1]){curved(bird,beakEdge,[[1.52,.69,side*.226],[1.91,.69,side*.188],[2.30,.65,side*.116],[2.76,.625,side*.035]],.009);ball(bird,warm,1.27,.90,side*.292,.145,.12,.051);ball(bird,eyeWhite,1.28,.91,side*.325,.104,.095,.045);ball(bird,iris,1.305,.91,side*.359,.066,.068,.018);ball(bird,eyeBlack,1.315,.912,side*.372,.039,.047,.012);ball(bird,white,1.302,.936,side*.385,.013,.013,.006);ball(bird,beakEdge,1.64,.788,side*.216,.041,.013,.012)}
    // Tail fan and tucked webbed feet.
    const tail=new T.Group();tail.position.set(-.93,-.02,0);bird.add(tail);for(let i=0;i<7;i++){const z=(i-3)*.105;flatBetween(tail,i===0||i===6?feather:ivory,[.02,.01,z*.45],[-.88,.12,z*1.52],.087,.125)}
    // The same articulated feet and leg geometry are used in both roles.
    const legs=[];for(const s of [-1,1]){const g=new T.Group();bird.add(g);const thigh=tube(g,feetMat,[0,0,0],[0,-.25,0],.068),shin=tube(g,feetMat,[0,-.25,0],[0,-.50,0],.045),knee=ball(g,feetMat,0,-.25,0,.069,.069,.069);const foot=new T.Group();g.add(foot);ball(foot,feetMat,0,0,0,.12,.063,.09);for(let j=0;j<3;j++)ellBetween(foot,feetMat,[.015,0,0],[.33,-.012,(j-1)*.10],.039,.052);legs.push({s,g,thigh,shin,knee,foot})}
    // Feather surfaces use smoothly tapered, overlapping ellipsoids and independently hinged tips.
    function makeWing(s){const pivot=new T.Group();pivot.position.set(-.03,.20,s*.39);bird.add(pivot);const upper=new T.Group();pivot.add(upper);const tip=new T.Group();tip.position.set(-.27,-.04,s*1.72);upper.add(tip);
    const P=(x,y,z)=>[x,y,z*s];
    flatBetween(upper,ivory,P(.25,.01,.03),P(.03,.035,1.55),.155,.36);flatBetween(upper,white,P(.15,.05,.12),P(-.10,.055,1.48),.11,.32);flatBetween(upper,warm,P(-.30,-.025,.13),P(-.40,-.01,1.65),.115,.29);
    for(let i=0;i<10;i++){let z=.12+i*.16;flatBetween(upper,i%3===0?feather:ivory,P(-.05,.01,z),P(-.82-.15*Math.sin(i*.26),-.045,z+.24),.045,.135)}
    for(let i=0;i<8;i++){let z=.15+i*.195;flatBetween(upper,white,P(.12,.07,z),P(-.44,.04,z+.13),.048,.115)}
    const Q=(x,y,z)=>[x,y,z*s];flatBetween(tip,ivory,Q(.19,.015,-.20),Q(-.26,.015,1.11),.105,.22);flatBetween(tip,white,Q(.13,.04,-.12),Q(-.15,.035,.80),.083,.19);
    for(let i=0;i<8;i++){const z=.02+i*.145, x=-.15-i*.072, len=.77+.20*Math.sin(i*.41);const a=Q(.02-i*.04,.015,z),b=Q(x-len,-.025,z+.65-i*.016);flatBetween(tip,i>2?dark:dark2,a,b,.045,.123);if(i<4)flatBetween(tip,feather,a,Q(mix(a[0],b[0],.64),.04,z+.38),.049,.112)}
    for(let i=0;i<6;i++){const z=.08+i*.16;flatBetween(tip,ivory,Q(.13-i*.046,.06,z),Q(-.25-i*.061,.045,z+.18),.04,.11)}
    return {pivot,tip,s}}
    const wings=[makeWing(-1),makeWing(1)];
    Object.assign(ctx, { aircraft, bankRig, bird, tail, legs, wings });
  };
})(window.PelicanBike);
