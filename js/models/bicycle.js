// pelican-bike | bicycle
(function (PB) {
  'use strict';
  PB.modules.bicycle = function (ctx) {
    const { T, bankRig, TAU, ball, tube, curved, ring, frameMat, frameHighlight, rubber, rimMat, steel, seatMat, gripMat, leather, chainMat, white } = ctx;
    // A road bicycle, including actual tire, rim, hubs, spokes, frame, fork, cockpit and drive train.
    const bike=new T.Group();bike.position.set(-.21,.50,0);bankRig.add(bike);
    const R=.465, wheelY=R+.025, rearX=-.69, frontX=.69;
    function makeWheel(x){const group=new T.Group();group.position.set(x,wheelY,0);bike.add(group);const spin=new T.Group();group.add(spin);ring(spin,rubber,R-.037,.045);ring(spin,rimMat,R-.097,.018);ring(spin,steel,R-.071,.008,0,0,.028);ring(spin,steel,R-.071,.008,0,0,-.028);for(let i=0;i<20;i++){const a=i*TAU/20;const z=i%2?.047:-.047;const b=a+(i%2?.10:-.10);tube(spin,steel,[Math.cos(b)*.039,Math.sin(b)*.039,z],[Math.cos(a)*(R-.107),Math.sin(a)*(R-.107),0],.0047)}tube(spin,steel,[0,0,-.075],[0,0,.075],.041);return spin}
    const rear=makeWheel(rearX),front=makeWheel(frontX);
    const A=[rearX,wheelY,0], B=[-.04,.52,0], C=[-.33,1.11,0], D=[.46,1.11,0], E=[.51,.93,0];
    for(const [a,b,r] of [[B,C,.034],[C,D,.031],[D,E,.043],[E,B,.037]]){tube(bike,frameMat,a,b,r);ball(bike,frameMat,...a,r,r,r)}
    for(const s of [-1,1]){tube(bike,frameMat,[rearX,wheelY,s*.065],[B[0],B[1],s*.048],.020);tube(bike,frameMat,[rearX,wheelY,s*.065],[C[0],C[1],s*.023],.018);curved(bike,frameMat,[[D[0],D[1],s*.03],[.52,.87,s*.055],[.62,.60,s*.07],[frontX,wheelY,s*.073]],.026)}
    // Accent paint and a narrow top-tube label made of geometry.
    tube(bike,frameHighlight,[.22,.79,0],[.32,.86,0],.038);tube(bike,steel,[-.30,1.04,0],[-.40,1.32,0],.024);const saddle=ball(bike,seatMat,-.42,1.34,0,.19,.045,.105);saddle.rotation.z=-.05;ball(bike,seatMat,-.25,1.33,0,.088,.031,.044);tube(bike,steel,[.44,1.08,0],[.40,1.27,0],.024);tube(bike,steel,[.40,1.27,0],[.55,1.29,0],.021);
    curved(bike,steel,[[.56,1.29,-.22],[.55,1.30,-.10],[.55,1.29,0],[.55,1.30,.10],[.56,1.29,.22]],.020);
    for(const s of [-1,1]){curved(bike,gripMat,[[.56,1.29,s*.12],[.58,1.29,s*.22],[.64,1.22,s*.23],[.60,1.16,s*.23]],.026);curved(bike,steel,[[.59,1.26,s*.21],[.66,1.20,s*.22],[.67,1.16,s*.23]],.012)}
    curved(bike,chainMat,[[.56,1.26,.16],[.40,1.09,.11],[.48,.85,.08],[.59,.66,.064]],.006);
    // Crankset rotates with the rear wheel; pedal platforms counter-rotate to remain level.
    const crank=new T.Group();crank.position.set(B[0],B[1],0);bike.add(crank);ring(crank,steel,.107,.014,0,0,.076);for(let i=0;i<12;i++){const a=i*TAU/12;tube(crank,steel,[Math.cos(a)*.10,Math.sin(a)*.10,.076],[Math.cos(a)*.124,Math.sin(a)*.124,.076],.009)}tube(crank,steel,[0,0,-.105],[0,0,.105],.027);const pedals=[];
    for(const s of [-1,1]){tube(crank,rimMat,[0,0,s*.105],[s*.157,0,s*.117],.016);const p=new T.Group();p.position.set(s*.157,0,s*.15);crank.add(p);const m=new T.Mesh(new T.BoxGeometry(.11,.025,.09),rubber);p.add(m);for(const q of [-1,1])ball(p,frameHighlight,q*.043,0,0,.011,.009,.039);pedals.push(p)}
    ring(rear,steel,.057,.009,0,0,.078);for(const d of [-1,1])tube(bike,chainMat,[rearX,wheelY+d*.055,.076],[B[0],B[1]+d*.111,.076],.009);
    // Small bottle mounted in the frame gives an additional visual reference for scale.
    const bottle=ball(bike,white,.12,.74,.018,.055,.115,.055);bottle.rotation.z=-.72;const cap=ball(bike,frameHighlight,.19,.82,.018,.040,.027,.039);cap.rotation.z=-.72;
    Object.assign(ctx, { bike, R, wheelY, rear, front, crank, pedals });
  };
})(window.PelicanBike);
