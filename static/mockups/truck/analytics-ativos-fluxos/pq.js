/* "Por quê?" from an attention card, and the effect of a decision: the approved frames, numbers of the Truck demo company */
(function(){
const ICONS=new URL('../analytics-shared/icons/',document.currentScript.src).href;
const I=(n,c='s16')=>`<span class="ic ${c}" style="--i:url(${ICONS}${n}.svg)"></span>`;
const sk=(w,h,r)=>`<span class="skl" style="width:${typeof w==='number'?w+'px':w};height:${h}px;${r?`border-radius:${r}px`:''}"></span>`;
const MK=`<i class="hubon" hidden data-k="ativos" data-p="resumo" data-e="Analytics" data-t="Ativos"></i>`;
const lk=(t,ic,cls='')=>`<span class="lk ${cls}">${ic?I(ic,'s14'):''}${t}${I('caret-right','s12')}</span>`;
const fc=t=>`<span class="fc"><span class="fcl">${t}${I('caret-down','s12')}</span></span>`;
const FB=(per='Últimos 30 dias',upd='Atualizado às 14:32')=>`<div class="fbar"><div class="chips">${fc(per)}${fc('Própria e parceiros')}${fc('Todas as unidades')}${fc('Todos os tipos')}</div><div class="fr"><span class="upd">${I('clock','s14')}${upd}</span></div></div>`;
const PCH=(per='Últimos 30 dias')=>`<div class="pq-pchips">${fc(per)}${fc('Própria e parceiros')}${fc('Todas as unidades')}</div>`;
const ws=(x,cls='')=>`<div class="ws ${cls}">${x}</div>`;
const crumb=parts=>`<div class="qcr pathcr">${parts.slice(0,-1).map(p=>`<span class="cb">${p}</span>`).join(I('caret-right','s12'))}</div>`;
const h1=(t,ph)=>`<h1 class="flh1 ${ph?'ph':''}">${t}</h1>`;
const isl=(x,cls='')=>`<div class="isl p ${cls}">${x}</div>`;
const phw=(x)=>`<div class="ph pq-p">${x}</div>`;

/* ---------- the summary as the entry: hero and Precisa de atenção of the demo company ---------- */
const hero=(o={})=>`<div class="pq-hero ${o.hov?'pq-hov':''}"><div class="pq-hcl"><span class="mcn">Disponibilidade de todos os ativos</span><div class="mcv"><span class="mvn"><b>92,6</b><span class="u">%</span></span><span class="trd d">${I('trend-down','s14')}<b>0,4 p.p.</b><span class="trv">vs 2025</span></span></div><span class="mcj d"><span class="sx d">${I('warning-octagon','s14')}<span><b>1,4 p.p.</b> abaixo da meta geral de 94%</span></span></span>${o.opt?`<span class="pq-hentry">${lk('Ver por quê')}<span class="pq-opt">Opcional, depois</span></span>`:''}</div>
  <div class="hxr"><span class="mcn">Agora</span><b class="hxv">3 parados de 22</b><div class="hxb"><i class="s0" style="width:33.3%"></i><i class="s1 ac" style="width:66.7%"></i></div><div class="hxl"><span><i class="s0"></i><b>1</b> em corretiva</span><span><i class="s1 ac"></i><b>2</b> esperando peça</span></div></div></div>`;
const CARDS={
  jb:{i:'handshake',t:'Agregado João Batista em 50%, abaixo do contrato de 90%',n:'−1,8',u:'p.p.',s:'da disponibilidade em 30 dias',age:'há 9 dias'},
  rs:{i:'package',t:'Transportadora Rota Sul: cavalo esperando turbina há 7 dias',n:'−0,3',u:'p.p.',s:'da disponibilidade em 30 dias',x:'<b>R$ 24 mil</b> de custo da espera em 30 dias',xCost:1,age:'há 8 dias'},
  ren:{i:'calendar-blank',t:'4 cavalos acima da idade de renovação de 8 anos',n:'−0,2',u:'p.p.',s:'da disponibilidade em 30 dias',age:'há 2 meses'}};
const exc=(k,o={})=>ATTN(CARDS[k],{hl:o.src,whyhl:o.hov});
const att=(cards,o={})=>`<div class="pq-att"><h3>Precisa de atenção</h3><div class="you2">${cards}</div>${o.quiet!==false?`<div class="youl"><span class="lk ${o.hiq?'hi':''}">${o.quiet||'2 em andamento'}${I('caret-right','s12')}</span><span class="dot">·</span><span class="lk">Dentro da meta: km entre falhas dos cavalos e reserva${I('caret-right','s12')}</span></div>`:''}</div>`;
const resumoW=(o={})=>ws(`${o.fb||FB()}${hero(o)}${att(o.cards||exc('jb',{hov:o.hovjb,src:o.src})+exc('rs')+exc('ren'),o)}`);
const resumoP=(o={})=>phw(`${PCH()}${hero(o)}${att(o.cards||exc('jb',{ph:1,src:o.src})+exc('rs',{ph:1})+exc('ren',{ph:1}),{...o,quiet:o.quiet||'2 em andamento'})}`);

/* ---------- charts of each step ---------- */
/* 1 · when the partner's assets stopped: one 30-day strip per asset, most stopped first, up to 5 */
const ASSETS=[{p:'JBA1C23',stops:[[1,4],[9,13],[19,27,21,26]]},{p:'JBA2D45',stops:[[5,16,8,14]]}];
const daysOf=a=>a.stops.reduce((n,s)=>n+s[1]-s[0]+1,0);
const cellsOf=a=>[...Array(30)].map((_,i)=>{const s=a.stops.find(z=>i>=z[0]&&i<=z[1]);const w=s&&s[2]!=null&&i>=s[2]&&i<=s[3];return `<i class="${s?(w?'wt':'on'):''}"></i>`;}).join('');
const MAX_ROWS=5;
const strip=(ph,list=ASSETS)=>{const rows=[...list].sort((a,b)=>daysOf(b)-daysOf(a)),shown=rows.slice(0,MAX_ROWS),more=rows.length-shown.length;
  const dts=[[0,'17/11'],[7,'24/11'],[14,'01/12'],[21,'08/12'],[29,'16/12']].map(([i,t])=>`<span style="left:${((i+.5)/30*100).toFixed(1)}%">${t}</span>`).join('');
  return `<div class="pq-ms">${shown.map(a=>`<div class="pq-mr"><span class="pl"><b>${a.p}</b><span>${daysOf(a)} dias parado</span></span><div class="pq-cells">${cellsOf(a)}</div></div>`).join('')}${more>0?`<div class="pq-mr more"><span class="pl"></span>${lk(`e mais ${more} ativos`)}</div>`:''}<div class="pq-mr ax"><span class="pl"></span><div class="pq-dts">${dts}</div></div></div><div class="pq-skey"><span><i></i>Parado em manutenção</span><span><i class="wt"></i>Esperando peça</span><span><i class="r"></i>Rodando</span></div>`;};
/* 2 · why: days stopped by system, one scale from zero */
const sysBars=()=>{const rows=[['Arrefecimento',14,'14 dias','2 paradas',1,'JBA1C23'],['Suspensão',12,'12 dias','1 parada',0,'JBA2D45'],['Freio',4,'4 dias','1 parada',0,'JBA1C23']];const mx=25;
  return `<div class="pq-rb">${rows.map(r=>`<div class="pq-rr ${r[4]?'on':''}"><span class="pq-sl">${r[0]}<span class="mut">${r[5]}</span></span><span class="t"><i style="width:${(r[1]/mx*100).toFixed(1)}%"></i>${r[4]?`<span class="pill" style="left:calc(${(r[1]/mx*100).toFixed(1)}% + 10px)">${I('sparkle','s14')}Voltou 6 dias depois do conserto</span>`:''}</span><span class="v"><b>${r[2]}</b> <span>· ${r[3]}</span></span></div>`).join('')}<div class="pq-rax"><span></span><div><span>0</span><span>5 dias</span><span>10 dias</span><span>15 dias</span><span>20 dias</span><span>25 dias</span></div><span></span></div></div>`;};
/* 3 · the OS behind the stops; the stop cost is parts and labour over the days of the stop */
const COST_TIP='Peças e mão de obra das OS nos dias da parada';
const osRows=(rows,o={})=>{const rw=r=>r[6]?`<em class="pq-rw">${I('arrows-clockwise','s14')}${r[6]}</em>`:'';
  if(o.ph)return `<div class="pq-osp">${rows.map(r=>`<div><span class="l1"><b>${r[0]}</b><span>${r[4]} parado</span></span><span class="l2">${r[1]} · ${r[2]} · ${r[3]}${o.perm?'':` · <span title="${COST_TIP}">Custo de manutenção ${r[5]}</span>`}</span>${rw(r)}</div>`).join('')}${o.perm?`<span class="pq-lock">${I('lock-simple','s14')}Custo só com a permissão Ver custos</span>`:''}</div>`;
  const n=o.n;return `<div class="pq-os"><div class="pq-osr hd"><span>OS</span><span class="${n?'hide-n':''}">Entrada</span><span>O que foi feito</span><span class="r">Dias parado</span>${o.perm?'':`<span class="r" title="${COST_TIP}">Custo de manutenção</span>`}<span></span></div>${rows.map(r=>`<div class="pq-osr ${r[6]?'on':''}"><b>${r[0]}</b><span class="${n?'hide-n':''}">${r[1]}</span><span class="w"><span style="color:inherit;font-size:14px">${r[2]} · ${r[3]}</span>${rw(r)}</span><span class="r">${r[4]}</span>${o.perm?'':`<span class="r">${r[5]}</span>`}${n?'':lk('Abrir no Truck')}</div>`).join('')}${o.perm?`<div class="pq-osr" style="grid-template-columns:1fr"><span class="pq-lock">${I('lock-simple','s14')}Custo só com a permissão Ver custos</span></div>`:''}</div>`;};
const OS=[['OS 1.471','18/11','Freio','Troca de lona','4 dias','R$ 2.300'],['OS 1.482','26/11','Arrefecimento','Bomba d\'água revisada','5 dias','R$ 4.800'],['OS 1.497','06/12','Arrefecimento','Bomba d\'água trocada','9 dias','R$ 8.900','Retrabalho da OS 1.482']];
const osTable=(o={})=>osRows(OS,o);
/* Rota Sul · the wait for one part; no supplier forecast is recorded, so the bar has no forecast mark */
const waitBar=(ph)=>`<div class="pq-wait" style="padding-top:8px"><div class="pq-wtrk"><i class="a" style="width:12.5%"></i><i class="b" style="width:87.5%"></i></div><div class="pq-skey" style="margin-top:12px"><span><i class="r" style="background:hsl(var(--muted-foreground)/.35)"></i>Diagnóstico, 1 dia</span><span><i></i>Esperando a turbina, 7 dias</span></div></div>`;
/* over the renewal age · which assets, by age, and their days stopped */
const OLD=[['CVL3A11',11,4],['CVL2B07',10,3],['CVL5C19',9,2],['CVL1D02',9,0]];
const ageList=()=>`<div class="pq-rb pq-age">${OLD.map(r=>`<div class="pq-rr ${r[0]==='CVL3A11'?'on':''}"><span><b style="font-weight:600">${r[0]}</b> <span class="mut">· ${r[1]} anos</span></span><span class="t"><i style="width:${(r[2]/5*100).toFixed(1)}%"></i></span><span class="v"><b>${r[2]} dias parado</b></span></div>`).join('')}<div class="pq-rax"><span></span><div><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5 dias</span></div><span></span></div></div>`;
/* over the renewal age · days stopped per cavalo by system, above against within the age */
const ageSys=()=>{const rows=[['Suspensão',1.0,0.4],['Arrefecimento',0.6,0.6],['Freio',0.5,0.6],['Outros',0.2,0.3]],mx=1.2,f=v=>v.toFixed(1).replace('.',',');
  return `<div class="pq-pair">${rows.map((r,k)=>`<div class="pq-pr2 ${k===0?'on':''}"><span class="l">${r[0]}</span><div class="bs"><span class="b a"><i style="width:${(r[1]/mx*100).toFixed(1)}%"></i><b>${f(r[1])}</b></span><span class="b w"><i style="width:${(r[2]/mx*100).toFixed(1)}%"></i><b>${f(r[2])}</b></span></div></div>`).join('')}</div><div class="pq-skey"><span><i></i>Acima da idade, 4 cavalos</span><span><i class="r" style="background:hsl(var(--muted-foreground)/.35)"></i>Dentro da idade, 14 cavalos</span><span>Dias parados por cavalo em 30</span></div>`;};
const OS_OLD=[['OS 1.455','20/11','CVL3A11','Suspensão · Feixe de molas trocado','2 dias','R$ 5.400'],['OS 1.476','02/12','CVL3A11','Suspensão · Bucha do tirante','1 dia','R$ 1.100'],['OS 1.488','09/12','CVL2B07','Suspensão · Amortecedor trocado','1 dia','R$ 1.900']];
/* optional entry from the hero: from the goal to the result */
const bridge=(w=1080)=>{const rows=[['Meta geral',94,null,'94,0%','tot'],['João Batista',94,92.2,'−1,8','hot'],['Rota Sul',92.2,91.9,'−0,3','dn'],['Acima da idade',91.9,91.7,'−0,2','dn'],['Outros ativos',91.7,92.6,'+0,9','up'],['Todos os ativos',92.6,null,'92,6%','tot']];
  const L=150,R=w-70,mn=91,mx=94.5,x=v=>L+(R-L)*(v-mn)/(mx-mn),rh=30,H=rows.length*rh+24;let g='';
  [91,92,93,94].forEach(t=>g+=`<line class="pq-gr" x1="${x(t)}" x2="${x(t)}" y1="0" y2="${H-20}"/><text class="pq-ax" x="${x(t)}" y="${H-4}" text-anchor="middle">${t}%</text>`);
  rows.forEach((r,i)=>{const y=i*rh+4;const a=r[4]==='tot'?L:x(Math.min(r[1],r[2])),b=r[4]==='tot'?x(r[1]):x(Math.max(r[1],r[2]));
    g+=`<text class="pq-lbl ${r[4]==='hot'?'':'mu'}" x="0" y="${y+16}">${r[0]}</text><rect class="pq-bar ${r[4]}" x="${a}" y="${y+3}" width="${Math.max(2,b-a)}" height="18" rx="4"/>${r[4]==='tot'?`<path class="pq-brk" d="M${L+6} ${y+2} l4 6 l-4 6 l4 6"/>`:''}<text class="pq-val" x="${b+8}" y="${y+16}">${r[3]}</text>`;
    if(i<rows.length-1){const nx=r[4]==='tot'?r[1]:r[2];g+=`<line class="pq-con" x1="${x(nx)}" x2="${x(nx)}" y1="${y+21}" y2="${y+rh+3}"/>`;}});
  return `<svg class="pq-chart" viewBox="0 0 ${w} ${H}">${g}</svg>`;};

/* ---------- the chain from the João Batista card ---------- */
const STEPS=[
  {q:'Quando os ativos dele pararam?',a:'Os 2 ativos do agregado João Batista pararam <b>30 dos 60 dias</b>',short:'30 dos 60 dias, o JBA1C23 em 18',sub:'O contrato de 90% aceita 3 dias parados em 30, por ativo',ch:ph=>strip(ph),next:'Por que pararam?',link:'JBA1C23 na Ficha do ativo'},
  {q:'Por que pararam?',a:'O arrefecimento parou o JBA1C23 <b>2 vezes, 14 dias</b>',short:'Arrefecimento do JBA1C23, 2 vezes',few:'Só 4 paradas até agora',ch:()=>sysBars(),next:'Quais OS?',link:'Arrefecimento na Confiabilidade'},
  {q:'Quais OS?',a:'A OS 1.497 refez a bomba d\'água da OS 1.482, <b>6 dias depois do conserto</b>',short:'A OS 1.497 refez a OS 1.482',sub:'As duas na Oficina Ribas',ch:(ph,o)=>osTable({...o,ph}),end:1,os:'OS 1.497'}];
const REN=[
  {q:'Quais ativos passaram da idade?',a:'Os 4 cavalos pararam <b>2,3 dias</b> cada em 30, contra 1,9 dos cavalos dentro da idade',short:'4 cavalos, 2,3 dias parados cada',sub:'A renovação do cavalo é aos 8 anos',ch:()=>ageList(),next:'Por que param?',link:'CVL3A11 na Ficha do ativo'},
  {q:'Por que param?',a:'A suspensão faz a diferença: <b>1,0 dia</b> parado por cavalo acima da idade, contra 0,4 dentro',short:'Suspensão, 1,0 dia contra 0,4',few:'Só 6 paradas até agora',ch:()=>ageSys(),next:'Quais OS?',link:'Suspensão na Confiabilidade'},
  {q:'Quais OS?',a:'Duas das 3 OS de suspensão foram no <b>CVL3A11</b>, o cavalo de 11 anos',short:'2 das 3 no CVL3A11',sub:'Todas na oficina própria',ch:(ph,o)=>osRows(OS_OLD,{...o,ph}),end:1,os:'OS 1.476'}];
const HSTEP={q:'Quem pesa nos 1,4 p.p.?',a:'O agregado João Batista explica <b>1,8 p.p.</b>, mais que a distância inteira',short:'João Batista, 1,8 p.p.',sub:'Os outros ativos somam 0,9 p.p. acima da meta',ch:(ph)=>bridge(ph?360:1080),next:'Quando os ativos dele pararam?',alt:'E a Transportadora Rota Sul?'};
const RSTEP={q:'Qual peça e desde quando?',a:'A turbina do RTS2B40, pedida em 09/12, espera há <b>7 dias</b>',short:'Turbina, esperando há 7 dias',sub:'Fornecedor no cadastro da peça: Turbo Diesel Sul',ch:ph=>waitBar(ph),next:'Quais OS?',link:'Turbina no Estoque'};

const nextRow=(s,ph)=>`<div class="pq-next">${ph?'':'<span class="lbl">Próxima pergunta</span>'}<span class="pq-qb main">${s.next}${I('arrow-right','s14')}</span>${s.alt?`<span class="pq-qb alt">${s.alt}${ph?I('arrow-right','s14'):''}</span>`:''}${s.link?`<span class="pq-alt">${lk(s.link)}</span>`:''}</div>`;
const endRow=(o,ph,s={})=>o.ja?`<div class="pq-end"><span class="pq-own"><span class="ib">${I('flag','s14')}</span><span><b>Carla Mendes já cuida disto</b> <span class="mut">desde 16/12, prazo 20/12</span></span></span><span class="sp"></span>${lk('Ver a ação')}</div>`:`<div class="pq-end"><span class="btn">${I('flag','s14')}Vamos agir</span><span class="btn grey">${I('arrow-square-out','s14')}Abrir a ${s.os||'OS 1.497'} no Truck</span><span class="sp"></span>${ph?'':`<span class="pq-copy">${I('link-simple','s14')}Copiar link da investigação</span>`}</div>`;
const stepBody=(s,o={},ph)=>{
  if(o.loading) return `<div class="pq-q">${s.q}</div>${sk('70%',24)}${sk('40%',14)}${sk('100%',150,12)}`;
  if(o.erro) return `<div class="pq-q">${s.q}</div><div class="pq-err"><span class="t">${I('cloud-x','s18')}Não deu para responder agora</span><p>As respostas de cima continuam valendo</p><span class="btn grey sm">${I('arrows-clockwise','s14')}Tentar de novo</span></div>`;
  if(o.semos) return `<div class="pq-q">${s.q}</div><p class="pq-ans">A parada de 06/12 <b>não tem OS</b> no Truck</p><p class="pq-sub">O motorista registrou a parada pelo checklist e ninguém abriu OS</p><div class="pq-empty"><span class="btn grey sm">${I('arrow-square-out','s14')}Abrir o JBA1C23 no Truck</span></div>`;
  return `<div class="pq-q">${s.q}</div><p class="pq-ans">${s.a}</p>${s.sub||s.few?`<p class="pq-sub">${s.few?`<span class="pq-few" title="O número pode mudar com mais ${/falha/.test(s.few)?'falhas':'paradas'}">${I('warning','s12')}${s.few}</span>`:''}${s.sub||''}</p>`:''}<div>${s.ch(ph,o)}</div>${s.end?endRow(o,ph,s):nextRow(s,ph)}`;};

/* the investigation page, answered questions collapsed above, the current one open */
const doneRow=(s,i)=>`<div class="pq-done"><span class="pq-n">${I('check','s12')}</span><span class="pq-dq"><span>${s.q}</span><b>${s.short}</b></span><span class="pq-ag">Ver de novo${I('caret-down','s12')}</span></div>`;
const chainOf=st=>st==='hero'?[HSTEP]:st==='rs'?[RSTEP]:st==='r1'?[REN[0]]:st==='r2'?REN.slice(0,2):st==='r3'?REN:st==='s1'?[STEPS[0]]:st==='s2'?STEPS.slice(0,2):STEPS;
const PQA_FROM={hero:['Ativos','Disponibilidade 1,4 p.p. abaixo da meta'],rs:['Ativos','Transportadora Rota Sul: cavalo esperando turbina'],ren:['Ativos','Cavalos acima da idade de renovação']};
const ORIG={jb:`<div class="pq-orig"><span class="ech">${I('handshake','s14')}</span><span>Do cartão em Precisa de atenção · <b>tira 1,8 p.p.</b> da disponibilidade em 30 dias</span></div>`,
  rs:`<div class="pq-orig"><span class="ech">${I('package','s14')}</span><span>Do cartão em Precisa de atenção · <b>tira 0,3 p.p.</b> da disponibilidade em 30 dias</span></div>`,
  ren:`<div class="pq-orig"><span class="ech">${I('calendar-blank','s14')}</span><span>Do cartão em Precisa de atenção · <b>tiram 0,2 p.p.</b> da disponibilidade em 30 dias</span></div>`,
  hero:`<div class="pq-orig"><span class="pq-opt">Opcional, depois</span><span>Do número grande do resumo</span></div>`};
const TITLES={hero:'Disponibilidade abaixo da meta',rs:'Transportadora Rota Sul: cavalo esperando turbina',ren:'Cavalos acima da idade de renovação',jb:'Agregado João Batista abaixo do contrato'};
const pqA=(st,dev)=>{const ph=dev==='phone';
  if(/^w(a|b|bperm)$/.test(st)) return wtPage(st,dev);
  if(st==='card') return MK+(ph?resumoP({}):resumoW({hovjb:1}));
  const flags={loading:st==='loading',erro:st==='erro',semos:st==='semos',perm:st==='perm',ja:st==='ja',n:dev==='web'&&false};
  const base=['loading','erro','perm','ja','semos'].includes(st)?'s3':st;
  let ch=chainOf(base);if(st==='loading'||st==='erro')ch=STEPS.slice(0,2);if(st==='semos')ch=[STEPS[0],{...STEPS[2],q:'Quais OS da parada de 06/12?'}];
  const cur=ch[ch.length-1],done=ch.slice(0,-1);
  const kind=st==='hero'?'hero':st==='rs'?'rs':/^r\d$/.test(st)?'ren':'jb';
  const title=TITLES[kind],from=PQA_FROM[kind]||['Ativos',TITLES.jb],orig=ORIG[kind];
  const thread=done.length?`<div class="pq-thread">${done.map(doneRow).join('')}</div>`:'';
  const body=`${thread}${isl(`<div class="pq-cur">${stepBody(cur,flags,ph)}</div>`)}`;
  if(ph) return MK+phw(`<div class="flb">${I('caret-left','s16')}<span>Ativos</span></div>${h1(title,1)}${orig}${body}`);
  return MK+ws(`${FB()}${crumb(from)}${h1(title)}${orig}${body}`);};

/* ---------- waiting for parts: RKE7C31 of Transportadora Rota Sul, 4 parts requested on 13/12, two directions ---------- */
/* only data the system has: stock per depot, part requests and deliveries (usual lead time), the part's supplier, faltas, hour value of the type */
const HOUR='R$ 75';
const PARTS=[
  {k:'mang',n:'Mangueira do intercooler',q:'1 un',st:'d',s:'Sem fornecedor no cadastro da peça',s2:'O pedido de 13/12 ainda não foi comprado',a:'Cadastrar fornecedor',f:3,usual:null},
  {k:'turb',n:'Turbina',q:'1 un',st:'w',s:'Com a Turbo Diesel Sul desde 13/12',s2:'Costuma chegar em 3 dias, esta já está em 4',a:'Cobrar o fornecedor',f:1,usual:3},
  {k:'sens',n:'Sensor de pressão do óleo',q:'1 un',st:'p',s:'8 em estoque no Depósito Mucuri',s2:'Nenhum em Três Lagoas, onde o cavalo está',a:'Transferir',f:2,usual:2},
  {k:'junt',n:'Junta do coletor',q:'2 un',st:'ok',s:'Com a Auto Peças Ribas desde 16/12',s2:'Costuma chegar em 2 dias, está no dia 1',a:null,f:0,usual:2}];
const WT_CHIP={d:['warning-octagon','Sem compra'],w:['clock','1 dia além do costume'],p:['package','Em outro depósito'],ok:['check-circle','No prazo']};
const wtHead=(ph,q)=>{const t='Transportadora Rota Sul: cavalo esperando 4 peças';const orig=`<div class="pq-orig"><span class="ech">${I('package','s14')}</span><span>Do cartão em Precisa de atenção · <b>tira 0,3 p.p.</b> da disponibilidade em 30 dias</span></div>`;
  return ph?`<div class="flb">${I('caret-left','s16')}<span>Ativos</span></div>${h1(t,1)}${orig}`:`${FB()}${crumb(['Ativos',t])}${h1(t)}${orig}`;};
const wtEnd=(fill,ph)=>`<div class="pq-end"><span class="btn">${I('flag','s14')}Vamos agir</span><span class="btn grey">${I('arrow-square-out','s14')}Abrir o RKE7C31 no Truck</span><span class="sp"></span>${ph?'':`<span class="pq-copy">${I('link-simple','s14')}Copiar link da investigação</span>`}</div><p class="wt-fill">${I('flag','s14')}<span>Vamos agir já vem com: ${fill}</span></p>`;

/* A · what unblocks: each part, its real situation and the move */
const wtRowA=(p,ph)=>{const c=WT_CHIP[p.st];return `<div class="wt-pr ${p.st}"><div class="nm"><span class="ic-c ${p.st}">${I(c[0],'s14')}</span><span><b>${p.n}</b><span class="mut">${p.q} · ${c[1]}</span></span></div><div class="sit"><span>${p.s}</span><span class="mut">${p.s2}</span></div><div class="mv">${p.a?`<span class="wt-btn ${p.st==='d'?'main':''}">${p.a}</span>`:`<span class="mut">Nada a fazer</span>`}</div></div>`;};
const wtA=(ph,o={})=>`${wtHead(ph)}${isl(`<div class="pq-cur"><div class="pq-q">O que destrava o RKE7C31?</div><p class="pq-ans">A <b>mangueira do intercooler</b> é o que mais segura o cavalo</p><p class="pq-sub">Sem fornecedor no cadastro, o pedido não saiu</p>
  <div class="wt-list">${PARTS.map(p=>wtRowA(p,ph)).join('')}</div>
  <p class="wt-note">${I('info','s14')}<span>"Costuma chegar" é a mediana das entregas de cada peça em 12 meses</span></p>
  ${wtEnd('cadastrar o fornecedor da mangueira, cobrar a Turbo Diesel Sul e transferir o sensor do Mucuri',ph)}</div>`)}`;

/* B · what waiting costs: the stop timeline with the custo da espera per day, against the usual wait, and the faltas of each part */
const DAYS=[['12/12','Diagnóstico','dg'],['13/12','R$ 1.800','w'],['14/12','R$ 3.600','w'],['15/12','R$ 5.400','w'],['16/12','R$ 7.200','w now']];
const wtLine=(ph,perm)=>`<div class="wt-tl"><div class="wt-days">${DAYS.map((d,i)=>`<div class="wt-d ${d[2]}"><span class="dt">${d[0]}</span><i></i><span class="v">${d[2]==='dg'?d[1]:perm?`${i} ${i===1?'dia':'dias'}`:d[1]}</span></div>${ph&&i===3?'<div class="wt-uph"><span>Espera usual destas peças: 3 dias</span></div>':''}`).join('')}<div class="wt-d proj"><span class="dt">17/12</span><i></i><span class="v">${perm?'':'+ R$ 1.800 por dia'}</span></div></div>${ph?'':'<span class="wt-usual" style="left:66.6%"><span>Espera usual destas peças: 3 dias</span></span>'}</div><div class="pq-skey"><span><i class="r" style="background:hsl(var(--muted-foreground)/.35)"></i>Diagnóstico</span><span><i></i>Esperando peça${perm?'':', custo da espera acumulado'}</span><span><i class="wt"></i>Daqui para frente</span></div>`;
const wtRowB=(p)=>`<div class="wt-fr"><span class="n"><b>${p.n}</b></span><span class="c"><span class="bars">${[0,1,2,3].map(i=>`<i class="${i<p.f?'on':''}"></i>`).join('')}</span><b>${p.f===0?'Nunca faltou':p.f===1?'Faltou 1 vez':`Faltou ${p.f} vezes`}</b></span><span class="a">${p.f>=2?`<span class="wt-btn">Ajustar o mínimo</span>`:''}${p.f>=1?lk('Ver nas Faltas'):''}</span></div>`;
const wtB=(ph,o={})=>`${wtHead(ph)}${isl(`<div class="pq-cur"><div class="pq-q">Quanto custa esperar?</div>${o.perm?`<p class="pq-ans">O RKE7C31 espera há <b>4 dias</b>, 1 a mais que o usual destas peças</p><p class="pq-sub pq-lock">${I('lock-simple','s14')}Custo da espera só com a permissão Ver custos</p>`:`<p class="pq-ans">A espera do RKE7C31 já custa <b>R$ 7.200</b> em 4 dias</p><p class="pq-sub" title="Horas paradas vezes o valor da hora do cavalo, ${HOUR}">Custo da espera: R$ 1.800 por dia parado</p>`}
  ${wtLine(ph,o.perm)}
  <div class="wt-sec"><div class="wt-h"><b>Quantas vezes cada peça faltou em 90 dias</b><span class="mut">Em Três Lagoas</span></div>${PARTS.slice().sort((a,b)=>b.f-a.f).map(wtRowB).join('')}</div>
  <p class="wt-note">${I('info','s14')}<span>Previsão de chegada do fornecedor ainda não é registrada</span></p>
  ${wtEnd('ajustar o mínimo da mangueira e do sensor em Três Lagoas',ph)}</div>`)}`;
const wtPage=(st,dev)=>{const ph=dev==='phone';const b=st==='wa'?wtA(ph):wtB(ph,{perm:st==='wbperm'});return MK+(ph?phw(b):ws(b));};

/* ---------- decision and effect: Rota Sul, decided on 16/12 from its attention card ---------- */
const VI={ok:'check-circle',sem:'minus-circle',pior:'warning-octagon',cedo:'hourglass-medium',soz:'arrows-clockwise'};
const RS={
  cedo:{tone:'p',t:'Ainda é cedo para saber',f:['Disponibilidade de <b>91,2%</b> para <b>92,9%</b> até agora','Dia 6 de 30'],v:'faltam 24 dias',a:'O resultado sai em 15/01',pct:20},
  ok:{tone:'ok',t:'Transportadora Rota Sul melhorou depois da ação',f:['Disponibilidade de <b>91,2%</b> para <b>94,0%</b> em 30 dias','De 92,8% para 93,0% no mesmo período de 2025'],v:'+2,6 p.p. contra 2025',a:'Ver o efeito'},
  sem:{tone:'mu',t:'Sem efeito claro na Transportadora Rota Sul',f:['Disponibilidade de <b>91,2%</b> para <b>91,9%</b> em 30 dias','De 92,8% para 93,4% no mesmo período de 2025'],v:'+0,1 p.p. contra 2025',a:'Ver o efeito'},
  pior:{tone:'d',t:'Transportadora Rota Sul piorou depois da ação',f:['Disponibilidade de <b>91,2%</b> para <b>89,6%</b> em 30 dias','De 92,8% para 93,0% no mesmo período de 2025'],v:'−1,8 p.p. contra 2025',a:'Rever a ação'},
  soz:{tone:'mu',t:'Transportadora Rota Sul voltou ao contrato antes da ação',f:['A turbina chegou em 17/12, antes da cobrança','Carla Mendes ainda não marcou a ação como feita'],v:'91,2% para 94,0%',btns:1}};
const VT={p:'cedo',ok:'ok',mu:'sem',d:'pior'};
const ACT='Cobrar a turbina da Rota Sul e pedir um cavalo reserva';
const meta=(who='Carla Mendes',since='16/12')=>`${ACT} · ${who} · desde ${since}`;
const ins=(o)=>`<div class="ins3 ${o.tone} ${o.cls||''}"><span class="ich">${I(o.i,'s18')}</span><div class="ibd"><b class="itl">${o.t}</b><div class="ifa">${o.f.map(x=>`<span>${x}</span>`).join('<i>·</i>')}</div>${o.m?`<span class="ime" title="${o.m}">${o.m}</span>`:''}</div><div class="irt">${o.v?`<b class="iv">${o.v}</b>`:''}${o.btns?`<span class="pq-bts"><span class="btn grey sm">Foi feita</span><span class="btn grey sm">Não precisou</span></span>`:o.a?lk(o.a):''}</div></div>`;
const rsIns=(k,o={})=>{const r=RS[k];return ins({tone:r.tone,i:VI[k],t:r.t,f:o.perm?r.f:r.f,v:r.v,a:r.a,btns:r.btns,m:o.m===false?'':meta(),cls:o.cls});};
/* the whole list of decisions under way, 15/01 */
const LIST=[
  {g:'res',k:'ok',tone:'ok',t:'Transportadora Rota Sul melhorou depois da ação',f:['Disponibilidade de <b>91,2%</b> para <b>94,0%</b> em 30 dias','De 92,8% para 93,0% em 2025'],v:'+2,6 p.p. contra 2025',a:'Ver o efeito',m:meta(),ind:'Transportadora Rota Sul: disponibilidade',b:[91.2,94.0],ref:[93,'contrato 93%'],sc:[88,96],fmt:v=>v.toFixed(1).replace('.',',')+'%',vt:'Melhorou',vs:'+2,6 p.p. contra 2025'},
  {g:'res',k:'soz',tone:'mu',t:'Agregado João Batista voltou ao contrato antes da ação',f:['Disponibilidade de <b>50%</b> para <b>97%</b> em 30 dias','Paulo Souza ainda não marcou a ação como feita'],btns:1,m:'Rever o contrato do agregado João Batista · Paulo Souza · desde 16/12',ind:'Agregado João Batista: disponibilidade',b:[50,97],ref:[90,'contrato 90%'],sc:[40,100],fmt:v=>v+'%',vt:'Voltou antes da ação',vs:'Falta saber se a ação foi feita'},
  {g:'res',k:'sem',tone:'mu',t:'Sem efeito claro no km entre falhas',f:['De <b>900 km</b> para <b>1.100 km</b> em 60 dias','De 1.000 km para 1.150 km em 2025'],few:'Só 9 falhas até agora',v:'+7% contra 2025',a:'Ver o efeito',m:'Preventiva de arrefecimento a cada 15 mil km · Carla Mendes · desde 02/11',ind:'Km entre falhas',b:[900,1100],ref:null,sc:[0,1500],fmt:v=>v.toLocaleString('pt-BR')+' km',vt:'Sem efeito claro',vs:'+7% contra 2025'},
  {g:'res',k:'pior',tone:'d',t:'Os trucks pararam mais por freio',f:['De <b>6</b> para <b>11 dias</b> parados em 30 dias','7 dias nos dois períodos de 2025'],v:'5 dias a mais contra 2025',a:'Rever a ação',m:'Levar o freio dos trucks para a Oficina Ribas · Carla Mendes · desde 01/12',ind:'Dias parados por freio, trucks',b:[6,11],ref:null,sc:[0,14],fmt:v=>v+' dias',vt:'Piorou',vs:'5 dias a mais contra 2025'},
  {g:'med',k:'cedo',tone:'p',t:'Ainda é cedo para saber',f:['Paradas por ativo de <b>1,4</b> para <b>1,1</b> até agora','Dia 30 de 90'],v:'faltam 60 dias',a:'O resultado sai em 16/03',m:'Renovar 4 cavalos acima da idade · Paulo Souza · desde 16/12',ind:'Paradas corretivas por ativo',b:[1.4,1.1],ref:null,sc:[0,2],fmt:v=>v.toFixed(1).replace('.',','),vt:'Ainda é cedo',vs:'O resultado sai em 16/03',cedo:1}];

/* the monthly chart of the Rota Sul with the decision on it: last 12 months, Fev/2026 to Jan/2027 */
const CATS=['Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez','Jan'];
const RS26=[93.4,93.0,93.6,94.1,94.4,94.0,93.8,93.5,93.1,92.4,91.0,94.0],RS25=[92.8,92.6,93.0,93.5,93.8,93.6,93.4,93.2,92.9,92.6,92.8,93.0];
const yoy=(o)=>{const W=o.w,H=o.h||240,ph=o.ph,pl=ph?34:38,pr=14,pt=16,pb=26,n=CATS.length,mn=o.mn||89,mx=96,ticks=o.ticks||[90,92,94,96];const x=i=>pl+(W-pl-pr)*i/(n-1),y=v=>pt+(H-pt-pb)*(1-(v-mn)/(mx-mn));let g='';
  ticks.forEach(t=>g+=`<line class="pq-gr" x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text class="pq-ax" x="${ph?pl-6:0}" y="${y(t)+4}" text-anchor="${ph?'end':'start'}">${t}%</text>`);
  CATS.forEach((c,i)=>{if(!ph||i%2===0||i===n-1)g+=`<text class="pq-ax" x="${x(i)}" y="${H-8}" text-anchor="${i===n-1?'end':'middle'}">${ph?c[0]:c}</text>`;});
  g+=`<line class="pq-ref" x1="${pl}" x2="${W}" y1="${y(93)}" y2="${y(93)}"/><text class="pq-refl" x="${ph?x(5):x(7)}" y="${y(93)+14}" text-anchor="start">Contrato 93%</text>`;
  const path=v=>v.map((z,i)=>`${i?'L':'M'}${x(i)} ${y(z)}`).join(' ');
  if(!o.no25)g+=`<path class="pq-ln b" d="${path(RS25)}"/>`;
  const S26=o.after?[...RS26.slice(0,11),o.after]:RS26;g+=`<path class="pq-ln a" d="${path(S26)}"/>`;
  const xd=x(10.5);
  if(o.ba&&!ph){const yb=y(91.2),ya=y(o.after||94),close=Math.abs((o.after||94)-91.2)<1.5;g+=`<line class="pq-ba" x1="${x(9.5)}" x2="${xd}" y1="${yb}" y2="${yb}"/><line class="pq-ba" x1="${xd}" x2="${x(11)}" y1="${ya}" y2="${ya}"/><text class="pq-bal" x="${x(9.5)-8}" y="${yb+4}" text-anchor="end">30 dias antes <tspan class="v">91,2%</tspan></text><text class="pq-bal" x="${close?x(9.5)-8:xd-8}" y="${close?yb+22:ya-8}" text-anchor="end">30 dias depois <tspan class="v">${o.afterL||'94,0%'}</tspan></text>`;}
  if(!o.nodec){const yy=o.decBottom&&!(o.after<92)?H-pb-16:pt+(o.decY||22);g+=`<line class="pq-dec" x1="${xd}" x2="${xd}" y1="${pt}" y2="${H-pb}"/><g class="pq-decg"><circle cx="${xd}" cy="${yy}" r="9"/><text x="${xd}" y="${yy+4}" text-anchor="middle">1</text></g>${ph?'':`<text class="pq-decl" x="${xd-14}" y="${yy+4}" text-anchor="end">Cobrar a turbina e pedir reserva</text>`}`;}
  g+=`<circle class="pq-dot" cx="${x(11)}" cy="${y(S26[11])}" r="4.5"/>`;
  return `<svg class="pq-chart" viewBox="0 0 ${W} ${H}">${g}</svg>`;};
const lgd=(no25)=>`<div class="pq-lgd"><span><i class="a"></i>Últimos 12 meses</span>${no25?'':'<span><i class="b"></i>12 meses antes</span>'}</div>`;
const chartCard=(o={})=>isl(`<div class="pq-ch"><h3>Transportadora Rota Sul: disponibilidade</h3>${o.ph?'':`<span class="pq-tbl-l">${I('rows','s14')}Ver como tabela</span>`}</div>${lgd(o.no25)}<div class="pq-cw">${yoy({w:o.ph?340:1100,h:o.ph?220:(o.h||260),ph:o.ph,ba:o.ba,after:o.after,afterL:o.afterL,no25:o.no25,decY:o.decY,decBottom:o.decBottom,mn:o.mn,ticks:o.ticks})}${o.pop||''}</div>`);

/* ---------- the card leaves when acted on, the effect is a before and after on one scale ---------- */
const dumb=(x,big)=>{const [a,b]=x.b,[mn,mx]=x.sc,p=v=>(20+(v-mn)/(mx-mn)*60).toFixed(1);const tone=x.cedo?'p':x.k==='ok'?'ok':x.k==='pior'?'d':'';const lo=Math.min(a,b);
  const lab=(v,cls)=>`<span class="lb ${cls} ${v===lo?'l':'r'}" style="left:${p(v)}%">${x.fmt(v)}</span>`;
  return `<div class="pq-db2 ${big?'big':''}">${x.ref?`<span class="rf" style="left:${p(x.ref[0])}%"><span>${x.ref[1]}</span></span>`:''}<span class="ln ${tone}" style="left:${Math.min(p(a),p(b))}%;width:${Math.abs(p(b)-p(a)).toFixed(1)}%"></span><span class="p0" style="left:${p(a)}%"></span><span class="p1 ${tone}" style="left:${p(b)}%"></span>${lab(a,'')}${lab(b,'b')}</div>`;};
const vsx=x=>{const t=x.cedo?'p':x.k==='ok'?'ok':x.k==='pior'?'d':'m';const ic=x.cedo?'hourglass-medium':x.k==='ok'?'check-circle':x.k==='pior'?'warning-octagon':x.k==='soz'?'arrows-clockwise':'minus-circle';return `<span class="sx ${t}">${I(ic,'s14')}${x.vt}</span>`;};
const tableB=(ph,o={})=>{if(o.vazio) return isl(`<div class="pq-empty" style="padding:40px 0;align-items:center;text-align:center;width:100%"><span style="display:grid;place-items:center;width:56px;height:56px;border-radius:99px;background:hsl(var(--muted))">${I('flag','s24')}</span><b style="font-size:16px">Nenhuma ação em andamento</b><span class="mut" style="font-size:13.5px">Quem marca Vamos agir num cartão de Precisa de atenção acompanha o efeito aqui</span></div>`,'tall');
  const row=x=>{const [act,who]=x.m.split(' · ');return `<div class="pq-tr"><div class="w"><b title="${act}">${act}</b><span>${who} · ${x.m.split(' · ')[2]}</span></div><div class="w"><span style="color:inherit;font-size:14px">${x.ind}</span>${x.few?`<span><span class="pq-few">${x.few}</span></span>`:''}</div>${dumb(x)}<div class="vd">${vsx(x)}<span>${x.vs}</span></div></div>`;};
  const res=LIST.filter(x=>x.g==='res'),med=LIST.filter(x=>x.g==='med');
  return isl(`<div class="pq-tab">${ph?'':'<div class="pq-tr hd"><span>Ação</span><span>O que mede</span><span>Antes e depois</span><span>Resultado</span></div>'}<div class="pq-tg">Com resultado · ${res.length}</div>${res.map(row).join('')}<div class="pq-tg">Medindo · ${med.length}</div>${med.map(row).join('')}</div>`);};
const resultsStrip=(ph,o={})=>`<div class="pq-res">${[['ok','check-circle','<b>Transportadora Rota Sul</b> de 91,2% para 94,0% depois da ação de Carla Mendes','+2,6 p.p. contra 2025']].map(r=>`<div class="pq-resr"><span class="ic s18 ${r[0]}" style="--i:url(${ICONS}${r[1]}.svg)"></span><span class="tx">${r[2]}</span><span class="mv">${r[3]}</span>${lk('Ver o efeito')}</div>`).join('')}</div>`;
const attB=(ph)=>`<div class="pq-att"><h3>Precisa de atenção</h3><div class="you2 two">${exc('jb',{ph})}${exc('ren',{ph})}</div>${resultsStrip(ph)}<div class="youl ${ph?'ph':''}"><span class="lk hi">1 em andamento${I('caret-right','s12')}</span>${ph?'':'<span class="dot">·</span>'}<span class="lk">Dentro da meta: km entre falhas dos cavalos e reserva${I('caret-right','s12')}</span></div></div>`;
const detB=(k,ph,o={})=>{const r=RS[k];
  const win=k==='cedo'?[{a:9.5,b:10.5,l:'30 dias antes',v:'91,2%'},{a:10.5,b:10.7,l:'',v:''}]:[{a:9.5,b:10.5,l:'30 dias antes',v:'91,2%'},{a:10.5,b:11,l:'30 dias depois',v:{ok:'94,0%',sem:'91,9%',pior:'89,6%',soz:'94,0%'}[k]||'94,0%',c:'aft'}];
  const x={...LIST[0],b:[91.2,{cedo:92.9,ok:94.0,sem:91.9,pior:89.6,soz:94.0}[k]],k:k==='soz'?'soz':k,cedo:k==='cedo'};
  const facts=`<div class="pq-facts"><div><span>Transportadora Rota Sul: disponibilidade</span>${dumb(x,1)}</div><div><span>No mesmo período de 2025</span><b>${o.no25?'—':k==='sem'?'+0,6 p.p.':'+0,2 p.p.'}</b><em>${o.no25?'A comparação aparece com 12 meses de dados':k==='sem'?'De 92,8% para 93,4%':'De 92,8% para 93,0%'}</em></div><div><span>Transportadora Rota Sul: custo da espera</span>${o.perm?`<b style="font-size:15px;font-weight:400" class="pq-lock">${I('lock-simple','s14')}Só com a permissão Ver custos</b>`:`<b>${k==='cedo'?'R$ 5 mil':k==='pior'?'R$ 31 mil':'R$ 2 mil'}</b><em>${k==='cedo'?'em 6 dias, eram R$ 24 mil em 30':'em 30 dias, eram R$ 24 mil'}</em>`}</div></div>`;
  const v=ins({tone:r.tone,i:VI[k],t:r.t,f:o.no25?[r.f[0],'<span class="pq-few">Sem 2025 para comparar</span>']:r.f,v:o.no25?(k==='ok'?'+2,8 p.p. antes e depois':r.v):r.v,a:k==='ok'||k==='sem'?'':r.a,btns:r.btns,m:meta(),cls:'big'});
  const c=k==='cedo'?'':chartCard({ph,ba:1,after:x.b[1],afterL:x.fmt(x.b[1]),no25:o.no25,decBottom:1});
  return ph?phw(`<div class="flb">${I('caret-left','s16')}<span>Em andamento</span></div>${h1('Rota Sul',1)}${v}${facts}${c}`):ws(`${FB(k==='cedo'?'Este mês':'Últimos 12 meses',k==='cedo'?'Atualizado em 22/12 às 09:10':'Atualizado às 09:10')}${crumb(['Ativos','Em andamento','Rota Sul'])}${h1('Rota Sul')}${v}${facts}${c}`);};
const efB=(st,dev)=>{const ph=dev==='phone';
  if(st==='loading') return MK+(ph?phw(`${sk('40%',22)}${sk('100%',90,16)}${sk('100%',90,16)}${sk('100%',90,16)}`):ws(`${FB('Últimos 30 dias','Atualizado às 09:10')}${sk(220,14)}${sk(200,24)}<div class="isl p">${[0,1,2,3,4].map(()=>`<div style="display:grid;grid-template-columns:1.25fr 1fr 260px 190px;gap:18px;padding:12px 0">${sk('80%',14)}${sk('70%',14)}${sk('100%',14)}${sk('60%',14)}</div>`).join('')}</div>`));
  if(st==='res') return MK+(ph?phw(`${PCH()}${hero()}${attB(1)}`):ws(`${FB('Últimos 30 dias','Atualizado às 09:10')}${hero()}${attB(0)}`));
  if(st==='anda'||st==='vazio'||st==='erro'){const body=st==='erro'?isl(`<div class="pq-err"><span class="t">${I('cloud-x','s18')}Não deu para carregar as ações agora</span><p>Tente de novo em instantes</p><span class="btn grey sm">${I('arrows-clockwise','s14')}Tentar de novo</span></div>`):tableB(ph,{vazio:st==='vazio'});
    return MK+(ph?phw(`<div class="flb">${I('caret-left','s16')}<span>Ativos</span></div>${h1('Em andamento',1)}${body}`):ws(`${FB('Últimos 30 dias','Atualizado às 09:10')}${crumb(['Ativos','Em andamento'])}${h1('Em andamento')}${body}`));}
  const k={ok:'ok',cedo:'cedo',sem:'sem',pior:'pior',soz:'soz',perm:'ok',primeiro:'ok'}[st]||'ok';
  return MK+detB(k,ph,{perm:st==='perm',no25:st==='primeiro'});};

FX.bind({pqa:pqA,efb:efB});
})();
