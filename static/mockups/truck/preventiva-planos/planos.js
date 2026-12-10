/* preventiva-planos: creating maintenance plans and planning, on top of ../_kit/kit.js (window.FX).
   Same visual language as ../preventiva-agenda (base.css is its snapshot); page pieces use the pp- prefix. */
(function(){
const F=window.FX, ic=F.ic, esc=F.esc, btn=F.btn;

/* ---------- small pieces ---------- */
const STATE={d:'vencida',w:'vence esta semana','':'em dia'};
function mark(parts){let ci=0;const tip=parts.map(([p,k,s])=>`${k==='cav'?'Cavalo':k==='dolly'?'Dolly':`${++ci}ª carreta`} ${p}: ${STATE[s||'']}`).join(' · ');
  return `<span class="cm" title="${esc(tip)}" aria-label="${esc(tip)}">${parts.map(([,k,s])=>`<i class="${k==='cav'?'cav':k==='dolly'?'dly':''} ${s||''}"></i>`).join('')}</span>`;}
const nb=s=>String(s).replace(/(\d) (km|h|min|un|dias|meses|kg|l)\b/g,'$1&nbsp;$2').replace(/h (\d)/g,'h&nbsp;$1');
const fmtDur=m=>{const h=Math.floor(m/60),r=m%60;return h?`${h} h${r?' '+r:''}`:`${r} min`;};
const trig=t=>{if(t.text)return t.text;const parts=[t.km?`${(t.km/1000).toLocaleString('pt-BR')} mil km`:'',t.days?(t.days>=60&&t.days%30===0?(t.days===360?'1 ano':`${t.days/30} meses`):`${t.days} dias`):'',t.hours?`${t.hours} horas de motor`:''].filter(Boolean);
  return 'a cada '+parts.join(' ou ')+(parts.length>1?', o que vier primeiro':'');};
const shortTrig=t=>trig(t).replace(', o que vier primeiro','');
const tile=(icon,label,value,cls='',sub='')=>`<div class="tile"><span class="tic">${ic(icon,'s16')}</span><span class="tlab"><small>${label}</small><b class="${cls}">${nb(value)}</b>${sub?`<small class="tsub">${sub}</small>`:''}</span></div>`;
const cbx=on=>`<i class="cbx ${on?'on':''}">${on?ic('check','s14'):''}</i>`;
const sit=(t,txt,icon)=>`<span class="pp-due ${t||'n'}">${icon!==false?ic(icon||({d:'warning',w:'clock','':'calendar-blank',n:'calendar-blank',s:'check-circle'})[t||'n'],'s14'):''}${txt}</span>`;
const tog=on=>`<span class="pp-tog ${on?'on':''}" role="switch" aria-checked="${!!on}"><i></i></span>`;
const val=(t,a)=>`<span class="pp-val" ${a?`data-a="${a}"`:''} role="button" tabindex="0">${nb(t)}</span>`;
const lk=(t,a,icon)=>`<span class="lk" ${a?`data-a="${a}"`:''} role="button" tabindex="0">${icon?ic(icon,'s14'):''}${t}</span>`;
const tag=(t,cls='')=>`<span class="pp-tag ${cls}">${t}</span>`;
const go=s=>`data-a="go:${s}"`;
const xb=(a,label='Fechar',icon='x')=>`<span class="xb ${icon==='arrow-left'?'back':''}" role="button" tabindex="0" aria-label="${label}" ${a?`data-a="${a}"`:''}>${ic(icon,'s16')}</span>`;

/* ---------- data: ../_data/preventiva.js (one source with the agenda), Base Curitiba, hoje qui 26/11/2026 ---------- */
const D=window.FX_DATA, C=D.counts();
const SV={
  oleo:{n:'Troca de óleo e filtros',pos:'',min:40,parts:[['Óleo 15W40','38 l','',0],['Filtro de óleo','1','',0]]},
  sep:{n:'Filtro separador de água',pos:'',min:15,parts:[['Filtro separador','1','',0]]},
  dren:{n:'Drenar reservatórios de ar',pos:'',min:15,parts:[]},
  emb:{n:'Regulagem da embreagem',pos:'',min:40,parts:[]},
  cubo:{n:'Rolamentos de cubo',pos:'eixos 1 a 3, os dois lados',min:60,parts:[['Retentor de cubo','6','1 por cubo',0]]},
  lona:{n:'Lonas de freio',pos:'eixos 1 a 3, os dois lados',min:70,parts:[['Lona de freio','12','2 por lado',0],['Mola de retorno','24','4 por lado',0],['Jogo de rebites','6','1 por lado',1]]},
  torq:{n:'Torque das rodas',pos:'todas as rodas',min:20,parts:[]},
  buch:{n:'Buchas da suspensão',pos:'eixos 1 a 3',min:40,parts:[['Bucha do tirante','12','4 por eixo',0]]},
  grx:{n:'Graxa nos balancins e mancal',pos:'eixos 1 a 3',min:30,parts:[['Graxa','1 kg','',0]]},
  qr:{n:'Quinta roda e pino-rei',pos:'',min:20,parts:[['Graxa','0,5 kg','',0]]},
  fue:{n:'Fueiros e barrotes',pos:'os dois lados',min:40,parts:[]},
  ac:{n:'Limpeza e carga do ar-condicionado',pos:'',min:60,parts:[['Gás R134a','1 kg','',0],['Filtro de cabine','1','',0]]},
  tac:{n:'Aferição do cronotacógrafo',pos:'',min:40,parts:[]},
  mk1:{n:'Óleo hidráulico do munck',pos:'',min:50,parts:[['Óleo hidráulico','60 l','',0],['Filtro hidráulico','1','',0]]},
  mk2:{n:'Mangueiras e cilindros',pos:'',min:40,parts:[]},
};
const PK={
  p20:{name:'Preventiva 20 mil',veh:'cav',tr:{km:20000,days:90},warn:['2 mil km','7 dias'],svcs:['oleo','sep','dren'],st:['w','1 vence esta semana']},
  r60:{name:'Revisão 60 mil',veh:'cav',tr:{km:60000,days:270},warn:['3 mil km','10 dias'],incl:'Preventiva 20 mil',svcs:['oleo','sep','dren','emb','torq','buch'],st:['','Em dia']},
  ac:{name:'Ar-condicionado',veh:'cav',tr:{text:'todo ano em outubro'},warn:['','30 dias'],svcs:['ac'],st:['','Em dia']},
  tac:{name:'Cronotacógrafo',veh:'cav',tr:{text:'a cada 2 anos'},warn:['','30 dias'],reg:'14/03/2027',svcs:['tac'],st:['','Em dia']},
  lub:{name:'Lubrificação carreta 15 dias',veh:'car',tr:{days:15,km:5000},warn:['1 mil km','3 dias'],svcs:['grx','qr'],st:['w','1 vence hoje']},
  c40:{name:'Preventiva carreta 40 mil',veh:'car',tr:{km:40000,days:120},warn:['3 mil km','10 dias'],incl:'Lubrificação carreta 15 dias',svcs:['cubo','lona','torq','buch'],st:['d','2 vencidas']},
  fue:{name:'Fueiros e barrotes',veh:'car',tr:{days:30},warn:['','5 dias'],svcs:['fue'],st:['d','1 vencida']},
  mk:{name:'Munck 250 h',veh:'mk',tr:{hours:250,days:180},warn:['','15 dias'],svcs:['mk1','mk2'],st:['','Em dia']},
  lng:{name:'Troca de óleo do motor, dos filtros de óleo, de combustível e de ar, com limpeza do respiro do cárter',veh:'cav',tr:{km:20000,days:90},warn:['2 mil km','7 dias'],svcs:['oleo','sep','dren'],st:['','Em dia']},
};
const pkMin=p=>p.svcs.reduce((a,k)=>a+SV[k].min,0);
const pkParts=p=>p.svcs.reduce((a,k)=>a+SV[k].parts.length,0);
const contents=p=>{const ns=p.svcs.length,np=pkParts(p);return `${ns} ${ns===1?'serviço':'serviços'}${np?` e ${np} ${np===1?'peça':'peças'}`:''}`;};
const rule=p=>`<span class="nw">leva ${nb(fmtDur(pkMin(p)))}&nbsp;·</span> ${shortTrig(p.tr).split(' ou ').map((x,i)=>`<span class="nw">${(i?'ou ':'')+nb(x)}</span>`).join(' ')}`;

const GROUPS_BITREM=[
  {id:'cav',title:'Cavalo',sub:'conta pelo painel',icon:'truck',pk:['p20','r60','ac','tac']},
  {id:'car',title:'Cada carreta',sub:'conta pelo engate',icon:'truck-trailer',pk:['lub','c40','fue']}];
/* a plan built from scratch: the same two groups, filled one preventive at a time */
const GROUPS_ZERO=(cav=[])=>[{...GROUPS_BITREM[0],pk:cav},{...GROUPS_BITREM[1],pk:[]}];

/* plans list: grouped by what they apply to */
const PMETA={bit:['link-simple','Modelo de conjunto · cavalo 6×4 e 2 carretas de 3 eixos','hoje · Rafael Lima'],rod:['link-simple','Modelo de conjunto · cavalo 6×4, 2 carretas e dolly','02/11 · Marina Alves'],
  c64:['truck','Tipo de veículo · cavalos fora dos conjuntos florestais','15/08 · Marina Alves'],gra:['truck-trailer','Tipo de veículo · graneleiras e basculantes','20/10 · Rafael Lima'],
  mk:['gauge','Modelo · caminhão com guindaste','03/09 · Rafael Lima'],sca:['truck','Modelo · cavalos da operação Suzano','há 12 min · SAP']};
const PLANS=[...new Set(D.PLANS.map(p=>p.g))].map(g=>({g,icon:g==='Modelos de conjunto'?'link-simple':g==='Tipos de veículo'?'truck':'wrench',rows:D.PLANS.filter(p=>p.g===g).map(p=>({id:p.id,type:PMETA[p.id][1],pic:PMETA[p.id][0],ud:p.upd,upd:PMETA[p.id][2],name:p.name,sub:p.sub,to:p.to,toSub:p.vehicles+' veículos',n:p.n,st:D.planState(p.id),isNew:p.isNew,sap:p.sap,nokm:D.noKmByPlan(p.id)}))}));
const BIT=D.PLANS.find(p=>p.id==='bit');
const noPlanCount=after=>D.FLEET-D.covered(after);

/* ---------- plans list ---------- */
const listHead=(o={})=>{const c=o.cov||[D.covered(!!o.after),D.FLEET];const none=o.none??noPlanCount(!!o.after);const late=o.late??D.plansWithOverdue(!!o.after);const n=o.counts||[D.PLANS.length-(o.after?0:1),late,D.PLANS.filter(p=>p.sap).length];
  const fmt=x=>x.toLocaleString('pt-BR');
  const head=F.pageHeader('Planos de preventiva','',o.noNew?'':`<span ${go('first')}>${btn('Planos sugeridos',{variant:'ghost',icon:'sparkle'})}</span><span ${go('new')}>${btn('Novo plano',{icon:'plus',action:1})}</span>`);
  const tabs=`<div class="fx-dtabs pp-sectabs" role="tablist"><span role="tab">Agenda</span><span class="on" role="tab" aria-selected="true">Planos</span></div>`;
  const stats=`<div class="pp-stats"><div class="pp-stat"><p>Veículos cobertos</p><b>${fmt(c[0])} <small>de ${fmt(c[1])}</small></b><span class="pp-bar"><i style="width:${Math.round(c[0]/c[1]*100)}%"></i></span></div>
    <div class="pp-stat"><p>Sem plano</p><b>${fmt(none)}${none?` <small>veículos</small>`:''}</b>${none?lk('Ver quem ›','go:list'):'<span class="pp-mut">Toda a frota coberta</span>'}</div>
    <div class="pp-stat"><p>Com preventiva vencida</p><b>${late} <small>${late===1?"plano":"planos"}</small></b>${lk('Ver na agenda ›')}</div>
    <div class="pp-stat"><p>Sem km</p><b>${C.nokm} <small>veículos</small></b>${lk('Conferir na agenda ›')}</div></div>`;
  return `${head}${tabs}${stats}${filters(o,n)}`;};
const filters=(o={},n=[5,2,1])=>`<div class="pp-toolbar"><span class="fx-searchf pp-search ${o.q?'on':''}" role="search">${ic('magnifying-glass','s16')}<span class="${o.q?'q':''}">${o.q||'Buscar plano ou placa'}</span>${o.q?`<span class="pp-x" ${go('list')}>${ic('x','s14')}</span>`:''}</span>
  <span class="pp-chips">${F.fchip('Todos',{count:n[0]}).replace('fx-fchip','fx-fchip pp-all '+(o.f?'':'on'))}${F.fchip('Com vencidas',{count:n[1]})}${F.fchip('Do SAP',{count:n[2]})}</span>
  <span class="pp-sortg" role="button">${ic('sort-ascending','s16')}Mais vencidas primeiro${ic('caret-down','s14')}</span></div>`;
const STI={d:'warning',w:'clock','':'check-circle'};
function planCard(r,o={}){const st=r.st[0];
  return `<div class="pp-card ${o.on===r.id||o.hl===r.id?'pp-on':''}" role="button" tabindex="0" ${r.id==='bit'?go('draft'):r.id==='sca'?go('sap'):r.id==='mk'?go('hours'):''}><div class="pp-ci">
    <div class="pp-ct"><span class="pp-cic">${ic(r.pic||'link-simple','s20')}</span><span class="pp-cn"><b title="${esc(r.name)}">${r.name}</b><small title="${esc(r.type||'')}">${r.type||'Modelo de conjunto'}</small></span>${r.sap?tag('SAP','sap'):''}${o.hl===r.id?tag('Novo','new'):''}</div>
    <div class="pp-cs"><span><small>Vale para</small><b class="p">${r.to}</b></span><span><small>Preventivas</small><b>${r.n}</b></span><span><small>Atualizado</small><b>${r.ud||'02/11'}</b></span></div>
    <div class="pp-cb"><span class="pp-cst ${st||'ok'}">${ic(STI[st]||'check-circle','s16')}${r.st[1]}</span>${r.nokm?`<span class="pp-cst nk">${ic('gauge','s16')}${r.nokm} sem km</span>`:''}<span class="lk">Ver o plano ›</span><span class="pp-pm" role="button" aria-label="Mais ações de ${esc(r.name)}" ${r.id==='rod'?go('archive'):''}>${ic('dots-three-vertical-bold','s16')}</span></div></div></div>`;}
const planRow=planCard;
const thead=()=>'';
function noPlanCard(after){const rest=D.NO_PLAN.map(x=>[x.name,x.sub,'truck','']);const items=after?rest:[[`${BIT.to.replace(' conjuntos','')} bitrens florestais`,`${BIT.vehicles} veículos`,'link-simple','go:newpick'],...rest];
  return `<div class="pp-nocard">${items.map(([a,b,i,g])=>`<div class="pp-noi"><span class="pp-cic w">${ic(i,'s20')}</span><span class="pp-cn"><b>${a}</b><small>${b}</small></span><span ${g?`data-a="${g}"`:''}>${btn('Criar plano',{variant:'secondary',size:'sm',icon:'plus'})}</span></div>`).join('')}</div>`;}
const section=(title,n,cards)=>`<section class="pp-sec"><h3 class="pp-sect">${title}<span>${n}</span></h3><div class="pp-cards">${cards}</div></section>`;
function planGroups(o={}){
  const groups=PLANS.map(g=>({...g,rows:g.rows.filter(r=>(o.after||r.id!=='bit')&&r.id!==o.hide)})).filter(g=>g.rows.length);
  return groups.map(g=>section(g.g,g.rows.length,g.rows.map(r=>planCard(r,o)).join(''))).join('')+`<section class="pp-sec"><h3 class="pp-sect">Sem plano<span>${noPlanCount(!!o.after)}</span></h3>${noPlanCard(o.after)}</section>`;}
function listPage(o={}){o={after:1,...o};
  return `<div class="bd pp pp-list ${o.cls||''}">${listHead(o)}<div class="pp-scroll">${planGroups(o)}</div>${o.toast||''}${o.over||''}</div>`;}
const toast=(icon,text,action,undo)=>`<div class="pp-toast" role="status">${ic(icon,'s16')}<span>${text}</span>${action?`<span class="pp-ta">${action}</span>`:''}${undo?`<span class="pp-cd">${undo}</span>`:''}</div>`;


/* the vehicles without a plan, opened from the guide */
function noPlanDrawer(){const np=D.NO_PLAN[0],pl=D.PLANS.find(p=>p.id===np.match);
  const head=`<div class="phd"><div class="ph"><div class="t"><h2>Veículos sem plano</h2><p>${np.vehicles} ${np.kind}</p></div>${xb('go:list')}</div></div>`;
  const body=`<div class="sec plain pp-s"><div class="prows">${np.plates.map(([pl2,f])=>`<div class="prow fit"><span class="jfi">${ic('truck','s14')}</span><div class="prt2"><b>${pl2}</b><small>Cavalo 6×4 · ${f}</small></div><span class="prr">${tag('Sem plano','plain')}</span></div>`).join('')}</div></div>`;
  return `<div class="scrim" ${go('list')}></div><aside class="pnl drawer pp-dr">${head}<div class="pb">${body}</div><div class="pf"><div class="bb">${btn('Fechar',{variant:'ghost'})}<span ${go('new')}>${btn('Dar um plano a eles',{action:1,icon:'plus'})}</span></div></div></aside>`;}
/* ---------- first run: suggested plans ---------- */
const SUG={
  A:[{name:'Bitrem florestal',icon:'link-simple',to:'14 conjuntos · 42 veículos',n:7,hint:'A lona tem durado 58 mil km aqui'},
    {name:'Rodotrem florestal',icon:'link-simple',to:'4 conjuntos · 16 veículos',n:8,hint:'Rolamento do dolly trocado em média a cada 90 mil km'},
    {name:'Cavalo 6×4 rodoviário',icon:'truck',to:'22 cavalos',n:4,hint:'Óleo trocado em média a cada 19 mil km'},
    {name:'Carreta graneleira 3 eixos',icon:'truck-trailer',to:'18 carretas',n:3,hint:'Rolamento trocado em média a cada 120 mil km'}],
  B:[{name:'Bitrem florestal',icon:'link-simple',to:'14 conjuntos · 42 veículos',n:7,hint:'Intervalos dos manuais Volvo e Randon',hi:'book'},
    {name:'Rodotrem florestal',icon:'link-simple',to:'4 conjuntos · 16 veículos',n:8,hint:'Intervalos dos manuais Scania e Librelato',hi:'book'},
    {name:'Cavalo 6×4 rodoviário',icon:'truck',to:'22 cavalos',n:4,hint:'Intervalo do manual Volvo',hi:'book'},
    {name:'Carreta graneleira 3 eixos',icon:'truck-trailer',to:'18 carretas',n:2,hint:'Sem eixos cadastrados: só preventivas sem posição',hi:'warn',noax:1}]};
function firstRun(phone,v='A'){
  const hiIc={book:'list-checks',warn:'warning'};
  const cards=SUG[v].map((s,i)=>`<div class="pp-sug ${s.noax?'noax':''}" role="button" tabindex="0" ${i===0?go(v==='A'?'draft':'draftB'):''}><span class="pp-pi">${ic(s.icon,'s16')}</span><span class="pp-pn"><b>${s.name}</b><small>${s.to} · ${s.n} preventivas</small></span><span class="pp-sh ${s.hi||''}">${ic(hiIc[s.hi]||'sparkle','s14')}<span>${s.noax?'Cadastre os eixos para sugerir lona e rolamento por posição':s.hint}</span>${s.noax?`<span class="lk">Cadastrar eixos ›</span>`:''}</span><span class="lk pp-sl">Ver o plano ›</span></div>`).join('');
  const sub=v==='A'?'Montados com os tipos de veículo, os eixos e o histórico de OS desde mar/2025':'Montados pelo manual de cada fabricante e pelos eixos cadastrados';
  const note=v==='B'?`<div class="pp-note pp-learn">${ic('trend-up','s16')}<span>Com o uso, o Truck ajusta os intervalos pelo que acontece na sua frota</span></div>`:'';
  return `<div class="${phone?'pp-ph1':'bd pp pp-list'}">${phone?'':F.pageHeader('Planos de preventiva','','')+`<div class="fx-dtabs pp-sectabs" role="tablist"><span role="tab">Agenda</span><span class="on" role="tab" aria-selected="true">Planos</span></div>`}<div class="hero slim pp-hero pp-firstrun"><span class="halo sm pp-halo">${ic('sparkle','s20')}</span><div class="tx"><h2>4 planos prontos para a sua frota</h2><p>${sub}</p></div>${phone?'':`<span class="pacts"><span ${go('new')}>${btn('Montar do zero',{variant:'ghost'})}</span><span ${go('use4')}>${btn('Usar os 4 planos',{icon:'check',action:1})}</span></span>`}</div>
    ${note}<div class="pp-sugs">${cards}</div>${phone?`<div class="pp-phact">${btn('Usar os 4 planos',{icon:'check',action:1})}</div>`:''}</div>`;}

/* ---------- plan editor ---------- */
function pkRow(id,o={}){const p=PK[id];const changed=o.changed===id;const rg=o.rowGo&&o.rowGo[id];
  return `<div class="pp-pk ${o.on===id?'on':''} ${changed?'chg':''}" role="button" tabindex="0" ${rg?go(rg):id==='c40'?go('pkg'):id==='ac'?go('trigdate'):id==='tac'?go('mandatory'):id==='mk'?go('hours'):''}>
    <span class="pp-pki">${ic(p.reg?'seal-check':p.tr.hours?'gauge':p.tr.text?'calendar-blank':'wrench','s16')}</span>
    <span class="prt2"><b>${p.name.length>60?`<span class="pp-clamp" title="${esc(p.name)}">${p.name}</span>`:p.name}${o.sap?`<span class="pp-sapc"> · pacote ${({p20:'20000KM',r60:'60000KM',tac:'TACOGRAFO'})[id]||''} no SAP</span>`:''}${p.reg?' '+tag('Obrigatório'):''}${changed?' '+tag('Mudou','chg'):''}</b><small>${changed?rule({...p,tr:{km:50000,days:150}}):rule(p)} <span class="lk vin">${contents(p)} ›</span></small>${p.incl?`<small class="pp-incl">${ic('stack-simple','s12')}Inclui a ${p.incl}</small>`:''}${changed?`<small class="pp-was">Era a cada 40 mil km ou 4 meses</small>`:''}</span>
    <span class="prr">${o.status&&!changed?sit(p.st[0],p.st[1]):''}</span></div>`;}
function pkGroup(g,o={}){const n=g.pk.length;const addGo=o.addGo?o.addGo[g.id]:(g.id==='car'&&!o.noAdd?'notrig':'');
  const to=g.id==='cav'?'ao cavalo':g.id==='dolly'?'ao dolly':g.id==='mk'?'ao caminhão':'às carretas';
  const body=n?g.pk.map(id=>pkRow(id,o)).join('')+(o.ro?'':`<div class="pp-add" role="button" tabindex="0" ${addGo?go(addGo):''}>${ic('plus','s16')}Adicionar preventiva ${to}</div>`)
    :emptyIn('calendar-plus','Nenhuma preventiva ainda',o.ro?'':`<span ${addGo?go(addGo):''}>${btn('Adicionar preventiva',{variant:'secondary',size:'sm',icon:'plus'})}</span>`).replace('class="pp-ein"','class="pp-ein pp-gempty"');
  return `<section class="grp pp-grp pp-vg"><header><span class="gt">${ic(g.icon,'s16')}</span><h3>${g.title}</h3><span class="pp-gs">${g.sub}</span>${n?`<span class="gc">${n} ${n===1?'preventiva':'preventivas'}</span>`:''}</header>
    <div class="pp-pks">${body}</div></section>`;}
const spill=t=>`<span class="pp-spill" role="button" tabindex="0">${nb(t)}</span>`;
function summary(o={}){
  const row=(icon,label,value,act='',extra='')=>`<div class="pp-srow"><span class="pp-sic">${ic(icon,'s16')}</span><div class="pp-sv2"><small>${label}</small>${value}${extra}</div>${act?`<span class="pp-sact">${act}</span>`:''}</div>`;
  const ghost=(t,i,a)=>`<span ${a?`data-a="${a}"`:''}>${btn(t,{variant:'ghost',size:'sm',icon:i})}</span>`;
  const vale=row(o.valeIcon||'link-simple','Vale para',`<b class="pp-keyv">${o.vale||'14 conjuntos'}</b><span class="pp-sub">${o.valeSub||'14 cavalos e 28 carretas'}</span>${o.sap||o.vale?'':`<span class="lk pp-vv" ${go('planveh')} role="button">Ver os veículos ›</span>`}`,o.ro?'':ghost('Mudar'),`<span class="pp-ok2">${ic('check','s14')}${o.valeNote||'Conjunto novo desse modelo entra sozinho'}</span>`);
  const join=o.noJoin?'':row('calendar-plus','Juntar na mesma parada',`<b class="pp-v">${o.joinOff?'Desligado':'Ligado'}</b>`,o.ro?'':tog(!o.joinOff));
  const exc=o.sap?'':row('pencil-simple','Exceções',o.draft?'<span class="pp-sub">Nenhum veículo fora da regra</span>':`<b class="pp-v" title="RTE1J77: Preventiva carreta 40 mil a cada 30 mil km · RTD8K02: sem Fueiros e barrotes">2 veículos</b><span class="pp-sub">RTE1J77 e RTD8K02</span>`,o.ro?'':ghost('Adicionar','plus','go:exc'));
  const vtag=o.draft?tag('Rascunho','draft'):o.vdraft?tag('Rascunho da versão 4','draft'):o.sap?tag('Do SAP · atualizado há 12 min','plain'):tag(`Versão ${o.vnum||3} · em uso desde 02/11`,'plain');
  const ver=row('git-fork','Versão',`<span class="pp-vt">${vtag}</span>`,o.draft?'':ghost('Histórico'));
  const sap=o.sap?`<div class="pp-sc"><div class="pp-sch"><h3>Troca com o SAP</h3></div><div class="pp-sync"><div><span>Km enviados hoje</span><b>312</b></div><div><span>Ordens que viraram OS esta semana</span><b>9</b></div><div><span>Leituras com erro</span><b class="${o.sapErr?'d':''}">${o.sapErr?'2':'Nenhuma'}</b></div></div></div>`:'';
  return `<aside class="pp-side"><div class="pp-sum"><h3 class="pp-sumh">Resumo do plano</h3>${vale}${join}${exc}${ver}</div>${sap}</aside>`;}
const sideCards=summary;
function planHead(o={}){
  const t=o.title||'Bitrem florestal';
  const status=o.draft?tag('Rascunho','draft'):o.sap?tag('Plano do SAP','sap hd'):o.vdraft?tag('Rascunho da versão 4','draft'):tag(`Versão ${o.vnum||3} em uso`,'use');
  const acts=o.ro?(o.sap?lk('Como mudar no SAP ›'):''):o.draft||o.vdraft?`<span ${go(o.leaveTo||(o.vdraft?'leave4':'leave'))}>${btn('Descartar',{variant:'ghost'})}</span>${o.noPk?`<span class="pp-dtip" tabindex="0">${btn('Conferir e salvar',{action:1,disabled:1})}<span class="pp-tipb" role="tooltip">Adicione uma preventiva para salvar</span></span>`:`<span ${go(o.reviewTo||(o.vdraft?'review4':'review'))}>${btn('Conferir e salvar',{action:1,disabled:o.offline})}</span>`}`:`<span class="pp-more" role="button" aria-label="Mais ações" ${go('archive')}>${ic('dots-three-vertical-bold','s16')}</span><span ${go('edit')}>${btn('Mudar o plano',{variant:'outline',icon:'pencil-simple'})}</span>`;
  return `<div class="fx-ph pp-eph"><div class="fx-pht"><h1 class="${o.ro?'':'pp-ed'}" title="${esc(t)}">${t}</h1><p>${status}<span>${o.sub||'Cavalo 6x4 e 2 carretas de 3 eixos'}</span></p></div><div class="fx-pha">${acts}</div></div>`;}
function editor(o={}){
  const groups=o.groups||GROUPS_BITREM;
  const note=o.note!==undefined?o.note:o.zero?'':o.draft?`<div class="pp-note">${ic('sparkle','s16')}<span>${o.src==='C'?'<b>Copiado do plano Rodotrem florestal.</b> 1 preventiva ficou de fora <span class="lk">Ver</span>':o.src==='B'?'<b>Sugerido pelos manuais.</b> Intervalos da Volvo e da Randon; com o uso, o Truck ajusta pelo que acontece na sua frota':'<b>Sugerido pela frota.</b> Intervalos do manual, ajustados pelo histórico de OS desde mar/2025'}</span></div>`:'';
  return `<div class="bd pp pp-edw ${o.cls||''}">${planHead(o)}${o.top||''}<div class="pp-ed2"><div class="pp-main">${note}${groups.map(g=>pkGroup(g,o)).join('')}</div>${sideCards(o)}</div>${o.over||''}</div>`;}

/* in-section empty: a soft panel that says the next step and holds the action */
const emptyIn=(icon,title,action='')=>`<div class="pp-ein"><div class="pp-einh"><span class="pp-eic">${ic(icon,'s16')}</span><b>${title}</b></div>${action}</div>`;
const SVC_SUGG=['Troca de óleo e filtros','Filtro separador de água','Drenar reservatórios de ar','Engraxar quinta roda'];
/* ---------- package drawer ---------- */
const TRI={km:'road-horizon',days:'calendar-blank',hours:'gauge',date:'calendar-check',cert:'seal-check'};
function trigRows(p,o={}){
  const t=p.tr;const rows=[];
  if(o.empty){return `<div class="pp-ein ${o.err?'miss':''}"><div class="pp-einh"><span class="pp-eic">${ic('calendar-check','s16')}</span><b>Quando fazer esta preventiva?</b></div><div class="pp-esug">${[['road-horizon','A cada km'],['calendar-blank','A cada dias'],['gauge','A cada horas de motor'],['calendar-check','Data no calendário']].map(([i,x])=>`<span class="pp-sug2" role="button" ${o.trigGo?go(o.trigGo):''}>${ic(i,'s14')}${x}</span>`).join('')}</div>${o.err?`<p class="pp-fmiss">${ic('warning','s14')}Falta escolher quando fazer</p>`:''}</div>`;}
  if(t.text&&/todo ano/.test(t.text)) rows.push(['date','Todo ano em',val('outubro','')+'<span class="pp-mut2">no dia 1º</span>']);
  else if(t.text&&p.reg) rows.push(['cert','Quando o certificado vencer; ele vale',val('2 anos')]);
  else if(t.text) rows.push(['days','A cada',val(t.text.replace('a cada ',''))]);
  if(t.km) rows.push(['km','A cada',val(o.odd?'400 km':`${(t.km/1000).toLocaleString('pt-BR')} mil km`)]);
  if(t.days&&!t.text) rows.push(['days',rows.length?'ou a cada':'A cada',val(t.days>=60&&t.days%30===0?`${t.days/30} meses`:`${t.days} dias`)]);
  if(t.hours) rows.push(['hours',rows.length?'ou a cada':'A cada',val(`${t.hours} horas de motor`)]);
  if(o.addDate) rows.push(['date','ou todo ano em',val('março')]);
  const n=rows.length;
  const can=p.veh==='car'?['Data no calendário']:['Horas de motor','Data no calendário'].filter(x=>!(x==='Horas de motor'&&t.hours));
  const adds=(t.text?[]:can.filter(x=>!(x==='Data no calendário'&&o.addDate))).map(x=>`<span class="pp-chip" role="button" tabindex="0" data-a="addt">${ic('plus','s14')}${x}</span>`).join('');
  return `<div class="pp-trs">${rows.map(([k,l,v],i)=>`<div class="pp-tr"><span class="pp-tri">${ic(TRI[k],'s16')}</span><span class="pp-trl">${l}</span>${v}${i>0?`<span class="pp-trx" role="button" aria-label="Tirar" data-a="rmt">${ic('x','s14')}</span>`:''}</div>`).join('')}
    ${o.odd?`<div class="pp-odd">${ic('warning','s16')}<span><b>Dá uma preventiva a cada 15 horas de estrada.</b> Era 40 mil km?</span>${lk('Usar 40 mil km','go:pkg')}</div>`:''}
    ${n>1?`<p class="pp-first">${ic('check','s14')}O que vier primeiro</p>`:''}${adds?`<div class="pp-addt">${adds}</div>`:''}</div>`;}
function svcRows(p,o={}){
  return p.svcs.map(k=>{const s=SV[k];return `<div class="pp-sv" role="button" tabindex="0" ${k==='lona'?go('svc'):''}><span class="prx">${ic(svcIc(s.n),'s16')}</span><span class="prn"><b>${s.n}</b><small>${s.pos?cap(s.pos):'Sem posição'}${s.parts.length?` · ${s.parts.length} ${s.parts.length===1?'peça':'peças'}`:''}</small></span><span class="pp-svt">${nb(fmtDur(s.min))}</span>${ic('caret-right','s14 pp-car')}</div>`;}).join('')
   +(o.ro?'':`<div class="pp-add sm" role="button" tabindex="0">${ic('magnifying-glass','s16')}Adicionar serviço do catálogo</div>`);}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const svcIc=n=>/freio|lona/i.test(n)?'disc':/rolamento|cubo/i.test(n)?'circle-notch':/graxa|lubri|quinta roda/i.test(n)?'drop-half':/óleo|drenar|água/i.test(n)?'drop':/filtro|ar-cond/i.test(n)?'wind':/bucha|fueiro|barrote/i.test(n)?'columns':/torque|roda/i.test(n)?'tire':/tacógrafo/i.test(n)?'speedometer':/munck|mangueira/i.test(n)?'gauge':'wrench';
function pkgDrawer(id,o={}){const p=o.p||PK[id];
  const noSvc=o.empty&&!o.withSvc;const back=o.back||(o.ro?'sap':'draft');
  const who=o.who||(p.veh==='car'?'Cada carreta do bitrem':p.veh==='mk'?'Caminhão com munck':'Cavalo do bitrem');
  const preview=o.empty?'':`<div class="wcard pp-prev"><span class="wci">${ic('calendar-check','s16')}</span><span class="tlab"><small>Na agenda fica assim</small><b${p.name.length>60?` class="pp-clamp" title="${esc(p.name)}"`:''}>${p.name}${p.reg?' '+tag('Obrigatório'):''}</b><small class="wsub">${o.odd?'a cada 400 km':trig(p.tr)}${o.addDate?' ou todo ano em março':''} · leva ${nb(fmtDur(pkMin(p)))}</small></span></div>`;
  const name=o.blank?'':o.empty&&!o.withSvc?'Troca de óleo do diferencial':p.name;
  const title=o.blank?`<h2 class="pp-ed pp-edph focus" role="textbox" aria-label="Nome da preventiva"><i class="pp-caret"></i>Nome da preventiva</h2>`
    :`<h2 class="pp-ed ${name.length>60?'pp-clamp':''}" ${name.length>60?`title="${esc(name)}"`:''}>${name}</h2>`;
  const head=`<div class="phd">${o.phone?'<div class="grab"></div>':''}<div class="ph"><div class="t">${title}<p>${who}</p></div>${xb('go:'+back)}</div>${preview?`<div class="tiles2">${preview}</div>`:''}</div>`;
  const warnRow=o.empty?'':`<div class="pp-warn"><div class="pp-tr"><span class="pp-tri">${ic('clock-countdown','s16')}</span><span class="pp-trl">Avisa</span>${p.warn[0]?val(p.warn[0])+'<span class="pp-trl">ou</span>':''}${val(p.warn[1])}<span class="pp-trl">antes</span></div><p class="pp-mut">Nesse prazo aparece na agenda e pode entrar junto na parada do conjunto</p></div>`;
  const when=`<div class="sec plain pp-s">${o.empty?'':'<div class="sh"><h3>Quando fazer</h3></div>'}${trigRows(p,o)}${warnRow}</div>`;
  const reg=o.empty?'':`<div class="sec plain pp-s"><div class="pp-rg"><span class="pp-rgt"><b>Obrigatório</b><small>${p.reg?'Por lei; o selo aparece na agenda e na OS':'Por lei ou contrato, com a validade do certificado'}</small></span>${tog(!!p.reg)}</div>${p.reg?`<div class="pp-tr"><span class="pp-tri">${ic('note-pencil','s16')}</span><span class="pp-trl">Ao concluir, pede o número do certificado</span></div>`:''}${p.incl!==undefined||id==='c40'||id==='r60'?`<div class="pp-rg pp-inc"><span class="pp-rgt"><b>Inclui outra preventiva</b><small>Feita esta, a incluída conta como feita</small></span>${val(p.incl||'Nenhum')}</div>`:''}</div>`;
  const svcs=noSvc?`<div class="sec plain pp-s"><div class="sh"><h3>Serviços</h3></div>${emptyIn('wrench','Adicione os serviços desta preventiva',`<span class="fx-searchf pp-esrch">${ic('magnifying-glass','s16')}<span>Buscar no catálogo</span></span><div class="pp-esug">${SVC_SUGG.map(n=>`<span class="pp-sug2" role="button">${ic('plus','s14')}${n}</span>`).join('')}</div>`)}</div>`
    :`<div class="sec plain pp-s"><div class="sh"><h3>Serviços</h3><span class="cnt">${p.svcs.length}</span><span class="pp-r pp-mut">leva ${nb(fmtDur(pkMin(p)))}</span></div><div class="pp-svs">${svcRows(p,o)}</div></div>`;
  /* Pronto stays off until the preventive says when; the field itself says what is missing */
  const done=o.empty?btn('Pronto',{action:1,disabled:1}):`<span ${go(o.done||'draft')}>${btn('Pronto',{action:1})}</span>`;
  const foot=o.ro?'':`<div class="pf"><div class="bb"><span ${o.empty||o.isNew?go(back):''}>${btn(o.empty||o.isNew?'Cancelar':'Tirar do plano',{variant:'ghost'})}</span>${done}</div></div>`;
  const inner=`${head}<div class="${o.phone?'sb':'pb'}">${when}${svcs}${reg}</div>${foot}`;
  if(o.phone) return `<div class="sheet-ov"><div class="sheet pp-full pp-dr">${inner}</div></div>`;
  return `<div class="scrim" ${go(back)}></div><aside class="pnl drawer pp-dr">${inner}</aside>`;}

/* ---------- vehicle plan (axle drawing, the same one used for tires) ---------- */
const SIDES={};let KEEP=false;
function resetSides(){['1E','1D','2E','2D','3E','3D'].forEach(k=>SIDES[k]=1);}
resetSides();
function axlePlan(o={}){const ax=o.axles||3;const front=o.kind==='cav';
  const col=i=>{const n=i+1;const L=SIDES[n+'E'],R=SIDES[n+'D'];const dual=!(front&&i===0);
    const wheel=(s,on)=>`<span class="pp-wh ${on?'on':''} ${dual?'dual':''} ${o.noax?'na':''}" role="checkbox" aria-checked="${!!on}" aria-label="Eixo ${n}, lado ${s==='E'?'esquerdo':'direito'}" data-a="side:${n}${s}" tabindex="0"><i></i>${dual?'<i></i>':''}</span>`;
    return `<div class="pp-ax">${wheel('E',L)}<span class="pp-axb ${L||R?'on':''}"></span>${wheel('D',R)}<small>Eixo ${n}</small></div>`;};
  return `<div class="pp-plan ${o.noax?'noax':''}"><span class="pp-pl-side t">Esquerdo</span><div class="pp-body"><span class="pp-front">${ic('arrow-left','s12')}frente</span><span class="pp-king"></span><div class="pp-axs">${Array.from({length:ax},(_,i)=>col(i)).join('')}</div></div><span class="pp-pl-side b">Direito</span></div>`;}
function sidesText(){const on=Object.keys(SIDES).filter(k=>SIDES[k]);if(!on.length)return 'Nenhum lado escolhido';
  const ax=[1,2,3].filter(n=>SIDES[n+'E']||SIDES[n+'D']);const both=ax.every(n=>SIDES[n+'E']&&SIDES[n+'D']);
  const axs=ax.length===3?'Eixos 1, 2 e 3':ax.length===2?`Eixos ${ax[0]} e ${ax[1]}`:`Eixo ${ax[0]}`;
  if(both) return `${axs} · os dois lados`;
  return ax.map(n=>`eixo ${n}, ${SIDES[n+'E']&&SIDES[n+'D']?'os dois lados':SIDES[n+'E']?'esquerdo':'direito'}`).join(' · ').replace(/^./,c=>c.toUpperCase());}
const PIC=n=>/lona/i.test(n)?'disc':/retentor/i.test(n)?'circle-notch':/graxa/i.test(n)?'drop-half':/óleo/i.test(n)?'drop':/filtro/i.test(n)?'wind':/bucha/i.test(n)?'columns':/mola/i.test(n)?'arrows-clockwise':'package';
function partRows(parts,o={}){
  return parts.map(([n,q,ruleTxt,miss])=>`<div class="prw"><span class="prx">${ic(PIC(n),'s16')}</span><span class="prn"><b>${n}</b>${ruleTxt?`<small>${ruleTxt}</small>`:''}</span><span class="prq"><b>${/[a-z]/i.test(q)?nb(q):q+'&nbsp;un'}</b>${miss?`<small class="w">${ic('warning','s12')}falta ${o.missN||2} na base</small>`:''}</span></div>`).join('');}
function svcDrawer(o={}){
  const n=Object.keys(SIDES).filter(k=>SIDES[k]).length;
  const parts=[['Lona de freio',String(n*2),'2 por lado',0],['Mola de retorno',String(n*4),'4 por lado',0],['Jogo de rebites',String(n),'1 por lado',1]];
  const head=`<div class="phd"><div class="ph">${xb('go:pkg','Voltar','arrow-left')}<div class="t"><h2>Lonas de freio</h2><p>Preventiva carreta 40 mil · cada carreta</p></div></div></div>`;
  const where=`<div class="sec plain pp-s"><div class="sh"><h3>Onde</h3><span class="pp-r pp-mut">toque no lado para tirar ou pôr</span></div>${axlePlan({axles:3,noax:o.noax})}<p class="pp-pos">${ic('crosshair','s16')}<b>${sidesText()}</b></p>
    ${o.noax?`<div class="notice-n pp-nn">${ic('info','s16')}<span><b>3 carretas deste plano estão sem eixos cadastrados.</b> Para elas, a lona entra sem posição até alguém cadastrar</span></div>${lk('Ver as 3 carretas ›')}`:''}</div>`;
  const facts=`<div class="tiles3 pp-t2">${tile('timer','Leva','1 h 10')}${tile('clock-counter-clockwise','Aqui dura','58 mil km','','média de 112 trocas')}</div>`;
  const kit=`<div class="sec plain pp-s"><div class="sh"><h3>Kit de peças</h3><span class="cnt">3</span><span class="pp-r pp-mut">pela quantidade de lados</span></div><div class="vilist">${partRows(parts)}</div><p class="pp-src2">${ic('wrench','s14')}<span>O kit vem do tipo de serviço Lonas de freio</span>${lk('Mudar no catálogo ›')}</p></div>`;
  const foot=`<div class="pf"><div class="bb">${btn('Tirar o serviço',{variant:'ghost'})}<span ${go('pkg')}>${btn('Pronto',{action:1,disabled:!n})}</span></div></div>`;
  return `<div class="scrim" ${go('draft')}></div><aside class="pnl drawer pp-dr">${head}<div class="pb">${where}${facts}${kit}</div>${foot}</aside>`;}

/* ---------- dialogs ---------- */
const dlg=o=>`<div class="fx-overlay pp-ov"><div class="fx-dialog pp-dlg ${o.size||''}" role="dialog" aria-label="${esc(String(o.title).replace(/<[^>]+>/g,""))}"><div class="fx-dh"><h3>${o.title}</h3>${o.desc?`<p>${o.desc}</p>`:''}<span class="fx-x" role="button" aria-label="Fechar" ${o.close?go(o.close):''}>${ic('x','s16')}</span></div><div class="fx-db">${o.body}</div><div class="fx-df">${o.cons?`<span class="fx-cons2">${ic(o.consIcon||'info','s16')}<span>${o.cons}</span></span>`:''}<div class="fx-dfb">${o.foot}</div></div></div></div>`;
const COVER=[['set','link-simple','Um conjunto inteiro','Cavalo e carretas juntos'],['type','truck','Um tipo de veículo','Todos os cavalos 6×4, por exemplo'],['model','wrench','Um modelo específico','Só os Volvo FH 540']];
const PICKS={set:[['link-simple','Bitrem florestal','14 conjuntos · 42 veículos','',1],['link-simple','Bitrem graneleiro','6 conjuntos · 18 veículos','',0],['link-simple','Rodotrem florestal','4 conjuntos','Já segue o plano Rodotrem florestal',0]],
  type:[['truck','Cavalo 6×4','38 cavalos','',1],['truck-trailer','Carreta florestal 3 eixos','32 carretas','',0],['link-simple','Dolly','8 dollies','',0],['truck-trailer','Carreta graneleira 3 eixos','18 carretas','Já segue o plano Carreta graneleira 3 eixos',0]]};
const OUTCOME={set:'<b>42 veículos</b> passam a seguir este plano; <b>3 cavalos</b> saem do Cavalo 6×4 rodoviário',type:'<b>38 cavalos</b>: 14 já seguem o plano do Bitrem florestal e continuam nele; <b>24 passam a seguir este</b>'};
function coverBody(kind){
  const tiles=`<div class="pp-cover" role="radiogroup">${COVER.map(([k,i,t,d])=>`<div class="pp-ctile ${k===kind?'on':''}" role="radio" aria-checked="${k===kind}" ${k==='type'?go('newtype'):k==='set'?go('new'):''}><span class="pp-cic">${ic(i,'s20')}</span><b>${t}</b><small>${d}</small></div>`).join('')}</div>`;
  const list=`<div class="pp-pick" role="radiogroup">${PICKS[kind].map(([i,n,c,why,on])=>`<div class="pp-prow2 ${on?'on':''} ${why?'dis':''}" role="radio" aria-checked="${!!on}" aria-disabled="${!!why}"><i class="pp-rad"></i><span class="pp-mi">${ic(i,'s16')}</span><span class="pp-pn2"><b>${n}</b><small>${c}</small></span><span class="pp-pst">${why?`<span class="pp-mut2">${why}</span>`:tag('Sem plano','plain')}</span></div>`).join('')}</div>`;
  return `${tiles}<div class="pp-pickh">${kind==='set'?'Qual conjunto':'Qual tipo'}</div>${list}<div class="pp-outc">${ic('info','s16')}<span>${OUTCOME[kind]}</span></div>`;}
const COPYFROM=[['link-simple','Rodotrem florestal','Vale para 4 conjuntos · 8 preventivas','',1],['truck','Cavalo 6×4 rodoviário','Vale para 21 cavalos · 4 preventivas','',0],['truck-trailer','Carreta graneleira 3 eixos','Vale para 18 carretas · 3 preventivas','',0],['truck','Scania R 450','Vale para 14 cavalos · 4 preventivas','SAP',0]];
/* mode: '' suggested, 'zero' from scratch, 'pick'/'done' copying. nosug: no OS history yet, so no suggested plan */
function startBody(mode='',o={}){const ph=!!o.phone,ns=!!o.nosug;
  const to={sug:ph?'pnew2':'newpick',zero:ph?(ns?'pnew2ns':'pnew2z'):(ns?'newnosug':'newzero'),copy:ph?'':(ns?'nscopy':'newcopy')};
  const opt=(on,icon,t,s,rec,target,inner='')=>`<div class="pp-optw ${on?'on':''}"><div class="pp-opt ${on?'on':''}" role="radio" aria-checked="${on}" ${target?go(target):''}><i class="pp-rad"></i><span class="pp-oi">${ic(icon,'s16')}</span><span><b>${t}${rec?' '+tag('Recomendado','new'):''}</b><small>${s}</small></span></div>${inner}</div>`;
  const copying=mode==='pick'||mode==='done';
  const copy=copying?`<div class="pp-copy"><div class="pp-pick" role="radiogroup">${COPYFROM.map(([i,n,c,sap,on])=>`<div class="pp-prow2 ${on&&mode==='done'?'on':''}" role="radio" aria-checked="${!!(on&&mode==='done')}" ${on?go(ns?'nscopy2':'newcopy2'):''}><i class="pp-rad"></i><span class="pp-mi">${ic(i,'s16')}</span><span class="pp-pn2"><b>${n}${sap?' '+tag('SAP','sap'):''}</b><small>${c}</small></span></div>`).join('')}</div>
    ${mode==='done'?`<div class="pp-compat"><p>${ic('check','s14')}Leva 7 de 8 preventivas</p><p class="w">${ic('warning','s14')}Dolly fica de fora: o Bitrem florestal não tem dolly</p><p>${ic('check','s14')}Posições ajustadas: eixos 1 a 3 da carreta continuam iguais</p></div>`:''}</div>`:'';
  const sug=opt(!mode,'sparkle','Plano sugerido','7 preventivas, pelo histórico de OS desde mar/2025',1,to.sug);
  const cp=opt(copying,'copy','Copiar de outro plano','Vira um plano novo. Mudar um não muda o outro',0,to.copy,copy);
  const zero=opt(mode==='zero','note-pencil','Montar do zero','Você escolhe cada preventiva',0,to.zero);
  return `<div class="pp-opts">${ns?zero+cp:sug+cp+zero}</div>`;}
function newDialog(step,kind='set',mode='',nosug=0){
  if(step===1) return dlg({title:'O que este plano cobre?',desc:'Novo plano de preventiva · passo 1 de 2',size:'lg',close:'list',body:coverBody(kind),
    foot:`<span ${go('list')}>${btn('Cancelar',{variant:'ghost'})}</span><span ${go('newpick')}>${btn('Continuar',{action:1,icon:'arrow-right'})}</span>`});
  const next=mode==='done'?'draftcopy':mode==='zero'?'draft0':mode?'':'draft';
  return dlg({title:'Como começar?',desc:'Bitrem florestal · passo 2 de 2',close:'list',body:startBody(mode,{nosug}),
    foot:`<span ${go('new')}>${btn('Voltar',{variant:'ghost',icon:'arrow-left'})}</span><span ${next?go(next):''}>${btn('Criar rascunho',{action:1,disabled:mode==='pick'})}</span>`});}
function reviewBody(o={}){
  const err=o.err?`<div class="notice-w err" role="alert">${ic('wifi-slash','s16')}<span class="etx"><b>Não conseguimos salvar agora.</b> O rascunho continua aqui</span>${btn('Tentar de novo',{size:'sm',icon:'arrow-clockwise'})}</div>`:'';
  const marks=Array.from({length:parseInt(BIT.to,10)},()=>mark([['a','cav',''],['b','car',''],['c','car','']])).join('');
  if(o.four){const f=FOUR();
    const rows=f.plans.map(p=>`<div class="pp-chg"><span class="pp-chi">${ic(PMETA[p.id][0],'s16')}</span><span><b>${p.name}</b> · ${p.to} · ${p.n} preventivas</span>${lk('Ver')}</div>`).join('');
    return `<div class="pp-rhero"><span class="pp-big2">${f.vehicles}</span><span class="pp-rht">veículos passam a seguir os 4 planos<small>${(sets=>`${sets} conjuntos, `)(f.plans.filter(p=>/conjuntos/.test(p.to)).reduce((x,p)=>x+parseInt(p.to,10),0))}${f.plans.filter(p=>!/conjuntos/.test(p.to)).map(p=>p.to).join(' e ')}</small></span></div>
    <div class="tiles3 pp-t2">${tile('warning','Já vencidas',`${f.over} preventivas`,'d')}${tile('calendar-check','Na agenda esta semana',`${f.week} veículos`,'p')}</div>
    <div class="pp-chgs"><h4>O que muda</h4><div class="pp-chgp">${rows}<div class="pp-chg"><span class="pp-chi">${ic('clock-counter-clockwise','s16')}</span><span>A contagem começa do último serviço de cada veículo. <b>12 sem histórico</b> começam do km de hoje</span>${lk('Mudar')}</div></div></div>`;}
  const sets=parseInt(BIT.to,10);
  if(o.one){const ch1=(i,t,l)=>`<div class="pp-chg"><span class="pp-chi">${ic(i,'s16')}</span><span>${t}</span>${l}</div>`;
    return `${err}<div class="pp-rhero"><span class="pp-big2">${sets}</span><span class="pp-rht">cavalos passam a seguir este plano<small>${BIT.to}, só o cavalo por enquanto</small></span></div>
    <div class="tiles3 pp-t2">${tile('warning','Já vencidas','3 preventivas','d')}${tile('calendar-check','Na agenda esta semana','5 cavalos','p')}</div>
    <div class="pp-chgs"><h4>O que muda</h4><div class="pp-chgp">${ch1('truck-trailer',`<b>${sets*2} carretas</b> ficam sem preventiva até você adicionar`,lk('Adicionar','go:'+(o.back||'draft1')))}${ch1('clock-counter-clockwise','A contagem começa do último serviço de cada cavalo. <b>2 sem histórico</b> começam do km de hoje',lk('Mudar'))}</div></div>`;}
  const hero=o.v4?`<div class="pp-rhero"><span class="pp-big2">${sets*2}</span><span class="pp-rht">carretas passam a contar pela regra nova</span></div>`
    :`<div class="pp-rhero"><span class="pp-big2">${BIT.vehicles}</span><span class="pp-rht">veículos passam a seguir este plano<small>${BIT.to}: cavalo e 2 carretas</small></span><span class="pp-marks" aria-hidden="true">${marks}</span></div>`;
  const bitCards=D.CARDS.filter(c=>c.plan==='bit'), bitOver=bitCards.reduce((a,c)=>a+c.prev.filter(p=>p[2]==='over').length,0), bitWeek=bitCards.filter(c=>c.prev.some(p=>p[2]==='over'||p[2]==='week')).length;
  const tiles=o.v4?`<div class="tiles3 pp-t2">${tile('calendar-blank','Vencem mais tarde','9 preventivas')}${tile('check-circle','Deixam de vencer','2 preventivas')}</div>`
    :`<div class="tiles3 pp-t2">${tile('warning','Já vencidas',`${bitOver} preventivas`,'d')}${tile('calendar-check','Na agenda esta semana',`${bitWeek} conjuntos`,'p')}</div>`;
  const ch=(i,t,l)=>`<div class="pp-chg"><span class="pp-chi">${ic(i,'s16')}</span><span>${t}</span>${lk(l)}</div>`;
  const changes=o.v4?[ch('pencil-simple','Preventiva carreta 40 mil passa a ser a cada <b>50 mil km ou 5 meses</b>','Ver'),ch('clock-counter-clockwise','Quem fez preventiva na versão 3 <b>mantém o histórico</b>','Histórico')]
    :[ch('clock-counter-clockwise','A contagem começa do último serviço de cada veículo. <b>5 sem histórico</b> começam do km de hoje','Mudar'),ch('stack','<b>4 conjuntos</b> podem juntar preventivas na mesma parada','Ver na agenda')];
  return `${err}${hero}${tiles}<div class="pp-chgs"><h4>O que muda</h4><div class="pp-chgp">${changes.join('')}</div></div>`;}
const reviewTitle=o=>`<span class="pp-rtt"><span class="pp-cic">${ic(o.v4?'pencil-simple':o.four?'sparkle':'link-simple','s20')}</span><span>${o.v4?'Salvar a versão 4 do plano Bitrem florestal':o.four?'Usar os 4 planos sugeridos':'Salvar o plano Bitrem florestal'}<span class="pp-rver">${tag(o.v4?'Rascunho da versão 4':o.four?'Sugeridos':'Rascunho','draft')}${ic('arrow-right','s12')}${tag(o.v4?'Versão 4':'Versão 1','plain')}</span></span></span>`;
function reviewDialog(o={}){const back=o.back||(o.v4?'edit':o.four?'first':'draft');
  return dlg({title:reviewTitle(o),size:'lg',close:back,body:reviewBody(o),
    foot:`<span ${go(back)}>${btn('Voltar',{variant:'ghost'})}</span><span ${go(o.v4?'saved':o.four?'savedag4':'savedag')}>${btn(o.v4?'Salvar versão 4':'Salvar e ver na agenda',{action:1})}</span>`});}
function conflictDialog(){
  return dlg({title:'Marina salvou este plano enquanto você editava',close:'edit',
    body:`<div class="pp-facts"><div class="pp-fact">${F.initials('Marina Alves')}<span>Ela mudou a <b>Lubrificação carreta 15 dias</b> para a cada 20 dias</span></div><div class="pp-fact">${F.initials('Rafael Lima')}<span>Você mudou a <b>Preventiva carreta 40 mil</b> para a cada 50 mil km</span></div></div><p class="pp-ok">${ic('check-circle','s16')}As duas mudanças não mexem na mesma preventiva</p>`,
    foot:`${btn('Ver a versão dela',{variant:'outline'})}<span ${go('review')}>${btn('Juntar e salvar a versão 5',{action:1})}</span>`});}
function leaveDialog(inUse,one){
  const lost=one?`<p class="pp-lv1">Você pôs <b>1 preventiva</b> no plano Bitrem florestal.</p><div class="pp-lvc"><span>Preventiva 20 mil</span></div>`:inUse?`<p class="pp-lv1">Você mudou a <b>Preventiva carreta 40 mil</b>.</p>`
    :`<p class="pp-lv1">Você mudou <b>3 preventivas</b> do plano Bitrem florestal.</p><div class="pp-lvc">${['Preventiva 20 mil','Preventiva carreta 40 mil','Fueiros e barrotes'].map(n=>`<span>${n}</span>`).join('')}</div>`;
  const note=inUse?`<p class="pp-lvn ok">${ic('check-circle','s16')}O plano em uso continua como estava</p>`:`<p class="pp-lvn w">${ic('warning','s16')}O rascunho não foi salvo</p>`;
  const back=one?'draft1':inUse?'edit':'draft';
  return dlg({title:'Sair sem salvar?',size:'sm',close:back,body:`${lost}${note}`,
    foot:`<span ${go(one?'left0':'list')}>${btn('Sair sem salvar',{variant:'ghost'}).replace('fx-btn ghost','fx-btn ghost pp-lvx')}</span><span ${go(back)}>${btn('Continuar editando',{variant:'secondary'})}</span><span ${go(one?'review0':inUse?'review4':'review')}>${btn('Salvar',{action:1})}</span>`});}
/* archive: always "o plano", so it never reads as archiving the vehicles */
function archiveDialog(to,open){
  const line=to?`<p class="pp-lv1">${ic('arrows-left-right','s16')}<span><b>16 veículos</b> passam para o plano ${to}</span></p>`:`<p class="pp-lv1 w">${ic('warning','s16')}<span><b>4 conjuntos (16 veículos)</b> ficam sem preventiva</span></p>`;
  const opts=[['Nenhum plano','',1],['Bitrem florestal','14 conjuntos · mesmo cavalo e carretas'],['Cavalo 6×4 rodoviário','só os 4 cavalos']];
  const menu=open?`<div class="pp-menu" role="listbox">${opts.map(([n,d,neu])=>`<div class="pp-opt2 ${neu?'neu':''} ${(to||'Nenhum plano')===n?'on':''}" role="option" ${go(neu?'archive':'archive2')}><span><b>${n}</b>${d?`<small>${d}</small>`:''}</span>${(to||'Nenhum plano')===n?ic('check','s16'):''}</div>`).join('')}</div>`:'';
  return dlg({title:'Arquivar o plano Rodotrem florestal?',size:'sm',close:'list',body:`${line}<p class="pp-lvn ok">${ic('check-circle','s16')}Os veículos e o histórico continuam</p>
    <div class="pp-field pp-selw"><label>Passar os 16 veículos para</label><div class="pp-sel ${open?'open':''}" role="combobox" aria-expanded="${!!open}" ${go(open?'archive':'archiveo')}><span class="${to?'':'neu'}">${to?'Plano '+to:'Nenhum plano'}</span>${ic('caret-down','s16')}</div>${menu}</div>`,
    foot:`<span ${go('list')}>${btn('Cancelar',{variant:'secondary'})}</span><span ${go('archived')}>${btn('Arquivar o plano',{variant:'danger'})}</span>`});}
function excDialog(){
  const seg=(opts,on)=>`<div class="pp-seg">${opts.map(x=>`<span class="${x===on?'on':''}">${x}</span>`).join('')}</div>`;
  return dlg({title:'Nova exceção',close:'draft',
    body:`<div class="pp-g2"><div class="pp-field"><label>Veículo</label><div class="fx-input pp-in"><span>RTE1J77 · 2ª carreta do C-320</span>${ic('caret-down','s16 chev')}</div></div><div class="pp-field"><label>Preventiva</label><div class="fx-input pp-in"><span>Preventiva carreta 40 mil</span>${ic('caret-down','s16 chev')}</div></div></div>
      <div class="pp-field"><label>O que muda</label>${seg(['Outro intervalo','Não fazer esta preventiva'],'Outro intervalo')}</div>
      <div class="pp-tr pp-trbox"><span class="pp-tri">${ic('road-horizon','s16')}</span><span class="pp-trl">A cada</span>${val('30 mil km')}<span class="pp-trl">ou a cada</span>${val('4 meses')}<span class="pp-mut2">no plano: 40 mil km</span></div>
      <div class="pp-field"><label>Motivo<span class="pp-req">*</span></label><div class="fx-input pp-in"><span>Rota de serra, a lona gasta mais</span></div></div>`,
    cons:'Vale só para RTE1J77',foot:`<span ${go('draft')}>${btn('Cancelar',{variant:'outline'})}</span><span ${go('draft')}>${btn('Salvar exceção',{action:1})}</span>`});}

/* ---------- agenda behind (create actions and the set drawer) ---------- */
/* the same board as the agenda, from the shared data */
const AG_TONE={over:'d',week:'w',next:'',nokm:''};
const agRow=c=>{const w=D.worst(c);const st=pl=>{const x=c.prev.filter(p=>p[0]===pl).map(p=>p[2]);return x.includes('over')?'d':x.includes('week')?'w':'';};
  const sched=c.sched?`${D.dayLabel(c.sched.day)} · ${c.sched.h}h`:'';
  return [c.name,c.parts.map(([pl,k])=>[pl,k,st(pl)]),w[1],sched||(w[2]==='over'?w[4]+' de atraso':w[3]),sched?'':AG_TONE[w[2]],c.where==='yard'?'No pátio':c.where==='base'?'Parada na base':'Na estrada'];};
const AGC=[['A agendar','todo'],['Agendada','sched'],['Na oficina','shop'],['Feita (7 dias)','done']].map(([t,k])=>[t,k,D.stageIds(k).slice(0,3).map(id=>{const c=D.card(id);return c.prev?agRow(c):[c.name,c.parts.map(([pl,kk])=>[pl,kk,'']),c.svc,c.when,'','OS '+c.os];})]);
function agCard([name,parts,svc,due,t,where],sel,hl){
  return `<div class="v2card ${sel===name?'on':''} ${hl?'pp-hl':''}">${hl?'<span class="pp-newc">Novo</span>':''}<div class="v2top"><div class="v2tl"><span class="v2key">${name}${mark(parts)}</span><h3>${svc}</h3></div><span class="v2pri tone-${t||'n'}">${due}</span></div><div class="v2chips"><span class="v2chip">${ic(where==='No pátio'?'garage':'road-horizon','s12')}${where}</span></div></div>`;}
const v2col=(title,tone,body)=>`<section class="v2col"><div class="v2h"><span class="v2dot st-${tone}"></span><h3>${title}</h3><span class="v2n">${D.stageIds(tone).length}</span></div><div class="v2b">${body.join('')}</div></section>`;
function agendaBg(sel,o={}){
  if(o.plans) return agendaFiltered(o);
  return `<div class="fx-dtabs pp-sectabs pvtabs" role="tablist"><span class="on" role="tab" aria-selected="true">Agenda</span><span role="tab">Planos</span></div><div class="hero slim"><span class="big">${C.overPrev}</span><div class="tx"><h2>preventivas vencidas</h2><p>em <b>${C.over} veículos</b>, <b>${C.overYard}</b> já no pátio</p></div><span class="pacts">${btn('<span>Novo</span>',{icon:'plus'}).replace('</button>',`${ic('caret-down','s14')}</button>`)}</span></div>
  <div class="v2board">${AGC.map(([t,tone,cards])=>v2col(t,tone,cards.map(c=>agCard(c,sel)))).join('')}</div>`;}
/* set drawer in the agenda: what to do now + what fits in this stop */
const ALN=[{id:'l1',veh:'1ª carreta RTF6K38',name:'Lubrificação carreta 15 dias',tr:'leva 50 min · a cada 15 dias ou 5 mil km',due:'Vence em 6 dias',parts:'2 serviços e 2 peças'},
  {id:'c1',veh:'1ª carreta RTF6K38',name:'Preventiva carreta 40 mil',tr:'leva 3 h 10 · a cada 40 mil km ou 4 meses',due:'Vence em 2.300 km',parts:'4 serviços e 5 peças'}];
const pcx=t=>t.replace(/ e (\d+ peças?)/,'<span class="pcx"> e $1</span>');
function prow(name,tr,due,t,on,parts,extra=''){parts=pcx(parts);return `<div class="prow ${on?'':'off'}"><span class="cbw" role="checkbox" aria-checked="${on}">${cbx(on)}</span><div class="prt2"><b>${name}</b><small>${nb(tr)} <span class="lk vin">${parts} ›</span></small></div><span class="prr"><span class="sit ${t||'n'}">${due}</span><span class="lk vin2">${parts} ›</span></span>${extra}</div>`;}
function setDrawer(o={}){const adv=!!o.adv;
  const head=`<div class="phd"><div class="ph"><div class="t"><h2>Conjunto C-320</h2><p>${mark([['QRT4B22','cav','w'],['RTF6K38','car',''],['RTE1J77','car','d'],['SRK9H46','car','']])}Cavalo QRT4B22 e 3 carretas</p></div>${xb()}</div>
   <div class="tiles2"><div class="wcard"><span class="wci">${ic('garage','s16')}</span><span class="tlab"><small>Onde está</small><b>No pátio · OS&nbsp;1042</b><small class="wsub">desde ontem às 14h</small></span><span class="lk wca">Abrir OS ›</span></div>
   <div class="tiles3">${tile('clock-countdown','Atraso','1.850 km','d')}${tile('package','Peças','Em estoque','s')}${tile('timer','Duração',adv?'7 h 10':'4 h','p')}</div></div><span class="lk lastm">Últimas manutenções${ic('caret-right','s14')}</span></div>`;
  const now=`<div class="sec pp-now"><div class="sh"><h3>Preventivas para fazer agora</h3><span class="pp-r pp-mut">${adv?'4':'2'} preventivas</span></div>
    <div class="vgrp"><p class="vh">2ª carreta RTE1J77</p><div class="prows">${prow('Preventiva carreta 40 mil','leva 3 h 10 · a cada 40 mil km ou 4 meses','Venceu há 1.850 km','d',1,'4 serviços e 5 peças')}</div></div>
    <div class="vgrp"><p class="vh">Cavalo QRT4B22</p><div class="prows">${prow('Preventiva 20 mil','leva 1 h 10 · a cada 20 mil km ou 3 meses','Vence em 1.200 km','',1,'3 serviços e 3 peças')}</div></div>
    ${adv?`<div class="vgrp pp-advg"><p class="vh">1ª carreta RTF6K38 ${tag('Adiantadas','new')}</p><div class="prows">${ALN.map(a=>prow(a.name,a.tr,a.due,'',1,a.parts)).join('')}</div></div>`:''}</div>`;
  const fit=adv?`<div class="pp-advok">${ic('check-circle','s16')}<span><b>2 preventivas adiantadas.</b> A 1ª carreta não volta daqui a 6 dias</span><span class="undo" ${go('alg1')}>Desfazer</span></div>`
    :`<div class="sec pp-fit"><div class="sh"><span class="pp-ai">${ic('link-simple','s16')}</span><h3>Cabem nesta parada</h3><span class="pp-r pp-mut">1ª carreta RTF6K38</span></div>
    <div class="prows">${ALN.map(a=>`<div class="prow pp-fr"><span class="pp-fi">${ic('calendar-plus','s16')}</span><div class="prt2"><b>${a.name}</b><small>${nb(a.tr)} <span class="lk vin">${a.parts} ›</span></small></div><span class="prr"><span class="sit n">${a.due}</span><span class="lk vin2">${a.parts} ›</span></span></div>`).join('')}</div>
    <p class="pp-cost">${ic('scales','s16')}<span>Adiantar gasta 2.300 km da lona (6%) e poupa uma parada de 4 h daqui a 6 dias</span></p>
    <div class="pp-fa"><span ${go('alg2')}>${btn('Adiantar as 2',{variant:'secondary',icon:'calendar-plus'})}</span>${btn('Deixar para depois',{variant:'ghost'})}</div></div>`;
  const foot=`<div class="pf"><div class="bb">${btn('<span>Adiar<span class="lgx"> todas</span></span>',{variant:'outline'})}${btn(`<span>Incluir ${adv?4:2}<span class="pvx"> preventivas</span><span class="osx"> na OS 1042</span></span>`,{icon:'plus',action:1})}</div></div>`;
  return `<div class="scrim"></div><aside class="pnl drawer pp-dr">${head}<div class="pb">${now}${fit}</div>${foot}</aside>`;}
let DEV='web';
function agendaPage(over,sel,o={}){return `<div class="bd kbv pp pp-ag ${DEV==='tabp'?'tpv':DEV==='tabl'?'tlv':DEV==='webs'?'s':''}">${agendaBg(sel,o)}${over||''}${o.toast?toast('check-circle',o.toast,'<span class="undo">Desfazer</span>'):''}</div>`;}

/* one-off preventive */
const SHOP=D.shopDayInfo();
function avulsaBody(phone){
  const seg=`<div class="pp-seg"><span class="on">Preventiva do plano</span><span>Serviços soltos</span></div>`;
  const pk=`<div class="vgrp"><p class="vh">Cavalo QRT4B22</p><div class="prows">${prow('Preventiva 20 mil','leva 1 h 10 · a cada 20 mil km ou 3 meses','Vence em 1.200 km','',0,'3 serviços e 3 peças')}</div></div>
    <div class="vgrp"><p class="vh">1ª carreta RTF6K38</p><div class="prows">${prow('Preventiva carreta 40 mil','leva 3 h 10 · a cada 40 mil km ou 4 meses','Vence em 2.300 km','',1,'4 serviços e 5 peças')}</div></div>`;
  const left=`<div class="pp-col"><div class="pp-field"><label>Veículo ou conjunto</label><div class="fx-input pp-in"><span>C-320 · QRT4B22 e 3 carretas</span>${ic('caret-down','s16 chev')}</div></div><div class="pp-field"><label>O que fazer</label>${seg}</div>${pk}</div>`;
  const right=`<div class="pp-col"><div class="pp-field"><label>Quando</label>${F.monthCal({year:2026,month:11,value:'2026-11-28',today:D.TODAY.iso,min:D.TODAY.iso,dayInfo:SHOP}).replace(/(class="fx-mc-day is-sel[^>]*>[\s\S]*?)(<\/button>)/,'$1<em class="ffd r">primeiro dia com espaço</em>$2')}</div></div>`;
  return `<div class="pp-g2 av">${left}${right}</div>`;}
function avulsaDialog(){
  return dlg({title:'Preventiva avulsa',size:'lg',body:avulsaBody(),cons:'Feita, a contagem da preventiva recomeça',consIcon:'clock-counter-clockwise',
    foot:`${btn('Cancelar',{variant:'outline'})}${btn('Marcar sáb 28/11',{action:1,icon:'calendar-check'})}`});}
/* register km */
function kmBody(o={}){
  const v=o.jump?'421.900':'412.380';
  return `<div class="pp-field"><label>Veículo</label><div class="fx-input pp-in"><span>QRT4B22 · cavalo do C-320</span>${ic('caret-down','s16 chev')}</div></div>
   <div class="pp-field"><label>Km no painel</label><div class="pp-kmin ${o.jump?'warn':''}"><b>${v}</b><span>km</span></div>
   ${o.jump?`<div class="pp-odd">${ic('warning','s16')}<span><b>Salto de 10 mil km em 2 dias.</b> Fica a conferir e não muda a preventiva até alguém confirmar</span></div>`:`<p class="pp-mut">Último: 411.900 km em ter 24/11, na portaria</p>`}</div>
   <div class="wcard pp-cpl"><span class="wci">${ic('link-simple','s16')}</span><span class="tlab"><small>As 3 carretas do C-320</small><b>${o.jump?'Esperam a conferência':'Ganham 480 km pelo engate'}</b></span></div>`;}
function kmDialog(o={}){return dlg({title:'Registrar km',size:'sm',body:kmBody(o),foot:`${btn('Cancelar',{variant:'outline'})}${btn(o.jump?'Registrar mesmo assim':'Registrar',{action:1})}`});}

/* ---------- vehicle detail › Preventiva: what comes next for this vehicle, and is it up to date?
   the answer first (next stop), then the next 90 days on a dated line, then the plan, km at the side ---------- */
const T0=Date.UTC(2026,10,26), SPAN=90*864e5;
const isoPos=iso=>Math.max(0,Math.min(1,(Date.parse(iso+'T00:00:00Z')-T0)/SPAN))*100;
const VEH={
  cav:{plate:'QRT4B22',kind:'cav',badge:'No pátio',sub:['Cavalo · frota 812','Volvo FH 540 6×4 · 2021','Base Curitiba · no C-320'],
    hero:{st:'w',name:'Preventiva 20 mil',status:'Vence em 1.200 km',rate:'640 km por dia · previsto sáb 28/11',ag:'Agenda',t:'',lead:'<b>Preventiva 20 mil</b> vence em 1.200 km',when:'Previsto sáb 28/11, pelo km de 640 por dia',join:'Junta com 2 preventivas da 2ª carreta RTE1J77, uma já vencida',day:['28','sáb · nov']},
    tl:[['2026-11-28','Preventiva 20 mil','sáb 28/11','w'],['2026-12-28','Revisão 60 mil','seg 28/12',''],['2027-01-28','Preventiva 20 mil','qui 28/01','']],later:['Cronotacógrafo · 14/03/2027','Ar-condicionado · out/2027'],
    plan:[['r60','Revisão 60 mil','a cada 60 mil km ou 9 meses','14/06 · 372.900 km','OS 0890',['','Vence em 20.500 km'],0],['p20','Preventiva 20 mil','a cada 20 mil km ou 3 meses','02/09 · 392.100 km','OS 0981',['w','Vence em 1.200 km'],1],['ac','Ar-condicionado','todo ano em outubro','12/10 · 405.300 km','OS 1002',['','Out/2027'],0],['tac','Cronotacógrafo','a cada 2 anos, com certificado','14/03/2025','Certificado 0412',['','Vence 14/03/2027'],0]],
    km:{big:'412.380 km',src:'hoje às 07h10 · portaria',rate:'roda 640 km por dia',rows:[['412.380 km','hoje 07h10 · portaria','door-open'],['411.900 km','ter 24/11 · portaria','door-open'],['405.300 km','sex 20/11 · OS 1019','wrench']],act:'Registrar'},
    exc:[],hist:[['12/10','Ar-condicionado','OS 1002'],['02/09','Preventiva 20 mil','OS 0981'],['14/06','Revisão 60 mil','OS 0890']]},
  car:{plate:'RTE1J77',kind:'car',badge:'No pátio',sub:['Carreta florestal 3 eixos','Randon · 2020','2ª carreta do C-320'],
    hero:{name:'Preventiva carreta 40 mil',status:'Venceu há 1.850 km',rate:'640 km por dia com o C-320',t:'d',lead:'<b>Preventiva carreta 40 mil</b> venceu há 1.850 km',when:'640 km por dia com o C-320',join:'Junta com Lubrificação carreta 15 dias, que vence hoje',day:['23','seg · nov']},
    tl:[['2026-11-26','Preventiva carreta 40 mil','venceu seg 23/11','d'],['2026-11-26','Lubrificação carreta 15 dias','vence hoje · a cada 15 dias','w'],['2027-01-25','Preventiva carreta 40 mil','seg 25/01','']],later:[],
    plan:[['c40','Preventiva carreta 40 mil','a cada 30 mil km ou 4 meses','13/08 · 373.430 km','OS 0931',['d','Venceu há 1.850 km'],0,'rota de serra'],['lub','Lubrificação carreta 15 dias','a cada 15 dias ou 5 mil km','11/11 · 397.900 km','OS 1012',['w','Vence hoje'],1],['fue','Fueiros e barrotes','não faz nesta carreta','','',['n','Não faz'],0,'carreta de cavaco']],
    km:{big:'401.580 km',src:'conta pelo engate',rate:'640 km por dia com o C-320',rows:[['+2.140 km','com o cavalo QRT4B22 · 18/11 até hoje','link-simple'],['+3.800 km','com o cavalo QRT9B30 · 02/11 a 18/11','link-simple'],['395.640 km','hubodômetro na OS 1019 · 02/11','wrench']],act:''},
    exc:[['Preventiva carreta 40 mil a cada 30 mil km (o plano diz 40 mil)','motivo: rota de serra'],['Sem fueiros e barrotes','motivo: carreta de cavaco']],hist:[['11/11','Lubrificação carreta 15 dias','OS 1012'],['28/10','Lubrificação carreta 15 dias','OS 0990'],['13/08','Preventiva carreta 40 mil','OS 0931']]}};
const TONE_IC={d:'warning',w:'clock','':'calendar-blank',n:'minus-circle'};
function vHead(v){
  return `<div class="pv-hd">
    <div class="pv-id"><div class="pv-idt"><div class="pv-line"><h1>${v.plate}</h1><span class="pv-badge ok"><i></i>Ativo</span><span class="pv-badge">${ic('garage','s14')}${v.badge}</span></div><p>${v.sub.map(x=>`<span>${x}</span>`).join('<i class="pv-sep"></i>')}</p></div>
      <div class="pv-acts">${btn('Editar',{variant:'ghost',icon:'pencil-simple'})}${btn('Abrir OS',{icon:'plus',action:1})}<span class="pp-more" role="button" aria-label="Mais ações">${ic('dots-three-vertical-bold','s16')}</span></div></div>
    <div class="pv-stop">${ic('garage','s16')}<span><b>No pátio desde ontem às 14h</b> · OS 1042, com o C-320</span>${lk('Ver OS 1042 ›')}</div>
    <div class="fx-dtabs pv-tabs">${[['Resumo'],['OS',12],['Conjunto e engates'],['Eixos e pneus'],['Leituras de km',38],['Preventiva'],['Custos'],['Histórico']].map(([t,n])=>`<span class="${t==='Preventiva'?'on':''}">${t}${n?`<span class="n">${n}</span>`:''}</span>`).join('')}</div></div>`;}
function vHero(v){const h=v.hero;
  return `<section class="pv-hero"><div class="pv-ht"><p class="pv-eb">Próxima parada</p><h2 class="${h.t}">${h.lead}</h2><p class="pv-join">${ic('link-simple','s16')}<span>${h.join}</span></p>
    <div class="pv-ha">${btn('Incluir na OS 1042',{variant:'secondary',icon:'plus'})}${btn('Ver na agenda',{variant:'ghost',icon:'calendar-check'})}</div></div>
    <div class="pv-day ${h.t}"><b>${h.day[0]}</b><small>${h.day[1]}</small></div></section>`;}
/* compact next stop for phone and tablet portrait: date block, label and the whole name, status tag, join, one row of actions.
   The date shows once, in the date block (04/12/2026: nothing repeats); the km per day lives in the Km card */
function vHeroC(v){const h=v.hero;
  return `<section class="pv-hc"><div class="pv-hc1"><div class="pv-dc ${h.t}"><b>${h.day[0]}</b><small>${h.day[1].split(' · ')[1]}</small></div><div class="pv-hcn"><p class="pv-eb">Próxima parada</p><h2 title="${h.name}">${h.name}</h2></div></div>
    <div>${sit(h.st||h.t,h.status)}</div><p class="pv-join">${ic('link-simple','s16')}<span>${h.join}</span></p>
    <div class="pv-hca">${btn('Incluir na OS 1042',{variant:'secondary',icon:'plus'})}${btn('Ver na agenda',{variant:'ghost',icon:'calendar-check'})}</div></section>`;}
function vTimeline(v){
  const ticks=[['2026-11-26','hoje'],['2026-12-01','dez'],['2027-01-01','jan'],['2027-02-01','fev']];
  const ends=[];const placed=v.tl.map(([iso,n,lab,t])=>{const p=isoPos(iso);let r=0;while(ends[r]!==undefined&&ends[r]>p)r++;ends[r]=p+30;return [iso,n,lab,t,p,r];});
  const H=58+ends.length*50;
  const mk=placed.map(([iso,n,lab,t,p,r])=>{const right=p>72;
    return `<div class="pv-mk ${t} ${right?'r':''}" style="left:${p}%;--row:${r}"><span class="pv-ml">${t?ic(TONE_IC[t],'s12'):''}<b>${n}</b><small>${lab}</small></span><i></i></div>`;}).join('');
  const reps=(v.rep||[]).map(iso=>`<i class="pv-rep" style="left:${isoPos(iso)}%" title="Lubrificação carreta 15 dias · ${iso.slice(8)}/${iso.slice(5,7)}"></i>`).join('');
  return `<section class="pv-card pv-tl"><div class="pv-ch"><h3>Próximos 90 dias</h3>${v.later.length?`<span class="pv-later" title="${esc(v.later.join(' · '))}">+${v.later.length} depois</span>`:''}${v.rep?'<span class="pv-hint">Lubrificação a cada 15 dias</span>':''}</div>
    <div class="pv-axis" style="height:${H}px">${mk}<div class="pv-bar">${reps}</div>${ticks.map(([iso,l])=>`<span class="pv-tick ${l==='dez'?'l':''}" style="left:${isoPos(iso)}%">${l}</span>`).join('')}</div></section>`;}
function vPlan(v){
  const rows=v.plan.map(([id,n,rule,last,os,[t,due],sub,exr])=>`<div class="pv-pr ${sub?'sub':''} ${t==='n'?'off':''}"><span class="pp-pki">${ic(id==='tac'?'seal-check':id==='ac'?'calendar-blank':'wrench','s16')}</span>
    <span class="pv-pn"><b>${n}${id==='tac'?' '+tag('Obrigatório'):''}${exr?` <span class="pp-tag" title="Motivo: ${exr}">Exceção</span>`:''}</b><small>${sub?`${ic('stack-simple','s12')}incluída na ${v.plan[0][1]} · `:''}${rule}</small></span>
    <span class="pv-pl">${last?`<small>Última</small><b>${last}</b><span class="lk">${os}</span>`:'<small>Última</small><b>Nunca feita</b>'}</span>
    <span class="pv-pd">${t==='n'?sit('n','Não faz'):sit(t,due)}</span></div>`).join('');
  return `<section class="pv-card"><div class="pv-ch"><h3>Preventivas do plano</h3><span class="pv-mut">Bitrem florestal · versão 3</span>${lk('Abrir o plano ›','go:saved')}</div><div class="pv-prs">${rows}</div></section>`;}
function vSide(v){const k=v.km;
  const km=`<section class="pv-card"><div class="pv-ch"><h3>Km</h3>${k.act?lk(k.act,'','plus'):''}</div><div class="pv-kmb"><b>${k.big}</b><small>${k.src}</small><small>${k.rate}</small></div>
    <div class="pv-rds">${k.rows.map(([a,b,i])=>`<div class="pv-rd"><span class="pv-rdi">${ic(i,'s14')}</span><b>${a}</b><small>${b}</small></div>`).join('')}</div></section>`;
  const exc=`<section class="pv-card"><div class="pv-ch"><h3>Exceções</h3>${v.exc.length?`<span class="cnt">${v.exc.length}</span>${lk('Adicionar','go:exc','plus')}`:''}</div>${v.exc.length?`<div class="pv-exs">${v.exc.map(([a,b])=>`<div class="pv-ex">${ic('pencil-simple','s14')}<span><b>${a}</b><small>${b}</small></span></div>`).join('')}</div>`:emptyIn('check-circle','Nenhum veículo fora da regra',`<span ${go('exc')}>${btn('Adicionar exceção',{variant:'ghost',icon:'plus',size:'sm'})}</span>`)}</section>`;
  const hist=`<section class="pv-card"><div class="pv-ch"><h3>Histórico</h3>${lk('Ver tudo ›')}</div><div class="pv-hs">${v.hist.map(([d,n,os])=>`<div class="pv-h"><span class="pv-hd2">${d}</span><span class="pv-hn">${n}</span><span class="lk">${os}</span></div>`).join('')}</div></section>`;
  return `<aside class="pv-side">${km}${exc}${hist}</aside>`;}
function vehPage(car,compact){const v=car?VEH.car:VEH.cav;
  return `<div class="bd pp pv">${vHead(v)}<div class="pv-grid"><div class="pv-main">${compact?vHeroC(v):vHero(v)}${vTimeline(v)}${vPlan(v)}</div>${vSide(v)}</div></div>`;}
/* phone: hero, the 90 days as a list by month, the plan, km */
function phoneVeh(car){const v=car?VEH.car:VEH.cav;const MON={'11':'Novembro','12':'Dezembro','01':'Janeiro','02':'Fevereiro'};
  const months=[...new Set(v.tl.map(x=>x[0].slice(5,7)))];
  const tl=`<section class="pv-card"><div class="pv-ch"><h3>Próximos 90 dias</h3>${v.later.length?`<span class="pv-later">+${v.later.length} depois</span>`:''}</div>${months.map(m=>`<div class="pv-mo"><p class="pv-mon">${MON[m]}</p>${v.tl.filter(x=>x[0].slice(5,7)===m).map(([iso,n,lab,t])=>`<div class="pv-mi ${t}"><span class="pv-dot"></span><span class="pv-pn"><b>${n}</b><small>${lab}</small></span>${t?ic(TONE_IC[t],'s14'):''}</div>`).join('')}</div>`).join('')}</section>`;
  return `<div class="ph-wrap pm pml pp-pw pv pv-ph"><div class="phead lst"><div class="pv-phid"><span><small>${v.sub[0]} · ${v.sub[2]}</small></span></div></div>
   <div class="fx-mtabs pp-mt">${['Resumo','OS','Preventiva','Pneus','Km'].map(t=>`<span class="${t==='Preventiva'?'on':''}">${t}</span>`).join('')}</div>
   ${vHeroC(v)}${tl}${vPlan(v)}${vSide(v).replace(/<\/?aside[^>]*>/g,'')}<div class="safe"></div></div>`;}

/* ---------- loading, empty, no permission, error ---------- */
const skList=()=>`<div class="bd pp pp-list">${listHead({noNew:1}).replace(/<div class="pp-stats">[\s\S]*$/,'')}<div class="pp-stats">${[1,2,3].map(()=>`<div class="pp-stat">${F.sk(110,12)}${F.sk(70,22)}</div>`).join('')}</div><div class="pp-toolbar">${F.sk(320,40,10)}${F.sk(80,32,99)}${F.sk(110,32,99)}</div>${section(F.sk(140,14),'',[1,2,3,4].map(()=>`<div class="pp-card sk"><div class="pp-ct">${F.sk(40,40,12)}<span class="pp-cn">${F.sk('60%',16)}${F.sk('80%',12)}</span></div>${F.sk('100%',58,14)}<div class="pp-cb">${F.sk(90,14)}${F.sk(80,14)}</div></div>`).join(''))}</div>`;
const emptyArea=(icon,title,hint,action)=>`<div class="pp-emp">${F.empty({icon,title,hint,canvas:1,action})}</div>`;


/* ---------- review round 3: where saving lands, the 4 suggested plans, conflicts ---------- */
const FOUR_IDS=['bit','rod','c64','gra'];
const FOUR=()=>{const ps=D.PLANS.filter(p=>FOUR_IDS.includes(p.id)),cs=D.CARDS.filter(c=>FOUR_IDS.includes(c.plan));
  return {plans:ps,vehicles:ps.reduce((a,p)=>a+p.vehicles,0),over:cs.reduce((a,c)=>a+c.prev.filter(p=>p[2]==='over').length,0),week:cs.filter(c=>c.prev.some(p=>p[2]==='over'||p[2]==='week')).length};};
/* the agenda right after saving: filtered by the plan, its items marked as new */
function agendaFiltered(o){
  const inP=id=>{const c=D.card(id);return c&&c.plan&&o.plans.includes(c.plan);};
  const cs=D.CARDS.filter(c=>o.plans.includes(c.plan)),over=cs.filter(c=>c.prev.some(p=>p[2]==='over'));
  const big=cs.reduce((a,c)=>a+c.prev.filter(p=>p[2]==='over').length,0);
  const cols=[['A agendar','todo'],['Agendada','sched'],['Na oficina','shop'],['Feita (7 dias)','done']].map(([t,k])=>{const ids=D.stageIds(k).filter(inP);
    return `<section class="v2col"><div class="v2h"><span class="v2dot st-${k}"></span><h3>${t}</h3><span class="v2n">${ids.length}</span></div><div class="v2b">${ids.length?ids.slice(0,4).map(id=>agCard(agRow(D.card(id)),null,1)).join(''):'<div class="v2empty">Nada aqui</div>'}</div></section>`;}).join('');
  return `<div class="fx-dtabs pp-sectabs pvtabs" role="tablist"><span class="on" role="tab" aria-selected="true">Agenda</span><span role="tab">Planos</span></div><div class="hero slim"><span class="big">${big}</span><div class="tx"><h2>preventivas vencidas</h2><p>em <b>${over.length} veículos</b>, <b>${over.filter(c=>c.where==='yard').length}</b> já no pátio</p></div><span class="pacts">${btn('<span>Novo</span>',{icon:'plus'}).replace('</button>',`${ic('caret-down','s14')}</button>`)}</span></div>
  <div class="kfil">${F.fchip(`Plano: ${o.label}`,{on:1,removable:1})}${F.fchip('Todas',{count:cs.length})}${F.fchip('Vencidas',{count:over.length})}</div>
  <div class="v2board">${cols}</div>`;}
function firstRunPage(o){return `${firstRun(0,'A').replace(/<\/div>\s*$/,'')}${o.over||''}</div>`;}
/* two people changed the same preventive: both values, pick one */
function conflictSame(){
  const opt=(on,who,name,val,when)=>`<div class="pp-optw ${on?'on':''}"><div class="pp-opt ${on?'on':''}" role="radio" aria-checked="${on}"><i class="pp-rad"></i>${F.initials(name)}<span><b>${val}</b><small>${who} · ${when}</small></span></div></div>`;
  return dlg({title:'Vocês dois mudaram a Preventiva carreta 40 mil',close:'edit',
    body:`<p class="pp-p">Marina salvou enquanto você editava. Escolha qual vale na versão 5.</p><div class="pp-opts">${opt(0,'Marina','Marina Alves','A cada 45 mil km ou 5 meses','salvou há 3 min')}${opt(1,'Você','Rafael Lima','A cada 50 mil km ou 5 meses','neste rascunho')}</div><p class="pp-mut">Era a cada 40 mil km ou 4 meses na versão 3</p>`,
    foot:`${btn('Ver a versão dela',{variant:'outline'})}<span ${go('review4')}>${btn('Usar a minha e salvar',{action:1})}</span>`});}

/* ---------- ways into the vehicle Preventiva tab ---------- */
const plk=(pl,on)=>`<span class="lk pv-plk ${on?'hov':''}" role="link" ${go(pl==='QRT4B22'?'veh':'vehcar')} title="Abrir o veículo">${pl}${on?`<span class="pv-tip">Abrir o veículo</span>`:''}</span>`;
/* agenda drawer: each plate in the set header and in the vehicle groups opens the vehicle */
function entAgenda(){const P=[['2ª carreta','RTE1J77',[['Preventiva carreta 40 mil','leva 3 h 10 · a cada 40 mil km ou 4 meses','Venceu há 1.850 km','d','4 serviços e 5 peças'],['Lubrificação carreta 15 dias','leva 50 min · a cada 15 dias ou 5 mil km','Vence hoje','w','2 serviços e 2 peças']],1],['Cavalo','QRT4B22',[['Preventiva 20 mil','leva 1 h 10 · a cada 20 mil km ou 3 meses','Vence em 1.200 km','','3 serviços e 3 peças']],0]];
  const head=`<div class="phd"><div class="ph"><div class="t"><h2>Conjunto C-320</h2><p>${mark([['QRT4B22','cav','w'],['RTF6K38','car',''],['RTE1J77','car','d'],['SRK9H46','car','']])}Cavalo ${plk('QRT4B22')} e 3 carretas</p></div>${xb()}</div>
   <div class="tiles2"><div class="wcard"><span class="wci">${ic('garage','s16')}</span><span class="tlab"><small>Onde está</small><b>No pátio · OS&nbsp;1042</b><small class="wsub">desde ontem às 14h</small></span><span class="lk wca">Abrir OS ›</span></div>
   <div class="tiles3">${tile('clock-countdown','Atraso','1.850 km','d')}${tile('package','Peças','Falta 1','w')}${tile('timer','Duração','5 h 10','p')}</div></div></div>`;
  const body=`<div class="sec pp-now"><div class="sh"><h3>Preventivas para fazer agora</h3><span class="pp-r pp-mut">3 preventivas</span></div>${P.map(([w,pl,rows,hov])=>`<div class="vgrp"><p class="vh">${w} ${plk(pl,hov)}</p><div class="prows">${rows.map(r=>prow(r[0],r[1],r[2],r[3],1,r[4])).join('')}</div></div>`).join('')}</div>`;
  const foot=`<div class="pf"><div class="bb">${btn('<span>Adiar<span class="lgx"> todas</span></span>',{variant:'outline'})}${btn('<span>Incluir 3<span class="pvx"> preventivas</span><span class="osx"> na OS 1042</span></span>',{icon:'plus',action:1})}</div></div>`;
  return agendaPage(`<div class="scrim"></div><aside class="pnl drawer pp-dr">${head}<div class="pb">${body}</div>${foot}</aside>`,'C-320');}
/* plan › Vale para › Ver os veículos: the 14 sets and their status */
function planVehicles(){
  const SETS=[['C-207',['QRT9D14','RTC3B19','RTC3B20'],'d','2 vencidas'],['C-320',['QRT4B22','RTF6K38','RTE1J77','SRK9H46'],'d','1 vencida'],['C-044',['QRT2E55','RTD8F12','RTD8F13'],'','Vence qui 10/12'],['C-260',['QRT6A21','RTH4C10','RTH4C11'],'','Vence qui 17/12'],['C-301',['QRT3A40','RTJ1B10','RTJ1B11'],'','Em dia'],['C-318',['QRT4C77','RTP1A20','RTP1A21'],'','Em dia']];
  const rows=SETS.map(([n,pls,t,st])=>`<div class="pv-sr"><div class="pv-srh"><b>${n}</b>${mark(pls.map((p,i)=>[p,i?'car':'cav',n==='C-320'&&p==='RTE1J77'||n==='C-207'&&p==='RTC3B19'?'d':'']))}${sit(t,st)}</div><div class="pv-srp">${pls.map((p,i)=>`<span class="pv-pc">${ic(i?'truck-trailer':'truck','s12')}${n==='C-320'&&(p==='QRT4B22'||p==='RTE1J77')?plk(p,p==='QRT4B22'):p}</span>`).join('')}</div></div>`).join('');
  const head=`<div class="phd"><div class="ph">${xb('go:edit','Voltar','arrow-left')}<div class="t"><h2>Veículos do plano</h2><p>Bitrem florestal · 14 conjuntos, 42 veículos</p></div></div></div>`;
  const body=`<div class="sec plain pp-s"><div class="pv-vf">${F.fchip('Todos',{on:1,count:14})}${F.fchip('Com vencidas',{count:2})}${F.fchip('Sem km',{count:0})}</div><div class="pv-srs">${rows}</div><div class="pk morerow"><span class="lk">Ver mais 8 conjuntos</span>${ic('caret-down','s14')}</div></div>`;
  return `<div class="scrim" ${go('edit')}></div><aside class="pnl drawer pp-dr">${head}<div class="pb">${body}</div></aside>`;}
/* km queue (from the agenda's "2 veículos sem km"): the plate opens the vehicle */
function entKm(){
  const head=`<div class="phd"><div class="ph"><div class="t"><h2>2 veículos sem km</h2><p>Previsão pausada até ter km</p></div>${xb()}</div></div>`;
  const body=`<div class="sec plain"><div class="sh"><h3>A conferir</h3><span class="pp-r pp-mut">1 leitura</span></div><div class="pv-kq"><div class="pv-kq1"><b>${plk('RTC9K21',1)}</b><small>Carreta · roda com o QRT9B30</small>${sit('w','9.800 km em um dia')}</div><p class="pp-mut">Leitura nova 412.900 km, motorista ontem às 18h · última certa 403.100 km em ter 24/11</p><div class="pp-fa">${btn('Confirmar',{variant:'secondary',icon:'check'})}${btn('Corrigir',{variant:'ghost',icon:'pencil-simple'})}</div></div></div>`;
  return agendaPage(`<div class="scrim"></div><aside class="pnl drawer pp-dr">${head}<div class="pb">${body}</div></aside>`);}

/* ---------- notebook renderer ---------- */
const TITLES={entag:['Preventiva','Agenda'],entkm:['Preventiva','Agenda'],savedag:['Preventiva','Agenda'],savedag4:['Preventiva','Agenda'],list:['Preventiva','Planos'],veh:['Veículos','QRT4B22'],vehcar:['Veículos','RTE1J77'],alg1:['Preventiva','Agenda'],alg2:['Preventiva','Agenda'],avulsa:['Preventiva','Agenda'],km:['Preventiva','Agenda'],kmjump:['Preventiva','Agenda'],sap:['Planos','Scania R 450'],sapsync:['Planos','Scania R 450'],hours:['Planos','Volvo FMX 500 com munck'],sRodo:['Planos','Rodotrem florestal'],sLong:['Preventiva','Planos']};
const EDIT_STATES=['leave1','draft0','draft1','draftlong','pkg0','pkg0c','pkg0fill','pkg0miss','pkglong','review0','notrigerr','planveh','leave4','conflict2','offline','review4','draftB','draftcopy','draft','pkg','svc','review','conflict','leave','notrig','odd','noaxle','saveerr','readonly','trigdate','mandatory','exc','edit'];
const titleOf=s=>TITLES[s]||(EDIT_STATES.includes(s)?['Planos','Bitrem florestal']:['Preventiva','Planos']);
const LONG_PLANS=[{g:'Modelos de conjunto',icon:'link-simple',rows:[{id:'x1',name:'Bitrem florestal Suzano Três Lagoas, Unidade Florestal Norte, contrato 2027',sub:'Cavalo 6x4 Volvo FH 540 e 2 carretas Randon de 3 eixos com fueiro alto',to:'1.240 conjuntos',toSub:'3.720 veículos',n:14,st:['d','128 vencidas']},{id:'x2',name:'Rodotrem florestal',sub:'Cavalo 6x4, 2 carretas e dolly',to:'4 conjuntos',toSub:'16 veículos',n:8,st:['','Em dia']}]}];
/* the scratch draft: empty groups until the first preventive, save off while there is none */
const ZERO=(o={})=>{const cav=o.cav||[];return {draft:1,zero:1,noPk:!cav.length,leaveTo:cav.length?'leave1':'left0',reviewTo:'review0',groups:GROUPS_ZERO(cav),addGo:{cav:'pkg0',car:'pkg0c'},rowGo:{p20:'pkg0fill',lng:'pkglong'},...o};};
function web(s,dev){DEV=dev;
  const small=dev!=='web';const cls=dev==='tabp'?'pp-tp':dev==='tabl'||dev==='webs'?'pp-sm':'';
  const L=o=>listPage({...o,cls});
  const E=o=>editor({...o,cls});
  switch(s){
    case 'list': return L({});
    case 'semplano': return L({over:noPlanDrawer()});

    case 'new': return L({over:newDialog(1,'set')});
    case 'newtype': return L({over:newDialog(1,'type')});
    case 'newpick': return L({over:newDialog(2)});
    case 'newcopy': return L({over:newDialog(2,'set','pick')});
    case 'newcopy2': return L({over:newDialog(2,'set','done')});
    case 'newzero': return L({over:newDialog(2,'set','zero')});
    case 'newnosug': return L({over:newDialog(2,'set','zero',1)});
    case 'nscopy': return L({over:newDialog(2,'set','pick',1)});
    case 'nscopy2': return L({over:newDialog(2,'set','done',1)});
    case 'draft0': return E(ZERO());
    case 'pkg0': return E(ZERO({on:'',over:pkgDrawer('p20',{blank:1,empty:1,back:'draft0',trigGo:'pkg0fill'})}));
    case 'pkg0c': return E(ZERO({over:pkgDrawer('c40',{blank:1,empty:1,back:'draft0'})}));
    case 'pkg0miss': return E(ZERO({over:pkgDrawer('p20',{empty:1,err:1,withSvc:1,back:'draft0',trigGo:'pkg0fill'})}));
    case 'pkg0fill': return E(ZERO({over:pkgDrawer('p20',{isNew:1,back:'draft0',done:'draft1'})}));
    case 'draft1': return E(ZERO({cav:['p20']}));
    case 'draftlong': return E(ZERO({cav:['lng']}));
    case 'pkglong': return E(ZERO({cav:['lng'],on:'lng',over:pkgDrawer('lng',{isNew:1,back:'draftlong',done:'draftlong'})}));
    case 'review0': return E(ZERO({cav:['p20'],over:reviewDialog({one:1,back:'draft1'})}));
    case 'leave1': return E(ZERO({cav:['p20'],over:leaveDialog(0,1)}));
    case 'left0': return listPage({after:0,cls,toast:toast('check-circle','Rascunho Bitrem florestal descartado',`<span class="undo" ${go('draft0')}>Desfazer</span>`,'8 s')});
    case 'draft': return E({draft:1});
    case 'draftB': return E({draft:1,src:'B'});
    case 'draftcopy': return E({draft:1,src:'C'});
    case 'pkg': return E({draft:1,on:'c40',over:pkgDrawer('c40')});
    case 'svc': return E({draft:1,on:'c40',over:svcDrawer()});
    case 'review': return E({draft:1,over:reviewDialog()});
    case 'saved': return L({after:1,hl:'bit',toast:toast('check-circle',`Plano Bitrem florestal salvo · versão 4`,lk('Ver a agenda'))});
    case 'trigdate': return E({vdraft:1,vnum:4,status:1,on:'ac',over:pkgDrawer('ac')});
    case 'mandatory': return E({vdraft:1,vnum:4,status:1,on:'tac',over:pkgDrawer('tac')});
    case 'hours': return E({vdraft:1,vnum:4,status:1,title:'Volvo FMX 500 com munck',sub:'Caminhão com guindaste · 3 caminhões',icon:'truck',vale:'3 caminhões',valeSub:'Volvo FMX 500 com munck',valeNote:'Caminhão novo desse modelo entra sozinho',noJoin:1,groups:[{id:'mk',title:'Caminhão',sub:'conta pelo painel e pelo horímetro',icon:'truck',pk:['mk']}],on:'mk',over:pkgDrawer('mk')});
    case 'exc': return E({status:1,over:excDialog()});
    case 'edit': return E({vdraft:1,vnum:4,changed:'c40',status:1});
    case 'review4': return E({vdraft:1,vnum:4,changed:'c40',status:1,over:reviewDialog({v4:1})});
    case 'avulsa': return agendaPage(avulsaDialog());
    case 'km': return agendaPage(kmDialog());
    case 'kmjump': return agendaPage(kmDialog({jump:1}));
    case 'entag': return entAgenda();
    case 'entkm': return entKm();
    case 'planveh': return E({vdraft:0,status:1,over:planVehicles()});
    case 'veh': return vehPage(0,dev==='tabp').replace('class="bd pp pv"',`class="bd pp pv ${cls}"`);
    case 'vehcar': return vehPage(1,dev==='tabp').replace('class="bd pp pv"',`class="bd pp pv ${cls}"`);
    case 'sap': case 'sapsync': return E({sap:1,ro:1,status:1,sapErr:s==='sapsync',title:'Scania R 450',sub:`Cavalos da operação Suzano · plano ${D.PLANS.find(p=>p.sap).sapPlan} no SAP`,icon:'truck',vale:'14 cavalos',valeSub:'Scania R 450 da operação Suzano',valeNote:'Quem entra e sai do plano é o SAP',noJoin:1,groups:[{id:'cav',title:'Cavalo',sub:'conta pelo painel',icon:'truck',pk:['p20','r60','tac']}],
      top:s==='sapsync'?`<div class="notice-w err pp-top" role="alert">${ic('cloud-x','s16')}<span class="etx"><b>2 leituras de km não chegaram ao SAP.</b> O QRT9Z01 não tem a leitura do painel ligada no SAP; peça à TI para ligar</span>${btn('Tentar de novo',{size:'sm',icon:'arrow-clockwise'})}</div>`
        :`<div class="notice-n pp-top">${ic('arrows-left-right','s16')}<span><b>Este plano é do SAP.</b> Muda no SAP, no plano ${D.PLANS.find(p=>p.sap).sapPlan}; aqui atualiza sozinho</span><span class="pp-r pp-mut">atualizado há 12 min</span></div>`,note:''});
    case 'conflict': return E({vdraft:1,vnum:4,changed:'c40',status:1,over:conflictDialog()});
    case 'leave': return E({draft:1,over:leaveDialog()});
    case 'leave4': return E({vdraft:1,vnum:4,changed:'c40',status:1,over:leaveDialog(1)});
    case 'conflict2': return E({vdraft:1,vnum:4,changed:'c40',status:1,over:conflictSame()});
    case 'offline': return E({vdraft:1,vnum:4,changed:'c40',status:1,offline:1,top:`<div class="notice-n pp-top">${ic('wifi-slash','s16')}<span><b>Sem sinal agora.</b> O rascunho fica guardado neste computador. Dá para salvar quando a conexão voltar</span></div>`});
    case 'use4': return firstRunPage({over:reviewDialog({four:1})});
    case 'savedag': return agendaPage('',null,{plans:['bit'],label:'Bitrem florestal',toast:`Plano Bitrem florestal salvo · ${BIT.vehicles} veículos na agenda`});
    case 'savedag4': return agendaPage('',null,{plans:['bit','rod','c64','gra'],label:'4 planos sugeridos',toast:`4 planos salvos · ${FOUR().vehicles} veículos na agenda`});
    case 'notrig': return E({draft:1,over:pkgDrawer('c40',{empty:1,p:{...PK.c40,svcs:[],veh:'car'}})});
    case 'notrigerr': return E({draft:1,over:pkgDrawer('c40',{empty:1,err:1,p:{...PK.c40,svcs:[],veh:'car'}})});
    case 'odd': return E({draft:1,on:'c40',over:pkgDrawer('c40',{odd:1})});
    case 'noaxle': return E({draft:1,on:'c40',over:svcDrawer({noax:1})});
    case 'saveerr': return E({draft:1,over:reviewDialog({err:1})});
    case 'readonly': return E({ro:1,status:1,top:`<div class="notice-n pp-top">${ic('lock-simple','s16')}<span><b>Seu papel vê os planos e não muda.</b> Peça a quem administra a manutenção</span></div>`});
    case 'archive': return L({over:archiveDialog()});
    case 'archiveo': return L({over:archiveDialog('',1)});
    case 'archive2': return L({over:archiveDialog('Bitrem florestal')});
    case 'archived': return L({hide:'rod',toast:toast('check-circle','Plano Rodotrem florestal arquivado',`<span class="undo" ${go('list')}>Desfazer</span>`,'8 s')});
    case 'loading': return skList();
    case 'first': return firstRunPage({});
    case 'firstB': return firstRun(0,'B');
    case 'nores': return `<div class="bd pp pp-list ${cls}">${listHead({q:'QRX9A11'})}${emptyArea('magnifying-glass','Nenhum plano para "QRX9A11"','A placa não está cadastrada nesta empresa. Confira as letras ou busque pelo número de frota',`<span ${go('list')}>${btn('Limpar busca',{variant:'outline'})}</span>`)}</div>`;
    case 'noperm': return `<div class="bd pp ${cls}">${emptyArea('lock-simple','Seu papel não vê os planos de preventiva','Peça a quem administra a empresa')}</div>`;
    case 'error': return `<div class="bd pp ${cls}">${emptyArea('cloud-x','Não deu para carregar os planos','Os planos continuam salvos. Tente de novo em alguns segundos',btn('Tentar de novo',{icon:'arrow-clockwise',action:1}))}</div>`;
    case 'sBig': {const big=Array.from({length:6},(_,i)=>planCard({id:'b'+i,pic:'link-simple',type:'Modelo de conjunto · cavalo e carretas',ud:['hoje','28/11','14/11','02/11','20/10','03/09'][i],name:['Bitrem florestal','Rodotrem florestal','Tritrem canavieiro','Bitrem graneleiro','Rodotrem cegonha','Bitrem tanque'][i],to:`${[140,62,38,24,12,8][i]} conjuntos`,n:[7,8,9,6,5,6][i],st:[['d','18 vencidas'],['w','4 vencem esta semana'],['','Em dia'],['d','2 vencidas'],['','Em dia'],['','Em dia']][i]})).join('');
      return `<div class="bd pp pp-list ${cls}">${listHead({cov:[1204,1290],none:86,counts:[30,11,6],late:11})}<div class="pp-scroll">${section('Modelos de conjunto',12,big)}<div class="more">Ver mais 6${ic('caret-down','s14')}</div>${section('Tipos de veículo',18,planCard({id:'t1',pic:'truck',type:'Tipo de veículo · cavalos fora dos conjuntos',ud:'15/08',name:'Cavalo 6x4 rodoviário',to:'210 cavalos',n:4,st:['d','11 vencidas']}))}<div class="more">Ver mais 17${ic('caret-down','s14')}</div></div></div>`;}
    case 'sLong': return `<div class="bd pp pp-list ${cls}">${listHead({})}<div class="pp-scroll">${section('Modelos de conjunto',2,LONG_PLANS[0].rows.map(r=>planCard({...r,pic:'link-simple',type:'Modelo de conjunto · '+r.sub,ud:r.id==='x1'?'há 3 dias':'02/11'})).join(''))}</div></div>`;
    case 'sRodo': return E({status:1,title:'Rodotrem florestal',sub:'Cavalo 6x4, 2 carretas de 3 eixos e dolly de 2 eixos',vale:'4 conjuntos',valeSub:'Rodotrem florestal: 4 cavalos, 8 carretas e 4 dollies',groups:[GROUPS_BITREM[0],{...GROUPS_BITREM[1],pk:['lub','c40','fue']},{id:'dolly',title:'Dolly',sub:'conta pelo engate',icon:'link-simple',pk:['lub']}]});
  }
  return L({});}

/* ---------- phone ---------- */
const ptabs=on=>`<div class="pp-ptabs" role="tablist">${['Agenda','Planos'].map(t=>`<span class="${t===on?'on':''}" role="tab" aria-selected="${t===on}">${t}</span>`).join('')}</div>`;
const phead=(search='Buscar plano ou placa',tabs='Planos')=>`<div class="phead lst">${tabs?ptabs(tabs):''}<div class="phr"></div><span class="psearch">${ic('magnifying-glass','s16')}<span>${search}</span></span></div>`;
const pfab=()=>`<span class="pfab" role="button" aria-label="Novo" ${go('create')}>${ic('plus','s24')}</span>`;
const CREATE=[['list-checks','Plano de preventiva','Regras de quando fazer cada preventiva'],['calendar-plus','Preventiva avulsa','Uma vez, para um veículo ou conjunto'],['gauge','Registrar km','A leitura do painel de um veículo']];
const createSheet=()=>`<div class="sheet-ov"><div class="sheet"><div class="grab"></div><div class="crsh"><b>Novo</b>${CREATE.map(([i,t,d],k)=>`<div class="cropt" ${k===2?go('km'):k===1?go('avulsa'):go('pnew')}><span class="crx">${ic(i,'s16')}</span><span class="crt"><b>${t}</b><small>${d}</small></span></div>`).join('')}</div></div></div>`;
function phoneList(){
  const groups=PLANS.map(g=>section(g.g,g.rows.length,g.rows.map(r=>planCard(r,{})).join(''))).join('');
  return `<div class="ph-wrap pm pml pp-pw">${phead()}<div class="pp-cov pp-mcov"><span class="pp-covt">Cobrem <b>${D.covered()} de ${D.FLEET}</b> veículos</span><span class="pp-bar"><i style="width:${Math.round(D.covered()/D.FLEET*100)}%"></i></span><span class="pp-none2">${ic('warning','s14')}<b>${noPlanCount(true)} sem plano</b></span>${lk('Ver')}</div>${groups.replace(/data-a="go:draft"/,'data-a="go:plan"')}<div class="safe"></div></div>${pfab()}`;}
function phonePlan(){
  const g=GROUPS_BITREM.map(gr=>`<section class="pp-msec"><h3 class="msh"><span class="gt">${ic(gr.icon,'s14')}</span>${gr.title}<span class="pp-gs">${gr.sub}</span></h3><div class="pp-mcards">${gr.pk.map(id=>{const p=PK[id];return `<div class="pp-mc" role="button" tabindex="0" ${id==='c40'?go('pkg'):''}><div class="l1"><b>${p.name}</b>${p.reg?tag('Obrigatório'):''}</div><div class="l2">${rule(p)}</div><div class="l3">${sit(p.st[0],p.st[1])}<span class="lk">${contents(p)} ›</span></div></div>`;}).join('')}</div></section>`).join('');
  return `<div class="ph-wrap pm pml pp-pw">${phead('Buscar preventiva ou serviço','')}<div class="hero slim mh ov pp-mh pp-mplan"><div class="tx"><h2>Bitrem florestal</h2><p>Cavalo 6×4 e 2 carretas de 3 eixos</p></div></div><div class="pp-psum">${summary({ro:1})}</div>${g}<p class="pp-mnote">${ic('desktop','s16')}Mudar o plano é no computador</p><div class="safe"></div></div>`;}
function phonePkg(){const p=PK.c40;
  const body=`<div class="phd"><div class="grab"></div><div class="ph"><div class="t"><h2>${p.name}</h2><p>Cada carreta do bitrem</p></div>${xb('go:plan')}</div><div class="tiles2"><div class="wcard pp-prev"><span class="wci">${ic('calendar-check','s16')}</span><span class="tlab"><small>Quando</small><b>${trig(p.tr)}</b><small class="wsub">avisa 3 mil km ou 10 dias antes</small></span></div></div></div>
   <div class="sb"><div class="sec plain pp-s"><div class="sh"><h3>Serviços</h3><span class="cnt">4</span><span class="pp-r pp-mut">leva 3&nbsp;h 10</span></div><div class="pp-svs">${svcRows(p,{ro:1})}</div></div>
   <div class="sec plain pp-s"><div class="sh"><h3>Peças</h3><span class="cnt">5</span></div><div class="vilist">${partRows([['Lona de freio','12','2 por lado',0],['Mola de retorno','24','4 por lado',0],['Jogo de rebites','6','1 por lado',1],['Retentor de cubo','6','1 por cubo',0],['Bucha do tirante','12','4 por eixo',0]])}</div></div></div>`;
  return phonePlan()+`<div class="sheet-ov"><div class="sheet">${body}</div></div>`;}
function phoneDraft(o={}){const cav=o.cav||[];const groups=GROUPS_ZERO(cav);
  const g=groups.map(gr=>`<section class="pp-msec"><h3 class="msh"><span class="gt">${ic(gr.icon,'s14')}</span>${gr.title}<span class="pp-gs">${gr.sub}</span></h3><div class="pp-mcards">${gr.pk.length?gr.pk.map(id=>{const p=PK[id];return `<div class="pp-mc" role="button" tabindex="0" ${id==='lng'?'':go('ppkg0fill')}><div class="l1"><b title="${esc(p.name)}">${p.name}</b></div><div class="l2">${rule(p)}</div><div class="l3"><span class="lk">${contents(p)} ›</span></div></div>`;}).join('')+`<div class="pp-add" role="button" tabindex="0" ${gr.id==='cav'?go('ppkg0'):''}>${ic('plus','s16')}Adicionar preventiva ${gr.id==='cav'?'ao cavalo':'às carretas'}</div>`
    :emptyIn('calendar-plus','Nenhuma preventiva ainda',`<span ${gr.id==='cav'?go('ppkg0'):''}>${btn('Adicionar preventiva',{variant:'secondary',size:'sm',icon:'plus'})}</span>`).replace('class="pp-ein"','class="pp-ein pp-gempty"')}</div></section>`).join('');
  const save=cav.length?`<span ${go('ppreview0')}>${btn('Conferir e salvar',{action:1})}</span>`:`<span class="pp-dtip" tabindex="0">${btn('Conferir e salvar',{action:1,disabled:1})}<span class="pp-tipb up" role="tooltip">Adicione uma preventiva para salvar</span></span>`;
  return `<div class="ph-wrap pm pml pp-pw pp-pdr"><div class="phead lst pp-phz"></div><div class="hero slim mh ov pp-mh pp-mplan"><div class="tx"><h2>Bitrem florestal</h2><p>${tag('Rascunho','draft')} Cavalo 6×4 e 2 carretas</p></div></div>${g}<div class="pp-psum">${summary({draft:1})}</div>
    <div class="pp-pbar"><div class="pp-pbb"><span ${go('list')}>${btn('Descartar',{variant:'ghost'})}</span>${save}</div></div><div class="safe"></div></div>`;}
function phoneKm(o={}){
  const v=o.jump?'421.900':'412.380';
  const keys=['1','2','3','4','5','6','7','8','9','','0','⌫'].map(k=>`<span class="pp-key ${k?'':'e'}">${k==='⌫'?ic('backspace','s20'):k}</span>`).join('');
  return `<div class="pp-kmph"><div class="pp-kmt"><span class="xb back" ${go('list')} role="button" aria-label="Voltar">${ic('arrow-left','s16')}</span><span class="pp-plt" role="button" ${go('kmpick')}>${ic('truck','s16')}<b>QRT4B22</b><small>cavalo do C-320</small>${ic('caret-down','s14')}</span></div>
    <div class="pp-kmv">
    <div class="pp-kmd ${o.jump?'warn':''}"><b>${v}</b><span>km</span></div>
    ${o.jump?`<div class="pp-odd">${ic('warning','s16')}<span><b>Salto de 10 mil km em 2 dias.</b> Fica a conferir; a portaria segue</span></div>`:`<p class="pp-mut">Último: 411.900 km em ter 24/11</p>`}
    <div class="wcard pp-cpl"><span class="wci">${ic('link-simple','s16')}</span><span class="tlab"><small>3 carretas engatadas</small><b>${o.jump?'Esperam a conferência':'Ganham 480 km pelo engate'}</b></span></div></div>
    <div class="pp-keys">${keys}</div><div class="pp-kmf">${btn(o.jump?'Registrar mesmo assim':'Registrar',{action:1,size:'lg'})}</div></div>`;}

/* portaria: pick the plate, plate not found, a carreta that changed horse */
function phoneKmPick(nf){const q=nf?'QRX9A11':'QRT4';
  const res=nf?`<div class="pp-kmnf">${F.empty({icon:'magnifying-glass',title:`Nenhum veículo com ${q}`,hint:'Confira as letras ou busque pelo número de frota',action:btn('Buscar pela frota',{variant:'outline'})})}</div>`
    :`<div class="pp-kres">${[['truck','QRT4B22','cavalo do C-320','411.900 km em ter 24/11',1],['truck','QRT4C77','cavalo do C-318','398.120 km hoje às 06h40',0],['truck-trailer','RTF6K38','1ª carreta do C-320','pelo engate',0]].map(([i,pl,w,l,on])=>`<div class="pp-kr ${on?'on':''}" role="button" tabindex="0" ${on?go('km'):''}><span class="pp-mi">${ic(i,'s16')}</span><span class="pp-pn2"><b>${pl}</b><small>${w} · ${l}</small></span>${ic('caret-right','s14 pp-car')}</div>`).join('')}</div>`;
  return `<div class="pp-kmph"><div class="pp-kmt"><span class="xb back" ${go('km')} role="button" aria-label="Voltar">${ic('arrow-left','s16')}</span><span class="fx-searchf pp-ksearch on" role="search">${ic('magnifying-glass','s16')}<b>${q}</b><span class="pp-x">${ic('x','s14')}</span></span></div>${res}</div>`;}
function phoneKmCpl(){return phoneKm().replace(/<div class="wcard pp-cpl">[\s\S]*?<\/b><\/span><\/div>/,`<div class="pp-cpls"><p class="pp-cplh">${ic('link-simple','s14')}Engatadas no C-320</p>${[['RTF6K38','1ª carreta',''],['RTE1J77','2ª carreta',''],['SRK9H46','3ª carreta','x']].map(([pl,w,x])=>`<div class="pp-cr ${x?'x':''}"><b>${pl}</b><small>${w}</small>${x?`<span class="pp-crq">${ic('warning','s14')}<span>Esta carreta está com outro cavalo?</span>${lk('Trocar engate')}</span>`:ic('check','s14 pp-crk')}</div>`).join('')}</div>`);}
function phoneKmDone(offline){
  return `<div class="pp-kmph"><div class="pp-kmt"><span class="xb back" ${go('km')} role="button" aria-label="Voltar">${ic('arrow-left','s16')}</span></div>
   <div class="pp-done ${offline?'off':''}"><span class="halo md">${ic(offline?'cloud-arrow-up':'check','s24')}</span><b>${offline?'Na fila para enviar':'QRT4B22 com 412.380 km'}</b><p>${offline?'412.380 km do QRT4B22. Envia sozinho quando voltar o sinal':'As 3 carretas do C-320 ganharam 480 km pelo engate'}</p></div>
   ${offline?`<div class="pp-q">${ic('wifi-slash','s16')}<span><b>1 leitura na fila</b><small>Guardada neste celular</small></span></div>`:''}
   <div class="pp-kmf">${btn('Próximo veículo',{action:1,size:'lg',icon:'arrow-right'})}<span class="undo">Desfazer</span></div></div>`;}
function phoneAvulsa(){
  return phoneList()+`<div class="sheet-ov"><div class="sheet"><div class="phd"><div class="grab"></div><div class="ph"><div class="t"><h2>Preventiva avulsa</h2><p>C-320 · QRT4B22 e 3 carretas</p></div>${xb('go:list')}</div></div><div class="sb">${avulsaBody(1)}</div><div class="pf"><div class="bb">${btn('Cancelar',{variant:'outline'})}${btn('Marcar sáb 28/11',{action:1})}</div></div></div></div>`;}
function phone(s){
  switch(s){
    case 'plan': return phonePlan();
    case 'pkg': return phonePkg();
    case 'create': return phoneList()+createSheet();
    case 'pnew': return phoneList()+`<div class="sheet-ov"><div class="sheet pp-full"><div class="phd"><div class="grab"></div><div class="ph"><div class="t"><h2>O que este plano cobre?</h2><p>Passo 1 de 2</p></div>${xb('go:list')}</div></div><div class="sb">${coverBody('set')}</div><div class="pf"><div class="bb">${btn('Cancelar',{variant:'ghost'})}<span ${go('pnew2')}>${btn('Continuar',{action:1})}</span></div></div></div></div>`;
    case 'preview': return phonePlan()+`<div class="sheet-ov"><div class="sheet pp-full"><div class="phd"><div class="grab"></div><div class="ph"><div class="t"><h2>${reviewTitle({})}</h2></div>${xb('go:plan')}</div></div><div class="sb pp-rsb">${reviewBody()}</div><div class="pf"><div class="bb">${btn('Voltar',{variant:'ghost'})}${btn('Salvar e ver na agenda',{action:1})}</div></div></div></div>`;
    case 'pnew2': case 'pnew2z': case 'pnew2ns': {const mode=s==='pnew2'?'':'zero';
      return phoneList()+`<div class="sheet-ov"><div class="sheet pp-full"><div class="phd"><div class="grab"></div><div class="ph"><div class="t"><h2>Como começar?</h2><p>Bitrem florestal · passo 2 de 2</p></div>${xb('go:list')}</div></div><div class="sb">${startBody(mode,{phone:1,nosug:s==='pnew2ns'})}</div><div class="pf"><div class="bb"><span ${go('pnew')}>${btn('Voltar',{variant:'ghost'})}</span><span ${mode?go('pdraft0'):''}>${btn('Criar rascunho',{action:1})}</span></div></div></div></div>`;}
    case 'pdraft0': return phoneDraft();
    case 'ppkg0': return phoneDraft()+pkgDrawer('p20',{blank:1,empty:1,phone:1,back:'pdraft0',trigGo:'ppkg0fill'});
    case 'ppkg0miss': return phoneDraft()+pkgDrawer('p20',{empty:1,err:1,withSvc:1,phone:1,back:'pdraft0',trigGo:'ppkg0fill'});
    case 'ppkg0fill': return phoneDraft()+pkgDrawer('p20',{isNew:1,phone:1,back:'pdraft0',done:'pdraft1'});
    case 'pdraft1': return phoneDraft({cav:['p20']});
    case 'pdraftlong': return phoneDraft({cav:['lng']});
    case 'ppreview0': return phoneDraft({cav:['p20']})+`<div class="sheet-ov"><div class="sheet pp-full"><div class="phd"><div class="grab"></div><div class="ph"><div class="t"><h2>${reviewTitle({})}</h2></div>${xb('go:pdraft1')}</div></div><div class="sb pp-rsb">${reviewBody({one:1,back:'pdraft1'})}</div><div class="pf"><div class="bb"><span ${go('pdraft1')}>${btn('Voltar',{variant:'ghost'})}</span><span ${go('list')}>${btn('Salvar e ver na agenda',{action:1})}</span></div></div></div></div>`;
    case 'km': return phoneKm();
    case 'kmjump': return phoneKm({jump:1});
    case 'kmdone': return phoneKmDone();
    case 'kmpick': return phoneKmPick(0);
    case 'kmnf': return phoneKmPick(1);
    case 'kmcpl': return phoneKmCpl();
    case 'offline': return phoneKmDone(1);
    case 'veh': return phoneVeh(0);
    case 'vehcar': return phoneVeh(1);
    case 'avulsa': return phoneAvulsa();
    case 'loading': return `<div class="ph-wrap pm pml pp-pw">${phead()}<div class="hero slim mh ov pp-mh">${F.sk(40,36,10)}<div class="tx" style="display:flex;flex-direction:column;gap:6px">${F.sk(140,16)}${F.sk(100,12)}</div></div>${[1,2,3].map(()=>`<div class="pp-mc">${F.sk('60%',15)}${F.sk('45%',12)}${F.sk(110,22,8)}</div>`).join('')}</div>`;
    case 'first': return `<div class="ph-wrap pm pml pp-pw">${phead()}${firstRun(1,'A')}</div>`;
    case 'firstB': return `<div class="ph-wrap pm pml pp-pw">${phead()}${firstRun(1,'B')}</div>`;
    case 'noperm': return `<div class="ph-wrap pp-pw">${emptyArea('lock-simple','Seu papel não vê os planos de preventiva','Peça a quem administra a empresa')}</div>`;
  }
  return phoneList();}

/* ---------- Portaria: the gate flow on phone and tablet ----------
   start with who is arriving, search with highlight, a real way out when the plate is not found,
   km first (compact keypad), then the coupling as a short step, then what it triggered */
const C320=D.card('c320');
const setMark=(c,warn)=>mark(c.parts.map(([pl,k])=>[pl,k,warn&&pl===warn?'w':'']));
const ARRIVING=[
  {pl:'QRT4B22',kind:'cav',set:C320,why:'C-320 · voltou de viagem',last:'411.900 km'},
  {pl:'QRT1A09',kind:'cav',set:D.card('q1a'),why:'Cavalo solto · voltou de viagem',last:'398.700 km'},
  {pl:'QRT5F80',kind:'cav',set:D.card('c072'),why:'C-072 · chega hoje',last:'287.300 km'}];
const gHead=(inner,o={})=>`<div class="phead pp-gh ${o.slim?'slim':''}">${inner}</div>`;
const gSearch=(q,o={})=>`<div class="pp-gs ${q?'on':''}" role="search">${ic('magnifying-glass','s20')}<span class="pp-gsq">${q?`<b>${q}</b>`:'Placa ou número de frota'}</span>${q?`<span class="pp-gx" ${go('gate')} role="button" aria-label="Limpar">${ic('x','s16')}</span>`:''}<span class="pp-cam" role="button" aria-label="Ler placa" title="Ler placa pela câmera">${ic('scan','s18')}<span class="pp-camt">Ler placa</span></span></div>`;
const hl=(pl,q)=>q?pl.replace(q,`<mark>${q}</mark>`):pl;
function gCard(a,q,o={}){const car=a.kind==='car';
  return `<div class="pp-gc ${car?'car':''}" role="button" tabindex="0" ${go(o.to||'gkm')}><span class="pp-gci">${ic(car?'truck-trailer':'truck','s20')}</span><span class="pp-gct"><b><span>${hl(a.pl,q)}</span>${a.set?setMark(a.set):''}${car?'':`<span class="pp-gkm">${a.last}</span>`}</b><small>${a.why}${car?` · km vem do ${a.cav}`:''}</small></span>${ic('caret-right','s16 pp-car')}</div>`;}
const gWrap=(inner,cls='')=>`<div class="ph-wrap pm pml pp-pw pp-g ${cls}">${inner}<div class="safe"></div></div>`;
function gateStart(){
  return gWrap(`${gHead(gSearch(''))}<div class="pp-gl"><div class="pp-gsh"><h3>Chegando agora</h3><span class="pp-gcnt">${ARRIVING.length}</span></div>${ARRIVING.map(a=>gCard(a)).join('')}
    <div class="pp-gdone" role="button" aria-expanded="false"><span>Registrados hoje</span><span class="cnt">2</span>${ic('caret-down','s16')}</div></div>`);}
function gateSearch(){const q='B2';
  const rows=[{pl:'QRT4B22',kind:'cav',set:C320,why:'Cavalo do C-320',last:'411.900 km'},{pl:'RTB2A41',kind:'car',set:D.card('c118'),why:'1ª carreta do C-118',cav:'QRT7C10'},{pl:'RTB2A42',kind:'car',set:D.card('c118'),why:'2ª carreta do C-118',cav:'QRT7C10'}];
  return gWrap(`${gHead(gSearch(q))}<div class="pp-gl"><div class="pp-gsh"><h3>3 veículos com “${q}”</h3></div>${rows.map(a=>gCard(a,q,{to:a.kind==='car'?'gkm':'gkm'})).join('')}</div>`);}
function gateNotFound(){const q='QRX9A11';
  return gWrap(`${gHead(gSearch(q))}<div class="pp-gl"><div class="pp-gnf">${F.empty({icon:'magnifying-glass',title:`Nenhum veículo com ${q}`,hint:'Confira as letras ou busque pelo número de frota',
    action:`<span class="pp-didu" role="button">${ic('magnifying-glass','s14')}<span>Você quis dizer <b>QRX9A17</b>?</span></span><div class="pp-gnfa"><span ${go('gext')}>${btn('Registrar veículo de fora',{icon:'plus',action:1})}</span>${btn('Buscar pela frota',{variant:'ghost'})}</div>`})}</div></div>`);}
function gateExt(){return gateNotFound()+`<div class="sheet-ov"><div class="sheet"><div class="phd"><div class="grab"></div><div class="ph"><div class="t"><h2>Veículo de fora</h2><p>Não é da frota: fica registrado só na entrada</p></div>${xb('go:gnf')}</div></div>
  <div class="sb"><div class="pp-field"><label>Placa</label><div class="fx-input pp-in"><span>QRX9A11</span></div></div><div class="pp-field"><label>Transportadora</label><div class="fx-input pp-in"><span class="ph">Escolher</span>${ic('caret-down','s16 chev')}</div></div><div class="pp-field"><label>Km no painel <span class="pp-mut2">opcional</span></label><div class="fx-input pp-in"><span class="ph">Digite o km</span></div></div></div>
  <div class="pf"><div class="bb">${btn('Cancelar',{variant:'outline'})}${btn('Registrar entrada',{action:1})}</div></div></div></div>`;}
const gVeh=(o={})=>`<div class="pp-gv"><span class="pp-gci">${ic('truck','s20')}</span><span class="pp-gct"><b>QRT4B22${setMark(C320,o.warn)}</b><small>C-320 · cavalo e 3 carretas</small></span><span class="lk" ${go('gate')} role="button">Trocar</span></div>`;
function gateKm(jump){const v=jump?'421.900':'412.380';
  const keys=['1','2','3','4','5','6','7','8','9','','0','⌫'].map(k=>`<span class="pp-key ${k?'':'e'}">${k==='⌫'?ic('backspace','s20'):k}</span>`).join('');
  return `<div class="pp-kmph pm pp-g pp-gk">${gHead(`<div class="pp-ghr"><span class="xb back" ${go('gate')} role="button" aria-label="Voltar">${ic('arrow-left','s16')}</span><b>Km no painel</b><span class="pp-step">1 de 2</span></div>`,{slim:1})}
    <div class="pp-gkb">${gVeh()}<div class="pp-kmd ${jump?'warn':''}"><b>${v}</b><span>km</span></div>
    ${jump?`<p class="pp-gwarn">${ic('warning','s14')}<span><b>Salto de 10 mil km em 2 dias.</b> Fica a conferir; a portaria segue</span></p>`:`<p class="pp-gexp">Último 411.900 km em ter 24/11 · esperado perto de 412.400</p>`}</div>
    <div class="pp-keys sm">${keys}</div><div class="pp-kmf"><span ${go(jump?'gjumpdone':'gcpl')}>${btn('Continuar',{action:1,size:'lg',icon:'arrow-right'})}</span></div></div>`;}
function gateCpl(open){const ch=(pl,w)=>`<span class="pp-tchip ${w?'w':''}" role="button" ${w?go('gcplx'):''}>${ic(w?'warning':'check','s14')}${pl}</span>`;
  const base=`<div class="pp-kmph pm pp-g pp-gk">${gHead(`<div class="pp-ghr"><span class="xb back" ${go('gkm')} role="button" aria-label="Voltar">${ic('arrow-left','s16')}</span><b>Carretas engatadas</b><span class="pp-step">2 de 2</span></div>`,{slim:1})}
    <div class="pp-gkb">${gVeh({warn:'SRK9H46'})}<div class="pp-gsum"><span>Km no painel</span><b>412.380 km</b><span class="lk" ${go('gkm')} role="button">Mudar</span></div>
    <div class="pp-gcpl"><p class="pp-gcplh">Confira as carretas que chegaram com ele</p><div class="pp-tchips">${ch('RTF6K38')}${ch('RTE1J77')}${ch('SRK9H46',1)}</div><p class="pp-mut">Toque na carreta com aviso se ela não veio</p></div></div>
    <div class="pp-kmf"><span ${go('gdone')}>${btn('Registrar 412.380 km',{action:1,size:'lg'})}</span></div></div>`;
  if(!open) return base;
  return base+`<div class="sheet-ov"><div class="sheet"><div class="phd"><div class="grab"></div><div class="ph"><div class="t"><h2>SRK9H46 está com outro cavalo?</h2><p>No sistema está no C-320 desde 02/11</p></div>${xb('go:gcpl')}</div></div>
    <div class="pf"><div class="bb">${btn('Está certo',{variant:'secondary'})}${btn('Trocar engate',{icon:'link-simple',action:1})}</div></div></div></div>`;}
function gateDone(o={}){const n=C320.prev.length,over=C320.prev.filter(p=>p[2]==='over').length;
  return gateStart()+`<div class="sheet-ov"><div class="sheet pp-gds"><div class="grab"></div>
    <div class="pp-done ${o.off?'off':''}"><span class="halo md">${ic(o.off?'cloud-arrow-up':'check','s24')}</span><b>${o.jump?'421.900':'412.380'} km registrados · C-320</b>${o.jump?`<span class="pp-gtag">${ic('warning','s14')}A conferir · salto de 10 mil km</span>`:''}${o.off?`<span class="pp-gtag n">${ic('wifi-slash','s14')}Na fila para enviar · sem sinal</span>`:''}</div>
    <div class="pp-gtrig">${o.jump?`<div class="pp-gtr">${ic('clock','s16')}<span>A previsão do C-320 espera a conferência da gestão</span></div>`:`<div class="pp-gtr">${ic('calendar-check','s16')}<span><b>${n} preventivas vencem neste conjunto</b>, ${over} já vencida</span>${lk('Ver na agenda')}</div><div class="pp-gtr">${ic('link-simple','s16')}<span>As 3 carretas ganharam 480 km pelo engate</span></div>`}</div>
    <div class="pp-kmf">${btn('Próximo veículo',{action:1,size:'lg',icon:'arrow-right'})}<span class="pp-gva"><span class="lk" ${go('gveh')} role="button">Ver o veículo</span><span class="undo">Desfazer</span></span></div></div></div>`;}
function gate(s){switch(s){case 'gsearch':return gateSearch();case 'gnf':return gateNotFound();case 'gext':return gateExt();case 'gkm':return gateKm();case 'gjump':return gateKm(1);
  case 'gcpl':return gateCpl();case 'gcplx':return gateCpl(1);case 'gdone':return gateDone();case 'gveh':return phoneVeh(0);case 'gjumpdone':return gateDone({jump:1});case 'goff':return gateDone({off:1});}return gateStart();}

/* ---------- Guia da tela (../_kit/guide.js): the plans' tours, read as a first-time planner ---------- */
const txt=(app,sel)=>(app.querySelector(sel)?.textContent||'').replace(/\s+/g,' ').trim();
/* static teaching text (i18n): never the values shown on screen */
const pst=(sel,t,l,o={})=>[sel,t,l,o.fx||'',o.act||null,o.tip||''];
const PGUIDE=FXGuide.create({key:'fx-guide:rafael-lima:preventiva-planos',renders:/^(pl|ph|gt)$/,primary:'pl',
  kindOf:app=>app.querySelector('.pp-g .pp-kmd')?'gatekm':app.querySelector('.pp-g')?'gate':app.querySelector('.pv')?'veh':app.querySelector('.pp-dr .pp-trs,.pp-dr .pp-ein')?'pkg':app.querySelector('.pp-edw')?'editor':app.querySelector('.fx-device.phone')?'phlist':'list',
  steps:{
    list:()=>[pst('.pp-stats .pp-stat:first-child','Quanto da frota está protegida','Veículo coberto avisa antes de vencer; o que falta aparece ao lado',{tip:'Decide se vale criar planos para os tipos que ainda faltam'}),
      pst('.pp-stats .pp-stat:nth-child(2)','Estes veículos não avisam quando vence','Sem plano, nenhuma preventiva entra na agenda: eles só quebram e param',{act:['Ver os veículos sem plano','semplano','arrow-right'],tip:'Use para decidir quais veículos ganham plano primeiro: comece pelos que mais rodam'}),
      pst('.pp-card','Uma regra para muitos veículos','Mude o plano e vale para todos os veículos dele'),
      pst('.pp-card .pp-cst','Tem algo vencido neste plano?','Vermelho é preventiva vencida em algum veículo do plano',{act:['Ver na agenda','savedag','calendar-check'],tip:'Vencida que se repete pode ser intervalo longo demais: decide qual plano revisar'}),
      pst('.fx-ph .fx-pha','Começar sem partir do zero','Os planos sugeridos já vêm com os intervalos da sua frota')],
    editor:()=>[pst('.pp-grp header','Cada veículo conta do seu jeito','O cavalo vence pelo painel; cada carreta, pelos km rodados engatada'),
      pst('.pp-pk','O que fazer e quando','Mude o intervalo e a agenda recalcula todos os veículos do plano',{tip:'Se esta preventiva vive vencida, decide encurtar o intervalo'}),
      pst('.pp-pk .vin','O que vai para a OS','Serviços e peças entram juntos na OS',{tip:'Ajuda a decidir o que comprar antes da parada'}),
      pst('.pp-sum','Para quem vale e o que junta','Conjunto novo desse modelo entra sozinho. Exceção muda a regra de um veículo só',{tip:'Decide se uma carreta de rota pesada precisa de regra própria'}),
      pst('.fx-pha>span:last-child','Nada muda sem você ver','Conferir mostra quantos veículos mudam antes de salvar',{tip:'Decide se o impacto na agenda da semana cabe na oficina'})],
    pkg:()=>[pst('.pp-dr .pp-trs|.pp-dr .pp-ein','Quando vence','Pelo que chegar primeiro: km, dias, horas de motor ou data'),
      pst('.pp-dr .pp-warn','Tempo para se planejar','Nesse prazo ela aparece na agenda e pode entrar junto numa parada',{tip:'Decide com quanta antecedência a oficina precisa saber'}),
      pst('.pp-dr .pp-svs|.pp-dr .pp-esug','O que o mecânico vai fazer','Cada serviço com a posição no veículo e as peças'),
      pst('.pp-dr .pf .bb>span:last-child','Ainda não salvou','Pronto volta para o plano. Só Conferir e salvar muda a frota')],
    veh:app=>{const car=/RTE1J77/.test(txt(app,'.pv-line h1,.fx-tt'));return [
      pst('.pv-hero|.pv-hc','O que fazer primeiro','A preventiva que vence antes e se dá para fazer na OS aberta',{tip:'Decide se inclui agora, com o conjunto parado, ou marca um dia'}),
      pst('.pv-tl|.pv-mo','Quando volta para a oficina','Cada preventiva na data prevista pelo km por dia',{tip:'Use para combinar a parada com a transportadora antes de vencer'}),
      car?pst('.pv-card:has(.pv-kmb)','Por que o km da carreta importa','As preventivas da carreta vencem por km; sem o cavalo engatado, ela não soma',{tip:'Se o km parar de subir, a carreta está sem cavalo: confira o engate'})
         :pst('.pv-card:has(.pv-kmb)','O km prevê as datas','Leitura errada desloca todas as datas',{tip:'Se o km por dia mudar muito, confira a leitura na portaria'}),
      pst('.pv-card:has(.pv-exs)|.pv-card:has(.pp-ein)','Regra própria deste veículo','Exceções mudam a regra só aqui, com o motivo',car?{tip:'Decide se a regra própria ainda faz sentido quando a rota mudar'}:{}),
      pst('.pv-prs','Tudo que o plano pede','E quando foi a última vez. O que nunca foi feito aparece aqui')];},
    phlist:()=>[pst('.pp-ptabs','O que vence agora','A agenda mostra as preventivas que vencem, de todos os planos'),
      pst('.pp-mcov','Quanto da frota está protegida','Os sem plano não avisam quando vence',{tip:'Decide quais veículos ganham plano primeiro'}),
      pst('.pp-card','Uma regra para muitos veículos','Mude o plano e vale para todos os veículos dele'),
      pst('.pfab','Faltou algo? Crie aqui','Plano de preventiva, preventiva avulsa ou registrar km')],
    gate:()=>[pst('.pp-gs','Registrar sem digitar','Ler placa usa a câmera. A busca aceita placa ou frota'),
      pst('.pp-gc','Já sabemos quem chega','O último km de cada um já está aqui',{act:['Registrar um veículo','gkm','arrow-right']}),
      pst('.pp-gdone','Quem já passou hoje','Dá para corrigir um registro feito hoje')],
    gatekm:()=>[pst('.pp-gv','Confira o veículo','Placa errada põe o km no veículo errado'),
      pst('.pp-kmd','O km decide quando vence','Mostramos o esperado pelo km por dia. Muito diferente fica a conferir',{tip:'Número muito longe do esperado? Confira o painel antes de registrar'}),
      pst('.pp-kmf','Depois, as carretas','Elas somam o km do cavalo: confira as que chegaram com ele')]},
  gloss:()=>[
    ['No plano',[[`<span class="pp-tag plain">Preventiva 20 mil</span>`,'Preventiva','Um conjunto de serviços e peças feito de uma vez'],
      [`<span class="sg-tg">${ic('road-horizon','s14')}km</span><span class="sg-tg">${ic('calendar-blank','s14')}dias</span>`,'Quando fazer','Vence pelo que chegar primeiro: km, dias, horas ou data'],
      [`<span class="pp-tag plain">${ic('stack-simple','s12')} Inclui</span>`,'Inclui a outra','Feita esta, a incluída conta como feita'],
      [`<span class="pp-tag">Obrigatório</span>`,'Obrigatório','Por lei ou contrato, com a validade do certificado']]],
    ['No veículo',[[`<span class="pp-tag">Exceção</span>`,'Exceção','Um veículo com outra regra, com o motivo'],
      [`<span class="pp-tag use">Versão 3 em uso</span>`,'Versão','Cada vez que salva, nasce uma versão. O histórico fica']]]],
  nudge:{title:'Conheça os planos',sub:'5 passos rápidos, uns 30 segundos',preview:'plans',highlights:[['list-checks','Quem segue qual plano'],['calendar-blank','Quando fazer cada preventiva'],['eye','O que muda antes de salvar']]}});
const PGST={sgfirst:['list',{act:'nudge'}],sglist:['list',{}],sgedit:['edit',{kind:'editor'}],sgpkg:['pkg',{kind:'pkg'}],sgveh:['veh',{kind:'veh'}],sggloss:['list',{act:'gloss'}],sgph:['list',{kind:'phlist'}],sggate:['gate',{kind:'gate'}],sggkm:['gkm',{kind:'gatekm'}]};
/* ---------- interactions ---------- */
const CUR={};
function redraw(k){KEEP=true;document.querySelectorAll(`[data-render="${k}"]`).forEach(el=>{el.innerHTML=R[k](CUR[k],el.dataset.device||'web',el);});KEEP=false;setTimeout(after);}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a;const box=el.closest('[data-render]')||el.closest('fx-app')?.querySelector('[data-render]');const k=box?box.dataset.render:null;
  if(a.startsWith('go:')){const s=a.slice(3);const bar=document.querySelector(`.states[data-for="${k}"]`);const b=bar&&bar.querySelector(`button[data-s="${s}"]`);if(b){e.stopPropagation();b.click();}return;}
  if(a.startsWith('side:')&&k){SIDES[a.slice(5)]=SIDES[a.slice(5)]?0:1;redraw(k);return;}
  if(a==='addt'&&k){ADD_DATE=!ADD_DATE;redraw(k);return;}
  if(a==='rmt'&&k){ADD_DATE=false;redraw(k);return;}
});
let ADD_DATE=false;
const _pkg=pkgDrawer;
const R={
  pl:(s,dev)=>{if(PGST[s]){const [b,o]=PGST[s];setTimeout(()=>setTimeout(()=>PGUIDE.apply('pl',o),80));s=b;}else PGUIDE.close();CUR.pl=s;if(!KEEP){resetSides();ADD_DATE=false;}setTimeout(()=>titles('pl',s));
    if(s==='pkg'&&ADD_DATE) return web('pkgdate',dev)||'';return web(s,dev);},
  ph:(s)=>{if(PGST[s]){const [b,o]=PGST[s];setTimeout(()=>setTimeout(()=>PGUIDE.apply('ph',o),120));s=b;}CUR.ph=s;clean('ph');setTimeout(()=>{titles('ph',s);after();});return phone(s);},
  gt:(s)=>{if(PGST[s]){const [b,o]=PGST[s];setTimeout(()=>setTimeout(()=>PGUIDE.apply('gt',o),120));s=b;}CUR.gt=s;clean('gt');setTimeout(()=>{after();document.querySelectorAll('[data-render="gt"]').forEach(el=>{const app=el.closest('fx-app');if(app)navFor(app,s==='gveh');});});return gate(s);}};
