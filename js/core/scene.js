// pelican-bike | scene
(function (PB) {
  'use strict';
  PB.modules.scene = function (ctx) {
    const { T, $ } = ctx;
    const scene=new T.Scene();scene.background=new T.Color(0xa9d1dd);scene.fog=new T.FogExp2(0xaed1d9,.011);
    const camera=new T.PerspectiveCamera(42,innerWidth/innerHeight,.1,360);
    const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.17;$('#stage').appendChild(renderer.domElement);renderer.domElement.tabIndex=0;
    const hemi=new T.HemisphereLight(0xe4f3ff,0x6c8991,2.0);scene.add(hemi);
    const key=new T.DirectionalLight(0xffe0ad,3.0);key.position.set(-8,12,7);scene.add(key);const rim=new T.DirectionalLight(0xd5f0ff,1.65);rim.position.set(7,5,-9);scene.add(rim);
    const sky=new T.Mesh(new T.SphereGeometry(260,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{},vertexShader:`varying vec3 vDir; void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vDir;void main(){vec3 d=normalize(vDir);float h=clamp(d.y,0.,1.);vec3 a=vec3(.73,.87,.89),b=vec3(.25,.58,.75);vec3 c=mix(a,b,pow(h,.62));float sun=dot(d,normalize(vec3(-.48,.43,.62)));c+=vec3(.24,.16,.07)*pow(max(sun,0.),12.);c=mix(c,vec3(1.,.94,.73),smoothstep(.9985,.9991,sun));gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`}));sky.frustumCulled=false;scene.add(sky);
    Object.assign(ctx, { scene, camera, renderer, sky });
  };
})(window.PelicanBike);
