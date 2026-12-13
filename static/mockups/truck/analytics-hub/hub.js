/* analytics hub mockup: capa, 8 pillars with the 5-layer grammar, drill-down, profiles, understanding the number, settings, phone */
(function(){
const ICONS=new URL('icons/',document.currentScript.src).href;
const I=(n,c='s16')=>`<span class="ic ${c}" style="--i:url(${ICONS}${n}.svg)"></span>`;
const sk=(w,h,r)=>`<span class="skl" style="width:${typeof w==='number'?w+'px':w};height:${h}px;${r?`border-radius:${r}px`:''}"></span>`;
const plt=p=>`<span class="plt">${p}</span>`;
const S=['s1','s2','s3','s4'];

/* ---------- hub navigation ---------- */
const HUBNAV=[
  ['capa','Capa','squares-four'],
  ['disp','Disponibilidade','truck'],['custo','Custo','currency-circle-dollar'],['ofi','Oficina','wrench'],['prev','Prevenção','shield-check'],
  ['qual','Qualidade','seal-check'],['pes','Pessoas','users-three'],['pneu','Pneus e peças','tire'],['parc','Parceiros','handshake'],
];
const HUBEND=[['fichas','Fichas','identification-card'],['dados','Qualidade do dado','database'],['metas','Metas e alertas','target']];
const hubSide=on=>`<aside class="fx-side exp hubside"><div class="hs-top"><span class="hs-back">${I('arrow-left')}Voltar ao sistema</span></div>
  <div class="hs-sec">Analytics</div><nav>${HUBNAV.map(([k,l,i])=>`<span class="hs-i ${k===on?'on':''}">${I(i)}<span>${l}</span></span>`).join('')}</nav>
  <div class="hs-sec">Ir fundo</div><nav>${HUBEND.map(([k,l,i])=>`<span class="hs-i ${k===on?'on':''}">${I(i)}<span>${l}</span></span>`).join('')}</nav>
  <div class="hs-ask">${I('sparkle')}<span>Perguntar sobre a frota</span></div></aside>`;

/* ---------- atoms ---------- */
const updated=`<span class="upd">${I('clock','s14')}Atualizado às 14:32</span>`;
const fbar=(chips,o={})=>`<div class="fbar"><div class="chips">${chips.map(c=>`<span class="fc ${c[1]?'on':''}">${c[0]}${I('caret-down','s12')}</span>`).join('')}</div><div class="fr">${o.cmp===false?'':`<span class="fc ghost">${I('arrows-left-right','s14')}Comparar com novembro</span>`}${o.seal===false?'':`<span class="upd ok">${I('seal-check','s14')}97% das OS completas</span>`}${updated}</div></div>`;
const FB=fbar([['Últimos 30 dias',1],['Todas as bases'],['Todos os tipos de veículo']]);
const seal=(st)=>st==='incompleto'?`<span class="seal w" title="Falta dado em parte das OS">${I('warning','s14')}baseado em 78% das OS</span>`:`<span class="seal" title="Baseado em 97% das OS com todos os campos">${I('seal-check','s14')}</span>`;
/* tile: label, value, unit; d = change vs previous month; m = goal with progress; i = definition popover trigger */
const tile=(t,st)=>{
  const few=st==='poucos'&&t.few;
  return `<div class="tile ${t===tiles0?'big':''}"><div class="tl"><span>${t.l}</span><span class="ii">${I('info','s14')}</span></div>
  <div class="tv"><b>${few?t.few:t.v}</b>${t.u&&!few?`<span class="u">${t.u}</span>`:''}</div>${st==='incompleto'?`<div class="tinc">${seal(st)}</div>`:''}
  ${few?`<div class="tfew">${I('info','s14')}Pouco para concluir</div>`:`<div class="tm">${t.m?`<span class="mt ${t.m.ok?'ok':'no'}">${I(t.m.ok?'check-circle':'warning','s14')}${t.m.t}</span>`:''}${t.d?`<span class="dl">${t.d}</span>`:''}</div>
  ${t.m&&t.m.p!=null?`<div class="mbar"><i style="width:${Math.min(100,t.m.p)}%"></i>${t.m.g!=null?`<em style="left:${t.m.g}%"></em>`:''}</div>`:''}`}</div>`;};
const verdict=(tiles,st)=>{tiles0=tiles[0];return `<div class="verdict" style="grid-template-columns:1.35fr repeat(${tiles.length-1},minmax(0,1fr))">${tiles.map(t=>tile(t,st)).join('')}</div>`;};
let tiles0=null;
const notices=(ns)=>`<div class="chg"><div class="chr">${ns.map(n=>`<div class="cn"><span class="ib ${n.t||''}">${I(n.i)}</span><div class="tx"><b>${n.b}</b><span class="lk">${n.a}${I('caret-right','s12')}</span></div></div>`).join('')}</div></div>`;
const card=(title,body,o={})=>`<div class="isl p ${o.cls||''}"><div class="ch"><div class="cht"><h3>${title}</h3>${o.sub?`<span class="sub">${o.sub}</span>`:''}</div><div class="cha">${o.right||''}${!o.table?'':`<span class="tbl-l">${I('rows','s14')}Ver como tabela</span>`}</div></div>${body}</div>`;
const legend=(items)=>`<div class="lgd">${items.map((l,i)=>`<span><i class="${l[1]||S[i]}"></i>${l[0]}</span>`).join('')}</div>`;
const st_=(k,t)=>`<span class="sx ${k}">${I({ok:'check-circle',w:'warning',d:'warning-octagon',m:'minus-circle',p:'clock'}[k],'s14')}${t}</span>`;
const brl=v=>'R$ '+v.toLocaleString('pt-BR');

/* ---------- charts (inline SVG, one axis, thin marks, 2px gaps) ---------- */
/* horizontal bars: label, value, display; emph highlights selected rows */
const hbars=(rows,o={})=>{const max=o.max||Math.max(...rows.map(r=>r[1]));return `<div class="hb">${rows.map(r=>`<div class="hbr ${r[3]?'emph':''} ${o.click!==false?'clk':''}"><span class="hl" title="${r[0]}">${r[0]}</span><span class="ht"><i class="${r[4]||''}" style="width:${(r[1]/max*100).toFixed(1)}%"></i>${o.goal!=null?`<em style="left:${(o.goal/max*100).toFixed(1)}%"></em>`:''}</span><b class="hv">${r[2]}</b></div>`).join('')}</div>`;};
/* stacked columns: cats on x, series stacked */
const cols=(cats,series,data,o={})=>{
  const W=o.w||720,H=o.h||220,pl=44,pb=26,pt=10,cw=(W-pl)/cats.length,bw=Math.min(o.bw||34,cw*.56);
  const tot=data.map(d=>d.reduce((a,b)=>a+b,0)),max=o.max||Math.ceil(Math.max(...tot,o.cap||0)/ (o.step||10))*(o.step||10);
  const y=v=>pt+(H-pt-pb)*(1-v/max);
  const ticks=[0,.25,.5,.75,1].map(f=>max*f);
  let g=ticks.map(t=>`<line class="gr" x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${pl-8}" y="${y(t)+4}" text-anchor="end">${o.fy?o.fy(t):t}</text>`).join('');
  data.forEach((d,i)=>{let acc=0;const x=pl+cw*i+(cw-bw)/2;d.forEach((v,j)=>{if(!v)return;const y0=y(acc),y1=y(acc+v);const top=j===d.length-1||d.slice(j+1).every(z=>!z);g+=`<rect class="${o.cls?o.cls[j]:S[j]} ${o.hi===i?'hi':''}" x="${x}" y="${y1+ (acc?1:0)}" width="${bw}" height="${Math.max(0,y0-y1-(acc?1:0))}" rx="${top?4:0}"/>`;acc+=v;});
    g+=`<text class="ax" x="${x+bw/2}" y="${H-8}" text-anchor="middle">${cats[i]}</text>`;});
  if(o.cap!=null) g+=`<line class="goal" x1="${pl}" x2="${W}" y1="${y(o.cap)}" y2="${y(o.cap)}"/><text class="gl" x="${pl+6}" y="${y(o.cap)-6}">${o.capLabel}</text>`;
  if(o.tip) g+=o.tip(y,pl,cw,bw);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${g}</svg>`;};
/* line with optional reference line */
const line=(cats,vals,o={})=>{
  const W=o.w||720,H=o.h||220,pl=48,pb=26,pt=12,min=o.min??0,max=o.max;
  const x=i=>pl+(W-pl-12)*i/(cats.length-1),y=v=>pt+(H-pt-pb)*(1-(v-min)/(max-min));
  let g=o.ticks.map(t=>`<line class="gr" x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${pl-8}" y="${y(t)+4}" text-anchor="end">${o.fy?o.fy(t):t}</text>`).join('');
  cats.forEach((c,i)=>{if(i%(o.every||1)===0)g+=`<text class="ax" x="${x(i)}" y="${H-8}" text-anchor="middle">${c}</text>`;});
  if(o.band) g+=`<rect class="band" x="${pl}" width="${W-pl}" y="${y(o.band[1])}" height="${y(o.band[0])-y(o.band[1])}"/>`;
  (o.series||[{v:vals,c:'s1'}]).forEach(s=>{g+=`<path class="ln ${s.c}" d="${s.v.map((v,i)=>v==null?'':`${i&&s.v[i-1]!=null?'L':'M'}${x(i)} ${y(v)}`).join(' ')}"/>`;if(s.dash)g=g.replace(/class="ln s2"/,'class="ln s2 dash"');});
  if(o.ref) g+=`<line class="goal" x1="${pl}" x2="${W}" y1="${y(o.ref)}" y2="${y(o.ref)}"/><text class="gl" x="${W-4}" y="${y(o.ref)-6}" text-anchor="end">${o.refLabel}</text>`;
  if(o.mark!=null){const v=(o.series?o.series[0].v:vals)[o.mark];g+=`<line class="xh" x1="${x(o.mark)}" x2="${x(o.mark)}" y1="${pt}" y2="${H-pb}"/><circle class="dot s1" cx="${x(o.mark)}" cy="${y(v)}" r="5"/>`;if(o.markTip)g+=`<foreignObject x="${Math.min(x(o.mark)+12,W-230)}" y="${y(v)+14}" width="220" height="70"><div class="ttip">${o.markTip}</div></foreignObject>`;}
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${g}</svg>`;};
const spark=(v,o={})=>{const W=o.w||96,H=o.h||28,mn=Math.min(...v),mx=Math.max(...v),r=mx-mn||1;return `<svg class="spk" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><path d="${v.map((z,i)=>`${i?'L':'M'}${(i/(v.length-1)*(W-4)+2).toFixed(1)} ${(H-3-(z-mn)/r*(H-6)).toFixed(1)}`).join(' ')}"/><circle cx="${W-2}" cy="${(H-3-(v[v.length-1]-mn)/r*(H-6)).toFixed(1)}" r="2.5"/></svg>`;};

/* ---------- page states shared by every pillar ---------- */
const ws=(inner,o={})=>`<div class="ws ${o.cls||''}">${inner}</div>`;
const loading=()=>ws(`<div class="fbar">${sk(420,32,99)}${sk(160,20)}</div><div class="verdict">${[0,1,2,3].map(()=>`<div class="tile">${sk(120,14)}${sk(140,34)}${sk('80%',12)}</div>`).join('')}</div><div class="isl p">${sk(220,18)}<div style="height:14px"></div>${sk('100%',240,12)}</div><div class="two"><div class="isl p">${sk(200,16)}<div style="height:12px"></div>${sk('100%',160,12)}</div><div class="isl p">${sk(200,16)}<div style="height:12px"></div>${sk('100%',160,12)}</div></div>`);
const page=(s,ok,o)=>{
  if(s==='loading') return loading();
  if(s==='vazio') return ws(`${FB}<div class="isl tall">${FX.empty({icon:o.ei||'chart-line-up',title:o.et,hint:o.eh,action:o.ea?`<span class="btn">${o.ea}</span>`:'',canvas:1})}</div>`);
  if(s==='perm') return ws(`${FB}<div class="isl tall">${FX.empty({icon:'lock-simple',title:o.pt||'Este pilar mostra valores que você não pode ver',hint:o.ph||'Para ver custo, a pessoa precisa da permissão "Ver custos". Quem concede é o administrador da empresa.',action:'<span class="btn grey">Pedir acesso</span>',canvas:1})}</div>`);
  if(s==='erro') return ws(`${FB}<div class="isl tall">${FX.empty({icon:'cloud-x',title:'Não deu para carregar os números agora',hint:'Os filtros continuam como você deixou. Tente de novo em instantes.',action:'<span class="btn">Tentar de novo</span>',canvas:1})}</div>`);
  let html=ok(s);if(s==='incompleto')html=html.replace(/97% das OS completas/,'78% das OS completas').replace('class="upd ok"','class="upd w"');
  if(s==='refetch') return html.replace('class="ws ','class="ws refetch ').replace('<div class="fbar">','<div class="fbar"><span class="busy">'+I('circle-notch','s14')+'Atualizando para a base Três Lagoas</span>');
  if(s==='poucos') return html.replace('<i class="ntm"></i>','<div class="nt p few">'+I('info')+'<span><b>Pouco dado para tirar conclusão.</b> Este recorte tem 4 registros; os números aparecem como contagem e os gráficos esperam pelo menos 5.</span></div>');
  if(s==='incompleto') return html.replace('<i class="ntm"></i>','<div class="nt w few">'+I('warning')+'<span><b>Falta km de entrada em 22% das OS deste período.</b> Os números marcados usam só as OS completas.</span><span class="a">Ver o que falta'+I('caret-right','s12')+'</span></div>');
  return html;
};
const pillar=(s,o)=>page(s,(st)=>ws(`${o.fb||FB}${verdict(o.v,st)}<i class="ntm"></i>${o.n?notices(o.n):''}${o.story}${o.diag?`<div class="two">${o.diag[0]}${o.diag[1]}</div>`:''}${o.act||''}`),o);
const table=(head,rows,o={})=>`<table class="tbl ${o.cls||''}"><thead><tr>${head.map(h=>`<th class="${h[1]||''}">${h[0]}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${head[i][1]||''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const more=t=>`<div class="tmore"><span>${t}</span><span class="lk">Ver todos${I('caret-right','s12')}</span></div>`;
const act=(t,body,o={})=>`<div class="isl p"><div class="ch"><div class="cht"><h3>${t}</h3>${o.sub?`<span class="sub">${o.sub}</span>`:''}</div><div class="cha"><span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span></div></div>${body}</div>`;

/* ---------- capa ---------- */
const PIL=[
  {k:'disp',n:'Disponibilidade',i:'truck',v:'91,4%',l:'da frota disponível',m:'Abaixo da meta de 93%',ok:0,sp:[92.8,92.5,93.1,92.2,91.9,91.4]},
  {k:'custo',n:'Custo',i:'currency-circle-dollar',v:'R$ 3,12',l:'por km rodado',m:'Acima da meta de R$ 3,00',ok:0,sp:[2.96,3.01,2.98,3.05,3.09,3.12]},
  {k:'ofi',n:'Oficina',i:'wrench',v:'2,6 dias',l:'na oficina, por OS',m:'Dentro da meta de 3 dias',ok:1,sp:[3.2,3.0,2.9,2.8,2.7,2.6]},
  {k:'prev',n:'Prevenção',i:'shield-check',v:'R$ 84 mil',l:'em panes evitáveis',m:'Acima do limite de R$ 50 mil',ok:0,sp:[52,61,58,66,71,84]},
  {k:'qual',n:'Qualidade',i:'seal-check',v:'4,8%',l:'de retrabalho',m:'Dentro da meta de 5%',ok:1,sp:[6.1,5.8,5.5,5.2,5.0,4.8]},
  {k:'pes',n:'Pessoas',i:'users-three',v:'71%',l:'das horas em trabalho',m:'Abaixo da meta de 75%',ok:0,sp:[74,73,72,72,70,71]},
  {k:'pneu',n:'Pneus e peças',i:'tire',v:'R$ 0,021',l:'por km de pneu',m:'Dentro da meta de R$ 0,022',ok:1,sp:[23,22.6,22.1,21.8,21.4,21]},
  {k:'parc',n:'Parceiros',i:'handshake',v:'2 de 9',l:'abaixo do combinado',m:'Rota Sul e Oficina Ribas',ok:0,sp:[0,1,1,1,2,2]},
];
const FEW={qual:['1 serviço','refeito'],pes:['3 de 4','turnos com sessão'],pneu:['2 pneus','com km completo'],parc:['1 de 2','abaixo do combinado']};
const pcard=(p,st)=>{const f=st==='poucos'&&FEW[p.k];return `<div class="pc"><div class="pch"><span class="ib">${I(p.i)}</span><b>${p.n}</b><span class="go">${I('caret-right','s14')}</span></div>
  <div class="pcv"><div><b>${f?f[0]:p.v}</b><span>${f?f[1]:p.l}</span></div>${f?'':spark(p.sp)}</div>
  <div class="pcf">${f?`<span class="tfew">${I('info','s14')}Pouco para concluir</span>`:`<span class="mt ${p.ok?'ok':'no'}">${I(p.ok?'check-circle':'warning','s14')}${p.m}</span>`}</div></div>`;};
const projection=(st)=>`<div class="proj isl p"><div class="pjl"><span class="eb">Dezembro, até o dia 13</span><div class="pjv"><b>O mês deve fechar em R$ 1,38 milhão</b>${seal(st)}</div><span class="pjs">${st_('w','6% acima do orçamento de R$ 1,30 milhão')}<span class="mut">no ritmo dos últimos 30 dias</span></span></div>
  <div class="pjb"><div class="pbar"><i class="spent" style="width:44%"></i><i class="proj-r" style="left:44%;width:56%"></i><em style="left:94.2%"></em></div><div class="pbl"><span><b>R$ 612 mil</b> gastos até hoje</span><span class="r">Orçamento</span></div></div>
  <span class="lk pjk">Ver o que puxa${I('caret-right','s12')}</span></div>`;
const ATT=[
  {p:'Disponibilidade',v:'91,4%',g:'meta 93%',why:'3 rodotrens parados há mais de 5 dias esperando lona de freio em Água Clara',a:'Ver os 3',imp:'R$ 58 mil',il:'em horas paradas'},
  {p:'Prevenção',v:'R$ 84 mil em panes evitáveis',g:'limite R$ 50 mil',why:'Metade veio de preventiva vencida em 4 rodotrens de Três Lagoas',a:'Ver os 4 rodotrens',imp:'R$ 34 mil',il:'acima do limite',tr:[52,58,66,71,84],tl:'piorando há 3 meses'},
  {p:'Custo',v:'R$ 3,12 por km',g:'meta R$ 3,00',why:'6 cavalos de 2017 já custam por km mais que um novo',a:'Ver os 6 cavalos',imp:'R$ 22 mil',il:'a mais no mês'},
  {p:'Pessoas',v:'71% das horas em trabalho',g:'meta 75%',why:'Turno da noite acima de 90% em 4 dos últimos 7 dias, manhã e tarde perto de 70%',a:'Ver a semana',imp:'R$ 19 mil',il:'em hora extra'},
  {p:'Parceiros',v:'2 de 9 abaixo do combinado',g:'',why:'Rota Sul chegou depois da previsão em 11 de 21 chamados',a:'Ver os 11 chamados',imp:'R$ 5,1 mil',il:'em faturas contestadas'},
];
const OKS=[['Oficina','2,6 dias'],['Qualidade','4,8% de retrabalho'],['Pneus','R$ 0,021 por km']];
const attRow=(r,few)=>`<div class="att"><div class="atl"><span class="aeb">${r.p}</span><div class="atv"><b>${r.v}</b>${r.g?`<span class="mt no">${I('warning','s14')}${r.g}</span>`:''}</div></div>
  <div class="atw">${few?`<span class="tfew">${I('info','s14')}Pouco para concluir: 4 registros</span>`:`<span>${r.why}</span><span class="lk">${r.a}${I('caret-right','s12')}</span>`}</div>
  <div class="atr">${r.tr&&!few?`<div class="atrend">${spark(r.tr,{w:64,h:22})}<span>${r.tl}</span></div>`:''}<div class="aimp"><b>${r.imp}</b><span>${r.il}</span></div></div></div>`;
const capaBody=(st,cols)=>ws(`${fbar([['Este mês',1],['Todas as bases'],['Todos os tipos de veículo']],{cmp:false})}${projection(st)}<i class="ntm"></i>
  <div class="isl attn ${cols===2?'t':''}"><div class="ath"><h3>Precisa de atenção</h3><span class="sub">5 de 8 pilares fora da meta, do que mais custa</span></div>${ATT.map((r,i)=>attRow(r,st==='poucos'&&i>2)).join('')}</div>
  <div class="okstrip">${I('check-circle','s16')}<span class="okl">Dentro da meta</span>${OKS.map(o=>`<span class="oki"><b>${o[0]}</b> ${o[1]}${I('caret-right','s12')}</span>`).join('<span class="dot">·</span>')}</div>`);
const capa=(s)=>page(s,(st)=>capaBody(st,4),{et:'Os números aparecem com as primeiras OS fechadas',eh:'A capa mostra o que está fora da meta e quanto custa. Comece cadastrando a frota e abrindo OS; o orçamento do mês e as metas deixam a capa completa.',ea:'Configurar metas e orçamento',ei:'squares-four',pt:'A capa mostra custos que você não pode ver',ph:'A projeção do mês e o impacto em reais precisam da permissão "Ver custos". Quem concede é o administrador da empresa.'});

/* ---------- disponibilidade ---------- */
const WEEKS=['16/09','23/09','30/09','07/10','14/10','21/10','28/10','04/11','11/11','18/11','25/11','02/12'];
const DISP_DATA=[[310,120,90,60],[290,140,80,70],[330,110,120,40],[300,130,100,90],[280,150,140,60],[320,120,130,80],[350,110,160,70],[300,140,150,90],[340,130,180,100],[360,120,170,110],[330,150,200,90],[370,130,210,120]];
const disp=(s)=>pillar(s,{
  v:[{l:'Disponibilidade da frota',v:'91,4',u:'%',few:'3 de 4',d:'1,2 ponto abaixo de novembro',m:{t:'Meta 93%',ok:0,p:91.4,g:93}},
     {l:'Parados agora',v:'14',u:'de 186 veículos',few:'1 de 4',d:'3 a mais que ontem'},
     {l:'Km entre falhas',v:'18.400',u:'km',few:'3 falhas',d:'6% melhor que novembro',m:{t:'Meta 20 mil km',ok:0,p:92,g:100}},
     {l:'Contrato Suzano',v:'92,1',u:'%',few:'3 de 4',d:'combinado 94%',m:{t:'Risco de multa',ok:0,p:92.1,g:94}}],
  n:[{i:'hourglass-medium',t:'w',b:'Os rodotrens de Ribas passaram a ficar mais de 2 dias esperando peça',a:'Ver os 7 veículos'}],
  story:card('Horas paradas por semana, pelo motivo',`${legend([['Corretiva na oficina'],['Preventiva'],['Esperando peça'],['Pane na estrada']])}${cols(WEEKS,4,DISP_DATA,{w:1120,h:250,step:200,fy:t=>t+' h',hi:11,tip:(y,pl,cw,bw)=>`<foreignObject x="${pl+cw*11-250}" y="8" width="236" height="108"><div class="ttip"><b>Semana de 02/12</b><span><i class="s1"></i>Corretiva 370 h</span><span><i class="s2"></i>Preventiva 130 h</span><span><i class="s3"></i>Esperando peça 210 h</span><span><i class="s4"></i>Pane na estrada 120 h</span></div></foreignObject>`})}`,{sub:'Semana a semana, nos últimos 3 meses',table:true}),
  diag:[card('Onde quebra na estrada',`<div class="map">${mapSvg()}${[[30,58,9,'BR-262, km 20 a 40'],[62,34,5,'MS-395, km 70 a 90'],[78,70,3,''],[44,22,2,'']].map(c=>`<span class="clu" style="left:${c[0]}%;top:${c[1]}%;--r:${18+c[2]*3}px"><b>${c[2]}</b>${c[3]?`<span class="cl">${c[3]}</span>`:''}</span>`).join('')}</div>`,{sub:'Panes dos últimos 90 dias, agrupadas por trecho',table:true}),
        card('Disponibilidade contra o contrato',hbars([['Suzano',92.1,'92,1% · combinado 94%',1,'w'],['Eldorado',95.3,'95,3% · combinado 93%'],['Bracell',93.4,'93,4% · combinado 93%']],{max:100,goal:94})+`<p class="cap">${I('info','s14')}A linha marca o combinado de cada contrato. Abaixo dela, o contrato prevê desconto no frete.</p>`,{sub:'Por embarcador, no mês'})],
  act:act('Veículos que mais pararam',table([['Veículo'],['Horas paradas','r'],['Motivo que mais pesou'],['Panes na estrada','r'],['']],[
    [`${plt('SUZ4E21')}<span class="mut">Frota 1187</span>`,'96 h',st_('w','Esperando peça'),'3',`<span class="lk">Ver a ficha${I('caret-right','s12')}</span>`],
    [`${plt('MSK7H40')}<span class="mut">Frota 1990</span>`,'81 h',st_('p','Corretiva na oficina'),'2',`<span class="lk">Ver a ficha${I('caret-right','s12')}</span>`],
    [`${plt('RTA9C51')}<span class="mut">Frota 2003</span>`,'74 h',st_('d','Pane na estrada'),'4',`<span class="lk">Ver a ficha${I('caret-right','s12')}</span>`],
    [`${plt('QRT1Z99')}<span class="mut">Frota 2041</span>`,'52 h',st_('w','Esperando peça'),'1',`<span class="lk">Ver a ficha${I('caret-right','s12')}</span>`]])+more('4 de 38 veículos que pararam no período')),
  et:'A disponibilidade aparece quando houver paradas registradas',eh:'Ela conta desde a pane ou a entrada na oficina até a liberação. Registre as paradas na portaria e nos chamados de socorro.',ea:'Ver como registrar paradas',ei:'truck'});
const mapSvg=()=>`<svg class="rd" viewBox="0 0 100 100" preserveAspectRatio="none"><path class="f" d="M8 8 L30 6 L34 30 L12 34Z"/><path class="f" d="M60 62 L86 58 L90 86 L66 90Z"/><path d="M-5 60 C 20 56, 35 62, 50 50 S 80 30, 105 34" stroke-width="2.2"/><path d="M30 -5 C 34 20, 40 40, 46 60 S 60 95, 64 105" stroke-width="1.6"/><path d="M50 50 C 62 58, 74 66, 105 72" stroke-width="1.2"/></svg>`;

/* ---------- custo ---------- */
const scatter=()=>{const W=1120,H=280,pl=56,pb=28,pt=12,x=a=>pl+(W-pl-16)*a/14,y=v=>pt+(H-pt-pb)*(1-(v-1.5)/3);
  const pts=[[1,1.9],[1.5,2.1],[2,2.0],[2.5,2.3],[3,2.2],[3.4,2.5],[4,2.4],[4.5,2.7],[5,2.6],[5.5,2.9],[6,2.8],[6.4,3.1],[7,3.0],[7.3,3.3],[8,3.4],[8.5,3.2],[9,3.7],[9.3,3.9],[9.8,3.6],[10.5,4.1],[11,3.8],[11.6,4.3],[12.4,4.2],[13,4.4],[3.8,2.2],[6.8,2.7],[2.2,2.4],[5.2,3.0],[7.8,2.9],[10.2,3.5]];
  let g=[1.5,2.5,3.5,4.5].map(t=>`<line class="gr" x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${pl-8}" y="${y(t)+4}" text-anchor="end">R$ ${t.toFixed(2).replace('.',',')}</text>`).join('');
  [0,2,4,6,8,10,12,14].forEach(a=>g+=`<text class="ax" x="${x(a)}" y="${H-8}" text-anchor="middle">${a} anos</text>`);
  g+=`<line class="goal" x1="${pl}" x2="${W}" y1="${y(3.3)}" y2="${y(3.3)}"/><text class="gl" x="${W-4}" y="${y(3.3)-6}" text-anchor="end">Custo por km de um novo, com a parcela: R$ 3,30</text>`;
  pts.forEach(p=>g+=`<circle class="sc ${p[1]>3.3?'hot':''}" cx="${x(p[0])}" cy="${y(p[1])}" r="${p[1]>3.3?6:5}"/>`);
  g+=`<circle class="sc hot ring" cx="${x(9.3)}" cy="${y(3.9)}" r="8"/><foreignObject x="${x(9.3)-250}" y="${y(3.9)-8}" width="236" height="84"><div class="ttip"><b>SUZ4E21 · Frota 1187</b><span>9 anos · R$ 3,90 por km</span><span>Passou o custo de um novo em julho</span></div></foreignObject>`;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`;};
const custo=(s)=>pillar(s,{
  v:[{l:'Custo do mês até hoje',v:'R$ 612 mil',few:'4 OS',d:'no ritmo para R$ 1,38 milhão',m:{t:'6% acima do orçamento',ok:0,p:94,g:100}},
     {l:'Custo por km',v:'R$ 3,12',few:'3 de 4',d:'4% acima de novembro',m:{t:'Meta R$ 3,00',ok:0,p:96,g:100}},
     {l:'Custo da espera',v:'R$ 96 mil',few:'2 esperas',d:'horas paradas esperando, em reais'},
     {l:'Garantia perdida',v:'R$ 18,4 mil',few:'1 item',d:'14 itens trocados na garantia'}],
  n:[{i:'navigation-arrow',b:'O socorro na estrada dobrou desde setembro, puxado pela BR-262',a:'Ver os chamados'}],
  story:card('Custo por km de cada veículo, pela idade',`${scatter()}<div class="lgd"><span><i class="dotk"></i>Veículo</span><span><i class="dotk hot"></i>Acima do custo de um novo</span><span><i class="lnk"></i>Custo por km de um novo</span></div>`,{sub:'Cada ponto é um veículo; acima da linha, trocar sai mais barato que manter'}),
  diag:[card('Para onde vai o dinheiro',`${hbars([['Peças',251,'R$ 251 mil · 41%'],['Mão de obra',165,'R$ 165 mil · 27%'],['Pneus',110,'R$ 110 mil · 18%'],['Socorro na estrada',55,'R$ 55 mil · 9%'],['Serviço de fora',31,'R$ 31 mil · 5%']])}`,{sub:'Composição do custo do mês'}),
        card('Quanto custa esperar',`${hbars([['Esperando peça',58,'R$ 58 mil · 58 h'],['Esperando aprovação',21,'R$ 21 mil · 21 h'],['Esperando box',11,'R$ 11 mil · 11 h'],['Serviço de fora',6,'R$ 6 mil · 6 h']])}<p class="cap">${I('info','s14')}Horas de veículo parado por motivo, vezes a hora parada do rodotrem (R$ 1.000).</p>`,{sub:'Espera em reais, no mês'})],
  act:act('Dinheiro deixado na garantia',table([['Peça'],['Veículo'],['Trocada de novo'],['Garantia até'],['Valor','r'],['']],[
    ['Bomba d’água · série 88213','RTA9C51','02/12','14/03/2027','R$ 2.840',`<span class="btn grey sm">Acionar garantia</span>`],
    ['Compressor de ar · série 40177','MSK7H40','28/11','09/05/2027','R$ 4.120',`<span class="btn grey sm">Acionar garantia</span>`],
    ['Pneu 295/80 · fogo 004812','SUZ4E21','21/11','10/01/2027','R$ 2.310',`<span class="btn grey sm">Acionar garantia</span>`]])+more('3 de 14 itens, do mais caro ao mais barato'),{sub:'Item com série trocado de novo dentro da garantia, sem acionamento'}),
  et:'O custo aparece quando as primeiras OS tiverem peças e horas',eh:'Peças entram pelo custo na entrega e a mão de obra pelas horas de cada pessoa. Para ver a hora de trocar e o custo da espera, configure o valor da hora parada e o custo de um veículo novo.',ea:'Configurar hora parada e veículo novo',ei:'currency-circle-dollar'});

/* ---------- oficina ---------- */
const ofi=(s)=>pillar(s,{
  v:[{l:'Tempo na oficina',v:'2,6',u:'dias por OS',few:'4 OS',d:'0,3 dia a menos que novembro',m:{t:'Meta 3 dias',ok:1,p:87,g:100}},
     {l:'Prazo cumprido',v:'78',u:'%',few:'3 de 4',d:'prometido contra realizado',m:{t:'Meta 85%',ok:0,p:78,g:85}},
     {l:'Na fila agora',v:'23',u:'OS',few:'2 OS',d:'5 há mais de 2 dias'},
     {l:'Mão na obra',v:'58',u:'% do tempo',few:'3 de 4',d:'do tempo da OS com alguém trabalhando'}],
  n:[{i:'hourglass-medium',b:'A aprovação de orçamento virou o segundo motivo de espera',a:'Ver as 17 OS'}],
  story:card('Para onde vai o tempo da OS',hbars([['Mão na obra',31,'31% · 0,8 dia'],['Esperando peça',24,'24% · 0,6 dia',1],['Na fila',22,'22% · 0,6 dia'],['Esperando aprovação',9,'9% · 0,2 dia'],['Serviço de fora',8,'8% · 0,2 dia'],['Outras pausas',6,'6% · 0,2 dia']],{max:35}),{sub:'Da entrada à liberação, pela soma de cada estado e motivo de pausa'}),
  diag:[card('Carga das próximas 4 semanas',`${legend([['Preventivas que vencem'],['Falhas que se repetem']])}${cols(['15/12','22/12','29/12','05/01'],2,[[310,60],[340,70],[290,50],[470,80]],{w:540,h:220,cap:480,capLabel:'Capacidade dos turnos: 480 h',step:100,max:600,fy:t=>t+' h',hi:3})}<p class="cap">${I('warning','s14')}Na semana de 05/01 faltam 70 h: 14 preventivas vencem juntas.</p>`,{sub:'Horas previstas contra as horas dos turnos'}),
        card('Prazo prometido contra realizado',hbars([['Três Lagoas',84,'84% no prazo'],['Água Clara',71,'71% no prazo',1,'w'],['Ribas',77,'77% no prazo']],{max:100,goal:85}),{sub:'Por base; a linha é a meta de 85%'})],
  act:act('OS travadas agora',table([['OS'],['Veículo'],['Travada por'],['Há','r'],['']],[
    ['OS 1061','MSK7H40',st_('w','Esperando lona de freio'),'2d 6h',`<span class="lk">Abrir a OS${I('caret-right','s12')}</span>`],
    ['OS 1057','RTA2B33',st_('p','Esperando aprovação'),'1d 19h',`<span class="lk">Abrir a OS${I('caret-right','s12')}</span>`],
    ['OS 1055','QTB8F02',st_('m','Serviço de fora'),'1d 4h',`<span class="lk">Abrir a OS${I('caret-right','s12')}</span>`]])+more('3 de 9 OS paradas há mais de 1 dia')),
  et:'O tempo da oficina aparece com as primeiras OS liberadas',eh:'Cada pausa com o motivo vira a conta de para onde vai o tempo. A carga das próximas semanas usa os planos de preventiva e os turnos.',ea:'Ver os turnos',ei:'wrench'});

/* ---------- prevenção ---------- */
const MONTHS=['Jul','Ago','Set','Out','Nov','Dez'];
const prev=(s)=>pillar(s,{
  v:[{l:'Panes evitáveis',v:'R$ 84 mil',few:'2 panes',d:'31 panes, 38% de todas',m:{t:'Limite R$ 50 mil',ok:0}},
     {l:'Preventiva em dia',v:'86',u:'%',few:'3 de 4',d:'2 pontos abaixo de novembro',m:{t:'Meta 90%',ok:0,p:86,g:90}},
     {l:'Corretiva contra preventiva',v:'58 / 42',few:'3 / 1',d:'das OS do mês'},
     {l:'Veículos com risco de pane',v:'12',few:'1',d:'com sinal aberto agora'}],
  n:[{i:'calendar-blank',t:'w',b:'As preventivas adiadas por "veículo em viagem" voltaram a crescer',a:'Ver os 8 adiamentos'}],
  story:card('Panes evitáveis em reais, pelo sinal que avisou antes',`${legend([['Preventiva vencida'],['Checklist sem OS'],['Retrabalho'],['Pneu no limite']])}${cols(MONTHS,4,[[24,10,8,10],[30,12,9,10],[28,11,10,9],[33,13,9,11],[36,14,10,11],[41,19,12,12]],{w:1120,h:250,step:20,max:100,fy:t=>'R$ '+t+' mil',hi:5,cap:50,capLabel:'Limite R$ 50 mil'})}`,{sub:'A preventiva vencida pesa mais a cada mês'}),
  diag:[card('O checklist que virou quebra',`<div class="fun">${[['Itens reprovados no checklist',412,'412'],['Viraram serviço numa OS',318,'318'],['Ficaram sem OS',94,'94',1],['Quebraram depois',17,'17 · R$ 23 mil',1]].map(r=>`<div class="fr ${r[3]?'emph':''}"><span class="fl">${r[0]}</span><span class="ft"><i style="width:${(r[1]/412*100).toFixed(1)}%"></i></span><b>${r[2]}</b></div>`).join('')}</div><p class="cap">${I('info','s14')}Mediana do apontamento ao reparo: 6 dias. Os 17 que quebraram esperaram 9 dias ou mais.</p>`,{sub:'Últimos 90 dias'}),
        card('Plano que falta',hbars([['Cubo e rolamento',9,'9 panes · sem plano em 14 veículos',1],['Mangueira de ar',6,'6 panes · sem plano em 22 veículos'],['Alternador',4,'4 panes · plano em todos']]),{sub:'Componentes que mais quebram na estrada, contra a cobertura dos planos'})],
  act:act('Veículos com risco de pane',table([['Veículo'],['Sinal aberto'],['Desde','r'],['Já custou na frota','r'],['']],[
    [`${plt('SUZ4E21')}<span class="mut">Frota 1187</span>`,st_('w','Preventiva de freio vencida há 2.100 km'),'28/11','R$ 26 mil',`<span class="btn grey sm">Agendar</span>`],
    [`${plt('RTA2B33')}<span class="mut">Frota 2010</span>`,st_('w','Item reprovado sem OS: mangueira de ar'),'06/12','R$ 12 mil',`<span class="btn grey sm">Abrir OS</span>`],
    [`${plt('QTB8F02')}<span class="mut">Frota 2066</span>`,st_('p','Cubo trocado há 12 dias, mesma roda'),'01/12','R$ 9 mil',`<span class="btn grey sm">Agendar</span>`]])+more('3 de 12 veículos, pelo que o sinal já custou na frota'),{sub:'Ordenados pelo custo real das panes que o mesmo sinal causou'}),
  et:'A prevenção aparece com os planos e os primeiros chamados',eh:'Pane evitável cruza o socorro com a preventiva, o checklist e a última OS. Sem planos de preventiva, só o checklist e o retrabalho contam.',ea:'Criar o primeiro plano',ei:'shield-check'});

/* ---------- qualidade ---------- */
const qual=(s)=>pillar(s,{
  v:[{l:'Retrabalho',v:'4,8',u:'%',few:'1 de 4',d:'0,4 ponto abaixo de novembro',m:{t:'Meta até 5%',ok:1,p:96,g:100}},
     {l:'Falhas que se repetem',v:'27',few:'1',d:'mesmo componente em 90 dias'},
     {l:'Socorro resolvido na 1ª ida',v:'81',u:'%',few:'3 de 4',d:'sem segunda ida nem guincho',m:{t:'Meta 85%',ok:0,p:81,g:85}}],
  n:[{i:'warning',t:'w',b:'Cubo e rolamento voltou a falhar em 5 carretas do mesmo lote',a:'Ver as 5 carretas'}],
  story:card('Falhas por componente, as que se repetem em destaque',`${legend([['Primeira vez'],['Repetida em 90 dias']])}${cols(['Freio','Cubo','Pneu','Suspensão','Elétrica','Ar','Motor','Quinta roda'],2,[[38,9],[21,8],[30,4],[16,3],[14,2],[12,1],[9,0],[6,0]],{w:1120,h:240,step:10,max:50})}`,{sub:'Últimos 90 dias, por componente que falhou'}),
  diag:[card('Retrabalho por oficina',hbars([['Oficina própria Três Lagoas',3.9,'3,9%'],['Vale das Carretas',5.1,'5,1%'],['Oficina Ribas',8.4,'8,4%',1,'w']],{max:10,goal:5}),{sub:'Mesmo critério para a própria e a terceira; a linha é a meta'}),
        card('A pane voltou depois do socorro',hbars([['Equipe própria',4,'4% · 1 de 24'],['Rota Sul Socorro 24h',14,'14% · 3 de 21',1,'w'],['Socorro Cerrado',9,'9% · 1 de 11']],{max:20}),{sub:'Nova pane no mesmo componente em 7 dias'})],
  act:act('Falhas que se repetem, abertas',table([['Veículo'],['Componente'],['Vezes','r'],['Janela'],['']],[
    ['RTA9C51','Cubo e rolamento, 2º eixo','3','62 dias',`<span class="lk">Ver os serviços${I('caret-right','s12')}</span>`],
    ['MSK7H40','Lona de freio, 1º eixo','2','41 dias',`<span class="lk">Ver os serviços${I('caret-right','s12')}</span>`],
    ['SUZ4E21','Mangueira de combustível','2','18 dias',`<span class="lk">Ver os serviços${I('caret-right','s12')}</span>`]])+more('3 de 27, da janela mais curta para a mais longa')),
  et:'A qualidade aparece com os primeiros serviços concluídos',eh:'Retrabalho é o serviço marcado como retorno de outro. A falha que se repete usa o componente de cada serviço.',ei:'seal-check'});

/* ---------- pessoas ---------- */
const DAYS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const shiftRow=(n,vals)=>`<div class="shr"><span class="shn">${n}</span>${vals.map((v,i)=>`<span class="shc"><span class="sht"><i style="height:${v}%"></i></span><span class="shv">${v}%</span></span>`).join('')}</div>`;
const pes=(s)=>pillar(s,{
  v:[{l:'Horas em trabalho',v:'71',u:'% das disponíveis',few:'3 de 4',d:'1 ponto acima de novembro',m:{t:'Meta 75%',ok:0,p:71,g:75}},
     {l:'Mão na obra',v:'58',u:'%',few:'3 de 4',d:'do tempo da OS com alguém trabalhando'},
     {l:'Hora extra',v:'312',u:'h no mês',few:'4 h',d:'62% no turno da noite'}],
  n:[{i:'users-three',t:'w',b:'A hora extra subiu desde que a Equipe 2 ficou com um mecânico a menos, em novembro',a:'Ver a equipe'}],
  story:card('Horas em trabalho por turno, na semana',`<div class="shg"><div class="shr hd"><span class="shn"></span>${DAYS.map(d=>`<span class="shc"><span class="shv">${d}</span></span>`).join('')}</div>${shiftRow('Manhã',[72,75,70,74,69,40,0])}${shiftRow('Tarde',[68,71,73,66,70,35,0])}${shiftRow('Noite',[88,93,91,95,92,60,30])}</div><p class="cap">${I('info','s14')}Horas em sessão de trabalho divididas pelas horas do turno, sem almoço e intervalos.</p>`,{sub:'Equipe toda; o tempo de cada pessoa só aparece para a gestão',table:true}),
  diag:[card('O tempo que não é mão na obra',hbars([['Esperando peça no box',9,'9%'],['Deslocamento no pátio',7,'7%'],['Esperando box livre',5,'5%'],['Esperando aprovação',4,'4%'],['Sem motivo informado',4,'4%',1,'m']],{max:12}),{sub:'Do tempo disponível, por motivo de pausa'}),
        card('Capacidade por cargo',hbars([['Mecânico',76,'76% de 2.900 h'],['Eletricista',64,'64% de 520 h'],['Borracheiro',81,'81% de 610 h'],['Funileiro',52,'52% de 340 h']],{max:100,goal:75}),{sub:'Horas em trabalho contra as do turno; a linha é a meta'})],
  act:act('Equipes',table([['Equipe'],['Turno'],['Horas em trabalho','r'],['Hora extra','r']],[
    ['Equipe 1 · Três Lagoas','Manhã','72%','38 h'],['Equipe 2 · Três Lagoas','Noite','91%','194 h'],['Equipe 3 · Água Clara','Tarde','64%','22 h']])+`<p class="cap">${I('lock-simple','s14')}O tempo de cada pessoa fica na ficha dela, só para quem tem a permissão de gestão. Não existe ranking.</p>`),
  et:'As horas aparecem com os turnos e as primeiras sessões de trabalho',eh:'A conta usa as horas de cada turno, sem intervalos, e as sessões de quem trabalhou nas OS.',ea:'Cadastrar turnos',ei:'users-three',pt:'Este pilar mostra horas por equipe',ph:'Para ver produtividade, a pessoa precisa da permissão "Ver produtividade". Quem concede é o administrador da empresa.'});

/* ---------- pneus e peças ---------- */
const pneu=(s)=>pillar(s,{
  v:[{l:'Custo por km do pneu',v:'R$ 0,021',few:'3 pneus',d:'2% melhor que novembro',m:{t:'Meta R$ 0,022',ok:1,p:95,g:100}},
     {l:'O estoque cobre',v:'34',u:'dias',few:'4 peças',d:'pelo consumo dos últimos 90 dias'},
     {l:'Faltas que pararam veículo',v:'18',few:'1',d:'R$ 58 mil em espera'},
     {l:'Dinheiro parado',v:'R$ 214 mil',few:'R$ 4 mil',d:'peças sem saída há 180 dias'}],
  n:[{i:'package',b:'A Fras-le subiu a lona de freio 11% em 3 meses, acima da inflação',a:'Ver as notas'}],
  story:card('Custo por km do pneu, por marca e vida',`${legend([['Pneu novo'],['Recapado']])}<div class="pair">${[['Michelin X Multi',19,13],['Bridgestone R268',21,14],['Pirelli FR85',22,16],['Goodyear KMax',24,15],['Firestone FS400',27,19]].map(r=>`<div class="pr"><span class="hl">${r[0]}</span><span class="pt"><i class="s1" style="width:${r[1]/30*100}%"></i><b>R$ 0,0${r[1]}</b></span><span class="pt"><i class="s2" style="width:${r[2]/30*100}%"></i><b>R$ 0,0${r[2]}</b></span></div>`).join('')}</div>`,{sub:'Compra, recapagens e reparos, menos a carcaça, dividido pelos km rodados'}),
  diag:[card('A peça que vale ter em estoque',`<div class="worth">${[['Lona de freio 4707','6 faltas · R$ 18 mil de espera','Estoque de segurança de 8 jogos se paga em 9 dias'],['Mangueira de ar 1/2"','4 faltas · R$ 9 mil de espera','10 unidades se pagam em 4 dias'],['Rolamento de cubo','3 faltas · R$ 11 mil de espera','4 unidades se pagam em 21 dias']].map(r=>`<div class="wr"><span class="ib">${I('package')}</span><div class="tx"><b>${r[0]}</b><span>${r[1]}</span></div><span class="wk">${r[2]}</span></div>`).join('')}</div>`,{sub:'A falta que mais custou espera, contra o custo de ter o estoque',table:false}),
        card('Preço subindo acima da inflação',line(['Jul','Ago','Set','Out','Nov','Dez'],null,{w:540,h:220,min:95,max:115,ticks:[95,100,105,110,115],fy:t=>t,series:[{v:[100,101,103,106,109,111],c:'s1'},{v:[100,102,102,104,105,106],c:'s2'},{v:[100,100.4,100.9,101.3,101.8,102.2],c:'s3'}]})+legend([['Lona de freio, Fras-le'],['Filtro de óleo, Tecfil'],['Inflação do período']]),{sub:'Preço de compra, julho igual a 100'})],
  act:act('Carcaça que podia recapar',table([['Pneu'],['Vida'],['Sulco na retirada','r'],['Motivo informado'],['Valor da carcaça','r']],[
    ['Fogo 004812 · Michelin X Multi','1ª','9 mm','Desgaste','R$ 620'],['Fogo 003390 · Bridgestone R268','1ª','8 mm','Desgaste irregular','R$ 540'],['Fogo 005127 · Michelin X Multi','2ª','7 mm','Sem motivo','R$ 480']])+more('3 de 11 pneus sucateados com sulco para recapar'),{sub:'Sucata com sulco e vida que permitiam recapagem'}),
  et:'Pneus e peças aparecem com as primeiras entradas e saídas',eh:'O custo por km do pneu usa compra, recapagens e o km de cada vida. O estoque usa as notas e as saídas para as OS.',ea:'Dar entrada na primeira nota',ei:'tire'});

/* ---------- parceiros ---------- */
const bench=(rows)=>`<div class="bench">${rows.map(r=>`<div class="bn"><span class="hl">${r[0]}</span><span class="bt"><i class="rg" style="left:${r[1]}%;width:${r[2]-r[1]}%"></i><i class="md" style="left:${r[3]}%"></i><i class="me ${r[6]?'good':'bad'}" style="left:${r[4]}%"></i></span><b>${r[5]}</b></div>`).join('')}</div>`;
const parc=(s)=>{
  if(s==='emb') return ws(`${fbar([['Últimos 30 dias',1],['Todas as transportadoras'],['Rodotrem']])}${verdict([{l:'Disponibilidade das transportadoras',v:'93,2',u:'%',d:'média ponderada pela frota',m:{t:'Combinado 94%',ok:0,p:93.2,g:94}},{l:'Panes por 100 mil km',v:'5,4',d:'0,6 a menos que novembro'},{l:'Parados agora',v:'21',u:'veículos',d:'em 4 transportadoras'}],'ok')}
    ${card('Transportadoras, no nível que cada uma concedeu',table([['Transportadora'],['Disponibilidade','r'],['Panes por 100 mil km','r'],['Parados agora','r'],['O que concedeu']],[
      ['Transportadora Demo',`${st_('w','92,1%')}`,'6,2','14','Situação e serviços'],['Rodo Norte','95,8%','4,1','3','Situação e serviços'],['TransCerrado','94,4%','5,0','4','Situação'],[`Logística Sul`,'<span class="mut">não concedido</span>','<span class="mut">não concedido</span>','<span class="mut">total sem placa</span>','Nada']]),{sub:'Quem não concede aparece só no total da frota, sem placa e sem nome de veículo',table:false})}`,{cls:'emb'}).replace('class="ws ','class="ws orgsz ');
  if(s==='eco') return ws(`${fbar([['Últimos 90 dias',1],['Rodotrem florestal'],['Mato Grosso do Sul']],{cmp:false})}
    <div class="nt p">${I('users-three')}<span><b>Comparação com 7 empresas parecidas:</b> rodotrem florestal, Mato Grosso do Sul. Você vê a mediana e a faixa do meio do grupo, nunca o número de outra empresa.</span></div>
    ${card('Você contra o grupo',`${bench([['Custo por km',22,64,48,58,'R$ 3,12 · mediana R$ 2,88',0],['Km entre falhas',30,72,52,44,'18.400 · mediana 21.000',0],['Custo por km do pneu',26,70,50,38,'R$ 0,021 · mediana R$ 0,023',1],['Preventiva em dia',34,78,58,64,'86% · mediana 83%',1],['Tempo na oficina',28,66,46,40,'2,6 dias · mediana 2,9',1]])}<div class="lgd"><span><i class="rgk"></i>Metade do meio do grupo</span><span><i class="mdk"></i>Mediana</span><span><i class="mek good"></i>Você, melhor que a mediana</span><span><i class="mek bad"></i>Você, pior que a mediana</span></div>`,{sub:'Com consentimento de cada empresa; o grupo só aparece com 5 empresas ou mais'})}`);
  return page(s,(st)=>ws(`${FB}${verdict([{l:'Parceiros abaixo do combinado',v:'2',u:'de 9',few:'1 de 2',d:'Rota Sul e Oficina Ribas'},{l:'Cobrado além do padrão',v:'R$ 21 mil',few:'1 OS',d:'horas acima da mediana do serviço'},{l:'Faturas contestadas',v:'R$ 8,2 mil',few:'1',d:'R$ 6,9 mil recuperados'}],st)}<i class="ntm"></i>
    ${notices([{i:'map-pin',t:'w',b:'A Rota Sul passou a chegar depois da previsão desde que mudou a base para Ribas',a:'Ver os chamados'}])}
    ${card('Oficinas terceiras',table([['Oficina'],['OS','r'],['Tempo na oficina','r'],['Retrabalho','r'],['Horas cobradas contra o padrão','r']],[
      ['Vale das Carretas','64','2,4 dias','5,1%','1% acima'],['Oficina Ribas','38','3,1 dias',st_('w','8,4%'),st_('w','18% acima')],['Diesel Center','12','2,9 dias','4,2%','3% abaixo']]),{sub:'O padrão é a mediana das horas do mesmo serviço em todas as oficinas',table:false})}
    ${card('Prestadores de socorro',table([['Prestador'],['Chamados','r'],['Chegou na previsão','r'],['Resolveu na 1ª ida','r'],['Pane voltou','r'],['Fatura contestada','r']],[
      ['Rota Sul Socorro 24h','21',st_('w','10 de 21'),'76%',st_('w','3'),'R$ 5,1 mil'],['Socorro Cerrado','11','8 de 11','82%','1','R$ 0'],['Equipe própria','24','22 de 24','88%','1','não se aplica']]),{sub:'Quatro números, sem nota inventada; o prestador vê os mesmos',table:false})}`),{et:'Parceiros aparecem quando houver OS em oficina terceira ou chamado com prestador',eh:'Cadastre as oficinas e os prestadores e registre o valor cobrado em cada OS de fora.',ea:'Cadastrar parceiro',ei:'handshake'});
};

/* ---------- drill-down ---------- */
const crumb=(parts)=>`<div class="crumb">${parts.map((p,i)=>i<parts.length-1?`<span class="cb">${p}</span>${I('caret-right','s12')}`:`<b>${p}</b>`).join('')}</div>`;
const inh=`<div class="inh">${['Últimos 30 dias','Todas as bases','Rodotrem'].map(c=>`<span class="fc on">${c}${I('x','s12')}</span>`).join('')}<span class="mut sm">Filtros que vieram da Prevenção</span></div>`;
const CALLS=[['141','SUZ4E21','Perda de força','Preventiva de combustível vencida há 1.800 km','R$ 6.920'],['133','RTA9C51','Superaquecimento','Preventiva de arrefecimento vencida há 12 dias','R$ 11.480'],['129','MSK7H40','Freio travado','Preventiva de freio vencida há 2.100 km','R$ 5.240'],['126','QRT1Z99','Pneu estourado','Rodízio vencido há 9 mil km','R$ 3.110'],['121','SUZ4E21','Vazamento de ar','Preventiva de freio vencida há 900 km','R$ 2.880'],['118','RTA2B33','Freio travado','Preventiva de freio vencida há 3.400 km','R$ 4.760'],['114','QTB8F02','Superaquecimento','Preventiva de arrefecimento vencida há 20 dias','R$ 3.390'],['109','MSK7H40','Cubo travado','Lubrificação vencida há 4 mil km','R$ 2.150'],['102','RTA9C51','Perda de força','Preventiva de combustível vencida há 2.600 km','R$ 1.350']];
const PARTS=[
  {k:'pv',l:'Preventiva vencida',n:'9 chamados',v:'R$ 41,3 mil',sp:[24,30,28,33,36,41]},
  {k:'ck',l:'Checklist sem OS',n:'11 chamados',v:'R$ 19 mil',sp:[10,12,11,13,14,19]},
  {k:'rt',l:'Retrabalho',n:'6 chamados',v:'R$ 12 mil',sp:[8,9,10,9,10,12]},
  {k:'pn',l:'Pneu no limite',n:'5 chamados',v:'R$ 11,7 mil',sp:[10,10,9,11,11,11.7]},
];
const REC={
  pv:{t:'Preventiva vencida',sum:'R$ 41,3 mil',rows:CALLS,
    bulk:'Agendar os 4 na agenda',at:'Ainda vencida hoje',as:'4 veículos com a mesma preventiva atrasada',
    act:[['SUZ4E21','Preventiva de freio','vencida há 2.100 km','Agendar'],['RTA9C51','Arrefecimento','vencida há 14 dias','Agendar'],['QTB8F02','Arrefecimento','vencida há 22 dias','Agendar'],['MSK7H40','Lubrificação do cubo','vencida há 4.300 km','Agendar']]},
  ck:{t:'Checklist sem OS',sum:'R$ 19 mil',rows:[['138','RTA2B33','Vazamento de ar','Mangueira reprovada em 02/12, sem OS','R$ 4.120'],['131','MSK7H40','Luz de freio','Lanterna reprovada em 25/11, sem OS','R$ 2.300'],['127','QRT1Z99','Pneu furado','Calibragem reprovada em 20/11, sem OS','R$ 2.980'],['119','SUZ4E21','Superaquecimento','Nível de água reprovado em 12/11, sem OS','R$ 3.410'],['112','RTA9C51','Freio travado','Lona reprovada em 08/11, sem OS','R$ 2.760']],
    bulk:'Abrir as 3 OS',at:'Reprovados que ainda não têm OS',as:'3 itens apontados no checklist, nenhum serviço aberto',
    act:[['RTA2B33','Mangueira de ar','reprovada em 06/12','Abrir OS'],['QTB8F02','Lanterna traseira','reprovada em 09/12','Abrir OS'],['SUZ4E21','Calibragem do 2º eixo','reprovada em 11/12','Abrir OS']]},
  rt:{t:'Retrabalho',sum:'R$ 12 mil',rows:[['136','RTA9C51','Cubo travado','Cubo trocado há 12 dias na Oficina Ribas','R$ 3.880'],['124','MSK7H40','Freio travado','Lona trocada há 21 dias na Vale das Carretas','R$ 2.640'],['117','SUZ4E21','Vazamento de combustível','Mangueira trocada há 9 dias na própria','R$ 2.150'],['108','QTB8F02','Cubo travado','Rolamento trocado há 30 dias na Oficina Ribas','R$ 1.920']],
    at:'Os serviços que voltaram',as:'Abra o serviço original para ver quem fez, a peça e a garantia',
    act:[['RTA9C51','OS 1012 · cubo e rolamento','Oficina Ribas, 29/11','Ver o serviço original'],['MSK7H40','OS 0998 · lona de freio','Vale das Carretas, 20/11','Ver o serviço original'],['SUZ4E21','OS 1031 · mangueira','Equipe 2 Três Lagoas, 02/12','Ver o serviço original']]},
  pn:{t:'Pneu no limite',sum:'R$ 11,7 mil',rows:[['134','QRT1Z99','Pneu estourado','Sulco de 2 mm no último checklist','R$ 3.110'],['122','RTA2B33','Pneu estourado','Sulco de 3 mm, rodízio vencido','R$ 2.840'],['115','MSK7H40','Pneu furado','Sulco de 2 mm no último checklist','R$ 2.210']],
    bulk:'Programar as 3 trocas',at:'Pneus para trocar',as:'Rodando hoje abaixo de 4 mm de sulco',
    act:[['SUZ4E21','Fogo 004812 · 2º eixo','3 mm de sulco','Programar'],['RTA9C51','Fogo 003390 · 3º eixo','3 mm de sulco','Programar'],['QTB8F02','Fogo 005127 · 1º eixo','4 mm de sulco','Programar']]},
};
const partRow=(p,sel,hov)=>`<div class="prow ${p.k===sel?'on':''} ${p.k===hov?'hov':''}"><div class="pl"><b>${p.l}</b><span>${p.n}</span></div>${spark(p.sp,{w:72,h:26})}<b class="pvv">${p.v}</b>${I('caret-right','s14')}</div>`;
const parts=(sel,hov)=>`<div class="isl partl"><div class="plh"><h3>Pelo sinal que avisou antes</h3><span class="sub">Últimos 6 meses ao lado de cada parte</span></div>${PARTS.map(p=>partRow(p,sel,hov)).join('')}<div class="sumline">${I('check','s14')}As partes somam R$ 84 mil, o número de cima</div></div>`;
const recPanel=(k,o={})=>{const r=REC[k],rows=o.long?[...r.rows,...r.rows,...r.rows].slice(0,8):r.rows.slice(0,5);
  return `<div class="isl rpan"><div class="lh"><div class="cht"><h3>${r.t}</h3><span class="sub">${o.long?'212 chamados':r.rows.length===9?'9 chamados':r.rows.length+' chamados'}, do que mais custou</span></div><span class="sp"></span><span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span></div>
  ${rows.map((c,i)=>`<div class="lr ${i===0&&!o.long?'hov':''}"><span class="lid">Chamado ${c[0]}</span>${plt(c[1])}<div class="what"><b>${c[2]}</b><span>${c[3]}</span></div><b class="r">${c[4]}</b>${I('caret-right','s14')}</div>`).join('')}
  ${o.long?`<div class="dots-load"><i></i><i></i><i></i></div><div class="sumline mut">${I('info','s14')}Mostrando 8 de 212; os próximos carregam ao rolar</div>`:`<div class="rfoot">${r.rows.length>5?`<span class="lk">Ver os ${r.rows.length}${I('caret-right','s12')}</span>`:'<span></span>'}<div class="sumline">${I('check','s14')}A lista soma ${r.sum}, igual à parte</div></div>`}</div>
  ${o.long?'':`<div class="isl actb"><div class="ah"><span class="ib w">${I('lightning')}</span><div class="cht"><h3>${r.at}</h3><span class="sub">${r.as}</span></div>${r.bulk?`<span class="btn">${r.bulk}</span>`:''}</div>${r.act.map(a=>`<div class="ar">${plt(a[0])}<div class="what"><b>${a[1]}</b><span>${a[2]}</span></div>${k==='rt'?`<span class="lk">${a[3]}${I('caret-right','s12')}</span>`:`<span class="btn grey sm">${a[3]}</span>`}</div>`).join('')}</div>`}`;};
const dhead=(cross)=>`<div class="dh2"><div class="bigv"><b>R$ 84 mil</b><span>em 31 panes evitáveis, últimos 30 dias</span></div><div class="dha"><span class="lk">${I('question','s14')}Por que este número?</span><span class="btn grey">${I(cross?'shield-check':'currency-circle-dollar')}${cross?'Ver em Prevenção':'Ver em Custo'}</span></div></div>`;
const drill=(s)=>{
  if(s==='cross') return ws(`${crumb(['Custo','Panes evitáveis'])}${dhead(1)}<div class="nt p">${I('arrows-left-right')}<span>O mesmo recorte, agora como parte do custo: <b>14% do custo do mês</b>, junto de peças, mão de obra e pneus.</span></div>
    <div class="isl p"><div class="ch"><div class="cht"><h3>Do que é feito o custo dessas panes</h3><span class="sub">Cada parte abre os chamados que a somam</span></div></div>${hbars([['Horas paradas',38,'R$ 38 mil'],['OS que a pane gerou',24,'R$ 24 mil'],['Socorro',17,'R$ 17 mil'],['Peças de kit perdidas',5,'R$ 5 mil']])}<div class="sumline">${I('check','s14')}As partes somam R$ 84 mil</div></div>`);
  if(s==='reg') return drillReg();
  const sel={pv:'pv',ck:'ck',rt:'rt',pn:'pn',muitos:'pv',listavazia:'pn'}[s];
  const path=sel?['Prevenção','Panes evitáveis',PARTS.find(p=>p.k===sel).l]:['Prevenção','Panes evitáveis'];
  let right;
  if(s==='comp') right=`<div class="isl rpan pick">${FX.empty({icon:'list',title:'Escolha uma parte para ver os chamados',hint:'A lista aparece aqui, soma o valor da parte e termina no que dá para fazer agora.',action:'<span class="btn grey">Começar pela maior: Preventiva vencida</span>'})}</div>`;
  else if(s==='listavazia') right=`<div class="isl rpan pick">${FX.empty({icon:'magnifying-glass',title:'Nenhuma pane por pneu no limite na base Ribas',hint:'A parte também é zero neste recorte. Tire o filtro da base para ver a frota toda.',action:'<span class="btn grey">Tirar o filtro da base</span>'})}</div>`;
  else right=recPanel(sel,{long:s==='muitos'});
  return ws(`${crumb(path)}${s==='listavazia'?inh.replace('Rodotrem','Base Ribas'):inh}${dhead()}<div class="dsplit">${parts(sel,s==='comp'?'pv':null)}<div class="rcol">${right}</div></div>`);
};
const drillReg=()=>{
  return ws(`${crumb(['Prevenção','Panes evitáveis','Preventiva vencida','Chamado 141'])}
    <div class="rec"><div class="isl p"><div class="rh"><div><span class="eb">Chamado 141 · pane evitável</span><h2>${plt('SUZ4E21')} Perda de força</h2><span class="mut">Fazenda Santa Rita, talhão 14 · 11/12 às 09:22</span></div><span class="btn grey">${I('identification-card')}Ficha do veículo</span></div>
      <div class="sig">${I('shield-check')}<div><b>Preventiva de combustível vencida há 1.800 km</b><span>Plano "Cavalo florestal", troca do filtro a cada 30 mil km. Venceu em 28/11, adiada por "veículo em viagem".</span></div><span class="lk">Ver o plano${I('caret-right','s12')}</span></div>
      <ol class="tline">${[['warning','Parou','09:22'],['paper-plane-tilt','Pedido pelo motorista','09:24'],['navigation-arrow','Rota Sul saiu com o kit','09:44'],['map-pin','Chegou, 17 min depois da previsão','10:52'],['wrench','Trocou o filtro e a mangueira','11:40'],['check-circle','Voltou a rodar, confirmado pelo motorista','12:05']].map(t=>`<li><span class="dt">${I(t[0],'s14')}</span><b>${t[1]}</b><span class="t">${t[2]}</span></li>`).join('')}</ol></div>
      <div class="isl p"><h3 class="h3 mb">Custo real da pane</h3>${hbars([['Horas paradas',2.7,'2h 43min · R$ 2.720'],['Socorro',1.9,'R$ 1.940'],['OS 1058',1.3,'R$ 1.310'],['Bomba de escorva perdida',.21,'R$ 210']],{click:false})}<div class="sumline">${I('check','s14')}Total R$ 6.920</div>
      <div class="links"><span class="lk">${I('wrench','s14')}OS 1058${I('caret-right','s12')}</span><span class="lk">${I('handshake','s14')}Rota Sul${I('caret-right','s12')}</span><span class="lk">${I('package','s14')}Kit de perda de força${I('caret-right','s12')}</span></div></div></div>`);
};

/* ---------- fichas ---------- */
const lifeLane=(l,segs)=>`<div class="ll"><span class="lln">${l}</span><div class="llt">${segs}</div></div>`;
const FT={'veiculo': 'SUZ4E21', 'novo': 'TRK5A10', 'perm': 'SUZ4E21', 'loading': 'SUZ4E21', 'componente': 'Lona de freio', 'peca': 'Lona de freio 4707', 'pneu': 'Pneu fogo 004812', 'parceiro': 'Oficina Ribas'};
const ficha=(s)=>{let h=ficha0(s);if(['componente','peca','pneu'].includes(s)){const i=h.lastIndexOf('<div class="nt ');const nt=h.slice(i,h.lastIndexOf('</div>'));h=h.slice(0,i)+'</div>';const a=h.indexOf('</div></div></div>',h.indexOf('class="fhs"'))+18;h=h.slice(0,a)+nt+h.slice(a);}return `<i class="hubon" hidden data-k="fichas" data-t="${FT[s]}"></i>`+h;};
const ficha0=(s)=>{
  if(s==='loading') return loading();
  if(s==='veiculo'||s==='novo'||s==='perm'){const nw=s==='novo',np=s==='perm';
    return ws(`<div class="fh isl p"><div class="fhl"><span class="ib lg">${I('truck','s20')}</span><div><b>${nw?'Frota 2210 · Scania R 560 2026':'Frota 1187 · Volvo FH 540 2017'}</b><span class="mut">Cavalo de rodotrem · Base Três Lagoas · Transportadora Demo</span></div></div>
      <div class="fhs"><div><span>Km rodados</span><b>${nw?'18.200':'1,12 milhão'}</b></div><div><span>Custo por km na vida</span><b>${np?'<span class="mut">sem permissão</span>':nw?'R$ 0,94':'R$ 3,48'}</b></div><div><span>Panes em 12 meses</span><b>${nw?'0':'7, 3 evitáveis'}</b></div></div></div>
    ${nw?`<div class="nt p">${I('info')}<span><b>Pouca história ainda.</b> Com 3 meses e nenhuma pane, a ficha mostra o que já aconteceu; a hora de trocar e a comparação com a frota aparecem depois de 6 meses.</span></div>`:''}
    <div class="two">${np?`<div class="isl p">${FX.empty({icon:'lock-simple',title:'Custo deste veículo',hint:'Você vê panes, preventiva e checklists. O custo precisa da permissão "Ver custos".'})}</div>`:card('Custo por km, de onde vem',`${legend([['Peças'],['Mão de obra'],['Pneus'],['Socorro']])}${cols(nw?['Out','Nov','Dez']:['1º tri','2º tri','3º tri','4º tri'],4,nw?[[.4,.3,.1,0],[.5,.3,.1,0],[.5,.3,.2,0]]:[[1.3,.8,.6,.2],[1.4,.9,.6,.3],[1.5,.9,.7,.4],[1.6,1.0,.7,.5]],{w:540,h:220,max:4,step:1,fy:t=>'R$ '+t.toFixed(2).replace('.',',')})}`,{sub:'Por trimestre, em 2026'})}
      ${np?'':card('A hora de trocar',nw?FX.empty({icon:'clock',title:'Aparece depois de 6 meses',hint:'A conta usa a média do custo por km em 6 meses.'}):line(['Jan','Mar','Mai','Jul','Set','Nov'],null,{w:540,h:220,min:2,max:4.5,ticks:[2,2.5,3,3.5,4,4.5],fy:t=>'R$ '+t.toFixed(2).replace('.',','),series:[{v:[2.7,2.9,3.1,3.35,3.6,3.9],c:'s1'}],ref:3.3,refLabel:'Novo: R$ 3,30 por km',mark:3,markTip:'<b>Julho</b><span>Passou o custo de um novo</span><span>Desde então: R$ 21 mil a mais</span>'}),{sub:'Custo por km em média de 6 meses, contra um novo'})}</div>
    ${card('A vida dele, tudo ligado',`<div class="life"><div class="ll hd"><span class="lln"></span><div class="llt">${['2025','Jan','Abr','Jul','Out','Dez'].map(m=>`<span>${m}</span>`).join('')}</div></div>
      ${lifeLane('Transportadora',`<i class="seg" style="left:0;width:100%">Transportadora Demo</i>`)}
      ${lifeLane('Base',`<i class="seg m" style="left:0;width:38%">Ribas</i><i class="seg" style="left:38.5%;width:61.5%">Três Lagoas</i>`)}
      ${lifeLane('Conjunto',`<i class="seg m" style="left:0;width:55%">C-214</i><i class="seg m" style="left:55.5%;width:44.5%">C-320</i>`)}
      ${lifeLane('Panes',[[14,0],[33,1],[47,0],[61,1],[72,0],[88,1],[96,0]].map(p=>`<i class="pn ${p[1]?'ev':''}" style="left:${p[0]}%" title="${p[1]?'Pane evitável':'Pane'}"></i>`).join(''))}
      ${lifeLane('Preventiva',[[8,1],[24,1],[41,1],[58,0],[74,1],[91,0]].map(p=>`<i class="pv ${p[1]?'':'late'}" style="left:${p[0]}%"></i>`).join(''))}
      ${lifeLane('Checklist',[[20,0],[45,1],[70,0],[86,1]].map(p=>`<i class="ck ${p[1]?'nc':''}" style="left:${p[0]}%"></i>`).join(''))}
      <div class="lgd"><span><i class="pnk"></i>Pane</span><span><i class="pnk ev"></i>Pane evitável</span><span><i class="pvk"></i>Preventiva no prazo</span><span><i class="pvk late"></i>Preventiva atrasada</span><span><i class="ckk nc"></i>Item reprovado</span></div></div>`,{sub:'Cada marca abre o registro: o chamado, a OS, a preventiva, o checklist',table:true})}
    <div class="three">${[['shield-check','Preventiva de freio vencida há 2.100 km','Agendar',1],['clipboard-text','Mangueira de ar reprovada no checklist de 06/12, sem OS','Abrir OS',1],['tire','Pneu da 2ª posição com 4 mm de sulco','Ver o pneu',0]].map(r=>`<div class="nowc"><span class="ib ${r[3]?'w':''}">${I(r[0])}</span><span>${r[1]}</span><span class="lk">${r[2]}${I('caret-right','s12')}</span></div>`).join('')}</div>`);}
  if(s==='componente') return ws(`<div class="fh isl p"><div class="fhl"><span class="ib lg">${I('disc','s20')}</span><div><b>Sistema de freio</b><span class="mut">186 veículos com o componente</span></div></div><div class="fhs"><div><span>Km entre falhas</span><b>41 mil km</b></div><div><span>Falhas em 90 dias</span><b>47, 9 repetidas</b></div><div><span>Do socorro na estrada</span><b>18%</b></div></div></div>
    <div class="two">${card('Km entre falhas, por modelo',hbars([['Volvo FH 540',38,'38 mil km',1,'w'],['Scania R 560',46,'46 mil km'],['Mercedes Actros',44,'44 mil km'],['Carreta Randon',52,'52 mil km']],{max:60}),{sub:'Quanto maior, melhor'})}${card('Peças e fornecedores envolvidos',table([['Peça'],['Fornecedor'],['Vezes','r'],['Retrabalho','r']],[['Lona 4707','Fras-le','61','4%'],['Lona 4707','Cobreq','22',st_('w','11%')],['Tambor 16.5"','Master','14','2%']]),{sub:'Últimos 12 meses',table:false})}</div>
    <div class="nt w">${I('warning')}<span><b>Sem plano de preventiva que cubra este componente em 14 veículos.</b> Eles somam 61% das falhas de lona.</span><span class="a">Ver os 14 veículos${I('caret-right','s12')}</span></div>`);
  if(s==='peca') return ws(`<div class="fh isl p"><div class="fhl"><span class="ib lg">${I('package','s20')}</span><div><b>Jogo de lona, freio</b><span class="mut">Em 3 depósitos</span></div></div><div class="fhs"><div><span>Saem por mês</span><b>38 jogos</b></div><div><span>O estoque cobre</span><b>6 dias</b></div><div><span>Faltas que pararam veículo</span><b>6 · R$ 18 mil</b></div></div></div>
    <div class="two">${card('Preço por fornecedor',line(['Jul','Ago','Set','Out','Nov','Dez'],null,{w:540,h:220,min:300,max:420,ticks:[300,340,380,420],fy:t=>'R$ '+t,series:[{v:[342,346,352,362,372,380],c:'s1'},{v:[336,336,340,344,346,348],c:'s2'}]})+legend([['Fras-le'],['Cobreq']]),{sub:'Preço de compra do jogo, pelas notas'})}${card('Onde é consumida',hbars([['Volvo FH 540',16,'16 jogos por mês'],['Scania R 560',11,'11 jogos por mês'],['Carreta Randon',8,'8 jogos por mês']]),{sub:'Por modelo, nos últimos 90 dias'})}</div>
    <div class="nt p">${I('lightbulb')}<span><b>Estoque de segurança de 8 jogos em Água Clara se paga em 9 dias.</b> É onde faltou 5 das 6 vezes.</span><span class="a">Ajustar o mínimo${I('caret-right','s12')}</span></div>`);
  if(s==='pneu') return ws(`<div class="fh isl p"><div class="fhl"><span class="ib lg">${I('tire','s20')}</span><div><b>Michelin X Multi 295/80</b><span class="mut">2ª vida · no SUZ4E21, 2º eixo, lado esquerdo de fora</span></div></div><div class="fhs"><div><span>Km na vida toda</span><b>186 mil km</b></div><div><span>Custo por km</span><b>R$ 0,019</b></div><div><span>Garantia</span><b>até 10/01/2027</b></div></div></div>
    ${card('As vidas deste pneu',`<div class="life">${lifeLane('Vida',`<i class="seg" style="left:0;width:58%">Nova · 112 mil km · R$ 0,018 por km</i><i class="seg m" style="left:58.5%;width:41.5%">Recapada na Vipal · 74 mil km até agora</i>`)}${lifeLane('Posição',`<i class="seg m" style="left:0;width:30%">1º eixo</i><i class="seg m" style="left:30.5%;width:69.5%">2º eixo</i>`)}${lifeLane('Sulco',[[10,'16'],[30,'12'],[50,'7'],[60,'15'],[80,'11'],[96,'9']].map(p=>`<i class="sulc" style="left:${p[0]}%"><b>${p[1]} mm</b></i>`).join(''))}</div>`,{sub:'Cada medida de sulco vem de uma inspeção',table:true})}
    <div class="nt w">${I('warning')}<span><b>Trocado de novo em 21/11 dentro da garantia, sem acionamento.</b></span><span class="a">Acionar garantia${I('caret-right','s12')}</span></div>`);
  return ws(`<div class="fh isl p"><div class="fhl"><span class="ib lg">${I('garage','s20')}</span><div><b>Oficina terceira</b><span class="mut">Freio, suspensão e elétrica · 38 OS em 90 dias</span></div></div><div class="fhs"><div><span>Tempo na oficina</span><b>3,1 dias</b></div><div><span>Retrabalho</span><b>8,4%</b></div><div><span>Horas cobradas contra o padrão</span><b>18% acima</b></div></div></div>
    <div class="two">${card('Horas cobradas no mesmo serviço',hbars([['Troca de lona, por eixo',3.3,'3,3 h · padrão 2,8 h',1,'w'],['Regulagem de freio',1.1,'1,1 h · padrão 1,0 h'],['Troca de bolsa de ar',2.4,'2,4 h · padrão 2,0 h',1,'w']],{max:4}),{sub:'O padrão é a mediana do serviço em todas as oficinas'})}${card('Faturas',table([['Mês'],['Cobrado','r'],['Contestado','r'],['Recuperado','r']],[['Dezembro','R$ 48 mil','R$ 3,1 mil','em análise'],['Novembro','R$ 61 mil','R$ 2,4 mil','R$ 2,4 mil'],['Outubro','R$ 52 mil','R$ 0','não se aplica']]),{sub:'Cobrado contra o aprovado',table:false})}</div>`);
};

/* ---------- entender o número ---------- */
const ent=(s)=>{const base=custo('ok');let ov='';
  if(s==='porque') ov=`<div class="ovl side"><div class="sheet-r"><div class="h"><h3>Por que R$ 96 mil?</h3><p>Custo da espera · últimos 30 dias</p><span class="x">${I('x')}</span></div><div class="b">
    <div class="calc">${[['Esperando peça','58 h × R$ 1.000','R$ 58.000'],['Esperando aprovação','21 h × R$ 1.000','R$ 21.000'],['Esperando box','11 h × R$ 1.000','R$ 11.000'],['Serviço de fora','6 h × R$ 1.000','R$ 6.000']].map(r=>`<div class="cr"><span>${r[0]}</span><span class="mut">${r[1]}</span><b>${r[2]}</b></div>`).join('')}<div class="cr tot"><span>Total</span><span></span><b>R$ 96.000</b></div></div>
    <div class="nt p">${I('info')}<span>R$ 1.000 é a hora parada do rodotrem, configurada em Metas e alertas. As horas vêm das pausas de cada OS com o motivo.</span></div>
    <div class="nt">${I('seal-check')}<span>Baseado em 97% das OS: 4 OS sem motivo de pausa ficaram de fora.</span><span class="a">Ver as 4 OS</span></div></div><div class="f"><span class="btn grey">Ver as 96 horas</span></div></div></div>`;
  if(s==='info') ov=`<div class="pop" style="left:540px;top:228px"><b>Custo da espera</b><p>Quanto custou, em reais, o veículo ficar parado esperando: peça, aprovação, box ou serviço de fora.</p><p class="mut">Ajuda a decidir onde ter estoque de segurança e quem aprova mais rápido.</p><span class="lk">Ver como é calculado${I('caret-right','s12')}</span></div>`;
  if(s==='guia1'||s==='guia3'){const g1=s==='guia1';ov=`<div class="spot" style="${g1?'left:252px;top:150px;width:1164px;height:150px':'left:252px;top:520px;width:1164px;height:380px'}"></div><div class="gstep" style="${g1?'left:600px;top:320px':'left:600px;top:380px'}"><span class="gs">${g1?'1':'3'} de 4</span><b>${g1?'O veredito diz se o mês vai bem':'Acima da linha, trocar sai mais barato'}</b><p>${g1?'Cada número traz a meta da empresa e a variação contra o mês anterior. O selo diz se o dado está completo.':'Cada ponto é um veículo. Os que passaram da linha custam mais por km do que um novo com a parcela.'}</p><p class="tip">${I('lightbulb','s14')}${g1?'Dica: o "i" de cada número explica a conta.':'Dica: clique no ponto para abrir a ficha do veículo.'}</p><div class="gf"><span class="mut">Pular</span><span class="btn sm">${g1?'Próximo':'Próximo'}</span></div></div>`;}
  if(s==='glossario') ov=`<div class="ovl side"><div class="sheet-r"><div class="h"><h3>O que é cada coisa</h3><p>Custo</p><span class="x">${I('x')}</span></div><div class="b gl">${[['Custo por km','Custo de manutenção dividido pelos km rodados no período, pelas leituras de km.'],['Custo da espera','Horas de veículo parado esperando, vezes a hora parada do tipo de veículo.'],['Garantia perdida','Peça com série trocada de novo enquanto a garantia valia, sem acionamento.'],['Hora de trocar','Quando o custo por km em 6 meses passa o de um veículo novo com a parcela.'],['Selo de confiança','Quanto dos registros tem todos os campos que o número precisa.']].map(g=>`<div class="gi"><b>${g[0]}</b><span>${g[1]}</span></div>`).join('')}<div class="ask2"><span>Isso ajudou?</span><span class="btn grey sm">Sim</span><span class="btn grey sm">Não</span></div></div></div></div>`;
  if(s==='nudge') ov=`<div class="nudge">${I('question','s16')}<span><b>Primeira vez no Custo?</b> Um guia de 4 passos mostra como ler a tela.</span><span class="btn sm">Ver o guia</span><span class="x">${I('x','s14')}</span></div>`;
  return base+ov;};

/* ---------- configurar, simular, perguntar ---------- */
const cfgT={dados:['dados','Qualidade do dado'],metas:['metas','Metas e alertas'],alerta:['metas','Metas e alertas'],sim:['fichas','Trocar ou manter'],simsem:['fichas','Trocar ou manter'],ask:['ask','Perguntar'],asknao:['ask','Perguntar']};
const cfg=(s)=>`<i class="hubon" hidden data-k="${cfgT[s][0]}" data-t="${cfgT[s][1]}"></i>`+cfg0(s);
const cfg0=(s)=>{
  if(s==='dados') return ws(`${fbar([['Últimos 30 dias',1],['Todas as bases']],{cmp:false})}${verdict([{l:'OS completas',v:'86',u:'%',d:'com km, componente e motivo de pausa',m:{t:'Meta 95%',ok:0,p:86,g:95}},{l:'Leituras de km para revisar',v:'14',d:'abaixo da anterior ou fora do ritmo'},{l:'Chamados informados pela torre',v:'9',u:'de 56',d:'socorro de terceiro sem Truck'}],'ok')}
    ${card('O que falta, por campo e por base',table([['Campo'],['Três Lagoas','r'],['Água Clara','r'],['Ribas','r'],['Afeta']],[['Km de entrada na OS','2%',st_('w','19%'),'4%','Custo por km, km entre falhas'],['Componente do serviço','3%','6%',st_('w','14%'),'Falhas que se repetem, pane evitável'],['Motivo da pausa','1%','4%','5%','Custo da espera, tempo na oficina'],['Hora da pane no chamado','0%','2%','8%','Tempo parado']]),{sub:'Percentual de registros sem o campo',table:false})}
    ${act('Para completar agora',table([['Registro'],['Falta'],['Quem registrou'],['']],[['OS 1049 · RTA2B33','Km de entrada','Água Clara, Pedro Souza',`<span class="btn grey sm">Completar</span>`],['OS 1046 · MSK7H40','Componente de 2 serviços','Ribas, Ana Costa',`<span class="btn grey sm">Completar</span>`],['Leitura de 09/12 · SUZ4E21','Km abaixo da anterior','Portaria Três Lagoas',`<span class="btn grey sm">Revisar</span>`]])+more('3 de 61 registros, os que mais pesam primeiro'))}`);
  if(s==='metas'||s==='alerta') return ws(`<div class="two">${card('Metas da empresa',`<div class="goals">${[['Disponibilidade da frota','93%'],['Custo por km','R$ 3,00'],['Preventiva em dia','90%'],['Retrabalho','até 5%'],['Panes evitáveis no mês','até R$ 50 mil'],['Tempo na oficina','3 dias']].map(g=>`<div class="gr2"><span>${g[0]}</span><span class="inp">${g[1]}</span></div>`).join('')}<div class="gr2"><span>Hora parada do rodotrem</span><span class="inp">R$ 1.000</span></div><div class="gr2"><span>Custo por km de um rodotrem novo, com a parcela</span><span class="inp">R$ 3,30</span></div></div>`,{sub:'Aparecem como linha nos gráficos e barra no veredito',table:false})}
    ${card('Alertas',`<div class="alerts">${[['Projeção do mês passa o orçamento','Diretoria e controladoria',1],['Custo por km de um veículo passa o do grupo em 25%','Gerência de manutenção',1],['Pane evitável nova','Coordenação da base',1],['Peça de kit fora há mais de 2 dias','Almoxarifado',0]].map(a=>`<div class="al"><span class="sw ${a[2]?'on':''}"></span><div class="tx"><b>${a[0]}</b><span>${a[1]}</span></div></div>`).join('')}<span class="lk">${I('plus','s14')}Novo alerta</span></div>`,{sub:'Por desvio, além de vencimento',table:false})}</div>
    ${s==='alerta'?`<div class="ovl"><div class="dlg" style="width:min(560px,100%)"><div class="h"><h3>Novo alerta</h3><span class="x">${I('x')}</span></div><div class="b"><div class="fld"><label>Quando</label><div class="inp">O custo por km do pneu de uma marca piorar</div></div><div class="g2"><div class="fld"><label>Mais de</label><div class="inp">10% em 30 dias</div></div><div class="fld"><label>Avisar</label><div class="inp">${I('users','s14')}Compras e gerência</div></div></div><div class="nt p">${I('info')}<span>Nos últimos 90 dias, este alerta teria tocado 2 vezes.</span></div></div><div class="f"><span class="btn grey">Cancelar</span><span class="btn">Criar alerta</span></div></div></div>`:''}`);
  if(s==='sim'||s==='simsem') return ws(`<div class="sim"><div class="isl p simin"><h3 class="h3">Trocar o veículo</h3><div class="fld"><label>Veículo</label><div class="inp">${plt('SUZ4E21')} Frota 1187 · 9 anos</div></div>
    <div class="fld"><label>Comparar</label><div class="seg2"><span class="on">Trocar agora</span><span>Daqui a 6 meses</span></div></div>
    <div class="fld"><label>Custo por km do novo, com a parcela</label><div class="inp ${s==='simsem'?'empty':''}">${s==='simsem'?'Não configurado':'R$ 3,30'}</div></div><div class="fld"><label>Km por mês</label><div class="inp">9.800 km, média dos últimos 6 meses</div></div></div>
    ${s==='simsem'?`<div class="isl tall">${FX.empty({icon:'currency-circle-dollar',title:'Falta o custo de um veículo novo',hint:'A conta compara o custo por km deste veículo com o de um novo. Configure em Metas e alertas.',action:'<span class="btn">Configurar</span>',canvas:1})}</div>`:`<div class="isl p simout"><span class="eb">Em 6 meses</span><div class="bigv"><b>Trocar agora economiza R$ 35 mil</b></div><span class="mut">O custo por km dele subiu R$ 0,20 a cada 3 meses; um novo fica em R$ 3,30.</span>
    ${line(['Jan','Fev','Mar','Abr','Mai','Jun'],null,{w:640,h:220,min:3,max:4.6,ticks:[3,3.4,3.8,4.2,4.6],fy:t=>'R$ '+t.toFixed(2).replace('.',','),series:[{v:[3.9,4.0,4.06,4.13,4.2,4.27],c:'s2'},{v:[3.3,3.3,3.3,3.3,3.3,3.3],c:'s1'}]})}${legend([['Trocar agora'],['Manter este']].map((l,i)=>[l[0],i?'s2':'s1']))}
    <div class="nt">${I('info')}<span>Projeção pela tendência dos últimos 12 meses. Não conta revenda nem prazo de entrega do novo.</span></div></div>`}</div>`);
  if(s==='ask'||s==='asknao') return ws(`<div class="ask"><div class="q">${I('sparkle')}<span>${s==='ask'?'Quanto gastei com freio nos rodotrens de Três Lagoas em novembro?':'Qual motorista quebra mais o freio?'}</span></div>
    ${s==='ask'?`<div class="isl p ans"><b class="av">R$ 47.300 em 38 OS de freio, 12% do custo dos rodotrens da base.</b><span class="mut">Peças R$ 29.100, mão de obra R$ 14.900 e socorro R$ 3.300. É 9% acima de outubro, puxado pela lona da Fras-le.</span>
      <div class="src"><span class="seal">${I('seal-check','s14')}Baseado em 36 de 38 OS completas</span><span class="lk">Ver as 38 OS${I('caret-right','s12')}</span><span class="lk">Abrir em Custo, com estes filtros${I('caret-right','s12')}</span></div></div>`:`<div class="isl p ans"><b class="av">Não respondo esta.</b><span class="mut">O Truck não liga pane a motorista para não virar busca de culpado e não atrapalhar o registro. Dá para ver as panes de freio por veículo, componente e trecho.</span><div class="src"><span class="lk">Panes de freio por veículo${I('caret-right','s12')}</span></div></div>`}
    <div class="sug">${['Quanto a garantia perdida somou no ano?','Quais carretas passam da hora de trocar?','Onde faltou lona de freio?'].map(t=>`<span class="fc">${t}</span>`).join('')}</div><div class="askin"><span class="mut">Pergunte sobre a frota</span>${I('paper-plane-tilt')}</div></div>`);
  return '';
};

/* ---------- capa tablet and phone ---------- */
const capaT=()=>capaBody('ok',2);
const phoneTiles=(ts)=>`<div class="pv">${ts.map(t=>`<div class="ptl"><span>${t.l}</span><b>${t.v}</b><span class="mt ${t.ok?'ok':'no'}">${I(t.ok?'check-circle':'warning','s14')}${t.m}</span></div>`).join('')}</div>`;
const cel=(s)=>(['pilar','dparts','dlist'].includes(s)?'<i class="hubon" hidden data-k="prev" data-t="Prevenção"></i>':'<i class="hubon" hidden data-k="capa" data-t="Capa"></i>')+cel0(s);
const cel0=(s)=>{
  if(s==='loading') return `<div class="ph">${sk('100%',96,16)}${sk('100%',72,16)}${sk('100%',72,16)}${sk('100%',72,16)}</div>`;
  if(s==='erro') return `<div class="ph">${FX.empty({icon:'wifi-slash',title:'Sem conexão',hint:'Os números de 14:32 continuam aqui. Atualizam quando a conexão voltar.',action:'<span class="btn">Tentar de novo</span>'})}</div>`;
  const pills=(on)=>`<div class="pills">${[['capa','Capa'],['disp','Disponibilidade'],['custo','Custo'],['prev','Prevenção']].map(p=>`<span class="fc ${p[0]===on?'on':''}">${p[1]}</span>`).join('')}<span class="fc">${I('dots-three','s14')}</span></div>`;
  if(s==='capa') return `<div class="ph">${pills('capa')}<div class="pproj"><span class="eb">Dezembro, até o dia 13</span><b>O mês deve fechar em R$ 1,38 milhão</b>${st_('w','6% acima do orçamento')}</div>
    <div class="pgl"><div class="pgh">Precisa de atenção</div>${ATT.slice(0,4).map(r=>`<div class="pli att2"><div class="tx"><span class="aeb">${r.p}</span><b>${r.v}</b><span class="why">${r.why}</span></div><b class="v">${r.imp}</b></div>`).join('')}<div class="pmore lk">Mais 1 fora da meta${I('caret-right','s12')}</div></div>
    <div class="okstrip ph2">${I('check-circle','s16')}<span><b>Dentro da meta:</b> Oficina, Qualidade e Pneus</span></div></div>`;
  if(s==='pilar') return `<div class="ph">${pills('prev')}${phoneTiles([{l:'Panes evitáveis',v:'R$ 84 mil',m:'Acima do limite',ok:0},{l:'Preventiva em dia',v:'86%',m:'Abaixo da meta de 90%',ok:0},{l:'Risco de pane',v:'12 veículos',m:'com sinal aberto',ok:0}])}
    <div class="pcn"><span class="ib w">${I('clipboard-text')}</span><span>3 itens reprovados no checklist viraram pane em menos de 10 dias</span>${I('caret-right','s14')}</div><div class="pnote">${I('desktop','s14')}Gráficos e diagnóstico no notebook</div></div>`;
  const base=`${pills('prev')}${phoneTiles([{l:'Panes evitáveis',v:'R$ 84 mil',m:'Acima do limite',ok:0},{l:'Preventiva em dia',v:'86%',m:'Abaixo da meta de 90%',ok:0}])}`;
  const partsSheet=(cls)=>`<div class="bsh ${cls}"><i class="g"></i><div class="h"><h3>R$ 84 mil em panes evitáveis</h3></div><div class="b">${PARTS.map(p=>partRow(p,cls==='back'?'pv':null,null)).join('')}<div class="sumline">${I('check','s14')}As partes somam R$ 84 mil</div></div></div>`;
  if(s==='dparts') return `<div class="ph">${base}<div class="ovl bot">${partsSheet('front')}</div></div>`;
  if(s==='dlist') return `<div class="ph">${base}<div class="ovl bot">${partsSheet('back')}<div class="bsh front"><i class="g"></i><span class="sbk">${I('arrow-left','s14')}Panes evitáveis</span><div class="h"><h3>Preventiva vencida · R$ 41,3 mil</h3></div><div class="b">${CALLS.slice(0,3).map(c=>`<div class="lr2">${plt(c[1])}<div class="what"><b>${c[2]}</b><span>${c[3]}</span></div><b>${c[4]}</b></div>`).join('')}<span class="lk">Ver os 9 chamados${I('caret-right','s12')}</span><div class="sec">Ainda vencida hoje</div>${REC.pv.act.slice(0,2).map(a=>`<div class="ar"><div class="what"><b>${plt(a[0])}${a[1]}</b><span>${a[2]}</span></div><span class="btn grey sm">Agendar</span></div>`).join('')}</div></div></div></div>`;
  if(s==='pilares') return `<div class="ph">${pills('capa')}${FX.sheet?'':''}<div class="ovl bot"><div class="bsh"><i class="g"></i><div class="h"><h3>Pilares</h3></div><div class="b"><div class="pgr">${PIL.map(p=>`<span class="${p.k==='prev'?'on':''}"><span class="ib">${I(p.i)}</span>${p.n}</span>`).join('')}<span><span class="ib">${I('identification-card')}</span>Fichas</span></div></div></div></div></div>`;
  return '';
};
const celFix=()=>cel0('pilar');

const OVS='.ovl,.spot,.gstep,.nudge,.pop';
const mark=fn=>(...a)=>{const h=fn(...a);return /class="(ovl|spot|gstep|nudge|pop)[ "]/.test(h)?h+'<i class="ovm" hidden></i>':h;};
const R={capa,capaT,disp,custo,ofi,prev,qual,pes,pneu,parc,drill,ficha,ent,cfg,cel,celFix};
Object.keys(R).forEach(k=>R[k]=mark(R[k]));
FX.bind(R);

/* ---------- shell: hub sidebar, guide button, theme ---------- */
function decorate(){
  document.querySelectorAll('fx-app.hub').forEach(a=>{
    const side=a.querySelector('.fx-side');if(side&&!side.classList.contains('hubside'))side.outerHTML=hubSide(a.dataset.hub);
    const r=a.querySelector('.fx-right');if(r&&!r.querySelector('.gbtn'))r.insertAdjacentHTML('afterbegin',`<span class="gbtn" title="Guia da tela">${I('question','s16')}</span><span class="fx-vdiv"></span>`);
    
  });
  document.querySelectorAll('fx-app.hub').forEach(a=>{const h=a.querySelector('.hubon');if(!h)return;const tt=a.querySelector('.fx-tt');if(tt&&tt.textContent!==h.dataset.t)tt.textContent=h.dataset.t;
    a.querySelectorAll('.hs-i').forEach((x,i)=>{const k=[...HUBNAV,...HUBEND][i][0];const on=k===h.dataset.k;if(x.classList.contains('on')!==on)x.classList.toggle('on',on);});
    const ask=a.querySelector('.hs-ask');if(ask&&ask.classList.contains('on')!==(h.dataset.k==='ask'))ask.classList.toggle('on',h.dataset.k==='ask');});
  document.querySelectorAll('.fx-screen').forEach(sc=>{const body=sc.querySelector('.fx-body');if(!body)return;
    const fresh=[...body.querySelectorAll(OVS)];
    if(fresh.length){sc.querySelectorAll(':scope>[data-moved]').forEach(o=>o.remove());fresh.forEach(o=>{o.dataset.moved='1';sc.appendChild(o);});}
    else if(!body.querySelector('.ovm'))sc.querySelectorAll(':scope>[data-moved]').forEach(o=>o.remove());});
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