/* pkg with a second trigger added (interactive) */
const _web=web;
web=function(s,dev){if(s==='pkgdate'){const cls=dev==='tabp'?'pp-tp':dev!=='web'?'pp-sm':'';return editor({draft:1,on:'c40',cls,over:_pkg('c40',{addDate:1})});}return _web(s,dev);};
function navFor(app,veh){const side=app.querySelector('.fx-side');if(side){const pv=side.querySelector('[data-pv]'),at=[...side.querySelectorAll('.fx-ni')].find(n=>n.getAttribute('title')==='Ativos');
    const set=(n,on)=>{if(!n)return;n.classList.toggle('on',on);const b=n.querySelector('.fx-bar');if(on&&!b)n.insertAdjacentHTML('afterbegin','<i class="fx-bar"></i>');if(!on&&b)b.remove();};set(pv,!veh);set(at,veh);}
  const mn=[...app.querySelectorAll('.fx-mnav .fx-mi')];const ati=mn.find(m=>m.textContent.trim()==='Ativos'),more=mn[mn.length-1];
  const mset=(m,on)=>{if(!m)return;m.classList.toggle('on',on);const i=m.querySelector(':scope>i');if(on&&!i)m.insertAdjacentHTML('beforeend','<i></i>');if(!on&&i)i.remove();};mset(ati,veh);mset(more,!veh);}
