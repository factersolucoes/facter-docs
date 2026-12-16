/* Side menu in sections: two groupings of the Truck menu, the same items and permissions as apps/web/src/app/shell/app-shell.tsx */
/* a url inside a custom property resolves against the kit stylesheet, so the icon folder goes absolute */
const ICONS=new URL('icons/',document.currentScript.src).href;
const ic=(n,c='s16',fill)=>`<span class="ic ${c}" style="--i:url(${ICONS}${n}${fill?'-fill':''}.svg)"></span>`;
const IT={
  home:{l:'Início',i:'house'},
  os:{l:'Ordens de serviço',i:'wrench',perm:'work_order.view',eb:'Oficina'},
  yard:{l:'Pátio',i:'garage',perm:'work_order.view',eb:'Oficina'},
  checklists:{l:'Checklists',i:'clipboard-text',perm:'checklist.view',kids:[['Inspeções','list-checks'],['Modelos','note-pencil']]},
  prev:{l:'Preventiva',i:'toolbox',kids:[['Agenda','calendar-dots','preventive.view'],['Portaria','door-open','meter.record']]},
  stock:{l:'Estoque',i:'package',perm:'part.view',mod:'stock'},
  req:{l:'Solicitações de peças',i:'hand-arrow-down',perm:'part_request.approve',mod:'stock'},
  tires:{l:'Pneus',i:'tire',perm:'part.view',mod:'tires',kids:[['Estoque de pneus','list-bullets'],['Movimentação','arrows-down-up']]},
  assets:{l:'Ativos',i:'truck-trailer',perm:'vehicle.view',kids:[['Veículos','truck'],['Conjuntos','link-simple']]},
  carriers:{l:'Transportadoras',i:'buildings',perm:'vehicle.view'},
  shops:{l:'Oficinas parceiras',i:'storefront',perm:'vehicle.view'},
  people:{l:'Pessoas',i:'users-three',perm:'employee.view',kids:[['Oficina','wrench'],['Liderança','user-gear'],['Cargos','identification-badge'],['Turnos','clock']]},
  analytics:{l:'Analytics',i:'chart-line-up',perm:'indicator.view',mod:'analytics',kids:[['Metas','target']]},
};
const END=[['Novidades','megaphone-simple'],['Configurações','gear-six']];
const GROUPS={
  A:[['Principal',['home']],['Operação',['os','yard','checklists','prev']],['Materiais',['stock','req','tires']],['Cadastros',['assets','carriers','shops','people']],['Gestão',['analytics']]],
  B:[['Principal',['home','analytics']],['Manutenção',['os','yard','prev','checklists']],['Peças e pneus',['stock','req','tires']],['Cadastros',['assets','carriers','shops','people']]]};
const ALL=['work_order.view','checklist.view','preventive.view','meter.record','part.view','part_request.approve','vehicle.view','employee.view','indicator.view'];
/* who is looking: permissions from the role matrix (papeis-e-permissoes.md), modules from the plan, and where they are */
const WHO={
  gestor:{perms:ALL,mods:['stock','tires','analytics'],at:['os']},
  grupo:{perms:ALL,mods:['stock','tires','analytics'],at:['tires','Movimentação']},
  mecanico:{perms:['work_order.view','checklist.view','meter.record','part.view','vehicle.view'],mods:['stock','tires','analytics'],at:['os']},
  portaria:{perms:['meter.record','vehicle.view'],mods:['stock','tires','analytics'],at:['prev','Portaria']},
  plano:{perms:ALL,mods:[],at:['os']}};
function visible(id,w){const it=IT[id];if(it.mod&&!w.mods.includes(it.mod))return null;if(it.perm&&!w.perms.includes(it.perm))return null;
  const kids=it.kids?it.kids.filter(k=>!k[2]||w.perms.includes(k[2])):null;if(kids&&!kids.length)return null;return {...it,id,kids};}
