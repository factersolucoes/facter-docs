/* Analytics · Custo: the pillar summary, the page "Por ativo, unidade e transportadora" in two directions and the full list.
   Reuses the shell, filters, cards and chart grammar of analytics-ativos-fluxos (hub.css, fl.css); new pieces live in cu.css. */
(function(){
const ICONS=new URL('../analytics-ativos-fluxos/icons/',document.currentScript.src).href;
const I=(n,c='s16')=>`<span class="ic ${c}" style="--i:url(${ICONS}${n}.svg)"></span>`;
const sk=(w,h,r)=>`<span class="skl" style="width:${typeof w==='number'?w+'px':w};height:${h}px;${r?`border-radius:${r}px`:''}"></span>`;
const BRL=(v,d=2)=>'R$ '+v.toFixed(d).replace('.',',');
const NUM=v=>v.toLocaleString('pt-BR');
const MONTHS=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const MONTHS_L=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];

/* ---------- demo numbers, one source for every screen ----------
   Este mês = 1 a 13 de dezembro. Custo de manutenção = peças (preço congelado na data) + mão de obra (hora do cargo na data)
   + serviços externos (valor cobrado pela oficina de fora) + socorro + pneus. 12 meses até hoje: R$ 3,13 por km, como na Ficha. */
const C26=[3.10,3.14,3.08,2.98,2.95,2.94,3.01,3.04,3.16,3.32,3.38,3.42];
const C25=[3.02,3.05,2.98,2.86,2.81,2.78,2.84,2.88,2.92,3.04,3.10,3.08];
const META=3.20, BUDGET=4.60;
const COMP=[['Peças',838,'s1',12],['Mão de obra',490,'s2',-3],['Pneus',408,'s3',24],['Serviços externos',224,'s5',2],['Socorro',80,'s4',31]];
const COMP_DEF={'Peças':'Preço de cada peça congelado no dia da baixa','Mão de obra':'Horas das sessões de trabalho pelo custo do cargo no dia','Pneus':'Compra, recapagem e reparo, menos a carcaça vendida','Serviços externos':'Oficina de fora entra pelo valor cobrado','Socorro':'Chamados de socorro na estrada, com o deslocamento'};
const NOV_COMP=[['Peças',1.79,'s1'],['Mão de obra',1.05,'s2'],['Pneus',0.83,'s3'],['Serviços externos',0.48,'s5'],['Socorro',0.21,'s4']];
const NOV_OS=[['TLS2A80','Reparo de motor','47702','10/11','TransLeste',48.6],['EXP1F47','Reparo de motor','47590','04/11','Expresso Pantanal',41.3],['FPR9A14','Reparo de motor','47911','18/11','Frota própria',36.8],['TRC9D20','Troca de cuíca e lona de freio','47544','08/11','TransCerrado',22.1],['SUZ4E21','Reparo de pneus e rodagem','47655','05/11','Rota Verde',14.2]];
/* by carrier, este mês: R$/km against the expected for its own mix of type and age */
const TRANSP=[['Rota Verde',3.96,3.38,'R$ 338 mil'],['Trans Ribas',3.61,3.45,'R$ 191 mil'],['TransLeste',3.44,3.40,'R$ 236 mil'],['Via Florestal',3.40,3.46,'R$ 171 mil'],['Expresso Pantanal',3.33,3.41,'R$ 182 mil'],['TransCerrado',3.30,3.44,'R$ 254 mil'],['Frota própria',3.22,3.39,'R$ 288 mil'],['Rodo Norte',3.18,3.43,'R$ 200 mil']];
/* 12 months: */
const TRANSP12=[['Rota Verde',3.84,3.22,'R$ 7,9 mi'],['Trans Ribas',3.31,3.18,'R$ 4,4 mi'],['TransLeste',3.19,3.15,'R$ 5,6 mi'],['Via Florestal',3.10,3.12,'R$ 4,1 mi'],['Expresso Pantanal',3.02,3.10,'R$ 4,3 mi'],['TransCerrado',3.06,3.16,'R$ 6,1 mi'],['Frota própria',2.88,3.09,'R$ 10,8 mi'],['Rodo Norte',2.97,3.14,'R$ 4,9 mi']];
const UNITS12=[['Água Clara',3.58,3.21,'R$ 15,8 mi'],['Ribas do Rio Pardo',3.17,3.15,'R$ 9,6 mi'],['Três Lagoas',3.05,3.12,'R$ 14,4 mi'],['Selvíria',2.98,3.08,'R$ 10,4 mi'],['Inocência',2.92,3.10,'R$ 2,1 mi']];
const GROUPS=[
  {t:'Rodotrem',a:'8 anos ou mais',n:64,avg:3.52,rows:[['RVD4A21','Rota Verde · Água Clara',4.41],['RVD7C02','Rota Verde · Água Clara',4.30],['SUZ4E21','Rota Verde · Água Clara',4.10],['RVD2E48','Rota Verde · Água Clara',4.02],['TCR3A55','TransCerrado · Três Lagoas',3.98]]},
  {t:'Cavalo',a:'8 anos ou mais',n:23,avg:3.36,rows:[['RDN4A10','Rodo Norte · Selvíria',4.22],['RNT1B77','Rodo Norte · Selvíria',4.10],['TLS6B16','TransLeste · Três Lagoas',3.84]]},
  {t:'Cavalo',a:'3 a 7 anos',n:186,avg:2.81,rows:[['FPR9A14','Frota própria · Três Lagoas',3.52],['EXP1F47','Expresso Pantanal · Ribas do Rio Pardo',3.40]]}];
const pct=(v,ref)=>Math.round((v/ref-1)*100);

/* ---------- shell ---------- */
const PILLARS=[['ativos','Ativos','truck',1],['custo','Custo','currency-circle-dollar',1],['ofi','Oficina','wrench',0],['prev','Prevenção','shield-check',1],['pecas','Peças e estoque','package',0],['parc','Parceiros','handshake',1]];
const HUBEND=[['dq','Qualidade do dado','database'],['metas','Metas e alertas','target'],['rel','Relatórios','clipboard-text']];
const hubSide=()=>`<aside class="fx-side exp hubside" data-on="custo"><div class="hs-top"><span class="hs-back">${I('arrow-left')}Voltar ao sistema</span></div>
  <div class="hs-sec">Analytics</div><nav>${PILLARS.map(x=>`<span class="hs-i ${x[0]==='custo'?'on':''}">${I(x[2])}<span class="hs-n">${x[1]}</span>${x[3]?`<i class="hs-dot" title="Algo fora da meta"></i>`:''}</span>`).join('')}</nav>
  <div class="hs-sec">Para todos os pilares</div><nav>${HUBEND.map(([k,l,i])=>`<span class="hs-i">${I(i)}<span class="hs-n">${l}</span></span>`).join('')}</nav>
  <div class="hs-ask">${I('sparkle')}<span>Perguntar sobre a operação</span></div></aside>`;
const mk=(e,t)=>`<i class="hubon" hidden data-e="${e}" data-t="${t}"></i>`;
const COV=`<span class="cov" title="Logística Sul e Cargas MS não concedem o nível que estes números precisam: entram só no total, sem placa">${I('handshake','s14')}baseado em 7 de 9 transportadoras</span>`;
const UPD=`<span class="upd">${I('clock','s14')}Atualizado às 14:32</span>`;
const HIST=`<span class="hist" title="A comparação com 2025 aparece com 12 meses de dados">Histórico desde 24/08/2026${I('info','s14')}</span>`;
/* chip: [label, set?, title] ; set chips are blue with an x */
const chip=c=>c[1]?`<span class="fc on set" ${c[2]?`title="${c[2]}"`:''}><span class="fcl">${c[0]}</span><span class="fcx" role="button" aria-label="Limpar filtro" title="Voltar ao padrão">${I('x','s14')}</span><span class="fcc">${I('caret-down','s12')}</span></span>`:`<span class="fc" ${c[2]?`title="${c[2]}"`:''}><span class="fcl">${c[0]}${I('caret-down','s12')}</span></span>`;
const FB_RES=[['Este mês',0,'1 a 13 de dezembro'],['Própria e parceiros',0,'De quem é o número'],['Todas as unidades'],['Todos os tipos']];
const FB_12=[['12 meses até hoje',1,'14/12/2025 a 13/12/2026'],['Própria e parceiros',0,'De quem é o número'],['Todas as unidades'],['Todos os tipos']];
const fbar=(chips,o={})=>`<div class="fbar"><div class="chips">${chips.map(chip).join('')}${chips.filter(c=>c[1]).length>1?'<span class="flimp" role="button">Limpar</span>':''}</div><div class="fr">${o.cov===false?'':COV}${o.hist?HIST:''}${UPD}</div></div>`;
const pctx=(chips)=>`<div class="pctx"><span class="fc pil" title="Trocar de pilar ou de página">${I('currency-circle-dollar','s14')}Custo${I('caret-down','s12')}</span><i class="pdiv"></i>${chips.map(chip).join('')}</div>`;

/* ---------- atoms ---------- */
const trd=(tone,icon,val,tip,vs='vs 2025')=>`<span class="trd ${tone}">${I(icon,'s14')}<b>${val}</b><span class="trv">${vs}</span><span class="trtip">${tip}</span></span>`;
const judge=(tone,icon,html)=>`<span class="mcj ${tone}"><span class="sx ${tone}">${I(icon,'s14')}<span>${html}</span></span></span>`;
const mut=(html)=>`<span class="mcj m"><span class="cu-base">${html}</span></span>`;
const card=(title,body,o={})=>`<div class="isl p ${o.cls||''}" ${o.attr||''}><div class="ch"><div class="cht">${o.h1?o.h1:`<h3>${title}</h3>`}${o.sub?`<span class="sub">${o.sub}</span>`:''}</div><div class="cha">${o.right||''}${o.table?`<span class="tbl-l">${I('rows','s14')}Ver como tabela</span>`:''}</div></div>${body}</div>`;
const few=(t,tip)=>`<div class="nt p few sb">${I('warning','s14')}<span title="${tip}"><b>${t}</b></span></div>`;
const crumb=(path,title)=>`<div class="flhd"><div class="qcr pathcr">${path.map((p,i)=>`${i?I('caret-right','s12'):''}<span class="cb">${p}</span>`).join('')}</div><h1 class="flh1">${title}</h1></div>`;
const footLink=(t)=>`<div class="dsall cu-foot"><span class="lk">${t}${I('caret-right','s12')}</span></div>`;
const spark=(v,w=132,h=30)=>{const mn=Math.min(...v),mx=Math.max(...v),x=i=>2+(w-6)*i/(v.length-1),y=a=>3+(h-6)*(1-(a-mn)/((mx-mn)||1));return `<svg class="nrsp" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="${v.map((a,i)=>`${i?'L':'M'}${x(i).toFixed(1)} ${y(a).toFixed(1)}`).join(' ')}"/><circle cx="${x(v.length-1)}" cy="${y(v[v.length-1])}" r="2.5"/></svg>`;};

/* ---------- the monthly line chart (YoYLineChart grammar of Ativos) ---------- */
const TW=t=>t.length*6.3; /* Inter 11px, close to the measured width */
function yoy(o){
  const ph=!!o.phone,W=ph?360:1120,H=ph?220:270,pt=18,pb=26,n=12;
  const ticks=o.ticks,min=o.min,max=o.max,fy=t=>BRL(t);
  const pl=ph?42:Math.ceil(Math.max(...ticks.map(t=>TW(fy(t)))))+10;
  const endT=BRL(o.cur[n-1]),pr=Math.ceil(endT.length*7.4)+18;
  const x=i=>pl+(W-pl-pr)*i/(n-1),y=v=>pt+(H-pt-pb)*(1-(v-min)/(max-min)),st=(W-pl-pr)/(n-1);
  let g='';
  (o.bands||[]).forEach(b=>{const x0=b.a===0?pl:(x(b.a)+x(b.a-1))/2,x1=b.b===n-1?x(n-1):(x(b.b)+x(b.b+1))/2;g+=`<rect class="tband" x="${x0}" y="${pt}" width="${x1-x0}" height="${H-pt-pb}"/>`+(ph?'':`<text class="tbl2" x="${x0+6}" y="${pt+13}">${b.l}</text>`);});
  if(o.sel!=null){const x0=Math.max(pl-10,x(o.sel)-st/2),x1=Math.min(W-pr+4,x(o.sel)+st/2);g+=`<rect class="mband sel" x="${x0}" width="${x1-x0}" y="${pt-12}" height="${H-pt+10}" rx="0"/>`;}
  ticks.forEach(t=>g+=`<line class="gr" x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}"/><text class="ax tk" x="0" y="${y(t)+4}" text-anchor="start">${ph?fy(t).replace('R$ ',''):fy(t)}</text>`);
  MONTHS.forEach((m,i)=>g+=`<text class="ax tk ${o.sel===i?'on':''}" x="${x(i)}" y="${H-8}" text-anchor="middle">${ph?m[0]:m}</text>`);
  const path=(v,a,b)=>v.slice(a,b+1).map((p,i)=>`${i?'L':'M'}${x(a+i).toFixed(1)} ${y(p).toFixed(1)}`).join(' ');
  if(o.prev)g+=`<path class="ln n2 prev" d="${path(o.prev,0,n-1)}"/><circle class="edot n2 prev" cx="${x(n-1)}" cy="${y(o.prev[n-1])}" r="3.5"/>`;
  g+=`<path class="ln ac" d="${path(o.cur,0,n-2)}"/><path class="ln ac part" d="${path(o.cur,n-2,n-1)}"/>`;
  g+=`<circle class="edot ac open" cx="${x(n-1)}" cy="${y(o.cur[n-1])}" r="4"><title>Dez · até o dia 13</title></circle>`;
  if(o.sel!=null)g+=`<circle class="cu-ring" cx="${x(o.sel)}" cy="${y(o.cur[o.sel])}" r="5"/>`;
  g+=`<text class="el ac ${o.endTone||''}" x="${x(n-1)+12}" y="${y(o.cur[n-1])+4}">${endT}</text>`;
  if(!ph)o.cur.slice(0,n-1).forEach((v,i)=>{const below=(o.ref!=null&&v<o.ref)||(o.prev&&o.prev[i]>v&&y(v)-y(o.prev[i])<18);const ty=below?y(v)+17:y(v)-9;g+=`<text class="pv ac" x="${i===0?x(i)-3:x(i)}" y="${ty}" text-anchor="${i===0?'start':'middle'}">${v.toFixed(2).replace('.',',')}</text>`;});
  if(o.ref!=null){const above=o.cur[0]<o.ref;g+=`<line class="goal" x1="${pl}" x2="${W-pr}" y1="${y(o.ref)}" y2="${y(o.ref)}"/><text class="gl" x="${pl+6}" y="${above?y(o.ref)-6:y(o.ref)+14}" text-anchor="start">${o.refLabel}</text>`;}
  (o.pins||[]).forEach(p=>{const px=x(p.at),py=y(o.cur[p.at]),lx=p.lx!=null?p.lx:px-p.w-14,ly=p.ly;g+=`<g class="annm"><line class="annl" pathLength="1" x1="${px}" y1="${py-6}" x2="${lx+p.w-12}" y2="${ly+14}"/><circle class="annp" cx="${px}" cy="${py}" r="5"/><foreignObject class="annfo" x="${lx}" y="${ly}" width="${p.w}" height="28"><div class="ann end"><span class="isp">${I('sparkle','s14')}</span><span>${p.t}</span><span class="annx" role="button" tabindex="0" aria-label="Recolher" title="Recolher">${I('x','s12')}</span></div></foreignObject></g>`;});
  return {svg:`<svg class="chart flmon" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${g}</svg>`,mx:(x(o.sel==null?0:o.sel))/W};
}
const CH={ticks:[2.8,3.0,3.2,3.4],min:2.74,max:3.48,bands:[{a:0,b:2,l:'Chuva'},{a:9,b:11,l:'Chuva'}]};

/* ---------- resumo ---------- */
const DEF_KM='Custo de manutenção dividido pelos km rodados no período: peças, mão de obra, pneus, serviços externos e socorro';
function heroW(s){
  const orc=s==='orc';
  const j=orc?judge('d','warning-octagon','<b>7%</b> acima da meta de R$ 3,20'):mut('Em 596 mil km rodados');
  const right=orc?`<div class="hxr cu-prev"><span class="mcn">Previsão do custo de dezembro</span><b class="hxv">R$ 4,72 a 5,02 mi</b><div class="cu-bud"><span class="cu-budt"><i style="width:${(2.04/5.02*100).toFixed(1)}%"></i><em style="left:${(BUDGET/5.02*100).toFixed(1)}%"></em></span><span class="cu-budl"><span><b>R$ 2,04 mi</b> até hoje</span><span class="cu-budo">Orçamento R$ 4,60 mi</span></span></div>${judge('d','warning-octagon','Deve passar o orçamento em <b>3% a 9%</b>')}<span class="cu-meth">Pela média dos últimos 30 dias</span></div>`
    :`<div class="hxr cu-prev"><span class="mcn">Previsão do custo de dezembro</span><b class="hxv">R$ 4,72 a 5,02 mi</b><span class="cu-meth">Pela média dos últimos 30 dias</span><span class="cu-ly">O custo de dezembro de 2025 foi <b>R$ 4,31 mi</b></span><span class="cu-nob">${I('target','s14')}<span>Sem orçamento cadastrado</span><span class="lk">Cadastrar em Metas e alertas</span></span></div>`;
  return `<div class="mhero one"><div class="mc hx hero"><span class="mcn">Custo de manutenção por km de todos os ativos<span class="mdef">${DEF_KM}</span></span><div class="mcv"><span class="mvn"><b>R$ 3,42</b><span class="u">por km</span></span>${trd('d','trend-up','11%','1 a 13 de dezembro de 2025: R$ 3,08')}</div>${j}${right}</div></div>`;
}
const smallRow=()=>`<div class="mrow2">
  <div class="mc"><span class="mcn">Custo de manutenção<span class="mdef">Peças, mão de obra, pneus, serviços externos e socorro</span></span><div class="mcv"><span class="mvn"><b>R$ 2,04</b><span class="u">mi</span></span>${trd('d','trend-up','9%','R$ 2,04 mi contra R$ 1,87 mi de 1 a 13 de dezembro de 2025')}</div>${mut('Peças são 41% do custo')}</div>
  <div class="mc"><span class="mcn">Custo da espera<span class="mdef">Horas de ativo parado esperando peça ou oficina, pelo valor da hora parada de cada tipo</span></span><div class="mcv"><span class="mvn"><b>R$ 912</b><span class="u">mil</span></span>${trd('d','trend-up','18%','1 a 13 de dezembro de 2025: R$ 773 mil')}</div>${mut('8.130 horas esperando peça ou oficina')}<span class="mclk">Ver as 412 paradas esperando${I('arrow-right','s12')}</span></div>
  <div class="mc"><span class="mcn">Ativos acima do grupo · 12 meses<span class="mdef">Custo por km 20% ou mais acima da média do mesmo tipo e idade, em 12 meses para não julgar um ativo por um mês</span></span><div class="mcv"><span class="mvn"><b>41</b><span class="u">de 668</span></span></div>${judge('w','warning','<b>R$ 1,8 mi</b> a mais que a média do grupo')}<span class="mclk">Ver os 41 ativos${I('arrow-right','s12')}</span></div></div>`;
const EXPL={
  ly:{t:'O que explica a alta de <b>11%</b> contra 2025: pneus na chuva e lona de freio mais cara',ft:'Ver a variação do custo',
      rows:[['Pneus',0.15,'64 pneus a mais trocados na chuva'],['Peças de freio',0.12,'Lona da Fras-le 11% mais cara desde junho'],['Socorro',0.05,'4 chamados a mais da Rota Verde'],['Mão de obra',-0.02,'Menos hora extra com o turno da noite']],rest:0.04},
  meta:{t:'O que explica os <b>7%</b> acima da meta: pneus na chuva e lona de freio mais cara',ft:'Ver a variação do custo',
      rows:[['Pneus',0.11,'64 pneus a mais trocados na chuva'],['Peças de freio',0.09,'Lona da Fras-le 11% mais cara desde junho'],['Socorro',0.03,'4 chamados a mais da Rota Verde'],['Mão de obra',-0.02,'Menos hora extra com o turno da noite']],rest:0.01}};
const sgn=v=>(v<0?'− ':'+ ')+BRL(Math.abs(v));
function insight(open,orc){const e=orc?EXPL.meta:EXPL.ly,mx=Math.max(...e.rows.map(r=>Math.abs(r[1])));
  return `<div class="sgc ${open?'open':''}"><div class="sgh"><span class="sgi">${I('sparkle')}</span><div class="sgt"><b class="tt">${e.t}</b><span>2.140 OS em 668 ativos</span></div>${I(open?'caret-down':'caret-right','s14')}</div>${open?`<div class="sgb"><p class="ixsub">${orc?'O que deixa o custo por km de dezembro R$ 0,22 acima da meta':'O que deixa o custo por km de dezembro R$ 0,34 acima de 2025'}</p><div class="ixpts">${e.rows.map(r=>`<div class="ixrow"><span class="ixbar ${r[1]>0?'d':'ok'}"><i style="width:${Math.round(Math.abs(r[1])/mx*100)}%"></i></span><span class="ixn">${r[0]}</span><b class="ixv">${sgn(r[1])}</b><span class="ixr">${r[2]}</span></div>`).join('')}<div class="ixrow rest"><span class="ixbar"></span><span class="ixn">Outros</span><b class="ixv">${sgn(e.rest)}</b><span class="ixr"></span></div></div><div class="ixft"><span class="ixfl">${e.ft}${I('caret-right','s12')}</span></div></div>`:''}</div>`;}
function chartCard(s,ph){
  const orc=s==='orc'||s==='mesorc',sel=(s==='mes'||s==='mesorc')?10:null;
  const c=yoy({...CH,phone:ph,cur:C26,prev:C25,ref:orc?META:null,refLabel:'Meta R$ 3,20',endTone:'bad',sel,pins:ph?[]:[{at:10,w:246,t:'<b>64</b> pneus a mais na chuva',ly:212,lx:690}]});
  const lg=`<div class="lgd dmlgd"><span><i class="lnk ac"></i>2026</span><span><i class="lnk n2"></i>2025</span><span class="lgi"><span class="isp">${I('sparkle','s14')}</span>O que explica a variação</span>${ph?'':`<span class="dmhint">${I('cursor-click','s14')}Clicar num mês mostra as OS dele</span>`}</div>`;
  if(ph)return {html:`<div class="isl p phc"><b class="ph3">Custo de manutenção por km de todos os ativos</b>${lg}${c.svg}<div class="annn"><span class="isp">${I('sparkle','s14')}</span><span><b>64</b> pneus a mais na chuva</span></div></div>`,mx:c.mx};
  return {html:card('Custo de manutenção por km de todos os ativos',lg+`<div class="dmw">${c.svg}</div>`,{table:true}),mx:c.mx};
}
function monthList(mx,ph){
  const mxv=NOV_OS[0][5];
  const rows=NOV_OS.map(r=>`<div class="dsrk" role="link" title="Abre a OS ${r[2]} no Truck"><div class="dsrt"><b><span class="dspl">${r[0]}</span><span class="dsw">${r[1]}</span></b><span class="mut">OS ${r[2]} · ${r[3]} · ${r[4]}</span></div><div class="dsrb"><span class="dsbt"><i style="width:${(r[5]/mxv*100).toFixed(1)}%"></i></span><span class="dsbv">R$ ${r[5].toFixed(1).replace('.',',')} mil</span></div>${I('arrow-square-out','s14')}</div>`).join('');
  const chips=`<div class="dshead"><div class="dscs"><span class="dsq on" role="button" aria-pressed="true">Todas</span>${NOV_COMP.map(c=>`<span class="dsq" role="button" aria-pressed="false">${c[0]}<span class="dsh">R$ ${c[1].toFixed(2).replace('.',',')} mi</span></span>`).join('')}</div></div>`;
  return `<div class="isl p mlist on mB" style="--mx:${mx.toFixed(4)}"><i class="mcon"></i>${ph?`<div class="mstk">Novembro · <span class="lk">Ver o ano todo</span></div>`:''}<div class="ch"><div class="cht mlt"><h3>OS em novembro</h3><span class="mclrs"><span class="lk mclr" role="button">Ver o ano todo</span></span></div></div><div class="dsbig"><div class="dsn"><b>R$ 4,36 mi</b><span>de custo de manutenção</span></div><p class="dssub">2.910 OS · <span class="tnd">9% acima da média</span></p></div>${chips}<div class="dsrks">${rows}</div>${footLink('Ver as 2.910 OS de novembro')}</div>`;
}
function compCard(ph){
  const tot=COMP.reduce((a,c)=>a+c[1],0);
  const bar=`<div class="cu-cbar">${COMP.map(c=>{const p=Math.round(c[1]/tot*100);return `<i class="cs ${c[2]}" style="width:${(c[1]/tot*100).toFixed(2)}%">${p>=8?`<span>${p}%</span>`:''}</i>`;}).join('')}</div>`;
  const rows=`<div class="cu-crows">${COMP.map(c=>{const p=Math.round(c[1]/tot*100),t=Math.abs(c[3])<=5?'':`<span class="trd d sm">${I(c[3]>0?'trend-up':'trend-down','s12')}<b>${Math.abs(c[3])}%</b></span>`;const tt=c[3]<-5?t.replace('trd d','trd ok'):t;return `<div class="cu-cr"><span class="cu-cn"><i class="cs ${c[2]}"></i><span class="fltip" data-tip="${COMP_DEF[c[0]]}">${c[0]}</span></span><b>R$ ${c[1]} mil</b><span class="mut">${p}%</span><span class="cu-ct">${tt}</span></div>`;}).join('')}<div class="cu-cr tot"><span class="cu-cn">Total</span><b>R$ 2,04 mi</b><span class="mut">100%</span><span class="cu-ct"></span></div></div>`;
  return card('Composição do custo de manutenção',bar+rows+footLink('Ver a composição do custo'),{cls:'cu-half',right:`<span class="cu-vs">vs 2025</span>`});
}
function rankRows(list,o={}){
  const mx=Math.max(...list.map(r=>Math.max(r[1],r[2])))*1.06;
  return `<div class="cu-rk ${o.cls||''}">${list.map((r,i)=>{const d=pct(r[1],r[2]),near=Math.abs(d)<=5;const tone=near?'':d>0?'d':'ok';
    return `<div class="cu-rr ${i===0&&!near&&d>0?'emph':''}" role="link" data-tip="${r[0]}: ${BRL(r[1])} por km · esperado ${BRL(r[2])} pela frota de tipo e idade dela · custo ${r[3]}"><span class="cu-rn" title="${r[0]}">${r[0]}</span><span class="cu-rt"><i style="width:${(r[1]/mx*100).toFixed(1)}%"></i><em style="left:${(r[2]/mx*100).toFixed(1)}%">${i===0?'<span>esperado</span>':''}</em></span><span class="cu-rv"><b>${BRL(r[1])}</b>${near?'':`<span class="cu-d ${tone}">${Math.abs(d)}% ${d>0?'acima':'abaixo'}</span>`}${o.sec?`<span class="mut cu-sec">${r[3]}</span>`:''}</span>${I('caret-right','s14')}</div>`;}).join('')}</div>`;}
const dimChip=(t)=>`<span class="cu-dim">${t}${I('caret-down','s12')}</span>`;
function concCard(){
  return card('',rankRows(TRANSP.slice(0,5))+footLink('Ver as 8 transportadoras'),{cls:'cu-half',h1:`<h3>Custo de manutenção por km, por ${dimChip('transportadora')}</h3>`,sub:''});
}
const QC=[['bars','Por ativo, unidade e transportadora','41 ativos custam 20% ou mais que o próprio grupo'],['stack','Composição do custo','Pneus subiram 24% contra 2025, com a chuva'],['hbars','Custo da espera','Esperar peça é 84% do custo da espera'],['line','Serviços externos','Oficina Ribas cobra 18% acima do padrão do serviço']];
const mini=k=>{const sv=(b)=>`<svg class="mini" viewBox="0 0 150 48" width="150" height="48" aria-hidden="true">${b}</svg>`;
  if(k==='bars')return sv([40,30,24,18,14,10].map((h,i)=>`<rect class="${i?'mm':'ma'}" x="${3+i*25}" y="${48-h}" width="19" height="${h}" rx="2"/>`).join(''));
  if(k==='stack')return sv(`<rect class="ma" x="3" y="18" width="58" height="14" rx="2"/><rect class="mm" x="63" y="18" width="36" height="14" rx="2"/><rect class="mm" x="101" y="18" width="28" height="14" rx="2" style="opacity:.6"/><rect class="mm" x="131" y="18" width="16" height="14" rx="2" style="opacity:.4"/>`);
  if(k==='hbars')return sv([120,40,26].map((w,i)=>`<rect class="${i?'mm':'ma'}" x="3" y="${6+i*14}" width="${w}" height="9" rx="2"/>`).join(''));
  return sv(`<path d="M3 34 L30 30 L57 32 L84 24 L111 20 L147 10" fill="none" stroke="hsl(var(--primary))" stroke-width="2"/><path d="M3 28 L147 28" stroke="hsl(var(--muted-foreground))" stroke-dasharray="3 3"/>`);};
const qcards=(ph)=>ph?`<div class="pqsec"><b class="pgh">Para entender melhor</b><div class="pqscroll">${QC.map(q=>`<div class="qcard">${mini(q[0])}<span class="qn">${q[1]}</span><b>${q[2]}</b>${I('caret-right')}</div>`).join('')}</div></div>`
  :`<div class="qsec"><div class="ath"><h3>Para entender melhor</h3></div><div class="qcards">${QC.map(q=>`<div class="qcard">${mini(q[0])}<span class="qn">${q[1]}</span><b title="${q[2]}">${q[2]}</b>${I('caret-right')}</div>`).join('')}</div></div>`;

const EMPTY_PERM=()=>FX.empty({icon:'lock-simple',title:'O Custo mostra valores que você não pode ver',hint:'Peça a permissão "Ver custos" a quem administra a empresa',canvas:1});
const EMPTY_ERR=()=>FX.empty({icon:'cloud-x',title:'Não deu para carregar os números agora',hint:'Tente de novo em instantes, com os mesmos filtros',action:'<span class="btn">Tentar de novo</span>',canvas:1});
const EMPTY_NONE=()=>FX.empty({icon:'currency-circle-dollar',title:'O custo aparece quando as primeiras OS tiverem peças e horas',hint:'Peças, horas da equipe e o valor cobrado pelos parceiros',action:'<span class="btn">Configurar orçamento e hora parada</span>',canvas:1});
const skW=()=>`<div class="sgc sk"><div class="sgh"><span class="sgi"></span><div class="sgt"><i class="skv" style="width:55%"></i><i class="skv sm" style="width:25%"></i></div></div></div><div class="mhero"><div class="mc hero"><span class="mcn"></span>${sk('60%',44)}${sk('80%',12)}</div><div class="mproj">${sk(150,14)}${sk(220,30)}${sk(170,12)}</div></div><div class="mrow2">${[0,1,2].map(()=>`<div class="mc"><span class="mcn"></span>${sk('60%',28)}${sk('80%',12)}</div>`).join('')}</div><div class="isl p">${sk(380,18)}<div style="height:16px"></div>${sk('100%',250,12)}</div>`;
const skP=()=>`<div class="ph">${sk('100%',40,99)}${sk('100%',150,16)}${sk('100%',120,16)}${sk('100%',64,16)}${sk('100%',220,16)}</div>`;

/* no result: dotted canvas, 580px island, choice tiles with a preview */
const tile=(l,s,v,u,m,sp)=>`<div class="nrc" role="link" tabindex="0"><span class="nrcl">${l}</span><b class="nrcs">${s}</b><div class="nrcv"><b>R$ ${v}</b><span class="u">${u}</span></div><span class="nrcm">${m}</span>${spark(sp)}<span class="nrcgo">${I('arrow-right','s14')}</span></div>`;
function noRes(kind){
  if(kind==='dia')return `<div class="nores nrcanvas"><div class="isl nrw n1"><div class="nrt"><span class="nric">${I('calendar-blank','s18')}</span><div><b>Dezembro começou hoje</b><p class="nrh">Escolha um caminho para continuar</p></div></div><div class="nrg">${tile('Mês fechado','Novembro inteiro','3,38','por km','Custo de manutenção · 668 ativos',C26.slice(0,11))}</div></div></div>`;
  return `<div class="nores nrcanvas"><div class="isl nrw n2"><div class="nrt"><span class="nric">${I('sliders-horizontal','s18')}</span><div><b>Selvíria não tem bitrem</b><p class="nrh">Escolha um caminho para continuar</p></div></div><div class="nrg">${tile('Sem o filtro de tipo','Todos os tipos em Selvíria','3,05','por km','Custo de manutenção · 41 ativos',[2.9,2.95,2.9,2.82,2.8,2.78,2.84,2.88,2.96,3.02,3.04,3.05])}${tile('Sem o filtro de unidade','Bitrens de todas as unidades','3,61','por km','Custo de manutenção · 24 ativos',[3.3,3.34,3.3,3.2,3.18,3.2,3.26,3.3,3.4,3.5,3.56,3.61])}</div></div></div>`;
}
function fewW(){return `<div class="mhero one"><div class="mc hx hero"><span class="mcn">Custo de manutenção por km de todos os ativos<span class="mdef">${DEF_KM}</span></span><div class="mcv"><span class="mvn"><b>R$ 2,64</b><span class="u">por km</span></span></div>${mut('R$ 61 mil em 23 mil km')}<div class="hxr cu-prev"><span class="mcn">Previsão do custo de dezembro</span><span class="cu-meth">A previsão aparece a partir de 30 dias de custo</span></div></div></div>`;}

function resumo(s,dev){
  const ph=dev==='phone';
  const m=mk('Analytics','Custo');
  const chips=s==='semres'?[['Últimos 30 dias',1],['Própria e parceiros'],['Selvíria',1],['Bitrem',1]]:s==='poucos'?[['Este mês',0,'1 a 13 de dezembro'],['Própria e parceiros'],['Inocência',1],['Todos os tipos']]:FB_RES;
  const fb=ph?pctx(chips):fbar(chips,{hist:s==='poucos'});
  const wrap=b=>m+(ph?`<div class="ph">${fb}${b}</div>`:`<div class="ws">${fb}${b}</div>`);
  if(s==='loading')return m+(ph?skP():`<div class="ws">${fbar(FB_RES)}${skW()}</div>`);
  if(s==='perm')return wrap(EMPTY_PERM());
  if(s==='erro')return wrap(EMPTY_ERR());
  if(s==='vazio')return wrap(EMPTY_NONE());
  if(s==='semres')return wrap(noRes());
  if(s==='semdia')return m+(ph?`<div class="ph">${pctx([['Este mês',0,'Hoje, 1º de dezembro'],['Própria e parceiros'],['Todas as unidades'],['Todos os tipos']])}${noRes('dia')}</div>`:`<div class="ws">${fbar([['Este mês',0,'Hoje, 1º de dezembro'],['Própria e parceiros'],['Todas as unidades'],['Todos os tipos']])}${noRes('dia')}</div>`);
  if(s==='poucos'){
    const body=few('Só 9 OS até agora','O número pode mudar com mais OS')+fewW()+`<div class="mrow2"><div class="mc"><span class="mcn">Custo de manutenção</span><div class="mcv"><span class="mvn"><b>R$ 61</b><span class="u">mil</span></span></div>${mut('Peças são 52% do custo')}</div><div class="mc"><span class="mcn">Custo da espera</span><div class="mcv"><span class="mvn"><b>R$ 14</b><span class="u">mil</span></span></div>${mut('126 horas esperando peça ou oficina')}</div><div class="mc"><span class="mcn">Ativos acima do grupo · 12 meses</span><div class="mcv"><span class="mvn"><b>—</b></span></div>${mut('O grupo aparece com 5 ativos do mesmo tipo e idade')}</div></div>`+card('Custo de manutenção por km de todos os ativos',`<div class="lgd"><span><i class="lnk ac"></i>2026</span></div>`+yoyFew(ph),{table:true});
    return wrap(body);
  }
  const orc=s==='orc'||s==='mesorc', open=s==='aberto';
  const ch=chartCard(s,ph);
  if(ph){
    const hero=`<div class="mc hx hero"><span class="mcn">Custo de manutenção por km de todos os ativos</span><div class="mcv"><span class="mvn"><b>R$ 3,42</b><span class="u">por km</span></span>${trd('d','trend-up','11%','1 a 13 de dezembro de 2025: R$ 3,08')}</div>${orc?judge('d','warning-octagon','<b>7%</b> acima da meta de R$ 3,20'):mut('Em 596 mil km rodados')}<div class="hxr cu-prev"><span class="mcn">Previsão do custo de dezembro</span><b class="hxv">R$ 4,72 a 5,02 mi</b>${orc?judge('d','warning-octagon','Deve passar o orçamento em <b>3% a 9%</b>'):`<span class="cu-ly">O custo de dezembro de 2025 foi <b>R$ 4,31 mi</b></span>`}</div></div>`;
    const pml=`<div class="pml"><div class="pmr"><span>Custo de manutenção</span><b>R$ 2,04 mi</b>${mut('Peças são 41% do custo')}</div><div class="pmr"><span>Custo da espera</span><b>R$ 912 mil</b>${mut('8.130 horas esperando peça ou oficina')}</div><div class="pmr"><span>Ativos acima do grupo · 12 meses</span><b>41</b>${judge('w','warning','<b>R$ 1,8 mi</b> a mais que a média do grupo')}</div></div>`;
    return wrap(hero+pml+insight(open,orc)+ch.html+(s==='mes'?monthList(ch.mx,true):'')+compCard(true)+concCard()+qcards(true));
  }
  return wrap(heroW(orc?'orc':'ok')+smallRow()+insight(open,orc)+ch.html+((s==='mes'||s==='mesorc')?monthList(ch.mx):'')+`<div class="cu-two">${compCard()}${concCard()}</div>`+qcards());
}
function yoyFew(ph){/* from the first month with data: Ago to Dez */
  const cats=['Ago','Set','Out','Nov','Dez'],v=[2.41,2.48,2.58,2.61,2.64],W=ph?360:1120,H=ph?200:240,pl=ph?42:60,pr=70,pt=18,pb=26,min=2.3,max=2.7,ticks=[2.3,2.4,2.5,2.6,2.7];
  const x=i=>pl+(W-pl-pr)*i/4,y=a=>pt+(H-pt-pb)*(1-(a-min)/(max-min));let g='';
  ticks.forEach(t=>g+=`<line class="gr" x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}"/><text class="ax tk" x="0" y="${y(t)+4}">${BRL(t)}</text>`);
  cats.forEach((c,i)=>g+=`<text class="ax tk" x="${x(i)}" y="${H-8}" text-anchor="middle">${c}</text>`);
  g+=`<path class="ln ac" d="${v.slice(0,4).map((a,i)=>`${i?'L':'M'}${x(i)} ${y(a)}`).join(' ')}"/><path class="ln ac part" d="M${x(3)} ${y(v[3])} L${x(4)} ${y(v[4])}"/><circle class="edot ac open" cx="${x(4)}" cy="${y(v[4])}" r="4"/><text class="el ac" x="${x(4)+12}" y="${y(v[4])+4}">${BRL(v[4])}</text>`;
  if(!ph)v.slice(0,4).forEach((a,i)=>g+=`<text class="pv ac" x="${x(i)}" y="${y(a)-9}" text-anchor="middle">${a.toFixed(2).replace('.',',')}</text>`);
  return `<svg class="chart flmon" viewBox="0 0 ${W} ${H}">${g}</svg>`;}

/* ---------- page: Por ativo, unidade e transportadora ---------- */
const PAGE_T='Por ativo, unidade e transportadora';
const topNums=(ph)=>{const a=`<div class="mc"><span class="mcn">Custo de manutenção por km de todos os ativos<span class="mdef">${DEF_KM}</span></span><div class="mcv"><span class="mvn"><b>R$ 3,13</b><span class="u">por km</span></span>${trd('d','trend-up','6%','12 meses anteriores: R$ 2,95','vs 12 meses antes')}</div>${mut('R$ 52,3 mi em 16,7 mi km')}</div>`,
  b=`<div class="mc"><span class="mcn">Ativos acima do grupo<span class="mdef">Custo por km 20% ou mais acima da média do mesmo tipo e idade</span></span><div class="mcv"><span class="mvn"><b>41</b><span class="u">de 668</span></span></div>${mut('20% ou mais acima do mesmo tipo e idade')}</div>`,
  c=`<div class="mc"><span class="mcn">Custo acima da média do grupo<span class="mdef">O que os 41 ativos custaram além da média do mesmo tipo e idade</span></span><div class="mcv"><span class="mvn"><b>R$ 1,8</b><span class="u">mi</span></span></div>${mut('3,4% do custo de manutenção')}</div>`;
  return ph?`<div class="pml"><div class="pmr"><span>Custo de manutenção por km de todos os ativos</span><b>R$ 3,13</b>${trd('d','trend-up','6%','12 meses anteriores: R$ 2,95','vs 12 meses antes')}</div><div class="pmr"><span>Ativos acima do grupo</span><b>41 de 668</b>${mut('20% ou mais acima do mesmo tipo e idade')}</div><div class="pmr"><span>Custo acima da média do grupo</span><b>R$ 1,8 mi</b>${mut('3,4% do custo de manutenção')}</div></div>`:`<div class="mrow2">${a}${b}${c}</div>`;};
const pageIns=`<div class="sgc flins"><div class="sgh"><span class="sgi">${I('sparkle')}</span><div class="sgt"><b>Rodotrens de 2016 e 2017 da Rota Verde são 14 dos 41 ativos acima do grupo</b><span>668 ativos, 12 meses</span></div></div></div>`;
const RATEIO=`<p class="cap cu-cap">${I('info','s14')}Custos compartilhados entre ativos, como ferramenta e estrutura da oficina, ainda não entram no custo de cada ativo</p>`;
function groupCard(o={}){
  const grp=(g,ph)=>{const mx=Math.max(...g.rows.map(r=>r[2]))*1.08;
    return `<div class="cu-g"><div class="cu-gh"><b>${g.t} · ${g.a}</b><span class="mut">${g.n} ativos · média ${BRL(g.avg)} por km</span></div>${g.rows.map((r,i)=>{const d=pct(r[2],g.avg);return `<div class="cu-rr ${r[0]==='SUZ4E21'&&o.hl?'emph':''}" role="link" title="Abre a Ficha do ${r[0]}"><span class="cu-rn"><b class="cu-pl">${r[0]}</b><span class="mut">${r[1]}</span></span><span class="cu-rt"><i style="width:${(r[2]/mx*100).toFixed(1)}%"></i><em style="left:${(g.avg/mx*100).toFixed(1)}%">${i===0?'<span>média do grupo</span>':''}</em></span><span class="cu-rv"><b>${BRL(r[2])}</b><span class="cu-d ${d>=20?'d':''}">${d}% acima</span></span>${I('caret-right','s14')}</div>`;}).join('')}<div class="cu-gf"><span class="lk">Ver os ${g.n} ${g.t==='Cavalo'?'cavalos':'rodotrens'} de ${g.a}${I('caret-right','s12')}</span></div></div>`;};
  const rest=`<div class="cu-rest">${I('check-circle','s14')}<span>Outros 9 grupos sem ativo 20% acima da média</span></div>`;
  const menu=o.menu?`<div class="pop cu-menu"><span class="pmh">Agrupar por</span>${[['ativo','668 ativos',1],['unidade','5 unidades'],['transportadora','8 transportadoras'],['tipo','4 tipos']].map(x=>`<span class="pmi ${x[2]?'on':''}">${x[0][0].toUpperCase()+x[0].slice(1)}<span class="mut">${x[1]}</span>${x[2]?I('check','s14'):''}</span>`).join('')}</div>`:'';
  const notice=o.few?few('Só 3 ativos no grupo Bitrem · 8 anos ou mais','A média do grupo aparece com 5 ativos do mesmo tipo e idade'):'';
  return card('',`<div class="lgd cu-phlg"><span><i class="cu-dk"></i>Média do grupo</span></div>`+notice+GROUPS.map(g=>grp(g)).join('')+rest+footLink('Ver os 668 ativos')+RATEIO,{h1:`<h3>Custo de manutenção por km, por ${dimChip('ativo')}</h3>${menu}`,cls:'cu-rkc'});
}
function dimCard(kind){
  const L=kind==='u'?UNITS12:TRANSP12,t=kind==='u'?'unidade':'transportadora';
  return card('',rankRows(L,{cls:'wide',sec:1})+(kind==='u'?'':`<div class="cu-rest">${I('handshake','s14')}<span>Logística Sul e Cargas MS não concedem o custo por ativo e entram só no total, com R$ 4,2 mi</span></div>`)+footLink(kind==='u'?'Ver os 668 ativos por unidade':'Ver os 668 ativos por transportadora')+RATEIO,{h1:`<h3>Custo de manutenção por km, por ${dimChip(t)}</h3>`,cls:'cu-rkc'});
}
const REL=[['line','Composição do custo','Pneus subiram 24% contra 2025','o que pesa nos ativos de cima'],['bars','Idade e renovação','29 ativos passaram da idade de renovação','idade explica parte do custo'],['hbars','Serviços externos','Oficina Ribas cobra 18% acima do padrão','quem faz o serviço desses ativos']];
const related=()=>`<div class="relsec"><div class="ath"><h3>Análises relacionadas</h3></div><div class="relc">${REL.map(r=>`<div class="rcard">${mini(r[0])}<span class="qn">${r[1]}</span><b>${r[2]}</b><span class="rwhy">${I('link-simple','s12')}${r[3]}</span>${I('caret-right')}</div>`).join('')}</div></div>`;
function pageShell(s,dev,body){
  const ph=dev==='phone',m=mk('Analytics','Custo');
  const chips=s==='semres'?[['12 meses até hoje',1],['Própria e parceiros'],['Selvíria',1],['Bitrem',1]]:FB_12;
  const fb=ph?pctx(chips):fbar(chips);
  const head=ph?`<div class="cu-phh"><span class="mut">Custo</span><b>${PAGE_T}</b></div>`:crumb(['Custo'],PAGE_T);
  if(s==='loading')return m+(ph?skP():`<div class="ws">${fbar(FB_12)}${crumb(['Custo'],PAGE_T)}<div class="mrow2">${[0,1,2].map(()=>`<div class="mc"><span class="mcn"></span>${sk('60%',28)}${sk('80%',12)}</div>`).join('')}</div><div class="isl p">${sk(380,18)}<div style="height:16px"></div>${[0,1,2,3,4,5].map(()=>sk('100%',34,8)+'<div style="height:12px"></div>').join('')}</div></div>`);
  const inner=s==='perm'?EMPTY_PERM():s==='erro'?EMPTY_ERR():s==='semres'?noRes():body;
  return m+(ph?`<div class="ph">${fb}${head}${inner}</div>`:`<div class="ws">${fb}${head}${inner}</div>`);
}
function pageA(s,dev){const ph=dev==='phone';
  const main=s==='u'?dimCard('u'):s==='tr'?dimCard('t'):groupCard({menu:s==='menu',few:s==='poucos'});
  return pageShell(s,dev,topNums(ph)+pageIns+main+(ph?'':related()));}

/* direction B: scatter of cost per km by age, one panel per kind that compares */
function rnd(seed){let x=seed;return()=>{x=(x*16807)%2147483647;return (x-1)/2147483646;};}
function scatterPanel(o,ph){
  const W=ph?340:540,H=ph?240:300,pl=ph?42:58,pr=14,pt=14,pb=30,xmax=12,min=o.min,max=o.max;
  const x=a=>pl+(W-pl-pr)*a/xmax,y=v=>pt+(H-pt-pb)*(1-(v-min)/(max-min));let g='';
  o.ticks.forEach(t=>g+=`<line class="gr" x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}"/><text class="ax tk" x="0" y="${y(t)+4}">${ph?t.toFixed(1).replace('.',','):BRL(t,1)}</text>`);
  [0,2,4,6,8,10,12].forEach(a=>g+=`<text class="ax tk" x="${x(a)}" y="${H-10}" text-anchor="middle">${ph?a:a===0?'0':a+' anos'}</text>`);
  const r=rnd(o.seed),pts=[];
  for(let i=0;i<o.n;i++){const a=Math.min(11.8,Math.max(0.2,(r()+r()+r())/3*12*1.05));const base=o.curve(a);const v=base*(0.86+r()*0.26);pts.push([a,v]);}
  o.out.forEach(p=>pts.push([p[1],p[2],p[0],0,p[4]]));
  pts.forEach(p=>{const hot=!!p[4];g+=`<circle class="cu-dot ${hot?'hot':''} ${p[2]==='SUZ4E21'&&o.tip?'subj':''}" cx="${x(p[0]).toFixed(1)}" cy="${y(p[1]).toFixed(1)}" r="${p[2]?4.5:3.2}"/>`;});
  g+=`<path class="cu-med" d="${Array.from({length:25},(_,i)=>i*0.5).map((a,i)=>`${i?'L':'M'}${x(a).toFixed(1)} ${y(o.curve(a)).toFixed(1)}`).join(' ')}"/>`;
  if(!ph)g+=`<text class="gl" x="${x(0.3)}" y="${y(o.curve(0.3))+16}">Média da idade</text>`;
  o.out.filter(p=>p[3]&&(p[0]!=='SUZ4E21'||o.tip)).forEach(p=>{g+=`<text class="cu-lab ${p[0]==='SUZ4E21'?'subj':''}" x="${x(p[1])+8}" y="${y(p[2])+4}">${p[0]}</text>`;});
  if(o.tip){const p=o.out.find(q=>q[0]==='SUZ4E21');g+=`<circle class="cu-ringd" cx="${x(p[1])}" cy="${y(p[2])}" r="8"/><foreignObject x="${x(p[1])-262}" y="${y(p[2])-20}" width="250" height="112"><div class="cu-tip"><span class="cu-tn">SUZ4E21 · Rodotrem 2017</span><b>R$ 4,10<span> por km</span></b><span class="cu-tc"><span class="pill d">+16%</span> sobre a média de 9 anos</span><span class="mut">Média de rodotrens de 9 anos R$ 3,52</span></div></foreignObject>`;}
  return `<div class="cu-sp"><div class="cu-sph"><b>${o.t}</b><span class="mut">${o.sub}</span></div><svg class="chart cu-sc" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${g}</svg></div>`;
}
const CAV={t:'Cavalos',sub:'254 ativos',n:250,seed:7,min:2.0,max:4.6,ticks:[2,2.5,3,3.5,4,4.5],curve:a=>2.35+a*0.11,out:[['RDN4A10',9,4.22,1,1],['RNT1B77',8.6,4.10,1,1],['FPR9A14',5,3.52,1,1],['EXP1F47',4.4,3.40,0,1]]};
const ROD={t:'Rodotrens e carretas',sub:'414 ativos',n:410,seed:19,min:2.0,max:4.6,ticks:[2,2.5,3,3.5,4,4.5],curve:a=>2.45+a*0.119,out:[['RVD4A21',9.4,4.41,1,1],['RVD7C02',8.8,4.30,0,1],['SUZ4E21',9,4.10,1,0],['TCR3A55',8.2,3.98,0,0]]};
function pageB(s,dev){const ph=dev==='phone';
  const lg=`<div class="lgd"><span><i class="cu-k"></i>Ativo</span><span><i class="cu-k hot"></i>20% ou mais acima da média da idade</span><span><i class="lnk n2"></i>Média do mesmo tipo e idade</span></div>`;
  const sc=card('Custo de manutenção por km, pela idade',lg+`<div class="cu-sps">${scatterPanel(CAV,ph)}${scatterPanel({...ROD,tip:s==='tip'&&!ph},ph)}</div>`,{right:`<span class="cgi" title="Como ler">${I('info','s14')}</span>`});
  const out=[['RVD4A21','Rodotrem 2016 · Rota Verde',4.41,25],['RDN4A10','Cavalo 2017 · Rodo Norte',4.22,26],['FPR9A14','Cavalo 2021 · Frota própria',3.52,25],['RNT1B77','Cavalo 2018 · Rodo Norte',4.10,22],['RVD7C02','Rodotrem 2017 · Rota Verde',4.30,22]].sort((a,b)=>b[3]-a[3]);
  const mx=Math.max(...out.map(r=>r[3]));
  const list=card('Ativos acima do grupo',`<div class="dsrks">${out.map(r=>`<div class="dsrk" role="link" title="Abre a Ficha do ${r[0]}"><div class="dsrt"><b><span class="dspl">${r[0]}</span><span class="dsw">${BRL(r[2])} por km</span></b><span class="mut">${r[1]}</span></div><div class="dsrb"><span class="dsbt"><i style="width:${(r[3]/mx*100).toFixed(1)}%"></i></span><span class="dsbv">${r[3]}% acima</span></div>${I('caret-right','s14')}</div>`).join('')}</div>${footLink('Ver os 41 ativos acima do grupo')}`,{sub:'Contra a média do mesmo tipo e idade'});
  return pageShell(s,dev,topNums(ph)+pageIns+sc+list+RATEIO+(ph?'':related()));}

/* ---------- full list: Custo por ativo ---------- */
const LIST=[['RVD4A21','Rodotrem 2016','Água Clara','Rota Verde',58200,256.6,4.41,25],['RDN4A10','Cavalo 2017','Selvíria','Rodo Norte',96400,406.8,4.22,26],['RVD7C02','Rodotrem 2017','Água Clara','Rota Verde',61800,265.7,4.30,22],['SUZ4E21','Rodotrem 2017','Água Clara','Rota Verde',62300,255.4,4.10,16],['RNT1B77','Cavalo 2018','Selvíria','Rodo Norte',102100,418.6,4.10,22],['RVD2E48','Rodotrem 2016','Água Clara','Rota Verde',57400,230.7,4.02,14],['TCR3A55','Rodotrem 2018','Três Lagoas','TransCerrado',64900,258.3,3.98,13],['TLS6B16','Cavalo 2017','Três Lagoas','TransLeste',110300,423.6,3.84,14],['FPR9A14','Cavalo 2021','Três Lagoas','Frota própria',121500,427.7,3.52,25],['EXP1F47','Cavalo 2022','Ribas do Rio Pardo','Expresso Pantanal',118200,401.9,3.40,21],['RVD1B09','Cavalo 2016','Água Clara','Rota Verde',99800,338.3,3.39,1],['TRB3C18','Rodotrem 2019','Ribas do Rio Pardo','Trans Ribas',66100,221.4,3.35,4]];
function listPage(s,dev){
  const ph=dev==='phone',rv=s==='rv',acima=s==='acima';
  const m=`<i class="hubon" hidden data-e="Custo · ${PAGE_T}" data-t="Custo por ativo"></i>`;
  const chips=rv?[['12 meses até hoje',1],['Própria e parceiros'],['Todas as unidades'],['Rota Verde',1]]:FB_12;
  const fb=ph?pctx(chips):fbar(chips);
  if(s==='loading')return m+(ph?skP():`<div class="ws">${fbar(FB_12)}<div class="isl p">${sk(240,40)}<div style="height:14px"></div>${sk(520,32,99)}<div style="height:18px"></div>${[0,1,2,3,4,5,6,7].map(()=>sk('100%',30,8)+'<div style="height:12px"></div>').join('')}</div></div>`);
  if(s==='perm'||s==='erro')return m+(ph?`<div class="ph">${fb}${s==='perm'?EMPTY_PERM():EMPTY_ERR()}</div>`:`<div class="ws">${fb}${s==='perm'?EMPTY_PERM():EMPTY_ERR()}</div>`);
  let rows=LIST.slice();if(rv)rows=rows.filter(r=>r[3]==='Rota Verde');if(acima)rows=rows.filter(r=>r[7]>=20);
  const mx=Math.max(...rows.map(r=>r[6]));
  const big=rv?`<div class="dsbig"><div class="dsn"><b>R$ 7,9 mi</b><span>de custo de manutenção</span></div><p class="dssub">74 ativos da Rota Verde · R$ 3,84 por km · <span class="tnd">19% acima do esperado</span></p></div>`
    :`<div class="dsbig"><div class="dsn"><b>R$ 52,3 mi</b><span>de custo de manutenção</span></div><p class="dssub">668 ativos · R$ 3,13 por km</p></div>`;
  const ch=(rv?[['Todos',0,'74 ativos'],['Acima do grupo',0,'14 ativos'],['Dentro do grupo',0,'57 ativos'],['Abaixo do grupo',0,'3 ativos']]:[['Todos',0,'668 ativos'],['Acima do grupo',0,'41 ativos'],['Dentro do grupo',0,'603 ativos'],['Abaixo do grupo',0,'24 ativos']]).map((c,i)=>`<span class="dsq ${(acima?i===1:i===0)?'on':''}" role="button">${c[0]}${i?`<span class="dsh">${c[2]}</span>`:''}</span>`).join('');
  const more=`<div class="dsld" role="status"><span class="dots-ld"><i></i><i></i><i></i></span>Carregando mais ativos</div>`;
  const tone=d=>d>=20?'d':'';
  const exp=`<span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span>`;
  if(ph){
    const cards=rows.map(r=>`<div class="cu-lc" role="link"><div class="cu-lct"><b>${r[0]}</b><span class="mut">${r[1]} · ${r[2]}${rv?'':` · ${r[3]}`}</span></div><div class="cu-lcv"><b>${BRL(r[6])} por km</b><span class="cu-d ${tone(r[7])}">${r[7]<=5?'na média':r[7]+'% acima'}</span></div><span class="pdbar"><i style="width:${(r[6]/mx*100).toFixed(1)}%"></i></span><span class="mut cu-lcs">R$ ${r[5].toFixed(1).replace('.',',')} mil em ${NUM(r[4])} km</span></div>`).join('');
    return m+`<div class="ph">${fb}<div class="isl p pdcard">${big}<div class="pdchips"><div class="dscs">${ch}</div></div>${cards}${more}</div></div>`;
  }
  const th=`<thead><tr><th>Ativo</th><th>Unidade</th>${rv?'':'<th>Transportadora</th>'}<th class="r">Km</th><th class="r">Custo</th><th class="r srt on" title="O maior primeiro">Custo por km${I('arrow-down','s12')}</th><th class="r">Contra o grupo</th><th class="r flcar"></th></tr></thead>`;
  const tb=rows.map(r=>`<tr class="clk" title="Abre a Ficha do ${r[0]}"><td><span class="pdpl">${r[0]}</span> <span class="mut">${r[1]}</span></td><td class="mut">${r[2]}</td>${rv?'':`<td class="mut">${r[3]}</td>`}<td class="r num">${NUM(r[4])}</td><td class="r num">R$ ${r[5].toFixed(1).replace('.',',')} mil</td><td class="r"><span class="pddc"><span class="pdbar"><i style="width:${(r[6]/mx*100).toFixed(1)}%"></i></span><span class="pddur">${BRL(r[6])}</span></span></td><td class="r"><span class="cu-d ${tone(r[7])}">${r[7]<=5?'na média':r[7]+'% acima'}</span></td><td class="r flcar">${I('caret-right','s14')}</td></tr>`).join('');
  return m+`<div class="ws">${fb}<div class="isl p pdcard"><div class="pdhd">${big}${exp}</div><div class="pdchips"><div class="dscs">${ch}</div></div><table class="tbl fltbl pdtbl cu-tbl">${th}<tbody>${tb}</tbody></table>${more}</div>${RATEIO}</div>`;
}

FX.bind({cures:(s,d)=>resumo(s||'ok',d),cupa:(s,d)=>pageA(s||'ok',d),cupb:(s,d)=>pageB(s||'ok',d),culi:(s,d)=>listPage(s||'ok',d)});

/* ---------- shell decoration, theme, fit (as in Ativos) ---------- */
function decorate(){
  document.querySelectorAll('fx-app.hub').forEach(a=>{
    const side=a.querySelector('.fx-side');if(side&&!side.classList.contains('hubside'))side.outerHTML=hubSide();
    const r=a.querySelector('.fx-right');if(r&&!r.querySelector('.gbtn'))r.insertAdjacentHTML('afterbegin',`<span class="gbtn" title="Guia da tela">${I('question','s16')}</span><span class="fx-vdiv"></span>`);
    const oi=a.querySelector('.fx-orgi');if(oi&&oi.textContent!=='SZ'){oi.textContent='SZ';const on=a.querySelector('.fx-orgn');if(on)on.textContent='Suzano';}
    const h=a.querySelector('.hubon');if(h){const tt=a.querySelector('.fx-tt');if(tt&&tt.textContent!==h.dataset.t){tt.textContent=h.dataset.t;tt.title=h.dataset.t;}const eb=a.querySelector('.fx-eb');if(eb&&eb.textContent!==h.dataset.e)eb.textContent=h.dataset.e;}
  });
}
document.addEventListener('DOMContentLoaded',()=>{
  decorate();
  document.querySelectorAll('.states button').forEach(b=>b.addEventListener('click',()=>setTimeout(decorate,0)));
  document.querySelectorAll('.themebar').forEach(t=>t.querySelectorAll('button').forEach(b=>b.onclick=()=>{t.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));t.closest('section').querySelectorAll('.fx-device').forEach(d=>d.classList.toggle('dark',b.dataset.t==='dark'));}));
  const th=new URLSearchParams(location.search).get('theme');if(th==='dark')document.querySelectorAll('.fx-device').forEach(d=>d.classList.add('dark'));
  function fit(){document.querySelectorAll('.devices .fx-device').forEach(d=>{d.style.zoom='';const box=d.closest('.devices');if(!box)return;const avail=box.clientWidth,w=d.offsetWidth;if(w>avail&&avail>0)d.style.zoom=(avail/w).toFixed(4);});}
  fit();addEventListener('resize',fit);
});
setTimeout(decorate,50);
let busy=false;new MutationObserver(()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{decorate();busy=false;});}).observe(document.documentElement,{childList:true,subtree:true});
})();