function titles(k,s){document.querySelectorAll(`[data-render="${k}"]`).forEach(el=>{const app=el.closest('fx-app');if(!app)return;const [eb,tt]=k==='ph'?phTitle(s):titleOf(s);const e1=app.querySelector('.fx-eb'),e2=app.querySelector('.fx-tt');if(e1)e1.textContent=eb;if(e2){e2.textContent=tt;e2.title=tt;}
  navFor(app,eb==='Veículos');
  if(k!=='pl')return;const LIST=['newzero','newnosug','nscopy','nscopy2','left0','semplano','archiveo','archive2','use4','list','new','newtype','newpick','newcopy','newcopy2','saved','archive','archived','loading','first','firstB','nores','noperm','error','sBig','sLong'];const EDS=[...EDIT_STATES,'sap','sapsync','hours','sRodo','veh','vehcar'];const isList=LIST.includes(s)||EDS.includes(s);
  app.querySelector('.fx-device')?.classList.toggle('pp-plain',isList);app.querySelector('.fx-body')?.classList.toggle('pp-p6',isList);
  let cr=app.querySelector('.pp-crumb');const cons=app.querySelector('.fx-cons');if(cons&&!cr){cr=document.createElement('div');cr.className='fx-crumb pp-crumb';cons.before(cr);}if(cr)cr.innerHTML=eb==='Veículos'?`<span class="pp-bc">Veículos</span><span class="pp-bcs">/</span>${tt}`:EDS.includes(s)?`<span class="pp-bc">Preventiva</span><span class="pp-bcs">/</span><span class="pp-bc">Planos</span><span class="pp-bcs">/</span>${tt}`:'Preventiva';
  const ct=app.querySelector('.fx-ct');if(!ct)return;let nt=app.querySelector('.pp-ntabs');if(!nt){nt=document.createElement('div');nt.className='pp-ntabs';nt.setAttribute('role','tablist');ct.appendChild(nt);}
  const sec=eb==='Veículos'?'':(eb==='Preventiva'&&tt==='Agenda')?'Agenda':'Planos';nt.hidden=true;if(e2)e2.hidden=false;nt.innerHTML=['Agenda','Planos'].map(t=>`<span class="${t===sec?'on':''}" role="tab" aria-selected="${t===sec}">${t}</span>`).join('');});}
