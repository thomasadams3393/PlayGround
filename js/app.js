/* Universe Physics Simulator — phone app shell and runtime */
(function(){
  'use strict';
  const U=window.U, canvas=document.getElementById('sky');
  let scene, playing=true, speedIndex=2, mode='sandbox', drag=null, pointers=new Map();
  let last=performance.now(), clockAcc=0, saveAcc=0, toastTimer;

  function loadScene(id){
    const next=U.buildScene(id||'milky-way');
    if(!next){ U.toast('Scene unavailable','bad'); return; }
    scene=next; U.UI.setScene(scene); U.R.resize();
    document.getElementById('sceneName').textContent=scene.name;
    U.UI.close(); updateCount(); U.toast('Loaded '+scene.name);
  }
  function updateCount(){
    const c=U.countBodies(scene);
    document.getElementById('bodyCount').textContent=c.total;
  }
  function setPlay(v){ playing=v; document.getElementById('playIcon').innerHTML=playing?'<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>':'<path d="M8 5l11 7-11 7z"/>'; }
  function setSpeed(i){ speedIndex=U.clamp(i,0,U.SPEEDS.length-1); document.getElementById('speedText').textContent=U.SPEEDS[speedIndex]+'×'; }

  U.R.init(canvas); U.R.dprCap=2;
  U.R.resize();
  const restored=U.save.restoreAutosave();
  if(restored) { scene=restored; U.UI.setScene(scene); document.getElementById('sceneName').textContent=scene.name||'Restored Universe'; }
  else loadScene('milky-way');

  canvas.addEventListener('pointerdown',e=>{
    canvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===1){
      const b=U.pickScreen(scene,e.clientX,e.clientY);
      drag={startX:e.clientX,startY:e.clientY,lastX:e.clientX,lastY:e.clientY,b,pointer:e.pointerId,t:performance.now()};
      canvas.classList.add('grabbing');
    }
  });
  canvas.addEventListener('pointermove',e=>{
    const p=pointers.get(e.pointerId); if(!p)return;
    const dx=e.clientX-p.x, dy=e.clientY-p.y; p.x=e.clientX;p.y=e.clientY;
    if(pointers.size===1 && drag){
      if(drag.b && mode==='sandbox'){ const sx=drag.lastX-drag.startX, sy=drag.lastY-drag.startY; drag.lastX=e.clientX;drag.lastY=e.clientY; }
      else { scene.camera.x-=dx/scene.camera.zoom; scene.camera.y-=dy/scene.camera.zoom; }
      drag.lastX=e.clientX; drag.lastY=e.clientY;
    } else if(pointers.size>=2){
      const vals=[...pointers.values()]; const d0=Math.hypot(vals[0].x-vals[1].x,vals[0].y-vals[1].y); const cx=(vals[0].x+vals[1].x)*.5, cy=(vals[0].y+vals[1].y)*.5;
      if(drag&&drag.pinDistance) scene.camera.zoom=U.clamp(drag.pinZoom*d0/drag.pinDistance,scene.minZoom,scene.maxZoom);
      else if(vals.length>=2){drag.pinDistance=d0;drag.pinZoom=scene.camera.zoom;}
      U.clampCamera(scene);
    }
  });
  function pointerup(e){
    pointers.delete(e.pointerId);
    if(drag && drag.pointer===e.pointerId){
      if(drag.b){ U.UI.inspector(drag.b); }
      else if(performance.now()-drag.t<220){ const b=U.pickScreen(scene,e.clientX,e.clientY); if(b)U.UI.inspector(b); }
      drag=null;
    }
    canvas.classList.remove('grabbing');
  }
  canvas.addEventListener('pointerup',pointerup); canvas.addEventListener('pointercancel',pointerup);
  canvas.addEventListener('wheel',e=>{ e.preventDefault(); const z=Math.exp(-e.deltaY*.001); scene.camera.zoom=U.clamp(scene.camera.zoom*z,scene.minZoom,scene.maxZoom); U.clampCamera(scene); },{passive:false});

  document.getElementById('playBtn').onclick=()=>setPlay(!playing);
  document.getElementById('slowerBtn').onclick=()=>setSpeed(speedIndex-1);
  document.getElementById('fasterBtn').onclick=()=>setSpeed(speedIndex+1);
  document.getElementById('modeBtn').onclick=()=>{ mode=mode==='sandbox'?'observe':'sandbox'; document.getElementById('modeText').textContent=mode==='sandbox'?'Sandbox':'Observe'; document.getElementById('modeBtn').classList.toggle('observe',mode==='observe'); };
  document.getElementById('menuBtn').onclick=()=>U.UI.saves();
  document.getElementById('clockChip').onclick=()=>U.UI.inspector(null);

  window.addEventListener('ups:load-scene',e=>loadScene(e.detail.id));
  window.addEventListener('ups:load-save',e=>{ try{scene=U.save.load(e.detail.id);U.UI.setScene(scene);U.UI.close();U.toast('Save loaded');}catch(err){U.toast(err.message,'bad');} });
  window.addEventListener('ups:fly-to',e=>{ const b=scene.bodyMap.get(e.detail.id); if(b){const z=U.closeZoom(scene,b,86);U.cameraTo(scene,b.x,b.y,z,{followId:b.id,name:b.name});U.UI.close();} });
  window.addEventListener('ups:build-body',e=>{ if(mode!=='sandbox')return; const d=U.BUILD_ITEMS&&U.BUILD_ITEMS[e.detail.type]; if(!d)return; const b=U.makeBody(e.detail.type,{name:d.name||e.detail.type,x:scene.camera.x,y:scene.camera.y,physMass:d.physMass||1,r:d.r||.5,visualR:d.r||.5,label:true}); U.addBody(scene,b); U.UI.close();U.UI.inspector(b);updateCount(); });
  window.addEventListener('ups:toast',e=>{ const d=e.detail; const n=document.getElementById('toast'); n.textContent=d.msg||'';n.className='toast show'+(d.kind?' '+d.kind:'');clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.className='toast',d.ms||2200); });

  function frame(now){
    const dt=Math.min(.05,(now-last)/1000); last=now;
    if(playing){ const simDt=dt*U.SPEEDS[speedIndex]; U.advancePhysics(scene,simDt); clockAcc+=dt; }
    U.updateCamera(scene,dt);
    U.R.render(scene, now/1000);
    saveAcc+=dt;if(saveAcc>8){saveAcc=0;U.save.autosave(scene);}
    const yr=scene.elapsed*365.25*86400/31557600;
    document.getElementById('clockText').textContent=U.fmtAge?U.fmtAge(yr):Math.round(yr)+' yr';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();