document.getElementById('retry').addEventListener('click',()=>location.reload());
// The geometry, materials, environment and animation below are generated locally.
// A pinned Three.js r160 build is loaded from one of three public CDNs.
(function boot(){
  const urls=['https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js','https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js','https://unpkg.com/three@0.160.0/build/three.min.js'];
  let i=0;
  function next(){if(window.THREE){try{window.PelicanBike.start()}catch(e){console.error(e);document.getElementById('loadingText').textContent='Unable to initialize the 3D scene. Make sure WebGL is enabled in your browser.';document.getElementById('retry').hidden=false}return}if(i>=urls.length){document.getElementById('loadingText').textContent='The Three.js library could not be loaded. Connect to the internet and reload this file.';document.getElementById('retry').hidden=false;return}const s=document.createElement('script');s.src=urls[i++];s.async=true;let done=false;const fail=()=>{if(done)return;done=true;clearTimeout(timer);s.remove();next()};const timer=setTimeout(fail,8000);s.onerror=fail;s.onload=()=>{if(done)return;done=true;clearTimeout(timer);next()};document.head.appendChild(s)}next();
})();