const sections=(dir,w)=>GROUPS[dir].map(([t,ids])=>[t,ids.map(id=>visible(id,w)).filter(Boolean)]).filter(([,its])=>its.length);
function aside(dir,w,exp){const [atId,atKid]=w.at;
  const item=it=>{const on=it.id===atId,open=on&&it.kids&&atKid!=null;
    return `<div class="fx-ni ${on?'on':''}" title="${it.l}">${on?'<i class="fx-bar"></i>':''}<span class="fx-nib">${ic(it.i,'s16',on)}</span>${exp?`<span class="fx-nil">${it.l}</span>${it.kids?ic(open?'caret-down':'caret-right','s12 fx-car'):''}`:''}</div>`
      +(exp&&open?`<div class="fx-sub">${it.kids.map(([l,i])=>`<div class="fx-ni nested ${l===atKid?'on':''}"><span class="fx-nib">${ic(i,'s16',l===atKid)}</span><span class="fx-nil">${l}</span></div>`).join('')}</div>`:'');};
  const secs=sections(dir,w).map(([t,its],n)=>`<div class="ml-s">${exp?`<div class="ml-sec">${t}</div>`:n?'<i class="ml-div"></i>':''}${its.map(item).join('')}</div>`).join('');
  return `<aside class="fx-side ml-side ${exp?'exp':''}"><div class="fx-logo">${FX.logo(26)}${exp?'<span class="fx-ldiv"></span><span class="fx-lw"><span class="fx-brand"><span>Facter</span> <b>Truck</b></span><span class="fx-tag">Gestão inteligente de frotas</span></span>':''}</div>
    <nav class="fx-nav-l">${secs}<div class="fx-end">${END.map(([l,i])=>`<div class="fx-ni" title="${l}"><span class="fx-nib">${ic(i)}</span>${exp?`<span class="fx-nil">${l}</span>`:''}</div>`).join('')}</div></nav></aside>`;}
function title(w){const [id,k]=w.at,it=IT[id];return k!=null?[it.l,k]:[it.eb||'',it.l];}
const page=()=>`<div class="ml-page">${FX.sk(320,40,10)}<div class="ml-rows">${[0,1,2,3,4,5].map(()=>`<div class="ml-row">${FX.sk(88,26,6)}<div class="ml-col">${FX.sk('46%',14)}${FX.sk('28%',12)}</div>${FX.sk(96,26,99)}</div>`).join('')}</div></div>`;
/* phone: the bar keeps its four shortcuts; Mais opens the rest of the menu in a sheet, in the same sections. A section left with nothing disappears. */
const BAR=['home','assets','os','yard'];
function sheet(dir,w){const [atId]=w.at;
  const secs=sections(dir,w).map(([t,its])=>[t,its.filter(it=>!BAR.includes(it.id))]).filter(([,its])=>its.length);
  return `<div class="ml-ovl"><div class="ml-sheet"><i class="g"></i><div class="ml-sh"><h3>Mais</h3><span class="x" aria-label="Fechar">${ic('x','s20')}</span></div><div class="ml-sb">
    ${secs.map(([t,its])=>`<div class="ml-psec">${t}</div><div class="ml-grid">${its.map(it=>`<span class="ml-tile ${it.id===atId?'on':''}"><span class="ib">${ic(it.i,'s20',it.id===atId)}</span><span class="l">${it.l}</span></span>`).join('')}</div>`).join('')}
    <i class="ml-pdiv"></i><div class="ml-grid">${END.map(([l,i])=>`<span class="ml-tile"><span class="ib">${ic(i,'s20')}</span><span class="l">${l}</span></span>`).join('')}</div></div></div></div>`;}
const PHONE_SLOTS=[['home','Início'],['assets','Ativos'],['os','OS'],['yard','Pátio']];
function render(dir){return (s,dev,el)=>{const w=WHO[s]||WHO.gestor,app=el.closest('fx-app');
  const [eb,tt]=title(w);const e=app.querySelector('.fx-eb'),t=app.querySelector('.fx-tt');if(e)e.textContent=eb;if(t){t.textContent=tt;t.title=tt;}
  if(dev==='phone'){const nav=app.querySelector('.fx-mnav');
    if(nav){const vis=PHONE_SLOTS.filter(([id])=>visible(id,w));nav.innerHTML=vis.map(([id,l])=>`<span class="fx-mi"><span class="fx-mic">${ic(IT[id].i,'s20')}</span><span class="fx-ml">${l}</span></span>`).join('')+`<span class="fx-mi on"><span class="fx-mic">${ic('dots-three','s20')}</span><span class="fx-ml">Mais</span><i></i></span>`;}
    return `<div class="ml-ppage">${page()}</div>${sheet(dir,w)}`;}
  const side=app.querySelector('.fx-side');if(side)side.outerHTML=aside(dir,w,el.dataset.mode!=='col');
  return page();};}
FX.bind({menuA:render('A'),menuB:render('B')});
document.querySelectorAll('.themebar').forEach(t=>t.querySelectorAll('button').forEach(b=>b.onclick=()=>{t.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));t.closest('section').querySelectorAll('.fx-device').forEach(d=>d.classList.toggle('dark',b.dataset.t==='dark'));}));
