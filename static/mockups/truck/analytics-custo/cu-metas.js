/* Metas e alertas · the two Custo sections, in the screen's own pattern: the maintenance budget of a year (12 months, dated, with history)
   and, per carrier, whether its cost comes to the Truck. Same rows, inline edit, phone sheets and full screen as the other sections */
(()=>{
const H=window.HUBX,{I,sk,ws}=H;
const TODAY='17/12/2026';
const MES=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'],MESN=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
/* R$ mil per month. 2026 is the budget the Custo pages use (R$ 23,6 mi); 2025 is what was spent */
const B26=[2060,2040,2020,1920,1880,1860,1860,1880,1920,2020,2080,2060];
const G25=[1870,1890,1850,1770,1740,1720,1760,1790,1810,1880,1920,1910];
const EDIT=B26.map((v,i)=>i===10?2200:v);
const REP=B26.map(()=>2060);
const COPY=G25.map(v=>Math.round(v*108)/100);
const sum=a=>a.reduce((s,v)=>s+v,0);
const money=k=>{const r=Math.round(k*1000);return 'R$ '+r.toLocaleString('pt-BR')+',00';};
const mi=k=>'R$ '+(k/1000).toFixed(1).replace('.',',')+' mi',mi2=k=>(k/1000).toFixed(2).replace('.',',');
const CARRIERS=[['Rota Verde',1],['TransLeste',1],['TransCerrado',1],['Expresso Pantanal',1],['Via Florestal',1],['Trans Ribas',1],['Rodo Norte',1],['Logística Sul',0,'01/01/2026','Ana Souza'],['Cargas MS',0,'01/04/2026','Carlos Lima',[['Vem para o Truck','01/01/2026 a 31/03/2026','Carlos Lima']]]];
const NAV=['Disponibilidade','Contratos por parceiro','Confiabilidade','Renovação por tipo','Reserva por unidade','Orçamento de manutenção','Custo das transportadoras','Alertas'];
const CAD='../truck-metas-cadastros/index.html';
const recL=n=>`<a class="mtrl" href="${CAD}?frame=trW&state=ok" target="_blank" title="Editar ${n} em Transportadoras">${n}${I('arrow-square-out','s12')}</a>`;
const EDITING=['edit','repetir','copiar','err','saving','conflict'];

/* the twelve months drawn small: the shape of the year at a glance, the value under each bar */
const strip=(vals,just)=>{const mx=Math.max(...vals);
  return `<div class="cu-bm" role="img" aria-label="Orçamento de cada mês de 2026">${vals.map((v,i)=>`<div class="cu-bmc ${just&&just.includes(i)?'just':''}"><i style="height:${Math.round(44*v/mx)}px"></i><b>${mi2(v)}</b><span>${MES[i]}</span></div>`).join('')}</div>`;};

/* the budget while it changes: the two helpers, the twelve fields, the total live */
const editor=(st,ph)=>{const vals=st==='repetir'?REP:st==='copiar'?COPY:EDIT,bad=st==='err',sv=st==='saving',cf=st==='conflict';
  const fill=st==='repetir'?[1,2,3,4,5,6,7,8,9,10,11]:st==='copiar'?[0,1,2,3,4,5,6,7,8,9,10,11]:[];
  const field=(v,i)=>{const empty=bad&&i===2,foc=st==='edit'&&i===10;
    return `<div class="mtf cu-bf"><label>${MES[i]}</label><div class="inp mtin cu-bin ${foc?'foc':''} ${empty?'err':''} ${fill.includes(i)?'cu-fill':''}">${empty?'<span class="mut">R$</span>':`<span class="mut">R$</span><b>${money(v).slice(3)}</b>`}${foc?'<i class="caret"></i>':''}</div>${empty?'<span class="mterr">Informe o orçamento de março</span>':''}</div>`;};
  const total=bad?sum(vals)-vals[2]:sum(vals);
  const helpers=`<div class="cu-bh"><span class="btn flout sm ${st==='repetir'?'on':''}">${I('copy','s14')}Repetir janeiro nos outros meses</span><span class="cu-bcp"><span>Copiar o gasto de 2025 mais</span><span class="inp cu-pct ${st==='copiar'?'foc':''}"><b>8</b><span class="mut">%</span></span><span class="btn flout sm">Copiar</span></span></div>`;
  const applied=st==='repetir'?'Janeiro foi repetido em fevereiro a dezembro':st==='copiar'?'Cada mês é o gasto do mesmo mês de 2025 mais 8%':'';
  const tot=`<div class="cu-btot"><span>Total de 2026</span><b>${bad?'Falta março':money(total)}</b>${bad?'':`<span class="mut">${total>sum(B26)?'R$ '+((total-sum(B26))/1000).toFixed(2).replace('.',',')+' mi a mais que o de hoje':total<sum(B26)?'R$ '+((sum(B26)-total)/1000).toFixed(2).replace('.',',')+' mi a menos que o de hoje':'Igual ao de hoje'}</span>`}</div>`;
  const note=cf?`<div class="nt w mtcf">${I('warning')}<span><b>Carlos Lima salvou R$ 23,9 mi enquanto você editava</b></span></div>`:`<div class="mtnote">O de hoje, R$ 23,6 mi, fica no histórico. O novo vale a partir de agora para os 12 meses de 2026</div>`;
  const keep=bad||sv;
  const btns=cf?`<span class="btn flout sm">Manter R$ 23,9 mi</span><span class="btn sm">Salvar ${mi(total)}</span>`:`<span class="btn flout sm ${sv?'dis':''}">Cancelar</span><span class="btn sm ${bad?'dis':''} ${sv?'busy':''}">${sv?I('circle-notch','s14 spin')+'Salvando':'Salvar'}</span>`;
  if(ph)return {helpers,grid:`<div class="cu-bg cu-bgp ${sv?'sv':''}">${vals.map(field).join('')}</div>`,tot,applied,note:cf?note:'',btns,bad,cf,sv};
  return `<div class="mtr ed cu-bed ${sv?'sv':''}"><div class="mtl"><span>Orçamento de 2026</span></div><div class="cu-bew">${helpers}${applied?`<div class="cu-bap">${I('check','s14')}${applied}</div>`:''}<div class="cu-bg">${vals.map(field).join('')}</div>${tot}${keep?'':note}<div class="mtbt cu-bbt">${btns}</div></div></div>`;};

const HIST=[['R$ 22,9 mi','05/01/2026 a 11/03/2026','Carlos Lima']];
const hl=rows=>`<div class="mthl">${rows.map(h=>`<div class="mthi"><b>${h[0]}</b><span>${h[1]}</span><span class="mut">${h[2]}</span></div>`).join('')}</div>`;

/* ---------- notebook ---------- */
const web=st=>{
  if(st==='loading')return ws(`<div class="flhd"><h1 class="flh1">Metas e alertas</h1>${sk(300,12)}</div><div class="mtw"><nav class="mtn">${NAV.map(()=>`<span>${sk('70%',12)}</span>`).join('')}</nav><div class="mtc">${[3,6].map(n=>`<div class="isl p mtsec">${sk(180,18)}<div style="height:8px"></div>${sk('60%',12)}<div style="height:18px"></div>${[...Array(n)].map(()=>`<div class="mtskr">${sk('30%',14)}${sk(70,14)}${sk('35%',12)}</div>`).join('')}</div>`).join('')}</div></div>`);
  const ro=st==='perm',saved=st==='saved',none=st==='vazio',noCost=st==='semcusto';
  const nav=NAV.filter(n=>!noCost||!/Orçamento|Custo das/.test(n));
  const on=noCost?'Disponibilidade':st==='fonte'?'Custo das transportadoras':'Orçamento de manutenção';
  const sub=saved?'Última alteração hoje, por você':'Última alteração em 12/03/2026 por Ana Souza';
  const banner=ro?`<div class="nt mtbn">${I('lock-simple')}<div><b>Só leitura</b><span>Ana Souza e Carlos Lima podem alterar as metas</span></div></div>`:'';
  const head=`<div class="flhd"><h1 class="flh1">Metas e alertas</h1><span class="mtsub">${sub}</span></div>${banner}`;
  const navH=`<nav class="mtn">${nav.map(n=>`<span class="${n===on?'on':''}">${n}</span>`).join('')}</nav>`;
  if(noCost)return ws(`${head}<div class="mtw">${navH}<div class="mtc"><section class="isl p mtsec"><div class="mtsh"><h3>Disponibilidade</h3><span>É a linha de meta nos gráficos e números de disponibilidade</span></div><div class="mtr"><div class="mtl"><span>Meta geral</span></div><span class="mtv">93%${I('pencil-simple','s14 mtpen')}</span><div class="mts">Vale desde 01/03/2026 · alterado por Ana Souza</div><span class="mthb">${I('clock-counter-clockwise','s14')}1</span></div><div class="cu-mtgone">${I('lock-simple','s16')}<span>Orçamento de manutenção e Custo das transportadoras só aparecem para quem pode ver custo</span></div></div></div></div>`);
  const year=`<span class="cu-yr"><span class="cu-yra" role="button" aria-label="2025">${I('caret-left','s14')}</span><b>${none?'2027':'2026'}</b><span class="cu-yra ${none?'dis':''}" role="button" aria-label="2027">${I('caret-right','s14')}</span></span>`;
  let orc;
  if(none)orc=`<div class="mtempty cu-bnone">${I('currency-circle-dollar','s20')}<div><b>Sem orçamento para 2027</b><span>Até ele existir, o Custo compara cada mês de 2027 com o mesmo mês de 2026</span></div>${ro?'':`<span class="btn grey sm">Copiar o gasto de 2026</span><span class="btn sm">Definir o orçamento</span>`}</div>`;
  else if(EDITING.includes(st)&&!ro)orc=editor(st);
  else{const vals=saved?EDIT:B26;
    orc=`<div class="mtr ${saved?'just':''}"><div class="mtl"><span>Orçamento de 2026</span></div><span class="mtv ${ro?'ro':''}">${mi(sum(vals))}${ro?'':I('pencil-simple','s14 mtpen')}</span><div class="mts">${saved?'Vale desde hoje · alterado por você':'Vale desde 12/03/2026 · alterado por Ana Souza'}</div><span class="mthb">${I('clock-counter-clockwise','s14')}${saved?2:1}</span>${st==='hist'?hl(saved?[['R$ 23,6 mi','12/03/2026 a 16/12/2026','Ana Souza']].concat(HIST):HIST):''}</div>
      <div class="mtr cu-bmr"><div class="mtl"><span>Cada mês</span><em>Em R$ mi</em></div><div class="cu-bmw">${strip(vals,saved?[10]:null)}</div></div>`;}
  const orcSec=`<section class="isl p mtsec" id="mt-orc"><div class="mtsh cu-msh"><div><h3>Orçamento de manutenção</h3><span>É a referência do gasto de cada mês e do ano no Custo</span></div>${year}</div>${orc}</section>`;
  const cRow=c=>{const [n,yes,since,by,hist]=c;
    if(st==='fonte'&&n==='TransLeste')return `<div class="mtr ed cu-fed"><div class="mtl">${recL(n)}</div><div class="mted"><div class="mtf"><label>Vem para o Truck</label><span class="cu-swl"><span class="sw"></span>Não</span></div><div class="mtf"><label>A partir de</label><div class="inp mtdt">${I('calendar-blank','s14')}${TODAY}</div></div><div class="mtbt"><span class="btn flout sm">Cancelar</span><span class="btn sm">Salvar</span></div></div><div class="mtnote">Desta data em diante, os ativos da TransLeste saem do gasto e dos km do Custo. O que a oficina já lançou fica guardado</div></div>`;
    const s=yes?'Desde 01/01/2026 · padrão':`Não vem desde ${since} · alterado por ${by}`;
    return `<div class="mtr cu-fr"><div class="mtl">${recL(n)}</div><span class="mtsw cu-swl ${yes?'':'off'}"><span class="sw ${yes?'on':''} ${ro?'ro':''}"></span>${yes?'Sim':'Não'}</span><div class="mts">${s}</div>${hist?`<span class="mthb">${I('clock-counter-clockwise','s14')}${hist.length}</span>`:'<span></span>'}${st==='hist'&&hist?hl(hist):''}</div>`;};
  const off=CARRIERS.filter(c=>!c[1]).length;
  const fonteSec=`<section class="isl p mtsec" id="mt-fonte"><div class="mtsh"><h3>Custo das transportadoras</h3><span>Transportadora com o custo fora do Truck sai do gasto e dos km do Custo, para o custo por km não cair sem motivo</span></div><div class="mtg">Custo vem para o Truck<span>${CARRIERS.length} transportadoras · ${off} não</span></div>${CARRIERS.map(cRow).join('')}<div class="mtfoot"><span>A frota própria sempre entra no custo</span></div></section>`;
  const toast=saved?`<div class="mttoast">${I('check','s14')}Orçamento de 2026 de R$ 23,7 mi vale a partir de hoje</div>`:'';
  return ws(`${head}<div class="mtw">${navH}<div class="mtc">${orcSec}${fonteSec}</div></div>`)+toast;};

/* ---------- phone: a row per value, a sheet with the history, the change in full screen ---------- */
const phone=st=>{
  if(st==='loading')return `<div class="ph mtph"><h1 class="flh1 ph">Metas e alertas</h1>${sk('70%',12)}${[2,5].map(n=>`<div class="isl p mtsec phc">${sk(180,18)}<div style="height:8px"></div>${sk('60%',12)}<div style="height:18px"></div>${[...Array(n)].map(()=>`<div class="mtskr">${sk('30%',14)}${sk(70,14)}</div>`).join('')}</div>`).join('')}</div>`;
  const ro=st==='perm',saved=st==='saved',none=st==='vazio',noCost=st==='semcusto';
  const banner=ro?`<div class="nt mtbn">${I('lock-simple')}<div><b>Só leitura</b><span>Ana Souza e Carlos Lima podem alterar as metas</span></div></div>`:'';
  const top=`<h1 class="flh1 ph">Metas e alertas</h1>${banner}`;
  const sec=(t,sub,body,last)=>`<section class="isl p mtsec phc mpsec"><div class="mpsh"><h3>${t}</h3><span>${sub}</span></div>${body}${last?`<div class="mplast">${last}</div>`:''}</section>`;
  if(noCost)return `<div class="ph mtph mpph">${top}${sec('Disponibilidade','É a linha de meta nos gráficos e números de disponibilidade',`<div class="mpr" role="button"><span class="mpl">Meta geral</span><span class="mpv">93%</span>${I('caret-right','s16')}</div>`,'Última alteração em 01/03/2026 por Ana Souza')}<div class="cu-mtgone">${I('lock-simple','s16')}<span>Orçamento de manutenção e Custo das transportadoras só aparecem para quem pode ver custo</span></div></div>`;
  const vals=saved?EDIT:B26;
  const orcBody=none?`<div class="mpempty"><b>Sem orçamento para 2027</b><span>Até ele existir, o Custo compara cada mês de 2027 com o mesmo mês de 2026</span>${ro?'':'<span class="btn">Definir o orçamento</span>'}</div>`
    :`<div class="mpr ${saved?'just':''}" role="button"><span class="mpl">Orçamento de 2026</span><span class="mpv">${mi(sum(vals))}</span>${I('caret-right','s16')}</div><div class="cu-bmw cu-bmwp">${strip(vals,saved?[10]:null)}</div>`;
  const yr=`<span class="cu-yr"><span class="cu-yra">${I('caret-left','s16')}</span><b>${none?'2027':'2026'}</b><span class="cu-yra ${none?'dis':''}">${I('caret-right','s16')}</span></span>`;
  const orc=sec(`Orçamento de manutenção`,`É a referência do gasto de cada mês no Custo`,`<div class="cu-phyr">${yr}</div>`+orcBody,none?'':saved?'Última alteração hoje, por você':'Última alteração em 12/03/2026 por Ana Souza');
  const cRow=c=>{const [n,yes,since]=c;return `<div class="mpr swr cu-fp ${ro?'ro':''}" role="switch" aria-checked="${!!yes}"><span class="mpl">${n}${yes?'':`<small>Não vem desde ${since}</small>`}</span><span class="sw ${yes?'on':''} ${ro?'ro':''}"></span></div>`;};
  const fonte=sec('Custo das transportadoras','Transportadora com o custo fora do Truck sai do gasto e dos km do Custo',`<div class="mpg">Custo vem para o Truck<span>${CARRIERS.length}</span></div>`+CARRIERS.map(cRow).join(''),'A frota própria sempre entra no custo');
  const tl=items=>`<div class="mptl">${items.map((h,i)=>`<div class="mpti ${i===0?'now':''}"><i>${i===0?I('check','s14'):''}</i><div><b>${h[0]}</b><span>${h[1]}</span></div><span class="mpwho">${h[2]}</span></div>`).join('')}</div>`;
  let over='';
  if(st==='hist')over=`<i class="ovm" hidden></i><div class="ovl bot"><div class="bsh front mpsheet"><i class="g"></i><h3 class="mph">Orçamento de 2026: R$ 23,6 mi</h3><p class="mpsub">Vale desde 12/03/2026, alterado por Ana Souza</p><div class="cu-bl">${B26.map((v,i)=>`<div><span>${MESN[i][0].toUpperCase()+MESN[i].slice(1)}</span><b>R$ ${mi2(v)} mi</b></div>`).join('')}</div>${tl([['R$ 23,6 mi','Desde 12/03/2026','Ana Souza'],['R$ 22,9 mi','05/01/2026 a 11/03/2026','Carlos Lima']])}<div class="mpbar"><span class="btn grey">Fechar</span><span class="btn">Alterar o orçamento</span></div></div></div>`;
  if(st==='fonte')over=`<i class="ovm" hidden></i><div class="ovl bot"><div class="bsh front mpsheet"><i class="g"></i><h3 class="mph">O custo da TransLeste deixa de vir para o Truck</h3><p class="mpsub">Hoje vem desde 01/01/2026, padrão</p><div class="fld"><label>A partir de</label><div class="inp mpdt">${I('calendar-blank','s16')}${TODAY}</div></div><div class="mprule">${I('info','s16')}<span>Desta data em diante, os ativos da TransLeste saem do gasto e dos km do Custo. O que a oficina já lançou fica guardado</span></div><div class="mpbar"><span class="btn grey">Cancelar</span><span class="btn">Salvar</span></div></div></div>`;
  if(EDITING.includes(st)){const e=editor(st,1);
    over=`<i class="ovm" hidden></i><div class="ovl mpfs" role="dialog" aria-label="Alterar o orçamento de 2026"><div class="mpfsh"><span class="mpclose" role="button" aria-label="Fechar sem salvar">${I('x','s20')}</span><b>Orçamento de 2026</b><span></span></div><div class="mpfsb">${e.note}${e.helpers}${e.applied?`<div class="cu-bap">${I('check','s14')}${e.applied}</div>`:''}${e.grid}${e.tot}${e.cf||e.bad||e.sv?'':'<span class="mphelp">O de hoje, R$ 23,6 mi, fica no histórico</span>'}</div><div class="mpbar fsbar">${e.btns.replace(/ sm/g,'').replace('flout','grey')}</div></div>`;}
  const toast=saved?`<div class="mttoast mtt-ph">${I('check','s16')}Orçamento de 2026 de R$ 23,7 mi vale a partir de hoje</div>`:'';
  return `<div class="ph mtph mpph">${top}${orc}${fonte}</div>${over}${toast}`;};

const MARK='<i class="hubon" hidden data-k="metas" data-p="" data-e="" data-t="Analytics"></i>';
const render=(st,dev)=>{if(st==='erro'){const e=FX.empty({icon:'cloud-x',title:'Não deu para carregar as metas agora',hint:'Tente de novo em instantes',action:'<span class="btn">Tentar de novo</span>',canvas:1});return dev==='phone'?`<div class="ph"><h1 class="flh1 ph">Metas e alertas</h1>${e}</div>`:ws(`<div class="flhd"><h1 class="flh1">Metas e alertas</h1></div><div class="isl tall">${e}</div>`);}
  return dev==='phone'?phone(st):web(st);};
FX.bind({cumt:(st,dev)=>MARK+render(st,dev)});
})();
