/* Universe Physics Simulator — save and migration layer */
(function(){
  'use strict';
  const U = window.U;
  const INDEX_KEY = 'ups.saves.v2';
  const AUTOSAVE_KEY = 'ups.autosave.v2';

  function cloneScene(scene){
    if(!scene) return null;
    return JSON.parse(JSON.stringify(scene, (key, value) => value instanceof Map ? null : value));
  }
  function serialize(scene){
    const clean = cloneScene(scene);
    if(clean && clean.bodyMap) delete clean.bodyMap;
    return {version:2, savedAt:Date.now(), scene:clean};
  }
  function migrate(data){
    if(!data) throw new Error('Save is empty');
    if(!data.scene && data.bodies) data = {version:1, scene:data};
    const scene = data.scene || data;
    scene.version = 2;
    scene.bodies = Array.isArray(scene.bodies) ? scene.bodies : [];
    scene.bodyMap = new Map(scene.bodies.map(b => [b.id, b]));
    scene.galaxies = scene.galaxies || [];
    scene.clusters = scene.clusters || [];
    scene.edges = scene.edges || [];
    scene.fx = scene.fx || [];
    scene.camera = scene.camera || {x:0,y:0,zoom:40,minZoom:1e-6,maxZoom:5e8,followId:null,anim:null};
    scene.elapsed = scene.elapsed || 0;
    scene.realTime = scene.realTime || 0;
    scene.nextId = scene.nextId || scene.bodies.length + 1;
    for(const b of scene.bodies){ b.dead = !!b.dead; }
    return scene;
  }
  function readIndex(){
    try{ const v = JSON.parse(localStorage.getItem(INDEX_KEY)||'[]'); return Array.isArray(v) ? v : []; }catch(e){ return []; }
  }
  function writeIndex(items){ localStorage.setItem(INDEX_KEY, JSON.stringify(items)); }

  U.save = {
    index: readIndex,
    serialize,
    clone:cloneScene,
    migrate,
    saveNamed(name, scene){
      const n = String(name||'Unnamed universe').trim().slice(0,60) || 'Unnamed universe';
      const items = readIndex();
      const id = 'save-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);
      const data = serialize(scene);
      localStorage.setItem('ups.save.'+id, JSON.stringify(data));
      items.unshift({id,name:n,savedAt:data.savedAt,count:scene.bodies.filter(b=>!b.dead&&!b.decor).length});
      writeIndex(items.slice(0,30));
      U.toast('Saved “'+n+'”');
      return id;
    },
    load(id){
      const raw = localStorage.getItem('ups.save.'+id);
      if(!raw) throw new Error('Save not found');
      return migrate(JSON.parse(raw));
    },
    remove(id){
      localStorage.removeItem('ups.save.'+id);
      writeIndex(readIndex().filter(x=>x.id!==id));
    },
    autosave(scene){
      try{ localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(serialize(scene))); }catch(e){ }
    },
    restoreAutosave(){
      try{ const raw=localStorage.getItem(AUTOSAVE_KEY); return raw ? migrate(JSON.parse(raw)) : null; }catch(e){ return null; }
    }
  };
})();