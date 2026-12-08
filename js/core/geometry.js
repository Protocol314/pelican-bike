// pelican-bike | geometry
(function (PB) {
  'use strict';
  PB.modules.geometry = function (ctx) {
    const { T } = ctx;
    function mat(color,roughness=.64,metalness=0){return new T.MeshStandardMaterial({color,roughness,metalness})}
    const sphereGeo=new T.SphereGeometry(1,32,24),cylinderGeo=new T.CylinderGeometry(1,1,1,12,1),unitY=new T.Vector3(0,1,0);
    function ball(parent,m,x,y,z,sx,sy,sz){const o=new T.Mesh(sphereGeo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);parent.add(o);return o}
    function tube(parent,m,a,b,r1=.04,r2=r1){const p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p);const o=new T.Mesh(r1===r2?cylinderGeo:new T.CylinderGeometry(r2,r1,1,12),m);o.position.copy(p).add(q).multiplyScalar(.5);o.quaternion.setFromUnitVectors(unitY,d.clone().normalize());o.scale.set(r1===r2?r1:1,d.length(),r1===r2?r1:1);parent.add(o);return o}
    function ellBetween(parent,m,a,b,ry,rz){const p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p);const o=ball(parent,m,...p.clone().add(q).multiplyScalar(.5).toArray(),ry,d.length()/2,rz);o.quaternion.setFromUnitVectors(unitY,d.normalize());return o}
    function flatBetween(parent,m,a,b,thickness,width){const p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p),len=d.length();const y=d.clone().normalize(),x=y.clone().cross(unitY).normalize(),z=x.clone().cross(y).normalize();const o=ball(parent,m,...p.clone().add(q).multiplyScalar(.5).toArray(),width,len/2,thickness);o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));return o}
    function curved(parent,m,points,r=.05){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));const o=new T.Mesh(new T.TubeGeometry(curve,36,r,12,false),m);parent.add(o);return o}
    function ring(parent,m,r,thickness,x=0,y=0,z=0){const o=new T.Mesh(new T.TorusGeometry(r,thickness,12,56),m);o.position.set(x,y,z);parent.add(o);return o}
    Object.assign(ctx, { mat, sphereGeo, cylinderGeo, unitY, ball, tube, ellBetween, flatBetween, curved, ring });
  };
})(window.PelicanBike);
