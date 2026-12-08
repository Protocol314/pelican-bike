// pelican-bike | tokenSwap
(function (PB) {
  'use strict';
  PB.modules.tokenSwap = function (ctx) {
    const { T, $, TAU, clamp, mix, smooth, state, controls, keys, aircraft, bird, bike, road, ROAD_Y, GROUND_Y, BIKE_SCALE, BIRD_SCALE, posePair, placeRoad, modeUI, setPaused } = ctx;
    // The token engine is allocated once. Each ID is a deterministic barycentric sample
    // of a real source mesh. IDs, mesh membership, colors and local coordinates persist.
    const BIRD_TOKENS=8192,BIKE_TOKENS=4096,TOKEN_TOTAL=BIRD_TOKENS+BIKE_TOKENS,SWAP_TIME=5.2;
    let exchange=null,tokenData=null;const tokenMeshes=[],tokenMat=new T.MeshStandardMaterial({color:0xffffff,roughness:.60,metalness:.05});
    const tokenInstances=new T.InstancedMesh(new T.BoxGeometry(1,1,1),tokenMat,TOKEN_TOTAL);tokenInstances.instanceMatrix.setUsage(T.DynamicDrawUsage);tokenInstances.frustumCulled=false;tokenInstances.visible=false;aircraft.add(tokenInstances);
    function seeded(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
    function buildTokens(){const local=new Float32Array(TOKEN_TOTAL*3),from=new Float32Array(TOKEN_TOTAL*3),to=new Float32Array(TOKEN_TOTAL*3),cloud=new Float32Array(TOKEN_TOTAL*3),size=new Float32Array(TOKEN_TOTAL),angles=new Float32Array(TOKEN_TOTAL);const rr=seeded(0x70c31);const inv=new T.Matrix4().copy(aircraft.matrixWorld).invert();let cursor=0;
      const v0=new T.Vector3(),v1=new T.Vector3(),v2=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3(),matrix=new T.Matrix4();
      function populate(root,budget,kind){const items=[];root.traverse(mesh=>{if(!mesh.isMesh)return;const g=mesh.geometry,pos=g.getAttribute('position'),idx=g.getIndex(),tri=Math.floor((idx?idx.count:pos.count)/3);matrix.multiplyMatrices(inv,mesh.matrixWorld);const sums=new Float64Array(tri);let total=0;for(let i=0;i<tri;i++){const j=i*3;v0.fromBufferAttribute(pos,idx?idx.getX(j):j);v1.fromBufferAttribute(pos,idx?idx.getX(j+1):j+1);v2.fromBufferAttribute(pos,idx?idx.getX(j+2):j+2);a.copy(v0).applyMatrix4(matrix);b.copy(v1).applyMatrix4(matrix);c.copy(v2).applyMatrix4(matrix);total+=u.subVectors(b,a).cross(v.subVectors(c,a)).length()*.5;sums[i]=total}items.push({mesh,pos,idx,sums,area:total,kind,n:8});});
        const available=budget-items.length*8;if(available<0)throw new Error('Token budget too small');const weighted=items.reduce((n,m)=>n+Math.sqrt(m.area),0);let used=0;for(const m of items){const exact=available*Math.sqrt(m.area)/weighted;const n=Math.floor(exact);m.n+=n;m.remainder=exact-n;used+=n}const order=items.slice().sort((a,b)=>b.remainder-a.remainder);for(let i=0;i<available-used;i++)order[i].n++;
        for(const m of items){m.first=cursor;m.rank=rr();tokenMeshes.push(m);const color=m.mesh.material.color||new T.Color(0xffffff);const base=clamp(Math.sqrt(m.area/m.n)*.95,.016,.096);for(let k=0;k<m.n;k++,cursor++){const sample=(k+rr())/m.n*m.area;let lo=0,hi=m.sums.length-1;while(lo<hi){const mid=(lo+hi)>>1;if(m.sums[mid]<sample)lo=mid+1;else hi=mid}const j=lo*3;v0.fromBufferAttribute(m.pos,m.idx?m.idx.getX(j):j);v1.fromBufferAttribute(m.pos,m.idx?m.idx.getX(j+1):j+1);v2.fromBufferAttribute(m.pos,m.idx?m.idx.getX(j+2):j+2);const r=Math.sqrt(rr()),t=rr(),w=cursor*3;v0.multiplyScalar(1-r).addScaledVector(v1,r*(1-t)).addScaledVector(v2,r*t);local.set(v0.toArray(),w);size[cursor]=base;angles[cursor]=rr()*TAU;const z=rr()*2-1,az=rr()*TAU,rad=Math.cbrt(rr()),horizontal=Math.sqrt(1-z*z);cloud[w]=Math.cos(az)*horizontal*rad*2.5;cloud[w+1]=z*rad*1.48;cloud[w+2]=Math.sin(az)*horizontal*rad*1.8;tokenInstances.setColorAt(cursor,color)}m.last=cursor;}
      }
      populate(bird,BIRD_TOKENS,0);populate(bike,BIKE_TOKENS,1);if(cursor!==TOKEN_TOTAL)throw new Error('Token budget mismatch');tokenInstances.instanceColor.needsUpdate=true;
      // Evenly spaced component thresholds, not frame-rate-dependent random effects.
      tokenMeshes.slice().sort((a,b)=>a.rank-b.rank).forEach((m,i)=>m.rank=(i+.5)/tokenMeshes.length);
      return {local,from,to,cloud,size,angles};
    }
    function captureTokens(dest){const {local}=tokenData,inv=new T.Matrix4().copy(aircraft.matrixWorld).invert(),mat=new T.Matrix4(),v=new T.Vector3();for(const m of tokenMeshes){mat.multiplyMatrices(inv,m.mesh.matrixWorld);for(let i=m.first;i<m.last;i++){const k=i*3;v.fromArray(local,k).applyMatrix4(mat);dest[k]=v.x;dest[k+1]=v.y;dest[k+2]=v.z}}}
    function resetTokens(){exchange=null;tokenInstances.visible=false;for(const m of tokenMeshes)m.mesh.visible=true;$('#swap').disabled=false;$('#swapPanel').dataset.busy='false';$('#tokenPhase').textContent='ASSEMBLED';$('#tokenCount').textContent='0';$('#tokenDetails').textContent=`8,192 bird · 4,096 bicycle · ${tokenMeshes.length} meshes`;$('#progressFill').style.width='0%';$('#progress').setAttribute('aria-valuenow','0');modeUI()}
    function beginSwap(){if(exchange)return;const s=state;keys.clear();if(s.paused)setPaused(false);const next=s.mode==='flight'?'ride':'flight';posePair(s.mode);if(!tokenData)tokenData=buildTokens();captureTokens(tokenData.from);posePair(next);captureTokens(tokenData.to);posePair(s.mode);const destAlt=next==='ride'?GROUND_Y:Number(controls.height.value);if(next==='ride'){s.roadHeading=s.heading;s.roadAlong=0;s.lane=1.10;s.roadX=s.x-Math.sin(s.heading)*s.lane;s.roadZ=s.z-Math.cos(s.heading)*s.lane;placeRoad();road.visible=true;road.position.y=-1.05;}
      exchange={elapsed:0,from:s.mode,to:next,sourceAlt:s.alt,destAlt,phase:'',destPose:false};tokenInstances.visible=false;$('#swap').disabled=true;$('#swapText').textContent='Exchanging roles…';$('#swapPanel').dataset.busy='true';$('#swapPanel').dataset.revealed='true';$('#modeCode').textContent='01 ⇄ 02';$('#modeSubtitle').textContent='Tokenizing / exchanging roles';$('#tokenDetails').textContent=`8,192 bird · 4,096 bicycle · ${tokenMeshes.length} meshes`;
    }
    function renderExchange(dt){const e=exchange,s=state;if(!e)return;e.elapsed=Math.min(SWAP_TIME,e.elapsed+dt);const p=e.elapsed/SWAP_TIME;let phase,encode=0,decode=0,morph=0,spread=0,arc=0;
      if(p<.15){phase='01 / TOKENIZE';encode=smooth(p/.15)}else if(p<.36){phase='02 / DISPERSE';encode=1;spread=smooth((p-.15)/.21)}else if(p<.66){phase='03 / ROLE SWAP';encode=1;spread=1;morph=smooth((p-.36)/.30);arc=Math.sin(Math.PI*morph)}else if(p<.88){phase='04 / REASSEMBLE';encode=1;morph=1;spread=1-smooth((p-.66)/.22)}else{phase='05 / DECODE';encode=1;morph=1;decode=smooth((p-.88)/.12)}
      if(p>=.36&&!e.destPose){posePair(e.to);e.destPose=true}
      s.alt=mix(e.sourceAlt,e.destAlt,smooth((p-.13)/.74));aircraft.position.set(s.x,s.alt,s.z);aircraft.rotation.set(0,s.heading,0);if(e.to==='ride')road.position.y=mix(-1.05,0,smooth((p-.12)/.54));else road.position.y=mix(0,-1.05,smooth((p-.24)/.65));
      const {from,to,cloud,size,angles}=tokenData,mat=tokenInstances.instanceMatrix.array;let active=0,activeBird=0;const sourceGround=e.from==='ride';const sourceBird=sourceGround?BIRD_SCALE:1,destBird=sourceGround?1:BIRD_SCALE,sourceBike=sourceGround?BIKE_SCALE:1,destBike=sourceGround?1:BIKE_SCALE;
      for(const m of tokenMeshes){const visible=p<.15?encode<m.rank:p>=.88?decode>=1-m.rank:false;m.mesh.visible=visible;if(!visible){active+=m.n;if(m.kind===0)activeBird+=m.n}const sign=m.kind===0?1:-1;const ratio=m.kind===0?mix(sourceBird,destBird,morph):mix(sourceBike,destBike,morph);for(let i=m.first;i<m.last;i++){const j=i*3,k=i*16;if(visible){mat[k]=mat[k+5]=mat[k+10]=.000001;mat[k+1]=mat[k+2]=mat[k+3]=mat[k+4]=mat[k+6]=mat[k+7]=mat[k+8]=mat[k+9]=mat[k+11]=mat[k+12]=mat[k+14]=0;mat[k+13]=-1000;mat[k+15]=1;continue}
          const x=mix(from[j],to[j],morph),y=mix(from[j+1],to[j+1],morph),z=mix(from[j+2],to[j+2],morph);const spin=angles[i]+p*TAU*1.1;const sx=cloud[j],sy=cloud[j+1],sz=cloud[j+2];const rot=sign*morph*Math.PI*.8;const px=x+spread*(sx*Math.cos(rot)-sz*Math.sin(rot))*.86;const rawY=y+spread*(sy+.55)+arc*(m.kind===0?.65:-.20);const py=mix(rawY,Math.max(rawY,ROAD_Y-s.alt+.08),smooth(spread*4));const pz=z+spread*(sx*Math.sin(rot)+sz*Math.cos(rot)+sign*2.05)+sign*arc*.78;const scale=size[i]*ratio*(1+spread*.20),co=Math.cos(spin)*scale,si=Math.sin(spin)*scale;
          mat[k]=co;mat[k+1]=0;mat[k+2]=-si;mat[k+3]=0;mat[k+4]=0;mat[k+5]=scale;mat[k+6]=0;mat[k+7]=0;mat[k+8]=si;mat[k+9]=0;mat[k+10]=co;mat[k+11]=0;mat[k+12]=px;mat[k+13]=py;mat[k+14]=pz;mat[k+15]=1;
      }}tokenInstances.instanceMatrix.needsUpdate=true;tokenInstances.visible=true;if(e.phase!==phase){e.phase=phase;$('#tokenPhase').textContent=phase}$('#tokenCount').textContent=active.toLocaleString('en-US');$('#tokenDetails').textContent=`Bird ${activeBird.toLocaleString('en-US')}/8,192 · Bike ${(active-activeBird).toLocaleString('en-US')}/4,096`;$('#progressFill').style.width=(p*100).toFixed(1)+'%';$('#progress').setAttribute('aria-valuenow',String(Math.round(p*100)));$('#altRead').innerHTML=s.alt.toFixed(1)+'<em>m</em>';
      if(p>=1){s.mode=e.to;s.alt=e.destAlt;road.visible=s.mode==='ride';road.position.y=0;resetTokens();posePair(s.mode);ctx.updateRig(0,true);$('#tokenDetails').textContent=`12,288 IDs conserved · ${tokenMeshes.length} meshes · 5.2 s`;$('#progressFill').style.width='100%';$('#progress').setAttribute('aria-valuenow','100');}
    }
    function initTokens() {
      // Sample the original flight pose to retain its deterministic allocation of IDs.
      // No frame is rendered until the visible cycling pose has been restored.
      posePair('flight');
      tokenData=buildTokens();
      posePair(state.mode);
      resetTokens();
    }
    function getExchange() { return exchange; }
    function getBenchmarkState() {
      return {version:'2.1.0', mode:state.mode, phase:exchange?.phase||'ASSEMBLED',
        progress:exchange?exchange.elapsed/SWAP_TIME:Number($('#progress').getAttribute('aria-valuenow'))/100,
        activeTokens:tokenMeshes.reduce((n,m)=>n+(m.mesh.visible?0:m.n),0),
        totalTokens:TOKEN_TOTAL,birdTokens:BIRD_TOKENS,bicycleTokens:BIKE_TOKENS,
        meshCount:tokenMeshes.length,altitude:state.alt,paused:state.paused};
    }
    Object.assign(ctx, { initTokens, resetTokens, beginSwap, renderExchange, getExchange, getBenchmarkState, SWAP_TIME });
  };
})(window.PelicanBike);
