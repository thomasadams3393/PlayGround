/* Universe Physics Simulator — sheets and catalog UI */
(function(){
  'use strict';
  const U = window.U;
  let sceneRef = null;
  const sheet=document.getElementById('sheet'), body=document.getElementById('sheetBody'), foot=document.getElementById('sheetFoot');

  function el(tag, cls, text){ const n=document.createElement(tag); if(cls)n.className=cls; if(text!=null)n.textContent=text; return n; }
  function open(title, eyebrow){
    document.getElementById('sheetTitle').textContent=title||'Catalog';
    document.getElementById('sheetEyebrow').textContent=eyebrow||'UNIVERSE';
    sheet.classList.add('open'); sheet.setAttribute('aria-hidden','false');
  }
  function close(){ sheet.classList.remove('open'); sheet.setAttribute('aria-hidden','true'); }

  U.UI = {
    setScene(s){ sceneRef=s; }, open, close,
    catalog(){
      body.innerHTML=''; foot.innerHTML='';
      const search=el('input','search'); search.placeholder='Search galaxies, systems, planets…'; body.appendChild(search);
      const grid=el('div','catalog-grid'); body.appendChild(grid);
      const entries=[];
      for(const e of (U.SCENE_LIST||[])) entries.push({title:e.name,sub:e.group,id:e.id,kind:'scene'});
      for(const [type,d] of Object.entries(U.BUILD_ITEMS||{})) entries.push({title:d.name||type,sub:d.group||d.category||'Catalog',id:type,kind:'body'});
      function draw(q){
        grid.innerHTML='';
        const needle=q.toLowerCase();
        entries.filter(e=>!needle||(e.title+' '+e.sub).toLowerCase().includes(needle)).forEach(e=>{
          const card=el('button','catalog-card');
          card.appendChild(el('strong','',e.title)); card.appendChild(el('span','',e.sub));
          card.onclick=()=>{ if(e.kind==='scene') U.event('load-scene',{id:e.id}); else U.event('build-body',{type:e.id}); };
          grid.appendChild(card);
        });
      }
      search.oninput=()=>draw(search.value); draw(''); open('Catalog','ADD & EXPLORE');
    },
    scenes(){
      body.innerHTML=''; foot.innerHTML='';
      const list=el('div','catalog-grid'); body.appendChild(list);
      for(const e of (U.SCENE_LIST||[])){ const card=el('button','catalog-card'); card.appendChild(el('strong','',e.name)); card.appendChild(el('span','',e.group)); card.onclick=()=>U.event('load-scene',{id:e.id}); list.appendChild(card); }
      open('Scenes','EXPLORE');
    },
    inspector(b){
      if(!b){ close(); return; }
      body.innerHTML=''; foot.innerHTML='';
      body.appendChild(el('h3','',b.labelText||b.name||b.type||'Object'));
      body.appendChild(el('p','muted',b.labelSub||b.cat||''));
      const rows=[['Type',b.type||b.cat],['Mass',U.fmtMass?U.fmtMass(b.massMsun,b.earthMass):String(b.massMsun||b.earthMass||'—')],['Radius',b.r!=null?U.fmt(b.r,3):'—']];
      rows.forEach(r=>{ const row=el('div','inspector-row'); row.appendChild(el('span','',r[0])); row.appendChild(el('b','',r[1])); body.appendChild(row); });
      if(!b.parentId) foot.appendChild(el('button','sheet-action','Fly to'));
      const action=foot.firstElementChild; if(action) action.onclick=()=>U.event('fly-to',{id:b.id});
      open('Inspector','OBJECT');
    },
    saves(){
      body.innerHTML=''; foot.innerHTML='';
      const name=el('input','search'); name.placeholder='Save name'; body.appendChild(name);
      const saveBtn=el('button','sheet-action','Save named universe'); body.appendChild(saveBtn);
      saveBtn.onclick=()=>{ U.save.saveNamed(name.value||'My Universe',sceneRef); U.UI.saves(); };
      const list=el('div','save-list'); body.appendChild(list);
      for(const item of U.save.index()){
        const row=el('div','save-row'); row.appendChild(el('strong','',item.name)); row.appendChild(el('span','muted',new Date(item.savedAt).toLocaleString()));
        const load=el('button','save-load','Load'); load.onclick=()=>U.event('load-save',{id:item.id});
        const remove=el('button','save-remove','×'); remove.onclick=()=>{U.save.remove(item.id);U.UI.saves();};
        row.append(load,remove); list.appendChild(row);
      }
      open('Saves','LOCAL STORAGE');
    },
    toast(msg,kind){ U.toast(msg,kind); }
  };

  document.getElementById('sheetClose').onclick=close;
  document.getElementById('sheetGrip').onclick=close;
  document.getElementById('catalogBtn').onclick=()=>U.UI.catalog();
  document.getElementById('sceneChip').onclick=()=>U.UI.scenes();
})();