const phTitle=s=>({pdraft0:['Planos','Plano novo'],ppkg0:['Planos','Plano novo'],ppkg0miss:['Planos','Plano novo'],ppkg0fill:['Planos','Plano novo'],pdraft1:['Planos','Plano novo'],pdraftlong:['Planos','Plano novo'],ppreview0:['Planos','Plano novo'],vehcar:['Veículos','RTE1J77'],kmpick:['Portaria','Km'],kmnf:['Portaria','Km'],kmcpl:['Portaria','Km'],plan:['Preventiva','Plano'],pkg:['Preventiva','Plano'],veh:['Veículos','QRT4B22'],km:['Portaria','Km'],kmjump:['Portaria','Km'],kmdone:['Portaria','Km'],offline:['Portaria','Km']})[s]||['Preventiva','Planos'];
function clean(k){document.querySelectorAll(`[data-render="${k}"]`).forEach(el=>el.closest('.fx-screen')?.querySelectorAll(':scope>.sheet-ov,:scope>.pfab,:scope>.pp-pbar').forEach(o=>o.remove()));}

/* ---------- kit integration (same as the agenda) ---------- */
function patchNav(){
  document.querySelectorAll('fx-app').forEach(app=>{
    const side=app.querySelector('.fx-side');
    if(side&&!side.querySelector('[data-pv]')){
      const os=[...side.querySelectorAll('.fx-ni')].find(n=>n.getAttribute('title')==='Ordens de serviço');
      if(os){os.insertAdjacentHTML('afterend',`<div class="fx-ni on" title="Preventiva" data-pv><i class="fx-bar"></i><span class="fx-nib">${ic('calendar-check','s16',1)}</span></div>`);}
      side.querySelectorAll('.fx-ni.on:not([data-pv])').forEach(n=>{n.classList.remove('on');n.querySelector('.fx-bar')?.remove();});
    }
    const mn=app.querySelectorAll('.fx-mnav .fx-mi');const more=mn[mn.length-1];
    if(more&&!more.classList.contains('on')){more.classList.add('on');more.insertAdjacentHTML('beforeend','<i></i>');}
    app.querySelector('.fx-body')?.classList.add('calm');
    const dv=app.getAttribute('device');const ctl=app.querySelector('.fx-ctl');const right=app.querySelector('.fx-right');
    if(ctl&&right&&dv!=='web'&&!right.contains(ctl)){right.insertBefore(ctl,right.querySelector('.fx-me'));ctl.classList.add('ctxpill');}
  });
}
function texture(){document.querySelectorAll('.fx-device.phone .fx-screen').forEach(sc=>{const has=!!sc.querySelector('.pm');let t=sc.querySelector(':scope>.ptex');
  if(has&&!t){t=document.createElement('div');t.className='ptex';t.setAttribute('aria-hidden','true');sc.prepend(t);}
  if(!has&&t)t.remove();
  if(has&&t){const z=parseFloat(getComputedStyle(sc.closest('.fx-device')).zoom)||1;const ph=sc.querySelector('.phead');const nb2=sc.querySelector('.fx-navbar');const ref=ph&&ph.offsetHeight>20?ph:nb2;if(ref)t.style.height=Math.round((ref.getBoundingClientRect().bottom-sc.getBoundingClientRect().top)/z)+'px';}});}
