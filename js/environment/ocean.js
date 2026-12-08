// pelican-bike | ocean
(function (PB) {
  'use strict';
  PB.modules.ocean = function (ctx) {
    const { T, scene } = ctx;
    const waterMat=new T.ShaderMaterial({uniforms:{time:{value:0}},vertexShader:`uniform float time;varying vec3 vP;varying vec3 vN;void main(){vec4 wp=modelMatrix*vec4(position,1.);float x=wp.x,z=wp.z;float a=x*.24+z*.18-time*.8,b=x*.7-z*.55+time*.92,c=x*1.3+z*.9-time*1.7;wp.y+=.17*sin(a)+.075*sin(b)+.035*sin(c);vP=wp.xyz;vN=normalize(vec3(-.17*.24*cos(a)-.075*.7*cos(b)-.035*1.3*cos(c),1.,-.17*.18*cos(a)+.075*.55*cos(b)-.035*.9*cos(c)));gl_Position=projectionMatrix*viewMatrix*wp;}`,fragmentShader:`uniform float time;varying vec3 vP;varying vec3 vN;void main(){vec3 n=normalize(vN+vec3(.028*sin(vP.z*7.+vP.x*4.+time),0.,.025*cos(vP.x*8.-vP.z*3.-time)));vec3 eye=normalize(cameraPosition-vP);float fres=pow(1.-max(dot(n,eye),0.),3.);float spec=pow(max(dot(reflect(-normalize(vec3(-.48,.43,.62)),n),eye),0.),55.);float streak=pow(max(0.,sin(vP.x*.73+vP.z*2.7+sin(vP.x*1.13)*2.-time*.7)),18.);vec3 water=mix(vec3(.025,.29,.36),vec3(.12,.50,.55),.5+.5*sin(vP.x*.06+vP.z*.09));water=mix(water,vec3(.60,.78,.80),fres*.88);water+=vec3(.17,.31,.28)*streak*.40+vec3(.9,.76,.43)*spec*.65;float d=length(cameraPosition-vP);water=mix(water,vec3(.65,.79,.81),1.-exp(-d*.009));gl_FragColor=vec4(water,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`});
    const water=new T.Mesh(new T.PlaneGeometry(350,350,200,200).rotateX(-Math.PI/2),waterMat);water.position.y=-.12;scene.add(water);
    Object.assign(ctx, { water, waterMat });
  };
})(window.PelicanBike);
