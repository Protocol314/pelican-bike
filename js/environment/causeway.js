// pelican-bike | causeway
(function (PB) {
  'use strict';
  PB.modules.causeway = function (ctx) {
    const { T, scene, R, wheelY, mat } = ctx;
    // Coastal causeway, aligned with the heading at which the rider touches down.
    const ROAD_Y=.65, BIKE_SCALE=1.70, BIRD_SCALE=.48, GROUND_Y=ROAD_Y-(wheelY-(R-.037+.045))*BIKE_SCALE;
    const road=new T.Group();scene.add(road);road.visible=true;
    const roadDeck=mat(0x5e686a,.98),roadEdge=mat(0xb3b7ad,.93),roadLine=mat(0xf1d07a,.91),roadWhite=mat(0xd7e2dc,.92);
    function boxPart(parent,m,x,y,z,sx,sy,sz){const o=new T.Mesh(new T.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);parent.add(o);return o}
    boxPart(road,roadDeck,0,.37,0,264,.56,7.2);for(const side of [-1,1]){boxPart(road,roadEdge,0,.60,side*3.54,264,.21,.22);boxPart(road,roadWhite,0,.655,side*3.05,264,.009,.085)}
    for(let i=-43;i<=43;i++){boxPart(road,roadLine,i*3,.655,0,1.45,.009,.095);if(i%4===0)for(const side of [-1,1])boxPart(road,roadEdge,i*3,-.10,side*2.7,.48,.90,.55)}
    function placeRoad(){const s=ctx.state;const a=s.roadHeading,along=Math.round(s.roadAlong/3)*3;road.rotation.y=a;road.position.x=s.roadX+Math.cos(a)*along;road.position.z=s.roadZ-Math.sin(a)*along;}
    Object.assign(ctx, { road, ROAD_Y, GROUND_Y, BIKE_SCALE, BIRD_SCALE, placeRoad });
  };
})(window.PelicanBike);