function reveal(){document.querySelectorAll('.drawer .pb').forEach(pb=>{const t=pb.querySelector('.pp-fit,.pp-advg');if(!t)return;const z=parseFloat(getComputedStyle(pb.closest('.fx-device')).zoom)||1;pb.scrollTop+=(t.getBoundingClientRect().top-pb.getBoundingClientRect().top)/z-12;});}
function after(){texture();reveal();document.querySelectorAll('.fx-device.phone .fx-screen,.fx-device.tablet-p .fx-screen').forEach(sc=>{const f=sc.querySelector('.fx-body .pfab');sc.querySelectorAll(':scope>.pfab').forEach(x=>{if(f)x.remove();});if(f)sc.appendChild(f);const bar=sc.querySelector('.fx-body .pp-pbar');if(bar){sc.querySelectorAll(':scope>.pp-pbar').forEach(x=>x.remove());sc.appendChild(bar);const mn=sc.querySelector('.fx-mnav');bar.style.bottom=(mn?mn.offsetHeight:0)+'px';}
    const ov=sc.querySelector('.fx-body .sheet-ov');if(ov)sc.appendChild(ov);});
  document.querySelectorAll('.fx-device.phone,.fx-device.tablet-p,.fx-device.tablet-l').forEach(d=>{d.classList.toggle('pp-kmmode',!!d.querySelector('.pp-kmph'));});}
function fit(){document.querySelectorAll('.devices .fx-device').forEach(d=>{d.style.zoom='';const box=d.closest('.devices');if(!box)return;const avail=box.clientWidth,w=d.offsetWidth;if(w>avail&&avail>0)d.style.zoom=(avail/w).toFixed(4);});}
function themes(){document.querySelectorAll('.themebar').forEach(t=>t.querySelectorAll('button').forEach(b=>b.onclick=()=>{t.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));t.closest('section').querySelectorAll('.fx-device').forEach(d=>d.classList.toggle('dark',b.dataset.t==='dark'));}));}
function boot(){patchNav();setTimeout(()=>PGUIDE.boot(),50);F.bind(R);after();fit();themes();
  document.querySelectorAll('.states button').forEach(b=>b.addEventListener('click',()=>setTimeout(after)));
  let t;window.addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(fit,120);});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(boot));else setTimeout(boot);
})();
