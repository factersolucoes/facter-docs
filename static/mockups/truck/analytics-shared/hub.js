/* analytics hub mockup: the coordinating shipper's view, 6 pillars with a summary and deep pages each, drill-down to records and fichas, understanding the number, settings, phone */
(function(){
const ICONS=new URL('icons/',document.currentScript.src).href;
const I=(n,c='s16')=>`<span class="ic ${c}" style="--i:url(${ICONS}${n}.svg)"></span>`;
const sk=(w,h,r)=>`<span class="skl" style="width:${typeof w==='number'?w+'px':w};height:${h}px;${r?`border-radius:${r}px`:''}"></span>`;
const plt=p=>`<span class="plt">${p}</span>`;
const S=['s1','s2','s3','s4'],N=['ac','n2','n3','n4'];

/* ---------- hub navigation: v1-like expandable pillars, the first page of each is its summary ---------- */
const PILLARS=[
  {k:'ativos',n:'Ativos',i:'truck',off:1,qs:[['trocar','Renovação','23 ativos já custam mais que um novo','Quais ativos devo trocar?'],['tamanho','Utilização e tamanho da frota','17 ativos ociosos em 4 unidades','A frota está do tamanho certo?'],['quebra','Confiabilidade','Freio dos rodotrens 2017 lidera as panes','Onde os ativos mais quebram?'],['pneus','Pneus','11 carcaças perdidas no mês','Como estão os pneus?'],['multa','Conformidade','4 autorizações do rodotrem vencem em 15 dias','O que me expõe a multa ou acidente?']]},
  {k:'custo',n:'Custo',i:'currency-circle-dollar',off:1,qs:[['mudou','Variação do custo','Pneus e peças explicam 83% da alta do custo contra novembro','Por que o custo mudou?'],['onde','Onde está o dinheiro','12 ativos somam metade do custo, 8 deles rodotrens de Água Clara','Onde está o dinheiro?'],['espera','Custo da espera','R$ 156 mil parados esperando peça, metade lona de freio','Quanto perco esperando?'],['garantia','Garantia','R$ 18,4 mil cobrados que a garantia cobriria','Estou deixando dinheiro na garantia?'],['sap','Conciliação com o SAP','3 centros de custo não fecham, R$ 41 mil de diferença','Bate com o SAP?']]},
  {k:'ofi',n:'Oficina',i:'wrench',off:0,qs:[['tempo','Tempo da OS','Esperar peça come 24% do tempo da OS','Onde o tempo se perde?'],['carga','Carga das próximas semanas','Faltam 70 horas na semana de 05/01','A oficina dá conta das próximas semanas?'],['equipe','Equipe','Turno da noite passa de 90% de ocupação','A equipe está bem distribuída?'],['retrab','Retrabalho','Oficina Ribas refaz 8,4% dos serviços','Quem refaz serviço?']]},
  {k:'prev',n:'Prevenção',i:'shield-check',off:1,qs:[['panes','Panes evitáveis','R$ 84 mil em 31 panes que dava para evitar','Quais panes dava para evitar?'],['emdia','Preventiva em dia','86%, e a Rota Verde puxa para baixo com 79%','A preventiva está em dia?'],['check','Checklist','17 itens reprovados viraram pane','O checklist está virando conserto?'],['risco','Risco de pane','12 ativos com sinal aberto agora','Quem deve quebrar em seguida?'],['planos','Cobertura dos planos','Cubo e rolamento sem plano em 14 carretas','Falta plano para algum componente?']]},
  {k:'pecas',n:'Peças e estoque',i:'package',off:0,qs:[['falta','Faltas','18 faltas pararam ativos, R$ 156 mil de espera','O que faltou e parou ativo?'],['vale','Peça que vale ter','Lona de freio 4707 se paga em 9 dias','Que peça vale ter em estoque?'],['giro','Dinheiro parado','R$ 214 mil sem saída há 180 dias','Tenho dinheiro parado?'],['preco','Preço','Lona da Fras-le subiu 11% em 6 meses','Estou pagando caro?'],['kits','Kit do socorro','38% do kit de perda de força volta sem uso','O kit do socorro está certo?']]},
  {k:'parc',n:'Parceiros',i:'handshake',off:1,qs:[['transp','Transportadoras','Rota Verde abaixo do contrato há 2 meses','Como estão as transportadoras?'],['oficinas','Oficinas e recapadoras','Oficina Ribas cobra 18% acima do padrão','Oficinas e recapadoras cumprem o contrato?'],['socorro','Socorro','1 em cada 12 chamados passa de 3 horas','O socorro chega a tempo?'],['eco','Comparação com o mercado','Custo de manutenção 8% acima da mediana','Como estou contra empresas parecidas?']]},
];
const HUBEND=[['dados','Qualidade do dado','database'],['metas','Metas e alertas','target'],['rel','Relatórios','clipboard-text']];
const PIL=k=>PILLARS.find(x=>x.k===k);
const PAGE=(k,p)=>p==='resumo'?'Resumo':(PIL(k).qs.find(x=>x[0]===p)||[0,'Resumo'])[1];
/* marker read by decorate(): which pillar and page is open, top bar eyebrow and title */
const mk=(k,p)=>`<i class="hubon" hidden data-k="${k}" data-p="${p}" data-e="${p==='resumo'?'Analytics':PIL(k).n}" data-t="${p==='resumo'?PIL(k).n:PAGE(k,p)}"></i>`;
const mkf=(k,p,t)=>`<i class="hubon" hidden data-k="${k}" data-p="${p}" data-e="${PIL(k).n}" data-t="${t}"></i>`;
const mkx=(k,e,t)=>`<i class="hubon" hidden data-k="${k}" data-p="" data-e="${e}" data-t="${t}"></i>`;
const hubSide=(k,p)=>`<aside class="fx-side exp hubside" data-on="${k}:${p}"><div class="hs-top"><span class="hs-back">${I('arrow-left')}Voltar ao sistema</span></div>
  <div class="hs-sec">Analytics</div><nav>${PILLARS.map(x=>`<span class="hs-i ${x.k===k?'on':''}">${I(x.i)}<span class="hs-n">${x.n}</span>${x.off?`<i class="hs-dot" title="Algo fora da meta"></i>`:''}</span>`).join('')}</nav>
  <div class="hs-sec">Para todos os pilares</div><nav>${HUBEND.map(([kk,l,i])=>`<span class="hs-i ${kk===k?'on':''}">${I(i)}<span class="hs-n">${l}</span></span>`).join('')}</nav>
  <div class="hs-ask ${k==='ask'?'on':''}">${I('sparkle')}<span>Perguntar sobre a operação</span></div></aside>`;

/* ---------- filter bar: period, whose number, unit, type, one chip family; a chip at its default is muted, a chosen one is blue with an x back to the default; Limpar from two chosen ---------- */
const updated=`<span class="upd">${I('clock','s14')}Atualizado às 14:32</span>`;
const HIST=`<span class="hist" title="A comparação com 2025 aparece com 12 meses de dados">Histórico desde 24/08/2026${I('info','s14')}</span>`;
const COV=`<span class="cov" title="Logística Sul e Cargas MS não concedem o nível que estes números precisam: entram só no total, sem placa">${I('handshake','s14')}baseado em 7 de 9 transportadoras</span>`;
const PER_LABEL={'1 a 13 de dezembro':'Este mês'};
const PER_DATES={'Este mês':'1 a 13 de dezembro','Mês passado':'1 a 30 de novembro','Últimos 30 dias':'14/11 a 13/12','Últimos 90 dias':'15/09 a 13/12','Últimos 6 meses':'14/06 a 13/12','Últimos 12 meses':'14/12/2025 a 13/12/2026','Este ano':'1º de janeiro a 13 de dezembro','Hoje':'13 de dezembro'};
const SCOPES={tudo:'Própria e parceiros',propria:'Própria',parc:'Parceiros'};
const KINDS=[[/unidades|^(Inocência|Selvíria|Três Lagoas|Ribas do Rio Pardo|Água Clara)$/,'unidade','Todas as unidades'],[/tipos|^(Cavalos?|Rodotrem|Bitrem|Dolly|Carretas)/,'tipo','Todos os tipos'],[/depósitos/,'depósito','Todos os depósitos'],[/peças/,'peça','Todas as peças'],[/oficinas/,'oficina','Todas as oficinas'],[/parceiros/,'parceiro','Todos os parceiros'],[/bases/,'base','Todas as bases'],[/kits/,'kit','Todos os kits'],[/centros de custo/,'centro de custo','Todos os centros de custo']];
const kindOf=l=>KINDS.find(k=>k[0].test(l))||[0,'filtro','o padrão'];
const fcx=(kind,def)=>`<span class="fcx" role="button" aria-label="Limpar filtro de ${kind}" title="Voltar para ${def}">${I('x','s14')}</span>`;
const fchip=(l,set,kind,def,tip)=>`<span class="fc ${set?'on set':''}"${tip?` title="${tip}"`:''}>${set?`<span class="fcl">${l}</span>${fcx(kind,def)}<span class="fcc">${I('caret-down','s12')}</span>`:`<span class="fcl">${l}${I('caret-down','s12')}</span>`}</span>`;
const fchips=(chips,o={})=>{const p=chips[0],pl=PER_LABEL[p[0]]||p[0],pset=p[1]===2,sc=o.scope===false?null:(o.scope||'tudo');
  const rest=chips.slice(1).map(c=>{const k=kindOf(c[0]);return [c,!!c[1]||!/^Tod[oa]s /.test(c[0]),k];});
  const n=(pset?1:0)+(sc&&sc!=='tudo'?1:0)+rest.filter(x=>x[1]).length;
  return fchip(pl,pset,'período','Este mês',PER_DATES[pl]||pl)+(sc?fchip(SCOPES[sc]||sc,sc!=='tudo','frota','Própria e parceiros','De quem é o número'):'')+rest.map(([c,set,k])=>fchip(c[0],set,k[1],k[2],c[2])).join('')+(n>=2?'<span class="flimp" role="button">Limpar</span>':'');};
const fbar=(chips,o={})=>`<div class="fbar"><div class="chips">${fchips(chips,o)}</div><div class="fr">${o.cmp?`<span class="fc ghost">${I('arrows-left-right','s14')}${o.cmp}</span>`:''}${o.scope==='propria'||o.cov===false||o.scope===false?'':COV}${o.hist?HIST:''}${updated}</div></div>`;
/* the phone carries the same chips in a row that scrolls, after the pillar switcher */
const chipsOf=fb=>(fb.match(/<div class="chips">([\s\S]*?)<\/div><div class="fr">/)||[0,''])[1];
const FB=fbar([['Últimos 30 dias',1],['Todas as unidades'],['Todos os tipos']]);
const FBM=fbar([['1 a 13 de dezembro',1],['Todas as unidades'],['Todos os tipos']]);
const lk=(t,ic)=>`<span class="lk">${ic?I(ic,'s14'):''}${t}${I('caret-right','s12')}</span>`;
const bt=t=>`<span class="btn grey sm">${t}</span>`;
const veh=(p,f)=>`${plt(p)}<span class="mut">${f}</span>`;
/* tile: label, value, unit; d = change; m = goal with progress; few = small-sample value; learn = when the number becomes valid */
const tile=(t,st)=>{
  const few=st==='poucos'&&t.few,learn=false;
  return `<div class="tile ${t===tiles0?'big':''}"><div class="tl"><span title="${t.l}">${t.l}</span></div>
  ${learn?`<div class="tv"><b class="lrn">—</b></div><div class="tfew">${I('hourglass-medium','s14')}${t.learn.replace(/^vale com/,'Aparece com')}</div>`:`<div class="tv"><b>${few?t.few:t.v}</b>${t.u&&!few?`<span class="u">${t.u}</span>`:''}${t.tr&&!few?trp(t.tr):''}</div>${st==='incompleto'?`<div class="tinc">${seal(st)}</div>`:''}
  ${few?`<div class="tfew">${I('info','s14')}Pouco para concluir</div>`:`<div class="tm">${t.m?`<span class="mt ${t.m.ok?'ok':t.m.near?'w':'d'}">${I(t.m.ok?'check-circle':t.m.near?'warning':'warning-octagon','s14')}${t.m.t}</span>`:''}${t.d?`<span class="dl">${t.d}</span>`:''}</div>
  ${t.m&&t.m.p!=null?(()=>{const low=/R\$|dias|até/.test(t.m.t),lo=Math.min(t.m.p,t.m.g)-8,hi=Math.max(t.m.p,t.m.g)+6;return bul({min:lo,max:hi,good:low?[lo,t.m.g]:[t.m.g,hi],goal:t.m.g,cur:t.m.p});})():''}`}`}</div>`;};

/* ---------- atoms ---------- */
const seal=(st)=>st==='incompleto'?`<span class="seal w" title="Falta dado em parte das OS">${I('warning','s14')}baseado em 78% das OS</span>`:`<span class="seal" title="Baseado em 97% das OS com todos os campos">${I('seal-check','s14')}</span>`;
const verdict=(tiles,st)=>{tiles0=tiles[0];return `<div class="verdict" style="grid-template-columns:1.35fr repeat(${tiles.length-1},minmax(0,1fr))">${tiles.map(t=>tile(t,st)).join('')}</div>`;};
let tiles0=null;
const notices=(ns)=>`<div class="insl">${ns.map(n=>insight({tone:n.tone||'p',i:n.i,t:n.b,f:n.f,v:n.v,a:n.a,x:n.agir?`<span class="agir">${I('flag','s14')}Vamos agir</span>`:''})).join('')}</div>`;
const card=(title,body,o={})=>`<div class="isl p ${o.cls||''}"><div class="ch"><div class="cht"><h3>${title}</h3>${o.sub?`<span class="sub">${o.sub}</span>`:''}</div><div class="cha">${o.right||''}${!o.table?'':`<span class="tbl-l">${I('rows','s14')}Ver como tabela</span>`}</div></div>${body}</div>`;
const legend=(items)=>`<div class="lgd">${items.map((l,i)=>`<span><i class="${l[1]||N[i]}"></i>${l[0]}</span>`).join('')}</div>`;
const st_=(k,t)=>`<span class="sx ${k}">${I({ok:'check-circle',w:'warning',d:'warning-octagon',m:'minus-circle',p:'clock'}[k],'s14')}${t}</span>`;
const brl=v=>'R$ '+v.toLocaleString('pt-BR');
/* ---------- charts (inline SVG, one axis, thin marks, 2px gaps) ---------- */
/* horizontal bars: label, value, display; emph highlights selected rows */
const hbars=(rows,o={})=>{const max=o.max||Math.max(...rows.map(r=>r[1]));return `<div class="hb">${rows.map(r=>`<div class="hbr ${r[3]?'emph':''} ${o.click!==false?'clk':''}"><span class="hl" title="${r[0]}">${r[0]}</span><span class="ht"><i class="${r[4]||''}" style="width:${(r[1]/max*100).toFixed(1)}%"></i>${o.goal!=null?`<em style="left:${(o.goal/max*100).toFixed(1)}%"></em>`:''}${r[5]!=null?`<em class="ly" style="left:${(r[5]/max*100).toFixed(1)}%" title="Dezembro de 2025"></em>`:''}</span><b class="hv">${r[4]==='w'?`<span class="tn d">${I('warning-octagon','s14')}${r[2]}</span>`:r[2]}</b></div>`).join('')}</div>`;};
/* stacked columns: cats on x, series stacked */
const cols=(cats,series,data,o={})=>{
  const W=o.w||720,H=o.h||220,pl=44,pb=26,pt=10,cw=(W-pl)/cats.length,bw=Math.min(o.bw||34,cw*.56);
  const tot=data.map(d=>d.reduce((a,b)=>a+b,0)),max=o.max||Math.ceil(Math.max(...tot,o.cap||0)/ (o.step||10))*(o.step||10);
  const y=v=>pt+(H-pt-pb)*(1-v/max);
  const ticks=[0,.25,.5,.75,1].map(f=>max*f);
  let g=ticks.map(t=>`<line class="gr${t===0?' b0':''}" x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${pl-8}" y="${y(t)+4}" text-anchor="end">${o.fy?o.fy(t):t}</text>`).join('');
  data.forEach((d,i)=>{let acc=0;const x=pl+cw*i+(cw-bw)/2;d.forEach((v,j)=>{if(!v)return;const y0=y(acc),y1=y(acc+v);const top=j===d.length-1||d.slice(j+1).every(z=>!z);g+=`<rect class="${o.cls?o.cls[j]:N[j]} ${o.hi===i?'hi':''}" x="${x}" y="${y1+ (acc?1:0)}" width="${bw}" height="${Math.max(0,y0-y1-(acc?1:0))}" rx="${top?4:0}"/>`;acc+=v;});
    g+=`<text class="ax" x="${x+bw/2}" y="${H-8}" text-anchor="middle">${cats[i]}</text>`;});
  if(o.cap!=null) g+=`<line class="goal" x1="${pl}" x2="${W}" y1="${y(o.cap)}" y2="${y(o.cap)}"/><text class="gl" x="${pl+cw}" y="${y(o.cap)-6}" text-anchor="middle">${o.capLabel}</text>`;
  if(o.tip) g+=o.tip(y,pl,cw,bw);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${g}</svg>`;};
/* line with optional reference line */
/* notebook: tick labels start at the card's content edge and the plot starts 10px after the widest one */
const axW=labels=>Math.ceil(Math.max(...labels.map(s=>String(s).length))*6.5);
const linePl=o=>(o.w||720)<600?48:axW(o.ticks.map(t=>o.fy?o.fy(t):t))+10;
/* monthly lines write the last value at the end of each series, in a right gutter, and every month's value on the main series (not on the phone) */
/* a label goes where no line passes: each spot in turn, else none */
const yAt=(pts,X)=>{for(let k=1;k<pts.length;k++){const [x0,y0]=pts[k-1],[x1,y1]=pts[k];if(X>=Math.min(x0,x1)&&X<=Math.max(x0,x1))return x1===x0?[y0,y1]:[y0+(y1-y0)*(X-x0)/(x1-x0)];}return [];};
const labelW=(t,px=6.7)=>t.replace(/<[^>]+>/g,'').length*px;
const freeSpot=(cands,w,polys,h=12)=>cands.find(c=>{const x0=c.a==='middle'?c.x-w/2:c.a==='end'?c.x-w:c.x;for(const P of polys){if(P.r){if(x0<P.r[2]+3&&x0+w>P.r[0]-3&&c.y-h<P.r[3]+1&&c.y+3>P.r[1]-1)return false;continue;}for(let X=x0;X<=x0+w;X+=3){const ys=yAt(P,X);if(ys.length===2?Math.min(...ys)<c.y+4&&Math.max(...ys)>c.y-h-3:ys.some(Y=>Y>c.y-h-3&&Y<c.y+4))return false;}}return true;})||null;
const boxPoly=(c,w,h=12)=>{const x0=c.a==='middle'?c.x-w/2:c.a==='end'?c.x-w:c.x;return {r:[x0,c.y-h,x0+w,c.y+2]};};
/* every month of the main series gets its short value: above the point, below when under the goal or when above is taken; none rather than an overlap */
/* only the main series' end value carries a judgment: its side of the goal or contract, by the indicator's direction */
const judge=(v,ref,lower)=>ref==null||v===ref?'':(lower?v>ref:v<ref)?' bad':' good';
/* December is still open (13 days so far): its segment is dashed and its point hollow, the value stays */
/* the end value clears the ring of a chosen open month */
const END_GAP=14,OPEN_M=11,OPEN_TXT='até o dia 13';
const isOpenSeries=(s,n)=>n===12&&!/\bprev\b/.test(s.c)&&(!/\bn2\b/.test(s.c)||/\bcur\b/.test(s.c))&&s.v[OPEN_M]!=null&&s.v[OPEN_M-1]!=null;
/* the chosen month's point: filled, or a ring around the hollow point when the month is still open */
const selDot=(cx,cy,i)=>i===OPEN_M?`<circle class="mring" cx="${cx}" cy="${cy}" r="8.5"/><circle class="mdot open" cx="${cx}" cy="${cy}" r="4.5"/>`:`<circle class="mdot" cx="${cx}" cy="${cy}" r="5.5"/>`;
const SHORT=v=>v.toFixed(1).replace('.',',');
const pointVals=(v,cls,x,y,goal,pl,pr,top,bot,polys)=>{let g='';const last=v.map((n,k)=>n==null?-1:k).filter(k=>k>=0).pop();
  v.forEach((n,i)=>{if(n==null||i===last)return;const t=SHORT(n),w=labelW(t,6.1),px=x(i),py=y(n),a=px-w/2<pl?'start':px+w/2>pr?'end':'middle',X=a==='start'?px-3:a==='end'?px+3:px;
    const up=[{x:X,y:py-8,a},{x:X,y:py-16,a}],dn=[{x:X,y:py+16,a},{x:X,y:py+24,a}],side=[{x:px+7,y:py+4,a:'start'},{x:px-7,y:py+4,a:'end'},{x:X,y:py-24,a},{x:X,y:py+32,a}],c=[...(goal!=null&&n<goal?[...dn,...up]:[...up,...dn]),...side].filter(k=>k.y-9>=1&&k.y<=bot),S=freeSpot(c,w,polys,10);
    if(!S)return;polys.push(boxPoly(S,w,10));g+=`<text class="pv ${cls}" x="${S.x}" y="${S.y}" text-anchor="${S.a}">${t}</text>`;});return g;};
/* the right gutter is as wide as the longest end label actually drawn there, so the plot runs to the card's edge */
const endLabels=o=>(o.series||[]).filter(s=>(s.c||'ac').split(' ')[0]==='ac').map(s=>{const i=s.v.map((n,k)=>n==null?-1:k).filter(k=>k>=0).pop();return o.endFmt(s.v[i]);});
const prOf=o=>{if(o.pr!=null)return o.pr;if(!o.endFmt)return 12;if(typeof o.endFmt!=='function'||!o.series)return (o.w||720)<600?52:72;const e=endLabels(o);return e.length?Math.ceil(Math.max(...e.map(t=>labelW(t,7))))+END_GAP+8:12;};
/* a y domain that fits the data, the reference and last year, with a little room and round ticks; never far below the lowest value */
const niceY=(vals,o={})=>{const lo0=Math.min(...vals),hi0=Math.max(...vals),pad=o.pad??0.3;let best=null;
  for(const st of [0.5,1,2,5,10,20,25,50]){let lo=Math.floor((lo0-pad)/st)*st,hi=Math.ceil((hi0+pad)/st)*st;if(o.cap!=null)hi=Math.min(hi,o.cap);const n=Math.round((hi-lo)/st);if(n>=3&&n<=6&&(!best||hi-lo<=best.max-best.min))best={min:lo,max:hi,ticks:Array.from({length:n+1},(_,k)=>+(lo+k*st).toFixed(2))};}
  return best;};
const stackLabels=(L,gap=15)=>{L.sort((a,b)=>a.y-b.y);const h=l=>l.two?gap*1.8:gap;for(let i=1;i<L.length;i++){const d=(h(L[i-1])+h(L[i]))/2;if(L[i].y-L[i-1].y<d)L[i].y=L[i-1].y+d;}return L;};
/* the reference in the gutter: one line on the web, name over value on the phone */
const refL=(y,t,c,two)=>({y,t,c,two});
const drawL=(l,X)=>{if(l.parts)return `<text class="${l.c}" x="${X}" y="${l.y-3}"><tspan>${l.parts[0]}</tspan><tspan x="${X}" dy="13">${l.parts[1]}</tspan></text>`;if(!l.two)return `<text class="${l.c}" x="${X}" y="${l.y+4}">${l.t}</text>`;const m=l.t.match(/^(.*?)\s([\d.,]+.*)$/)||[0,l.t,''];return `<text class="${l.c}" x="${X}" y="${l.y-3}"><tspan>${m[1]}</tspan><tspan x="${X}" dy="13">${m[2]}</tspan></text>`;};
const line=(cats,vals,o={})=>{
  const W=o.w||720,H=o.h||220,pl=linePl(o),nb=W>=600,pb=26,pt=12,min=o.min??0,max=o.max,pr=prOf(o),gut=false;if(o.endFmt&&o.refAt==null&&o.ref!=null){const m0=((o.series||[]).find(s=>(s.c||'ac').split(' ')[0]==='ac')||{v:vals||[]}).v.find(n=>n!=null);o={...o,refPos:'left',refDy:o.refDy??(m0!=null&&m0>o.ref?-14:6)};}
  const ser=o.series||[{v:vals,c:'ac'}],x=i=>pl+(W-pl-pr)*i/(cats.length-1),y=v=>pt+(H-pt-pb)*(1-(v-min)/(max-min));
  let g=o.ticks.map(t=>`<line class="gr${t===0?' b0':''}" x1="${pl}" x2="${W-(o.endFmt?pr:0)}" y1="${y(t)}" y2="${y(t)}"/><text class="ax tk" x="${nb?0:pl-8}" y="${y(t)+4}" text-anchor="${nb?'start':'end'}">${o.fy?o.fy(t):t}</text>`).join('');
  cats.forEach((c,i)=>{if(i%(o.every||1)===0)g+=`<text class="ax tk" x="${x(i)}" y="${H-8}" text-anchor="middle">${c}</text>`;});
  if(o.band) g+=`<rect class="band" x="${pl}" width="${W-pl}" y="${y(o.band[1])}" height="${y(o.band[0])-y(o.band[1])}"/>`;
  ser.forEach(s=>{const op=o.endFmt&&isOpenSeries(s,cats.length),v0=op?s.v.slice(0,OPEN_M):s.v;g+=`<path class="ln ${s.c}" d="${v0.map((v,i)=>v==null?'':`${i&&v0[i-1]!=null?'L':'M'}${x(i)} ${y(v)}`).join(' ')}"/>`;if(op)g+=`<path class="ln ${s.c} part" d="M${x(OPEN_M-1)} ${y(s.v[OPEN_M-1])} L${x(OPEN_M)} ${y(s.v[OPEN_M])}"/>`;if(s.dash)g=g.replace(/class="ln s2"/,'class="ln s2 dash"');});
  const L=[];
  if(o.endFmt){ser.forEach(s=>{const i=s.v.map((n,k)=>n==null?-1:k).filter(k=>k>=0).pop(),op=isOpenSeries(s,cats.length)&&i===OPEN_M;g+=`<circle class="edot ${s.c}${op?' open':''}" cx="${x(i)}" cy="${y(s.v[i])}" r="${op?4:3.5}">${op?`<title>${cats[i]} · ${OPEN_TXT}</title>`:''}</circle>`;if(s.c.split(' ')[0]!=='ac')return;const jc=judge(s.v[i],o.ref,o.lower);L.push({y:y(s.v[i]),t:o.endFmt(s.v[i]),c:'el '+s.c+jc});});
    if(o.ref!=null&&gut)L.push(refL(y(o.ref),o.refLabel,'gl',!nb));
    stackLabels(L).forEach(l=>g+=drawL(l,W-pr+END_GAP));
    if(nb){const polys=[...ser.map(s=>s.v.map((n,k)=>n==null?null:[x(k),y(n)]).filter(Boolean)),...(o.avoid||[])];if(o.ref!=null)polys.push([[pl,y(o.ref)],[W-pr,y(o.ref)]]);
      if(o.ref!=null&&!gut){const rx=o.refAt!=null?x(o.refAt):(o.refPos==='left')?pl+6:W-pr-4;polys.push(boxPoly({x:rx,y:y(o.ref)-(o.refDy??6),a:(o.refAt!=null||o.refPos==='left')?'start':'end'},labelW(o.refLabel)));}
      o.ticks.forEach(t=>polys.push({r:[0,y(t)-10,pl-10,y(t)+5]}));
      ser.filter(s=>(s.c||'ac').split(' ')[0]==='ac').forEach(s=>{g+=pointVals(s.v,s.c,x,y,o.ref,pl,W-pr,pt,H-pb-2,polys);});}}
  if(o.ref&&gut) g+=`<line class="goal" x1="${pl}" x2="${W-pr}" y1="${y(o.ref)}" y2="${y(o.ref)}"/>`;
  else if(o.ref) g+=`<line class="goal" x1="${pl}" x2="${W-(o.endFmt?pr:0)}" y1="${y(o.ref)}" y2="${y(o.ref)}"/><text class="gl" x="${o.refAt!=null?x(o.refAt):(o.refPos==='left')?pl+6:W-(o.endFmt?pr:0)-4}" y="${y(o.ref)-(o.refDy??6)}" text-anchor="${(o.refAt!=null||o.refPos==='left')?'start':'end'}">${o.refLabel}</text>`;
  if(o.mark!=null){const v=(o.series?o.series[0].v:vals)[o.mark];g+=`<line class="xh" x1="${x(o.mark)}" x2="${x(o.mark)}" y1="${pt}" y2="${H-pb}"/><circle class="dot s1" cx="${x(o.mark)}" cy="${y(v)}" r="5"/>`;if(o.markTip)g+=`<foreignObject x="${x(o.mark)+232>W?x(o.mark)-234:x(o.mark)+12}" y="${Math.min(y(v)+14,H-pb-92)}" width="220" height="92"><div class="ttip">${o.markTip}</div></foreignObject>`;}
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" data-pl="${pl}">${g}</svg>`;};
const spark=(v,o={})=>{const W=o.w||96,H=o.h||28,mn=Math.min(...v),mx=Math.max(...v),r=mx-mn||1;return `<svg class="spk" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><path d="${v.map((z,i)=>`${i?'L':'M'}${(i/(v.length-1)*(W-4)+2).toFixed(1)} ${(H-3-(z-mn)/r*(H-6)).toFixed(1)}`).join(' ')}"/><circle cx="${W-2}" cy="${(H-3-(v[v.length-1]-mn)/r*(H-6)).toFixed(1)}" r="2.5"/></svg>`;};

/* ---------- page states shared by every pillar ---------- */
const ws=(inner,o={})=>`<div class="ws ${o.cls||''}">${inner}</div>`;
const loading=()=>ws(`<div class="fbar">${sk(420,32,99)}${sk(160,20)}</div><div class="verdict">${[0,1,2,3].map(()=>`<div class="tile">${sk(120,14)}${sk(140,34)}${sk('80%',12)}</div>`).join('')}</div><div class="isl p">${sk(220,18)}<div style="height:14px"></div>${sk('100%',240,12)}</div><div class="two"><div class="isl p">${sk(200,16)}<div style="height:12px"></div>${sk('100%',160,12)}</div><div class="isl p">${sk(200,16)}<div style="height:12px"></div>${sk('100%',160,12)}</div></div>`);
/* little history: no card; each number keeps its own state, the comparison that needs 12 months is not shown yet and the filter row says since when */
const ln12=d=>{const pts=d.match(/[ML][^ML]+/g)||[];return pts.length===12?'M'+pts.slice(7).join('').slice(1):d;};
/* no year before: the axis starts at the first month with data (Ago), never empty months; what marks the whole year (bands, pins) leaves with them */
const fromAug=g=>{const m=g.match(/<path class="ln ac" d="([^"]*)"/);if(!m)return g;const pts=(m[1].match(/[ML][^ML]+/g)||[]).map(p=>p.slice(1).trim().split(/\s+/).map(Number));if(pts.length!==12)return g;
  const x0=pts[0][0],x1=pts[11][0],nx=k=>x0+(x1-x0)*k/4,FIRST=7;
  const d='M'+pts.slice(FIRST).map((p,k)=>`${nx(k)} ${p[1]}`).join(' L');
  return g.replace(m[0],`<path class="ln ac" d="${d}"`).replace(/<rect class="(tband|brush|bh)[^"]*"[^>]*\/>/g,'').replace(/<text class="(tbl2|decl)"[^>]*>[^<]*<\/text>/g,'').replace(/<line class="dec"[^>]*\/>/g,'').replace(/<(line|circle|path) class="ann[lps]"[^>]*\/>/g,'').replace(/<foreignObject[\s\S]*?<\/foreignObject>/g,'').replace(/<g class="decg">[\s\S]*?<\/g>/g,'')
    .replace(/<text class="ax" x="([\d.]+)"([^>]*)>(Jan|Fev|Mar|Abr|Mai|Jun|Jul|Ago|Set|Out|Nov|Dez)<\/text>/g,(t,x,rest,name)=>{const i=M12.indexOf(name);return i<FIRST?'':`<text class="ax" x="${nx(i-FIRST)}"${rest}>${name}</text>`;});};
const young=h=>h.replace(/<span><i class="bandk"><\/i>[^<]*<\/span>/g,'').replace(/<span class="lgi"><span class="isp">(?:<span[^>]*><\/span>)?<\/span>[^<]*<\/span>/g,'').replace(/<span class="trd [^"]*">[\s\S]*?<span class="trtip">[^<]*<\/span><\/span>/g,'').replace(/<span><i class="n2"><\/i>2025<\/span>/g,'').replace(/<path class="ln n2"[^>]*\/>/g,'').replace(/<svg[\s\S]*?<\/svg>/g,g=>/>Jan<\/text>/.test(g)?fromAug(g):g).replace('<span class="upd">',HIST+'<span class="upd">');
const page=(s,ok,o)=>{
  if(s==='loading') return loading();
  if(s==='vazio') return ws(`<div class="isl tall">${FX.empty({icon:o.ei||'chart-line-up',title:o.et,hint:o.eh,action:o.ea?`<span class="btn">${o.ea}</span>`:'',canvas:1})}</div>`);
  if(s==='perm') return ws(`<div class="isl tall">${FX.empty({icon:'lock-simple',title:o.pt||'Este pilar mostra valores que você não pode ver',hint:o.ph||'Peça a permissão "Ver custos" a quem administra a empresa',canvas:1})}</div>`);
  if(s==='erro') return ws(`${FB}<div class="isl tall">${FX.empty({icon:'cloud-x',title:'Não deu para carregar os números agora',hint:'Tente de novo em instantes, com os mesmos filtros',action:'<span class="btn">Tentar de novo</span>',canvas:1})}</div>`);
  let html=ok(s);
  if(s==='refetch') return html.replace('class="ws ','class="ws refetch ').replace('<div class="fbar">','<div class="fbar"><span class="busy">'+I('circle-notch','s14')+'Atualizando para a unidade Três Lagoas</span>');
  if(s==='aprendendo') return young(html);
  if(s==='poucos') return html.replace('<i class="ntm"></i>','<div class="nt p few">'+I('info')+'<span><b>Ainda é cedo para concluir.</b> Os gráficos aparecem a partir de 5 OS no período</span></div>');
  if(s==='incompleto') return html.replace('<i class="ntm"></i>','<div class="nt w few">'+I('warning')+'<span><b>Falta km de entrada em 22% das OS deste período.</b> Os números marcados usam só as OS completas.</span><span class="a">Ver o que falta'+I('caret-right','s12')+'</span></div>');
  if(s==='parcial') return html.replace('<i class="ntm"></i>','<div class="nt p few">'+I('handshake')+'<span><b>Logística Sul e Cargas MS entram só no total.</b> Os 114 ativos delas entram só na disponibilidade, sem placa</span><span class="a">Pedir o nível que falta'+I('caret-right','s12')+'</span></div>');
  return html;
};

/* ---------- time marks: rainy season bands and decisions marked on the chart ---------- */
const withMarks=(svg,o,xf,H,pt,pb)=>{let b='',d='';
  (o.bands||[]).forEach(z=>{const x0=xf(z.a,-1),x1=xf(z.b,1);b+=`<rect class="tband ${z.c||''}" x="${x0}" y="${pt}" width="${x1-x0}" height="${H-pt-pb}"/><text class="tbl2" x="${x0+6}" y="${pt+13}">${z.l}</text>`;});
  (o.decs||[]).forEach(z=>{const x=xf(z.at,0);d+=`<line class="dec" x1="${x}" x2="${x}" y1="${pt}" y2="${H-pb}"/><g class="decg"><rect x="${x-9}" y="${pt+(z.y||22)-12}" width="18" height="18" rx="9"/><text x="${x}" y="${pt+(z.y||22)+1}" text-anchor="middle">${z.n||'1'}</text></g><text class="decl" x="${z.left?x-14:x+14}" y="${pt+(z.y||22)+1}"${z.left?' text-anchor="end"':''}>${z.l}</text>`;});
  if(o.brush){const x0=xf(o.brush.a,-1),x1=xf(o.brush.b,1);d+=`<rect class="brush" x="${x0}" y="${pt}" width="${x1-x0}" height="${H-pt-pb}"/><rect class="bh" x="${x0-3}" y="${(H-pb+pt)/2-14}" width="6" height="28" rx="3"/><rect class="bh" x="${x1-3}" y="${(H-pb+pt)/2-14}" width="6" height="28" rx="3"/>`;}
  return svg.replace(/(<svg[^>]*>)/,'$1'+b).replace('</svg>',d+'</svg>');};
const lineM=(cats,vals,o)=>{const W=o.w||720,H=o.h||220,pl=linePl(o),pb=26,pt=12,st=(W-pl-prOf(o))/(cats.length-1);return withMarks(line(cats,vals,o),o,(i,s)=>Math.max(pl,Math.min(W-prOf(o),pl+st*i+s*st/2)),H,pt,pb);};
const colsM=(cats,n,data,o)=>{const W=o.w||720,H=o.h||220,pl=44,pb=26,pt=10,cw=(W-pl)/cats.length;return withMarks(cols(cats,n,data,o),o,(i,s)=>pl+cw*i+(s<0?0:s>0?cw:cw/2),H,pt,pb);};
const M12=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const RAIN=[{a:0,b:2,l:'Chuva'},{a:9,b:11,l:'Chuva'}],SAFRA={a:5,b:7,l:'Pico da safra',c:'safra'};
const marksLgd=(dec,saf)=>`${saf?'<span><i class="bandk safra"></i>Pico da safra</span>':''}${dec?`<span><i class="deck">1</i>Decisão marcada</span>`:''}`;
const lgd2=(items,dec,saf)=>`<div class="lgd">${items.map((l,i)=>`<span><i class="${l[1]||N[i]}"></i>${l[0]}</span>`).join('')}${marksLgd(dec,saf)}</div>`;

/* ---------- pillar summary and deep page builders ---------- */
const attn=(rows,sub,st)=>`<div class="isl p attn"><div class="ath"><h3>Precisa de atenção</h3><span class="sub">${sub}</span></div>${rows.map((r,i)=>attRow(r,st==='poucos'&&i>0,ATTHOV&&i===0)).join('')}</div>`;
const okstrip=items=>`<div class="okstrip">${I('check-circle','s16')}<span class="okl">Dentro da meta</span>${items.map(o=>`<span class="oki"><b>${o[0]}</b> ${o[1]}${I('caret-right','s12')}</span>`).join('<span class="dot">·</span>')}</div>`;
let HOVQ=null;
const qlist=(k)=>`<div class="isl qlist"><div class="ath"><h3>Para entender melhor</h3></div>${PIL(k).qs.map((q,i)=>`<div class="qrow ${HOVQ===k&&i===1?'hov':''}" data-goto="q-${k}-${q[0]}"><div class="qtx"><span class="qn">${q[1]}</span><b title="${q[2]}">${q[2]}</b></div>${I('caret-right','s16')}${HOVQ===k&&i===1?`<span class="annot">${I('cursor-click','s14')}Clicar abre a página</span>`:''}</div>`).join('')}</div>`;
/* guided drill-down as cards: each card previews the chart found inside, muted with one accent, no axes */
const MK={ativos:{disp:'bars',trocar:'quad',tamanho:'cap',quebra:'surv',pneus:'hist',multa:'timeline'},custo:{mudou:'bridge',onde:'tree',espera:'bars',garantia:'stack',sap:'line',preco:'bars'},ofi:{tempo:'stack',carga:'cap',equipe:'heat',retrab:'dots'},prev:{panes:'cols',emdia:'line',check:'funnel',risco:'quad',planos:'heat'},pecas:{falta:'bars',vale:'surv',giro:'hist',preco:'line',kits:'stack'},parc:{transp:'smm',oficinas:'dots',socorro:'hist',eco:'bench'}};
const mini=(kind)=>{const W=150,H=48,m='mm',a='ma';let d='';
  const bars=(vs,acc,y0=H)=>vs.map((v,i)=>{const w=W/vs.length-6,x=i*(W/vs.length)+3,h=v*(H-6);return `<rect class="${i===acc?a:m}" x="${x}" y="${y0-h}" width="${w}" height="${h}" rx="2"/>`;}).join('');
  if(kind==='bars') d=bars([.95,.6,.45,.3,.2,.12],0);
  else if(kind==='cols') d=bars([.45,.55,.5,.65,.75,.95],5);
  else if(kind==='cap') d=bars([.5,.62,.98,.55],2)+`<line class="mref" x1="0" x2="${W}" y1="${H-.8*(H-6)}" y2="${H-.8*(H-6)}"/>`;
  else if(kind==='hist') d=bars([.15,.35,.7,.95,.6,.3,.12,.5],7);
  else if(kind==='bridge'){const st=[[0,.55,.55],[.55,.7],[.7,.82],[.82,.9],[.9,.86],[0,.86,.86]];d=st.map((s,i)=>{const w=W/6-6,x=i*(W/6)+3,lo=s.length===3?0:Math.min(s[0],s[1]),hi=s.length===3?s[1]:Math.max(s[0],s[1]);return `<rect class="${i===5?a:(i===1||i===2)?'ma2':m}" x="${x}" y="${H-hi*(H-4)}" width="${w}" height="${Math.max(3,(hi-lo)*(H-4))}" rx="2"/>`;}).join('');}
  else if(kind==='tree'){d=`<rect class="${m}" x="2" y="18" width="30" height="12" rx="3"/>`+[[8,'ma'],[24,'mm'],[38,'mm']].map((r,i)=>`<path class="mln" d="M32 24 C46 24 46 ${r[0]+6} 58 ${r[0]+6}"/><rect class="${r[1]}" x="58" y="${r[0]}" width="34" height="11" rx="3"/>`).join('')+`<path class="mln" d="M92 14 C104 14 104 8 114 8"/><rect class="ma" x="114" y="2" width="34" height="11" rx="3"/><path class="mln" d="M92 14 C104 14 104 22 114 22"/><rect class="mm" x="114" y="17" width="34" height="11" rx="3"/>`;}
  else if(kind==='surv'){d=`<path class="mlm" d="M0 4 L30 5 L60 9 L90 16 L120 22 L150 26"/><path class="mla" d="M0 4 L25 6 L50 14 L75 26 L100 36 L125 42 L150 45"/>`;}
  else if(kind==='line'){d=`<path class="mlm" d="M0 30 L25 28 L50 31 L75 27 L100 29 L125 26 L150 27"/><path class="mla" d="M0 34 L25 32 L50 30 L75 24 L100 18 L125 12 L150 8"/>`;}
  else if(kind==='quad'){d=`<line class="mref" x1="${W*.6}" x2="${W*.6}" y1="0" y2="${H}"/><line class="mref" x1="0" x2="${W}" y1="${H*.45}" y2="${H*.45}"/>`+[[12,8],[22,14],[34,6],[48,16],[70,30],[88,34],[100,26],[112,38],[126,30],[138,40],[80,22],[60,36]].map((p,i)=>`<circle class="${p[0]<W*.6&&p[1]<H*.45?'mad':'mmd'}" cx="${p[0]}" cy="${p[1]}" r="3.2"/>`).join('');}
  else if(kind==='timeline'){d=`<line class="mln" x1="0" x2="${W}" y1="${H/2}" y2="${H/2}"/>`+[[10,0],[34,0],[58,1],[66,1],[74,1],[80,1],[110,0],[140,0]].map(p=>`<circle class="${p[1]?'mad':'mmd'}" cx="${p[0]}" cy="${H/2}" r="${p[1]?4.5:3.2}"/>`).join('');}
  else if(kind==='stack'){d=[['ma',.38],['mm',.24],['mm2',.2],['mm',.18]].reduce((acc,s)=>{acc.h+=`<rect class="${s[0]}" x="${acc.x}" y="16" width="${s[1]*W-3}" height="16" rx="3"/>`;acc.x+=s[1]*W;return acc;},{x:0,h:''}).h;}
  else if(kind==='heat'){for(let r=0;r<4;r++)for(let c=0;c<10;c++){const hot=(r===3&&c>5)||(r===2&&c===8);d+=`<rect class="${hot?'ma':(r+c)%3?'mm2':'mm'}" x="${c*15}" y="${r*12+1}" width="13" height="10" rx="2"/>`;}}
  else if(kind==='dots'){d=`<line class="mref" x1="${W*.55}" x2="${W*.55}" y1="0" y2="${H}"/>`+[[20,10],[40,22],[55,34],[68,14],[80,28],[92,40],[104,18],[132,30]].map((p,i)=>`<circle class="${i===7?'mad':'mmd'}" cx="${p[0]}" cy="${p[1]}" r="4"/>`).join('');}
  else if(kind==='funnel'){d=[[1,'mm'],[.7,'mm'],[.45,'ma']].map((f,i)=>`<rect class="${f[1]}" x="0" y="${i*16+2}" width="${f[0]*W}" height="12" rx="3"/>`).join('');}
  else if(kind==='smm'){d=[0,1,2,3].map(i=>{const x=i*38;const acc=i===1;return `<path class="${acc?'mla':'mlm'}" d="M${x} ${acc?20:26} L${x+10} ${acc?24:24} L${x+20} ${acc?32:25} L${x+32} ${acc?38:23}"/>`;}).join('');}
  else if(kind==='bench'){d=`<rect class="mm2" x="20" y="18" width="90" height="12" rx="6"/><line class="mref" x1="65" x2="65" y1="10" y2="38"/><circle class="mad" cx="96" cy="24" r="5"/>`;}
  return `<svg class="mini" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${d}</svg>`;};
const qcards=(k,hov)=>`<div class="qsec"><div class="ath"><h3>Para entender melhor</h3></div><div class="qcards">${PIL(k).qs.map((q,i)=>`<div class="qcard ${hov&&i===1?'hov':''}" data-goto="q-${k}-${q[0]}">${mini(MK[k][q[0]])}<span class="qn">${q[1]}</span><b title="${q[2]}">${q[2]}</b>${I('caret-right','s16')}${hov&&i===1?`<span class="annot">${I('cursor-click','s14')}Clicar abre a página</span>`:''}</div>`).join('')}</div></div>`;
/* related analyses at the end of every deep page: where the data continues, across pillars */
const REL={
 'ativos:trocar':[['custo','onde','8 dos 12 ativos mais caros passaram da hora de trocar','os mesmos cavalos de 2016 e 2017'],['ativos','quebra','Freio dos rodotrens 2017 lidera as panes','a idade puxa as panes'],['parc','transp','9 dos 23 ativos para trocar são da Rota Verde','frota mais velha da carteira']],
 'ativos:tamanho':[['parc','transp','Rota Verde abaixo do contrato há 2 meses','reserva cobre o parado'],['ofi','carga','Faltam 70 horas na semana de 05/01','ocioso pode antecipar preventiva'],['parc','socorro','1 em cada 12 chamados passa de 3 horas','reserva perto evita esperar']],
 'ativos:quebra':[['prev','planos','Cubo e rolamento sem plano em 14 carretas','o que quebra sem plano'],['pecas','vale','Lona de freio 4707 se paga em 9 dias','a peça que mais falta'],['prev','panes','Freio é R$ 41 mil das panes evitáveis','pane que dava para evitar']],
 'ativos:pneus':[['parc','oficinas','Recapadora de Três Lagoas dura 18% menos','ligado à vida da carcaça'],['custo','mudou','Pneus subiram R$ 180 mil em dezembro','ligado à alta do custo'],['prev','check','Pneu no limite em 6 dos 17 itens reprovados','aviso do checklist']],
 'ativos:multa':[['parc','transp','As 4 autorizações vencendo são da TransCerrado','a transportadora responsável'],['prev','check','11 itens de segurança reprovados sem OS','o mesmo risco no checklist'],['ofi','carga','Faltam 70 horas na semana de 05/01','inspeção precisa de vaga']],
 'custo:mudou':[['ativos','pneus','Recapadora de Três Lagoas dura 18% menos','ligado à alta de pneus'],['custo','espera','Metade da espera é lona de freio','ligado à alta de peças'],['pecas','preco','Lona da Fras-le subiu 11% em 6 meses','compramos mais caro']],
 'custo:onde':[['ativos','trocar','8 dos 12 passaram da hora de trocar','os ativos que somam metade'],['parc','transp','Rota Verde abaixo do contrato há 2 meses','rodotrens de Água Clara'],['ativos','quebra','Freio dos rodotrens 2017 lidera as panes','o ramo mais pesado é freio']],
 'custo:espera':[['pecas','falta','18 faltas pararam ativos no mês','de onde vem a espera'],['pecas','vale','Lona de freio 4707 se paga em 9 dias','metade da espera é essa lona'],['ofi','tempo','Esperar peça come 24% do tempo da OS','o mesmo tempo, na oficina']],
 'custo:garantia':[['parc','oficinas','7 dos 14 itens passaram pela Oficina Ribas','quem não acionou'],['ativos','quebra','Lona e tambor são 9 dos 14 itens','peças que voltam cedo'],['custo','sap','3 centros de custo não fecham','nota sem OS esconde garantia']],
 'custo:sap':[['custo','garantia','R$ 18,4 mil que a garantia cobriria','nota sem OS'],['parc','oficinas','Oficina Ribas tem 11 notas sem OS','de onde vem a diferença'],['custo','onde','12 ativos somam metade do custo','o custo por centro']],
 'ofi:tempo':[['custo','espera','R$ 156 mil parados esperando peça','o tempo, em reais'],['pecas','falta','18 faltas pararam ativos no mês','a peça que não estava lá'],['ofi','carga','Faltam 70 horas na semana de 05/01','tempo perdido tira vaga']],
 'ofi:carga':[['prev','emdia','14 preventivas da Rodo Norte vencem juntas','de onde vem o pico'],['ofi','equipe','Turno da noite passa de 90%','quem pode absorver'],['ativos','tamanho','17 ativos ociosos','dá para antecipar']],
 'ofi:equipe':[['ofi','carga','Faltam 70 horas na semana de 05/01','onde falta gente'],['ofi','tempo','Esperar peça come 24% do tempo da OS','tempo sem mão na massa'],['parc','oficinas','Oficina Ribas cobra 18% acima do padrão','custo de mandar para fora']],
 'ofi:retrab':[['parc','oficinas','Oficina Ribas cobra 18% acima do padrão','a mesma oficina'],['custo','garantia','R$ 18,4 mil que a garantia cobriria','retrabalho que a garantia cobre'],['ativos','quebra','Freio é 5 de cada 8 retrabalhos','onde volta a quebrar']],
 'prev:panes':[['prev','emdia','Rota Verde com 79% da preventiva em dia','9 panes de preventiva vencida'],['prev','check','17 itens reprovados viraram pane','o aviso que ficou sem OS'],['ativos','quebra','Freio dos rodotrens 2017 lidera as panes','onde a pane aparece']],
 'prev:emdia':[['parc','transp','Rota Verde adia mais que as outras','8 adiamentos no mês'],['ofi','carga','Faltam 70 horas na semana de 05/01','preventivas que vencem juntas'],['prev','panes','R$ 41 mil em panes de preventiva vencida','o custo de adiar']],
 'prev:check':[['prev','risco','12 ativos com sinal aberto agora','reprovado sem OS vira sinal'],['prev','panes','R$ 19 mil em panes de checklist sem OS','o que custou'],['ativos','multa','11 ativos com item de segurança vencido','risco de multa']],
 'prev:risco':[['prev','check','17 itens reprovados viraram pane','de onde vem o sinal'],['ofi','carga','Faltam 70 horas na semana de 05/01','onde encaixar o reparo'],['pecas','vale','Lona de freio 4707 se paga em 9 dias','a peça do reparo']],
 'prev:planos':[['ativos','quebra','Rolamento é a segunda causa de pane','o que quebra sem plano'],['prev','panes','R$ 12 mil em panes de rolamento','o custo sem plano'],['pecas','falta','Rolamento faltou 3 vezes no mês','a peça que falta']],
 'pecas:falta':[['custo','espera','R$ 156 mil parados esperando peça','a falta, em reais'],['pecas','vale','Lona de freio 4707 se paga em 9 dias','o mínimo que resolve'],['ofi','tempo','Esperar peça come 24% do tempo da OS','a falta na oficina']],
 'pecas:vale':[['pecas','falta','Lona faltou 6 vezes em Água Clara','por que vale ter'],['pecas','giro','R$ 214 mil sem saída há 180 dias','dinheiro para o mínimo'],['ativos','quebra','Rodotrens 2017 trocam lona a cada 31 mil km','quem consome a lona']],
 'pecas:giro':[['pecas','vale','8 jogos de lona se pagam em 9 dias','trocar parado pelo que falta'],['pecas','kits','38% do kit de perda de força volta sem uso','kit que volta vira estoque'],['pecas','preco','Lona da Fras-le subiu 11% em 6 meses','compra em lote']],
 'pecas:preco':[['custo','mudou','Peças subiram R$ 160 mil em dezembro','ligado à alta do custo'],['parc','oficinas','Oficina Ribas cobra 18% acima do padrão','preço do serviço de fora'],['pecas','vale','Comprar 8 jogos de lona de uma vez','compra em lote']],
 'pecas:kits':[['parc','socorro','1 em cada 12 chamados passa de 3 horas','o kit vai no socorro'],['pecas','giro','R$ 214 mil sem saída há 180 dias','kit que volta vira estoque'],['prev','panes','Perda de força é 1 em cada 5 panes','o sintoma mais comum']],
 'parc:transp':[['ativos','trocar','9 dos 23 ativos para trocar são da Rota Verde','frota mais velha'],['prev','emdia','Rota Verde com 79% da preventiva em dia','preventiva adiada'],['pecas','falta','Lona faltou 6 vezes em Água Clara','rodotrens parados esperando lona']],
 'parc:oficinas':[['ofi','retrab','Oficina Ribas refaz 8,4% dos serviços','a mesma oficina'],['ativos','pneus','Recapadora de Três Lagoas dura 18% menos','a recapadora parceira'],['custo','sap','Oficina Ribas tem 11 notas sem OS','nota que não fecha']],
 'parc:socorro':[['pecas','kits','38% do kit de perda de força volta sem uso','o kit do socorro'],['prev','panes','R$ 84 mil em panes evitáveis','pane que vira chamado'],['ativos','tamanho','Falta reserva em Ribas do Rio Pardo','reserva evita esperar']],
 'parc:eco':[['custo','onde','Água Clara pesa 42% do custo','onde ficamos acima'],['parc','transp','Rota Verde abaixo do contrato há 2 meses','quem puxa a média'],['ativos','trocar','23 ativos já custam mais que um novo','frota mais velha que o grupo']]};
const related=(k,q)=>{const rs=REL[`${k}:${q}`];if(!rs)return '';return `<div class="relsec"><div class="ath"><h3>Análises relacionadas</h3></div><div class="relc">${rs.map(r=>{const n=PIL(r[0]).qs.find(x=>x[0]===r[1]);return `<div class="rcard" data-goto="q-${r[0]}-${r[1]}">${mini(MK[r[0]][r[1]])}<span class="qn">${n[1]}${r[0]!==k?` · ${PIL(r[0]).n}`:''}</span><b title="${r[2]}">${r[2]}</b><span class="rwhy">${I('link-simple','s12')}${r[3]}</span>${I('caret-right','s16')}</div>`;}).join('')}</div></div>`;};

const pqsec=()=>`<div class="pqsec"><b class="pgh">Para entender melhor</b><div class="pqscroll">${PIL('ativos').qs.map(q=>`<div class="qcard">${mini(MK.ativos[q[0]])}<span class="qn">${q[1]}</span><b title="${q[2]}">${q[2]}</b>${I('caret-right','s16')}</div>`).join('')}</div></div>`;
const qcrumb=(k,q)=>`<div class="qcr"><span class="cb" data-goto="${k}" title="Voltar ao resumo">${PIL(k).n}</span>${I('caret-right','s12')}<span class="qcur"><b>${PAGE(k,q)}</b>${I('caret-down','s12')}</span></div>`;
const qmenu=(k,q)=>`<div class="pop qmenu"><span class="eb">${PIL(k).n}</span><div class="qmr" data-goto="${k}"><b>Resumo</b></div>${PIL(k).qs.map(x=>`<div class="qmr ${x[0]===q?'on':''}" data-goto="q-${k}-${x[0]}"><b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>`;
const resumo=(s,o)=>mk(o.k,'resumo')+page(s,st=>ws(`${o.fb||FB}${o.top?o.top(st):''}<div class="vgl">O resultado</div>${verdict(o.v,st)}${LEADS[o.k]&&st!=='aprendendo'?leadRow(LEADS[o.k]):''}<i class="ntm"></i>${attn(o.att,o.attSub,st)}${o.story}${o.diag?`<div class="two">${o.diag.join('')}</div>`:''}${o.ok?okstrip(o.ok):''}${qcards(o.k,HOVQ===o.k)}`),o);
let SKIPV=false,CURQ=null;
const deep=(k,p,o)=>{const body=`${o.n?notices(o.n):''}${o.story||''}${o.diag?`<div class="two">${o.diag.join('')}</div>`:''}${o.act||''}`;if(SKIPV)return body;return mk(k,CURQ||p)+ws(`${o.fb||FB}${qcrumb(k,CURQ||p)}${o.v?verdict(o.v,'ok'):''}${body}`);};
/* a question page: the first part brings filters and numbers, the others add their charts and lists */
const Q=(k,q,fns,open)=>{CURQ=q;const h=fns[0]();SKIPV=true;const rest=fns.slice(1).map(f=>f()).join('')+related(k,q);SKIPV=false;CURQ=null;return h.replace(/<\/div>$/,rest+'</div>')+(open?qmenu(k,q):'');};
const tabs=(items,on)=>`<div class="tabs">${items.map((t,i)=>`<span class="${i===on?'on':''}">${t}</span>`).join('')}</div>`;

const pillar=(s,o)=>page(s,(st)=>ws(`${o.fb||FB}${verdict(o.v,st)}<i class="ntm"></i>${o.n?notices(o.n):''}${o.story}${o.diag?`<div class="two">${o.diag[0]}${o.diag[1]}</div>`:''}${o.act||''}`),o);
const table=(head,rows,o={})=>`<table class="tbl ${o.cls||''}"><thead><tr>${head.map(h=>`<th class="${h[1]||''}">${h[0]}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${head[i][1]||''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const more=t=>`<div class="tmore"><span>${t}</span><span class="lk">Ver todos${I('caret-right','s12')}</span></div>`;
const act=(t,body,o={})=>`<div class="isl p"><div class="ch"><div class="cht"><h3>${t}</h3>${o.sub?`<span class="sub">${o.sub}</span>`:''}</div><div class="cha"><span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span></div></div>${body}</div>`;
/* attention row: impact in reais, the problem in one line with one muted detail, the action; same columns in every row */
let AGIRALL=false,ATTHOV=false;
const attRow=(r,few,hov)=>`<div class="att ${hov?'hov':''}"><div class="aval"><b class="aimp">${r.imp}</b>${few?`<span class="fewc" title="O número pode mudar com mais OS">${I('warning','s12')}Só 4 OS até agora</span>`:''}</div><div class="atx"><b title="${r.h}">${r.h}</b><span title="${r.dt}">${r.dt}</span></div><div class="aact">${hov||AGIRALL?`<span class="agir">${I('flag','s14')}Vamos agir</span>`:''}${lk(r.a)}</div></div>`;
const WEEKS=['16/09','23/09','30/09','07/10','14/10','21/10','28/10','04/11','11/11','18/11','25/11','02/12'];
const DISP_DATA=[[310,120,90,60],[290,140,80,70],[330,110,120,40],[300,130,100,90],[280,150,140,60],[320,120,130,80],[350,110,160,70],[300,140,150,90],[340,130,180,100],[360,120,170,110],[330,150,200,90],[370,130,210,120]];
const mapSvg=()=>`<svg class="rd" viewBox="0 0 100 100" preserveAspectRatio="none"><path class="f" d="M8 8 L30 6 L34 30 L12 34Z"/><path class="f" d="M60 62 L86 58 L90 86 L66 90Z"/><path d="M-5 60 C 20 56, 35 62, 50 50 S 80 30, 105 34" stroke-width="2.2"/><path d="M30 -5 C 34 20, 40 40, 46 60 S 60 95, 64 105" stroke-width="1.6"/><path d="M50 50 C 62 58, 74 66, 105 72" stroke-width="1.2"/></svg>`;
const scatter=()=>{const W=1120,H=280,pl=56,pb=28,pt=12,x=a=>pl+(W-pl-16)*a/14,y=v=>pt+(H-pt-pb)*(1-(v-1.5)/3);
  const pts=[[1,1.9],[1.5,2.1],[2,2.0],[2.5,2.3],[3,2.2],[3.4,2.5],[4,2.4],[4.5,2.7],[5,2.6],[5.5,2.9],[6,2.8],[6.4,3.1],[7,3.0],[7.3,3.3],[8,3.4],[8.5,3.2],[9,3.7],[9.3,3.9],[9.8,3.6],[10.5,4.1],[11,3.8],[11.6,4.3],[12.4,4.2],[13,4.4],[3.8,2.2],[6.8,2.7],[2.2,2.4],[5.2,3.0],[7.8,2.9],[10.2,3.5]];
  let g=[1.5,2.5,3.5,4.5].map(t=>`<line class="gr${t===0?' b0':''}" x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${pl-8}" y="${y(t)+4}" text-anchor="end">R$ ${t.toFixed(2).replace('.',',')}</text>`).join('');
  [0,2,4,6,8,10,12,14].forEach(a=>g+=`<text class="ax" x="${x(a)}" y="${H-8}" text-anchor="middle">${a} anos</text>`);
  g+=`<line class="goal" x1="${pl}" x2="${W}" y1="${y(3.3)}" y2="${y(3.3)}"/><text class="gl" x="${W-4}" y="${y(3.3)-6}" text-anchor="end">Custo por km de um novo, com a parcela: R$ 3,30</text>`;
  pts.forEach(p=>g+=`<circle class="sc ${p[1]>3.3?'hot':''}" cx="${x(p[0])}" cy="${y(p[1])}" r="${p[1]>3.3?6:5}"/>`);
  g+=`<circle class="sc hot ring" cx="${x(9.3)}" cy="${y(3.9)}" r="8"/><foreignObject x="${x(9.3)-250}" y="${y(3.9)-8}" width="236" height="84"><div class="ttip"><b>SUZ4E21 · Frota 1187</b><span>9 anos · R$ 3,90 por km</span><span>Passou o custo de um novo em julho</span></div></foreignObject>`;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`;};
const DAYS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const shiftRow=(n,vals)=>`<div class="shr"><span class="shn">${n}</span>${vals.map((v,i)=>`<span class="shc"><span class="sht"><i style="height:${v}%"></i></span><span class="shv">${v}%</span></span>`).join('')}</div>`;
/* ---------- analysis techniques, one per place ---------- */
/* bridge: from last month to this month, each step opens its records */
const bridge=(o)=>{const W=o.w||1120,H=o.h||250,pl=64,pb=34,pt=16,n=o.steps.length+2,cw=(W-pl)/n,bw=Math.min(64,cw*.5);
  const y=v=>pt+(H-pt-pb)*(1-(v-o.min)/(o.max-o.min));let g=o.ticks.map(t=>`<line class="gr${t===0?' b0':''}" x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${pl-8}" y="${y(t)+4}" text-anchor="end">${o.fy(t)}</text>`).join('');
  const bar=(i,a,b,cls,lab,val)=>{const x=pl+cw*i+(cw-bw)/2,t=Math.min(y(a),y(b)),h=Math.abs(y(a)-y(b));g+=`<rect class="${cls}" x="${x}" y="${t}" width="${bw}" height="${Math.max(2,h)}" rx="3"/><text class="ax" x="${x+bw/2}" y="${H-12}" text-anchor="middle">${lab}</text><text class="bv" x="${x+bw/2}" y="${t-6}" text-anchor="middle">${val}</text>`;return x;};
  bar(0,o.min,o.from,'wf-tot',o.fromL,o.fromV);let acc=o.from;
  o.steps.forEach((s,i)=>{const x=bar(i+1,acc,acc+s[1],(s[1]===0?'wf-zero':(s[1]>0?'wf-up':'wf-dn')+((s[1]>0)!==!!o.higherBetter?' wf-bad':' wf-good'))+(o.sel==null||s[1]===0?'':o.sel===i?' wf-on':' wf-dim'),s[0],(s[1]>0?'+ ':s[1]<0?'− ':'')+s[2]);g+=`<line class="wf-c" x1="${x-(cw-bw)/2-bw/2+bw}" x2="${x}" y1="${y(acc)}" y2="${y(acc)}"/>`;acc+=s[1];});
  bar(n-1,o.min,acc,'wf-tot',o.toL,o.toV);
  if(o.brk){const yb=y(o.min)-10,zig=(x0,w)=>{let d=`M${x0-2} ${yb+3}`;for(let k=0,st=w/6;k<=6;k++)d+=`L${(x0+k*st).toFixed(1)} ${k%2?yb-3:yb+3}`;return d;};
    [0,n-1].forEach(i=>{const x=pl+cw*i+(cw-bw)/2;g+=`<path class="wf-brk" d="${zig(x,bw)}"/>`;});
    g+=`<path class="wf-brk ax" d="M${pl-4} ${yb+5}l8 -6M${pl-4} ${yb+10}l8 -6"/>`;}
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`;};
/* decomposition tree: the heaviest branch opens level by level */
const dtree=(levels)=>`<div class="dtree">${levels.map((lv,li)=>`<div class="dtc"><span class="eb">${lv.t}</span>${lv.n.map(nd=>`<div class="dtn ${nd[2]?'on':''}"><div class="dtl"><span>${nd[0]}</span><b>${nd[1]}</b></div><span class="dtb"><i style="width:${nd[3]}%"></i></span></div>`).join('')}${lv.more?`<span class="mut sm">${lv.more}</span>`:''}</div>${li<levels.length-1?`<span class="dta">${I('caret-right','s16')}</span>`:''}`).join('')}</div>`;
/* survival: share still running by km */
const surv=(series,o={})=>line(['0','25 mil','50 mil','75 mil','100 mil','125 mil','150 mil'],null,{w:o.w||1120,h:o.h||240,min:0,max:100,ticks:[0,25,50,75,100],fy:t=>t+'%',series,mark:o.mark,markTip:o.markTip});
/* histogram with a highlighted tail */
const hist=(cats,vals,tail,o={})=>cols(cats,2,vals.map((v,i)=>i<tail?[v,0]:[0,v]),{w:o.w||540,h:o.h||220,step:o.step||10,max:o.max,fy:o.fy||(t=>t)});
/* small multiples: same scale for every partner */
const smallM=(rows)=>`<div class="smm">${rows.map(r=>`<div class="smc ${r[3]?'emph':''}"><div class="smh"><b>${r[0]}</b><span class="${r[3]?'w':''}">${r[2]}</span></div>${line(M12,null,{w:260,h:110,min:86,max:98,ticks:[86,92,98],fy:t=>t+'%',series:[{v:r[1],c:'ac'}],ref:r[4],refLabel:'',every:3}).replace('class="chart"','class="chart mini"')}</div>`).join('')}</div>`;
/* leading signals versus results, kept apart on every pillar summary */
const leadRow=(items)=>`<div class="lead2"><div class="lgh"><b>O que avisa antes</b><span class="mut sm">Onde dá para agir antes do resultado</span></div><div class="lgi">${items.map(i=>`<div class="lgc">${I(i[3]?'check-circle':'warning','s16')}<div><b>${i[1]}</b><span>${i[0]}</span></div>${i[2]?`<span class="mut sm">${i[2]}</span>`:''}</div>`).join('')}</div></div>`;
const LEADS={
  ativos:[['preventiva em dia','86%','meta 90%',0],['itens de segurança tratados em até 3 dias','71%','meta 90%',0],['checklist feito antes de sair','94%','meta 95%',1]],
  custo:[['peças que vale ter abaixo do mínimo','3','lona, mangueira e rolamento',0],['OS esperando aprovação há mais de 1 dia','14','',0],['preventiva em dia','86%','meta 90%',0]],
  ofi:[['dos turnos na semana de 05/01','115%','meta até 100%',0],['OS sem motivo de pausa','4%','meta até 5%',1],['peças reservadas antes da entrada','62%','',0]],
  prev:[['preventiva em dia','86%','meta 90%',0],['item reprovado virou OS em até 6 dias','77%','meta 90%',0],['ativos com sinal aberto agora','12','',0]],
  pecas:[['pedidos de compra atrasados','6','',0],['cobertura abaixo de 7 dias','11 peças','',0],['das compras com preço de contrato','82%','',1]],
  parc:[['transportadoras com preventiva em dia','5 de 7','meta 90%',0],['chamados de socorro com previsão informada','96%','',1],['faturas conferidas antes de pagar','88%','',1]],
};

/* ---------- ativos: the central pillar ---------- */
const OWN12=[94.1,93.8,93.2,94.5,95.0,95.2,94.8,94.6,94.1,93.0,92.6,93.4],PAR12=[91.2,90.6,89.9,91.8,92.4,92.9,92.1,92.6,91.7,90.2,89.8,90.9];
const AGE=[[34,88],[41,132],[30,118],[22,96],[11,58],[4,34]];
const ativosR=(s)=>{if(s==='filtro')return ATV.dispf();return mk('ativos','resumo')+pageM(s==='propria'?'ok':s,s==='propria'?AVP:AV);};

/* deep pages of ativos */
const ATV={
  disp:()=>deep('ativos','disp',{v:[{l:'Disponibilidade da operação',v:'91,4',u:'%',d:'1,2 ponto abaixo de novembro',m:{t:'Meta 93%',ok:0,p:91.4,g:93}},{l:'Parados agora',v:'38',u:'ativos',d:'12 há mais de 3 dias'},{l:'Risco de multa no mês',v:'2',u:'transportadoras',d:'abaixo do contrato há 2 meses'}],
    story:card('Rota Verde e Trans Ribas abaixo do contrato',hbars([['Própria',93.4,'93,4% · contrato 93%'],['Rodo Norte',95.8,'95,8% · contrato 94%'],['TransCerrado',94.4,'94,4% · contrato 94%'],['Expresso Pantanal',93.1,'93,1% · contrato 93%'],['Via Florestal',92.6,'92,6% · contrato 93%'],['Trans Ribas',91.9,'91,9% · contrato 92%',1,'w'],['Rota Verde',88.2,'88,2% · contrato 94%',1,'w'],['TransLeste',92.2,'92,2% · contrato 93%'],['Logística Sul e Cargas MS',90.1,'90,1% · só no total']],{max:100})+`<p class="cap">${I('info','s14')}2 meses seguidos abaixo do contrato dão desconto no frete</p>`,{sub:'',table:true}),
    diag:[card('Horas paradas por semana, pelo motivo',`${legend([['Corretiva na oficina'],['Preventiva'],['Esperando peça'],['Pane na estrada']])}${cols(WEEKS,4,DISP_DATA,{w:540,h:230,step:200,fy:t=>t+' h',hi:11})}`,{sub:'Últimos 3 meses',table:true}),
      card('Risco de multa antes da cobrança',`<div class="risk">${[['Rota Verde','2º mês abaixo','Desconto previsto de R$ 46 mil no frete de dezembro',1],['Trans Ribas','1º mês abaixo','Volta ao contrato se liberar 3 ativos até 20/12',0]].map(r=>`<div class="rk"><span class="ib ${r[3]?'w':''}">${I('warning')}</span><div class="tx"><b>${r[0]} · ${r[1]}</b><span>${r[2]}</span></div></div>`).join('')}</div>`,{sub:'Pelas regras de cada contrato'})],
    act:act('Parados agora',table([['Ativo'],['Transportadora'],['Motivo'],['Há','r'],['']],[
      [veh('RVD4A21','Rodotrem 3 eixos'),'Rota Verde',st_('w','Esperando lona de freio'),'5d 4h',bt('Ver a OS')],
      [veh('RVD7C02','Rodotrem 3 eixos'),'Rota Verde',st_('w','Esperando lona de freio'),'4d 19h',bt('Ver a OS')],
      [veh('SUZ4E21','Cavalo Volvo FH'),'Própria',st_('p','Na oficina'),'1d 6h',bt('Ver a OS')],
      [veh('TRB2F90','Cavalo Scania R'),'Trans Ribas',st_('d','Pane na estrada'),'7h',bt('Ver o chamado')]])+more('4 de 38 ativos parados, do mais antigo ao mais recente'))}),
  conf:()=>deep('ativos','conf',{v:[{l:'Km entre falhas',v:'18.400',u:'km',d:'6% melhor que novembro',m:{t:'Meta 20 mil km',ok:0,p:92,g:100}},{l:'Panes na estrada',v:'64',d:'21 com socorro de terceiro'},{l:'Socorro resolvido na 1ª ida',v:'81',u:'%',d:'sem segunda ida nem guincho'}],
    story:card('Km entre falhas, por modelo e sistema',`<div class="hm">${table([['Modelo'],['Freio','r'],['Rodagem','r'],['Elétrica','r'],['Arrefecimento','r'],['Ar e pneumática','r']],[
      ['Volvo FH 540',st_('d','31 mil'),'44 mil','58 mil','61 mil','39 mil'],['Scania R 560','46 mil','52 mil',st_('d','29 mil'),'66 mil','48 mil'],['Mercedes Actros 2651','42 mil','49 mil','51 mil',st_('d','33 mil'),'45 mil'],['Carreta Randon 3 eixos','52 mil',st_('d','27 mil'),'<span class="mut">não se aplica</span>','<span class="mut">não se aplica</span>','41 mil']])}</div><p class="cap">${I('info','s14')}Marcado o sistema que quebra mais cedo em cada modelo</p>`,{sub:'Quanto maior, melhor',table:false}),
    diag:[card('Onde quebra na estrada',`<div class="map">${mapSvg()}${[[30,58,9,'BR-262, km 20 a 40'],[62,34,5,'MS-395, km 70 a 90'],[78,70,3,''],[44,22,2,'']].map(c=>`<span class="clu" style="left:${c[0]}%;top:${c[1]}%;--r:${18+c[2]*3}px"><b>${c[2]}</b>${c[3]?`<span class="cl">${c[3]}</span>`:''}</span>`).join('')}</div>`,{sub:'Panes dos últimos 90 dias, por trecho',table:true}),
      card('Na chuva, a rodagem quebra mais',`${lgd2([['Própria'],['Parceiros']])}${lineM(M12,null,{w:540,h:220,min:12,max:26,ticks:[12,16,20,24],fy:t=>t+' mil',series:[{v:[19,19.5,19.2,20.4,21.1,21.6,21.0,21.4,21.8,20.6,20.9,21.3],c:'ac'},{v:[15.8,15.1,15.4,16.9,17.6,18.2,17.8,18.1,17.5,16.4,16.9,17.6],c:'n2'}],bands:RAIN})}`,{sub:'Km entre falhas mês a mês'})],
    act:act('Sistema que quebra mais cedo, por modelo',table([['Modelo'],['Sistema'],['Km entre falhas','r'],['Contra a carteira','r'],['']],[
      ['Carreta Randon 3 eixos','Rodagem, cubo e rolamento','27 mil km',st_('d','44% pior'),lk('Ver as falhas')],['Scania R 560','Elétrica, alternador','29 mil km',st_('d','41% pior'),lk('Ver as falhas')],['Volvo FH 540','Freio, lona','31 mil km',st_('d','33% pior'),lk('Ver as falhas')]]),{sub:'Onde a preventiva do modelo deve olhar primeiro'})}),
  ciclo:()=>deep('ativos','ciclo',{v:[{l:'Passaram da hora de trocar',v:'23',u:'ativos',d:'R$ 61 mil a mais por mês'},{l:'Custo de manutenção por km',v:'R$ 3,12',d:'média da carteira, em 6 meses',m:{t:'Meta R$ 3,00',ok:0,p:96,g:100}},{l:'Idade média',v:'6,4',u:'anos',d:'própria 4,9 · parceiros 6,8'}],
    story:card('23 ativos já custam mais que um novo',`${scatter()}<div class="lgd"><span><i class="dotk"></i>Ativo</span><span><i class="dotk hot"></i>Acima do custo de um novo</span><span><i class="lnk"></i>Custo por km de um novo, com a parcela</span></div>`,{sub:'Acima da linha, trocar sai mais barato que manter'}),
    act:act('Reparar, reformar ou substituir',table([['Ativo'],['Reparar e seguir','r'],['Reformar o motor','r'],['Substituir','r'],['O que sai mais barato em 12 meses']],[
      [veh('RNT1B77','Rodo Norte · 2016'),'R$ 4,10 por km','R$ 3,52 por km','R$ 3,30 por km',st_('ok','Substituir, R$ 94 mil a menos')],
      [veh('SUZ4E21','Própria · 2017'),'R$ 3,90 por km','R$ 3,21 por km','R$ 3,30 por km',st_('ok','Reformar, R$ 81 mil a menos')],
      [veh('TCR8D14','TransCerrado · 2018'),'R$ 3,36 por km','R$ 3,44 por km','R$ 3,30 por km',st_('m','Tanto faz por 6 meses')]])+more('3 de 23, da maior economia para a menor')+`<p class="cap">${I('warning','s14')}Valor de compra cadastrado em 61% dos ativos</p>`,{sub:'Custo de manutenção por km nos próximos 12 meses, em cada caminho'})}),
  marcas:()=>deep('ativos','marcas',{fb:fbar([['Últimos 12 meses',1],['Todas as unidades'],['Cavalos',1]]),v:[{l:'Modelos comparados',v:'6',d:'com pelo menos 5 ativos cada'},{l:'Melhor na mesma idade',v:'Scania R 560',d:'R$ 2,71 por km, 3 a 5 anos'},{l:'Diferença entre o melhor e o pior',v:'R$ 0,64',u:'por km',d:'R$ 77 mil por ano em um cavalo'}],
    story:card('Custo de manutenção por km na mesma idade',`${legend([['3 a 5 anos'],['6 a 8 anos']])}<div class="pair">${[['Scania R 560',271,318],['Volvo FH 540',284,352],['Mercedes Actros 2651',296,339],['DAF XF 530',305,371],['Iveco S-Way 540',335,402],['Volvo FH 500',309,365]].map(r=>`<div class="pr"><span class="hl">${r[0]}</span><span class="pt"><i class="ac" style="width:${r[1]/520*100}%"></i><b>R$ ${(r[1]/100).toFixed(2).replace('.',',')}</b></span><span class="pt"><i class="n2" style="width:${r[2]/520*100}%"></i><b>R$ ${(r[2]/100).toFixed(2).replace('.',',')}</b></span></div>`).join('')}</div>`,{sub:'Comparar na mesma faixa de idade tira a vantagem de quem só tem cavalo novo',table:true}),
    diag:[card('Km entre falhas, mesmo km rodado',hbars([['Scania R 560',24,'24 mil km'],['Mercedes Actros 2651',22,'22 mil km'],['Volvo FH 540',19,'19 mil km'],['DAF XF 530',18,'18 mil km'],['Iveco S-Way 540',14,'14 mil km',1,'w']],{max:30}),{sub:'Ativos entre 300 mil e 600 mil km'}),
      card('O que a próxima compra leva em conta',`<div class="risk">${[['scales','Scania R 560 custa R$ 0,13 a menos por km que o Volvo FH 540 na mesma idade','Em 5 anos e 120 mil km por ano, R$ 78 mil por cavalo'],['warning','Iveco S-Way 540 quebra a elétrica 2 vezes mais','Só 7 ativos no recorte']].map(r=>`<div class="rk"><span class="ib">${I(r[0])}</span><div class="tx"><b>${r[1]}</b><span>${r[2]}</span></div></div>`).join('')}</div>`,{})]}),
  uso:()=>deep('ativos','uso',{fb:fbar([['Últimos 30 dias',1],['Todas as unidades'],['Km',1]]),v:[{l:'Km por dia',v:'412',u:'km',d:'média dos ativos que rodaram'},{l:'Ociosos',v:'17',u:'ativos',d:'menos de 100 km por dia há 30 dias'},{l:'Sobrecarregados',v:'9',u:'ativos',d:'mais de 700 km por dia'}],
    story:card('17 ativos ociosos e 9 sobrecarregados',`${legend([['Ativos'],['Fora da faixa saudável','ac']])}${cols(['0 a 100','100 a 200','200 a 300','300 a 400','400 a 500','500 a 600','600 a 700','700 ou mais'],1,[[17],[38],[96],[162],[171],[104],[39],[9]],{w:1120,h:240,step:50,max:200,fy:t=>t,cls:['ac'],hi:0})}<p class="cap">${I('info','s14')}Na estrada da fazenda, compare por horas de motor no filtro</p>`,{sub:'Km por dia de cada ativo'}),
    act:act('A reserva certa por unidade',table([['Unidade'],['Reserva hoje','r'],['Reserva pelas paradas','r'],['O que fazer']],[
      ['Três Lagoas','12','8',st_('m','4 ativos parados sem rodar, R$ 1,9 milhão de patrimônio')],['Ribas do Rio Pardo','5','7',st_('d','Faltam 2 para cobrir o contrato')],['Água Clara','4','4',st_('ok','Na medida')]]),{sub:'Reserva que cobre 95% das paradas'})}),
  conj:()=>deep('ativos','conj',{v:[{l:'Conjuntos montados',v:'186',d:'cavalo, carretas e dolly'},{l:'Carretas sem cavalo',v:'14',d:'há mais de 7 dias, 9 em Três Lagoas'},{l:'Custo de manutenção por km do conjunto',v:'R$ 4,05',d:'rodotrem de 9 eixos'}],
    story:card('O que cada parte pesa no custo do conjunto',`${legend([['Cavalo'],['1ª carreta'],['Dolly'],['2ª carreta']])}<div class="stk">${[['C-214',[1.9,.9,.3,.9]],['C-320',[1.8,1.6,.3,.9],1],['C-118',[2.1,.8,.4,.8]],['C-402',[1.7,.9,.3,1.5],1],['C-077',[1.6,.8,.3,.8]]].map(r=>{const t=r[1].reduce((a,b)=>a+b,0);return `<div class="skr ${r[2]?'emph':''}"><span class="hl">${r[0]}</span><span class="skt">${r[1].map((v,i)=>`<i class="${N[i]}" style="width:${v/5*100}%"></i>`).join('')}</span><b>R$ ${t.toFixed(2).replace('.',',')}</b></div>`;}).join('')}</div><p class="cap">${I('warning','s14')}Em C-320 e C-402, uma carreta custa o dobro da outra</p>`,{sub:'Custo de manutenção por km de cada parte do conjunto',table:true}),
    act:act('Carretas sem cavalo',table([['Carreta'],['Unidade'],['Sem cavalo há','r'],['Último conjunto'],['']],[[veh('RDT5K11','Randon 3 eixos'),'Três Lagoas','12 dias','C-118',lk('Ver a ficha')],[veh('RDT2J08','Randon 3 eixos'),'Três Lagoas','9 dias','C-077',lk('Ver a ficha')],[veh('LBR6P40','Librelato 3 eixos'),'Ribas do Rio Pardo','8 dias','C-402',lk('Ver a ficha')]])+more('3 de 14 carretas paradas sem cavalo'))}),
  pneus:()=>deep('ativos','pneus',{v:[{l:'Custo por km do pneu',v:'R$ 0,021',d:'2% melhor que novembro',m:{t:'Meta R$ 0,022',ok:1,p:95,g:100}},{l:'Vidas por carcaça',v:'1,8',d:'recapagens antes da sucata'},{l:'Carcaça perdida',v:'11',u:'pneus',d:'R$ 6,1 mil, sucata com sulco para recapar'}],
    story:card('Custo por km do pneu, por marca e vida',`${legend([['Pneu novo'],['Recapado']])}<div class="pair">${[['Michelin X Multi',19,13],['Bridgestone R268',21,14],['Pirelli FR85',22,16],['Goodyear KMax',24,15],['Firestone FS400',27,19]].map(r=>`<div class="pr"><span class="hl">${r[0]}</span><span class="pt"><i class="ac" style="width:${r[1]/34*100}%"></i><b>R$ 0,0${r[1]}</b></span><span class="pt"><i class="n2" style="width:${r[2]/30*100}%"></i><b>R$ 0,0${r[2]}</b></span></div>`).join('')}</div>`,{sub:'Compra, recapagens e reparos, menos a carcaça',table:true}),
    diag:[card('Um lado gasta o dobro do outro em 8 cavalos',hbars([['1º eixo, lado esquerdo',3.1,'3,1 mm por 10 mil km',1,'w'],['1º eixo, lado direito',1.6,'1,6 mm por 10 mil km'],['2º eixo',1.4,'1,4 mm por 10 mil km'],['Carretas',1.2,'1,2 mm por 10 mil km']],{max:4}),{sub:'Todos da Trans Ribas'}),
      card('Carcaça que podia recapar',table([['Pneu'],['Sulco','r'],['Valor','r']],[['Fogo 004812','9 mm','R$ 620'],['Fogo 003390','8 mm','R$ 540'],['Fogo 005127','7 mm','R$ 480']])+more('3 de 11'),{sub:'Sucata com sulco e vida para recapagem',table:false})]}),
  itens:()=>deep('ativos','itens',{v:[{l:'Itens com série',v:'2.340',d:'baterias, compressores, bombas, alternadores'},{l:'Trocado na garantia sem acionar',v:'R$ 18,4',u:'mil',d:'14 itens no ano'},{l:'Bateria que dura menos',v:'9',u:'meses',d:'Moura 150 Ah, contra 16 da Heliar'}],
    story:act('Trocado de novo dentro da garantia',table([['Item'],['Ativo'],['Trocado de novo'],['Garantia até'],['Valor','r'],['']],[
      ['Bomba d’água · série 88213',veh('RTA9C51','Própria'),'02/12','14/03/2027','R$ 2.840',bt('Acionar garantia')],
      ['Compressor de ar · série 40177',veh('MSK7H40','Rodo Norte'),'28/11','09/05/2027','R$ 4.120',bt('Acionar garantia')],
      ['Bateria 150 Ah · série 7731',veh('TCR8D14','TransCerrado'),'19/11','02/08/2027','R$ 1.290',bt('Acionar garantia')]])+more('3 de 14 itens, do mais caro ao mais barato'),{sub:'Nenhum acionamento registrado para estes'}),
    diag:[card('Vida da bateria, por marca',hbars([['Heliar 150 Ah',16,'16 meses'],['Zetta 150 Ah',13,'13 meses'],['Moura 150 Ah',9,'9 meses',1,'w']],{max:20}),{sub:'Da instalação à troca, com a série'}),
      card('Itens sem série',`<div class="risk"><div class="rk"><span class="ib w">${I('barcode')}</span><div class="tx"><b>38% dos alternadores trocados no mês entraram sem série</b><span>Sem série, a troca na garantia não aparece</span></div></div></div>`,{sub:'O que falta para a garantia ser vista'})]}),
  crit:()=>deep('ativos','crit',{v:[{l:'Ativos críticos',v:'64',d:'em contrato e sem reserva na unidade'},{l:'Críticos com preventiva vencida',v:'7',d:'devem ter a regra mais rígida'},{l:'Panes em críticos',v:'18',d:'no mês, 6 viraram atraso de carga'}],
    story:card('Criticidade e risco de pane',`<div class="quad"><div class="qa hot"><span class="eb">Criticidade alta e risco alto de pane</span><b>7 ativos</b><span>Preventiva mais rígida e reserva garantida</span>${lk('Ver os 7 ativos críticos')}</div><div class="qa"><span class="eb">Criticidade alta e risco baixo</span><b>57 ativos</b><span>Manter o plano de hoje</span></div><div class="qa"><span class="eb">Criticidade baixa e risco alto de pane</span><b>41 ativos</b><span>Corretiva planejada, sem pressa</span></div><div class="qa"><span class="eb">Criticidade baixa e risco baixo</span><b>449 ativos</b><span>Plano padrão</span></div><span class="qy">Criticidade ${I('arrow-right','s12')}</span><span class="qx">Risco de pane ${I('arrow-right','s12')}</span></div>`,{sub:'Em cima, o que está em contrato e sem reserva'}),
    act:act('Críticos com risco alto',table([['Ativo'],['Por que é crítico'],['Sinal aberto'],['']],[[veh('RVD4A21','Rota Verde'),'Contrato de Ribas, sem reserva',st_('w','Preventiva de freio vencida há 2.100 km'),bt('Agendar')],[veh('SUZ9H33','Própria'),'Rota única da Fazenda Santa Rita',st_('w','Item reprovado sem OS'),bt('Abrir OS')]])+more('2 de 7')+`<p class="cap">${I('info','s14')}Criticidade definida em 41% dos ativos</p>`)}),
  seg:()=>deep('ativos','seg',{v:[{l:'Em conformidade',v:'87',u:'%',d:'dos ativos com tudo em dia',m:{t:'Meta 95%',ok:0,p:87,g:95}},{l:'Itens de segurança reprovados',v:'23',d:'abertos, sem OS'},{l:'Vencem em 30 dias',v:'12',d:'AET, tacógrafo e inspeção veicular'}],
    story:card('Conformidade por transportadora',table([['Transportadora'],['Preventiva em dia','r'],['Itens de segurança','r'],['AET do rodotrem','r'],['Tacógrafo','r'],['Inspeção veicular','r']],[
      ['Própria','92%',st_('ok','em dia'),st_('ok','em dia'),st_('ok','em dia'),st_('ok','em dia')],['Rodo Norte','90%',st_('ok','em dia'),st_('ok','em dia'),st_('w','2 vencem'),st_('ok','em dia')],['TransCerrado','86%',st_('w','5 reprovados'),st_('d','4 vencem em 15 dias'),st_('ok','em dia'),st_('ok','em dia')],['Rota Verde','79%',st_('d','11 reprovados'),st_('ok','em dia'),st_('ok','em dia'),st_('w','3 vencidas')],['Trans Ribas','84%',st_('w','4 reprovados'),st_('ok','em dia'),st_('w','1 vence'),st_('ok','em dia')],['Logística Sul',`<span class="mut">não concedido</span>`,`<span class="mut">não concedido</span>`,`<span class="mut">não concedido</span>`,`<span class="mut">não concedido</span>`,`<span class="mut">não concedido</span>`]])+more('6 de 10, da que mais expõe para a que menos'),{sub:'O que expõe a operação a acidente ou multa',table:false}),
    act:act('Vencem nos próximos 30 dias',table([['Ativo'],['Transportadora'],['O quê'],['Vence','r'],['']],[[veh('TCR3A55','Rodotrem 9 eixos'),'TransCerrado','AET do rodotrem','28/12',bt('Avisar a transportadora')],[veh('TCR3A61','Rodotrem 9 eixos'),'TransCerrado','AET do rodotrem','28/12',bt('Avisar a transportadora')],[veh('RVD1B09','Cavalo Volvo FH'),'Rota Verde','Inspeção de segurança veicular','vencida há 6 dias',bt('Avisar a transportadora')]])+more('3 de 12'))}),
};


/* ---------- custo ---------- */
const C25=[3.02,3.05,2.98,2.86,2.81,2.78,2.84,2.88,2.92,3.04,3.10,3.08],C26=[2.94,2.99,2.97,2.84,2.80,2.79,2.86,2.83,2.90,3.02,3.09,3.12];
const custoR=(s0)=>{if(s0==='qhover'){HOVQ='custo';const h=custoR('ok');HOVQ=null;return h;}return mk('custo','resumo')+pageM(s0,s0==='selecao'?{...CU,fb:CU.fbSel}:CU);};
const CST={
  por:()=>deep('custo','por',{story:card('Custo de manutenção por km, por transportadora',table([['Transportadora'],['Ativos','r'],['Custo no mês','r'],['Por km','r'],['Por tonelada','r'],['Contra a média','r']],[
      ['Própria','142','R$ 468 mil','R$ 2,88','R$ 2,21','8% abaixo'],['Rodo Norte','96','R$ 342 mil','R$ 2,97','R$ 2,30','5% abaixo'],['TransCerrado','82','R$ 300 mil','R$ 3,06','R$ 2,38','2% abaixo'],['Rota Verde','74','R$ 338 mil',st_('d','R$ 3,84'),'R$ 2,96',st_('d','23% acima')],['Trans Ribas','58','R$ 230 mil','R$ 3,31','R$ 2,52',st_('d','6% acima')],['Expresso Pantanal','54','R$ 191 mil','R$ 3,02','R$ 2,33','3% abaixo'],['Via Florestal','48','R$ 171 mil','R$ 3,10','R$ 2,40','igual'],['Logística Sul e Cargas MS','114',`<span class="mut">não concedido</span>`,`<span class="mut">não concedido</span>`,`<span class="mut">não concedido</span>`,lk('Pedir acesso')]])+`<p class="cap">${I('info','s14')}Dos parceiros entra o valor cobrado nas OS</p>`,{table:false})}),
  comp:()=>deep('custo','comp',{story:card('Peças pesam mais nos parceiros: 46% contra 41% na própria',`${legend([['Peças','s1'],['Mão de obra','s2'],['Pneus','s3'],['Socorro e serviço de fora','s4']])}<div class="stk st100">${[['Própria',[41,27,18,14],'R$ 468 mil'],['Parceiros',[46,22,19,13],'R$ 1,57 mi']].map(r=>`<div class="skr"><span class="hl">${r[0]}</span><span class="skt">${r[1].map((v,i)=>`<i class="${S[i]}" style="width:${v}%"><span>${v}%</span></i>`).join('')}</span><b>${r[2]}</b></div>`).join('')}</div>`,{sub:'Parte de cada um no custo do mês, o total ao lado',table:true}),
    diag:[card('Freio é 37% do custo de peças e foi o que mais subiu',hbars([['Freio',412,'R$ 412 mil · era R$ 340 mil',1,'',340],['Rodagem e suspensão',298,'R$ 298 mil · era R$ 286 mil',0,'',286],['Motor',211,'R$ 211 mil · era R$ 219 mil',0,'',219],['Elétrica',96,'R$ 96 mil · era R$ 91 mil',0,'',91],['Ar e pneumática',88,'R$ 88 mil · era R$ 84 mil',0,'',84]])+`<div class="lgd"><span><i class="lyk"></i>Dezembro de 2025</span></div>`,{}),
      card('Hora dos parceiros sai R$ 4 mais cara que a da própria',`<div class="mo2"><div><span class="mcn">Própria, por hora registrada</span><div class="mcv"><b>R$ 60</b></div><span class="mcs">4.130 horas no mês</span></div><div><span class="mcn">Parceiros, por hora cobrada</span><div class="mcv"><b>R$ 64</b></div><span class="mcs">4.720 horas no mês</span></div></div><div class="mo2l">${st_('d','590 horas cobradas a mais que o padrão do serviço')}${lk('Ver as oficinas')}</div>`,{})]}),
  espera:()=>deep('custo','espera',{v:[{l:'Custo da espera',v:'R$ 312 mil',d:'312 horas paradas esperando'},{l:'Esperando peça',v:'50',u:'%',d:'R$ 156 mil'},{l:'Esperando aprovação',v:'R$ 63',u:'mil',d:'mediana de 19 h para aprovar'}],
    story:card('Esperar peça é metade do custo da espera',hbars([['Esperando peça',156,'R$ 156 mil · 156 h',1],['Esperando aprovação',63,'R$ 63 mil · 63 h'],['Esperando box',51,'R$ 51 mil · 51 h'],['Serviço de fora',42,'R$ 42 mil · 42 h']])+'',{}),
    act:act('Quem mais espera aprovação',table([['Aprovador'],['OS esperando','r'],['Mediana','r'],['Custo da espera','r']],[['Gerência Água Clara','14','31 h','R$ 27 mil'],['Rota Verde, compras','9','26 h','R$ 18 mil'],['Gerência Três Lagoas','11','8 h','R$ 7 mil']]))}),
  garantia:()=>deep('custo','garantia',{v:[{l:'Garantia perdida',v:'R$ 18,4 mil',d:'14 itens no ano'},{l:'Acionada a tempo',v:'71',u:'%',d:'das trocas dentro da garantia'},{l:'Recuperado no ano',v:'R$ 46 mil',d:'por acionamento registrado'}],
    story:act('Dinheiro deixado na garantia',table([['Item'],['Ativo'],['Trocado de novo'],['Garantia até'],['Valor','r'],['']],[
      ['Bomba d’água · série 88213',veh('RTA9C51','Própria'),'02/12','14/03/2027','R$ 2.840',bt('Acionar garantia')],['Compressor de ar · série 40177',veh('MSK7H40','Rodo Norte'),'28/11','09/05/2027','R$ 4.120',bt('Acionar garantia')],['Pneu 295/80 · fogo 004812',veh('SUZ4E21','Própria'),'21/11','10/01/2027','R$ 2.310',bt('Acionar garantia')]])+more('3 de 14 itens'),{sub:'Item com série trocado de novo dentro da garantia, sem acionamento'})}),
  ext:()=>deep('custo','ext',{v:[{l:'Serviços externos',v:'R$ 486 mil',d:'no mês, 11% do custo'},{l:'Cobrado além do padrão',v:'R$ 21 mil',d:'horas acima da mediana do serviço'},{l:'Faturas contestadas',v:'R$ 8,2 mil',d:'R$ 6,9 mil recuperados'}],
    story:card('Horas cobradas no mesmo serviço, por oficina',table([['Oficina'],['OS','r'],['Horas contra o padrão','r'],['Retrabalho','r'],['']],[['Vale das Carretas','64','1% acima','5,1%',lk('Ver a ficha')],['Oficina Ribas','38',st_('d','18% acima'),st_('d','8,4%'),lk('Ver a ficha')],['Diesel Center','12','3% abaixo','4,2%',lk('Ver a ficha')]]),{table:false})}),
  sap:()=>deep('custo','sap',{fb:fbar([['Novembro, fechado',1],['Todos os centros de custo']],{scope:false,cov:false}),
    v:[{l:'Fecha com o SAP',v:'96,1',u:'%',d:'do custo próprio de novembro',m:{t:'Meta 99,5%',ok:0,p:96.1,g:99.5}},{l:'Diferença',v:'R$ 41 mil',d:'em 3 de 14 centros de custo'},{l:'Última importação',v:'13/12',u:'às 06:00',d:'notas, centros de custo e toneladas'}],
    story:card('Conciliação por centro de custo',table([['Centro de custo'],['No hub','r'],['No SAP','r'],['Diferença','r'],['Por quê'],['']],[
      ['4110 · Manutenção Três Lagoas','R$ 412.400','R$ 412.400',st_('ok','fecha'),'',''],
      ['4120 · Manutenção Ribas do Rio Pardo','R$ 238.900','R$ 262.300',st_('d','R$ 23.400'),'2 notas lançadas no SAP sem OS no hub',lk('Ver as 2 notas')],
      ['4130 · Manutenção Água Clara','R$ 191.200','R$ 202.800',st_('d','R$ 11.600'),'OS 1031 fechada depois do corte de 30/11',lk('Abrir a OS')],
      ['4140 · Pneus e recapagem','R$ 96.700','R$ 102.700',st_('d','R$ 6.000'),'Pneu baixado do estoque sem OS',lk('Ver a baixa')],
      ['4150 · Socorro e serviços de fora','R$ 31.100','R$ 31.100',st_('ok','fecha'),'','']])+more('5 de 14 centros de custo, os que não fecham primeiro'),{sub:'Operação própria em novembro',table:false}),
    diag:[card('Como a conta fecha',`<div class="calc">${[['Custo no hub','','R$ 1.021.300'],['Notas no SAP sem OS','2 notas','+ R$ 23.400'],['OS fechada depois do corte','1 OS','+ R$ 11.600'],['Baixa de estoque sem OS','1 pneu','+ R$ 6.000']].map(r=>`<div class="cr"><span>${r[0]}</span><span class="mut">${r[1]}</span><b>${r[2]}</b></div>`).join('')}<div class="cr tot"><span>Custo no SAP</span><span></span><b>R$ 1.062.300</b></div></div>`,{sub:'Toda diferença tem um motivo e o registro que a explica'}),
      card('A conciliação de novembro fechou em 96,1%, abaixo dos 99,5% aceitos',`${lineM(['Jun','Jul','Ago','Set','Out','Nov'],null,{w:540,h:220,min:95,max:100,ticks:[95,96,97,98,99,100],fy:t=>t+'%',series:[{v:[98.8,99.1,99.4,99.6,99.2,96.1],c:'ac'}],ref:99.5,refLabel:'Meta 99,5%',bands:[{a:4,b:5,l:'Chuva'}],mark:5,markTip:'<b>Novembro</b><span>96,1%: 3 centros não fecham</span>'})}`,{sub:'',table:true})]}),
};


/* ---------- oficina ---------- */
const ofiR=(s)=>resumo(s,{k:'ofi',fb:fbar([['Últimos 30 dias',1],['Todas as unidades'],['Todas as oficinas']]),
  v:[{l:'Tempo na oficina',v:'2,6',u:'dias por OS',few:'4 OS',learn:'vale com 20 OS liberadas',d:'0,3 dia a menos que novembro',m:{t:'Meta 3 dias',ok:1,p:87,g:100}},
     {l:'Prazo cumprido',v:'78',u:'%',few:'3 de 4',d:'prometido contra realizado',m:{t:'Meta 85%',ok:0,p:78,g:85}},
     {l:'Retrabalho',v:'4,8',u:'%',few:'1 de 4',d:'própria 3,9% · terceiras 5,9%',m:{t:'Meta até 5%',ok:1,p:96,g:100}}],
  att:[{imp:'R$ 70 mil',h:'Faltam 70 horas de oficina na semana de 05/01',dt:'Antecipar 6 preventivas da Rodo Norte para 29/12 resolve',a:'Ver a semana'},
       {imp:'R$ 27 mil',h:'Aprovação de orçamento atrasa a oficina de Água Clara',dt:'17 OS esperando aprovação',a:'Ver as 17 OS'}],attSub:'2 pontos fora da meta',
  story:card('Tempo na oficina, semana a semana',`${lineM(WEEKS,null,{w:1120,h:230,min:1.8,max:3.6,ticks:[2,2.5,3,3.5],fy:t=>t.toFixed(1).replace('.',',')+' dias',series:[{v:[2.5,2.7,2.4,2.6,2.8,2.5,2.6,2.4,2.7,2.5,2.6,3.3],c:'ac'}],band:[2.25,2.95],ref:3,refLabel:'Meta 3 dias',refPos:'left',bands:[{a:3,b:11,l:'Chuva'}],mark:11,markTip:'<b>Semana de 02/12</b><span>3,3 dias, fora da faixa normal</span><span>Esperando aprovação em Água Clara</span>'})}<div class="lgd"><span><i class="ac"></i>Tempo na oficina</span><span><i class="bandk ctl"></i>Variação normal das últimas 12 semanas</span>${marksLgd(0)}</div><p class="cap">${I('info','s14')}Esta semana saiu da faixa normal</p>`,{sub:'Só o que sai da faixa normal vira aviso',table:true})+card('Esperar peça come 24% do tempo da OS',hbars([['Mão na obra',31,'31% · 0,8 dia'],['Esperando peça',24,'24% · 0,6 dia',1],['Na fila',22,'22% · 0,6 dia'],['Esperando aprovação',9,'9% · 0,2 dia'],['Serviço de fora',8,'8% · 0,2 dia'],['Outras pausas',6,'6% · 0,2 dia']],{max:35}),{sub:''}),
  ok:[['Tempo na oficina','2,6 dias'],['Retrabalho','4,8%']],
  et:'A oficina aparece com as primeiras OS liberadas',eh:'Cada pausa com o motivo vira a conta de para onde vai o tempo.',ea:'Ver os turnos',ei:'wrench'});
const OFI={
  tempo:()=>deep('ofi','tempo',{story:card('Água Clara perde mais tempo esperando peça',`${legend([['Mão na obra'],['Esperando peça'],['Na fila'],['Aprovação e outras']])}<div class="stk">${[['Três Lagoas, própria',[36,20,22,22]],['Água Clara, própria',[27,31,18,24],1],['Ribas do Rio Pardo, própria',[33,22,24,21]],['Vale das Carretas',[38,18,26,18]],['Oficina Ribas',[29,25,28,18]]].map(r=>`<div class="skr ${r[2]?'emph':''}"><span class="hl">${r[0]}</span><span class="skt">${r[1].map((v,i)=>`<i class="${N[i]}" style="width:${v}%"></i>`).join('')}</span><b>${r[1][0]}% mão na obra</b></div>`).join('')}</div>`,{table:true}),
    act:act('OS travadas agora',table([['OS'],['Ativo'],['Travada por'],['Há','r'],['']],[['OS 1061',veh('MSK7H40','Rodo Norte'),st_('w','Esperando lona de freio'),'2d 6h',lk('Abrir a OS')],['OS 1057',veh('RTA2B33','Própria'),st_('p','Esperando aprovação'),'1d 19h',lk('Abrir a OS')],['OS 1055',veh('QTB8F02','Própria'),st_('m','Serviço de fora'),'1d 4h',lk('Abrir a OS')]])+more('3 de 9 OS paradas há mais de 1 dia'))}),
  carga:()=>deep('ofi','carga',{story:card('Carga das próximas 4 semanas',`${legend([['Preventivas que vencem'],['Falhas que se repetem']])}${cols(['15/12','22/12','29/12','05/01'],2,[[310,60],[340,70],[290,50],[470,80]],{w:1120,h:260,cap:480,capLabel:'Capacidade dos turnos: 480 h',step:100,max:600,fy:t=>t+' h',hi:3})}<p class="cap">${I('warning','s14')}Antecipar 6 preventivas da Rodo Norte para 29/12 cobre as 70 h</p>`,{sub:'Três Lagoas, a unidade mais apertada'})}),
  equipe:()=>deep('ofi','equipe',{story:card('O turno da noite passa de 90%',`<div class="shg"><div class="shr hd"><span class="shn"></span>${DAYS.map(d=>`<span class="shc"><span class="shv">${d}</span></span>`).join('')}</div>${shiftRow('Manhã',[72,75,70,74,69,40,0])}${shiftRow('Tarde',[68,71,73,66,70,35,0])}${shiftRow('Noite',[88,93,91,95,92,60,30])}</div><p class="cap">${I('lock-simple','s14')}Tempo de cada pessoa só na ficha dela, para a gestão</p>`,{sub:'Oficina própria de Três Lagoas',table:true}),
    diag:[card('Esperar peça no box é o que mais tira tempo',hbars([['Esperando peça no box',9,'9%'],['Deslocamento no pátio',7,'7%'],['Esperando box livre',5,'5%'],['Sem motivo informado',4,'4%',1,'m']],{max:12}),{sub:''}),card('Borracheiro passa da meta de 75%',hbars([['Mecânico',76,'76% de 2.900 h'],['Eletricista',64,'64% de 520 h'],['Borracheiro',81,'81% de 610 h']],{max:100,goal:75}),{sub:''})]}),
  retrab:()=>deep('ofi','retrab',{story:card('Oficina Ribas refaz 8,4% dos serviços',hbars([['Própria, Três Lagoas',3.9,'3,9%'],['Própria, Água Clara',4.6,'4,6%'],['Vale das Carretas',5.1,'5,1%'],['Oficina Ribas',8.4,'8,4%',1,'w']],{max:10,goal:5}),{sub:'Serviço que voltou em 30 dias no mesmo componente'}),
    act:act('Falhas que se repetem, abertas',table([['Ativo'],['Componente'],['Vezes','r'],['Janela'],['']],[[veh('RTA9C51','Própria'),'Cubo e rolamento, 2º eixo','3','62 dias',lk('Ver os serviços')],[veh('MSK7H40','Rodo Norte'),'Lona de freio, 1º eixo','2','41 dias',lk('Ver os serviços')]])+more('2 de 27'))}),
};


/* ---------- prevenção ---------- */
const MONTHS=['Jul','Ago','Set','Out','Nov','Dez'];
const PANES6=[[24,10,8,10],[30,12,9,10],[28,11,10,9],[33,13,9,11],[36,14,10,11],[41,19,12,12]];
const effect=`<div class="isl p eff"><div class="effh"><span class="ib">${I('flag')}</span><div class="cht"><h3>A decisão funcionou?</h3><span class="sub">Marcada por Carla Mendes em 02/09: "preventiva de freio do rodotrem passa de 30 para 25 mil km"</span></div><span class="lk">Editar a marca${I('caret-right','s12')}</span></div>
  <div class="effg">${[['Panes de freio por 100 mil km','1,9','1,4','26% menos',1],['Custo de freio por km','R$ 0,31','R$ 0,34','10% mais, pelas trocas antecipadas',0],['Horas paradas por pane de freio','11 h','9 h','2 h menos',1]].map(r=>`<div class="ef"><span class="eb">${r[0]}</span><div class="efv"><span class="mut">60 dias antes</span><b>${r[1]}</b></div><div class="efv"><span class="mut">60 dias depois</span><b>${r[2]}</b></div>${st_(r[4]?'ok':'w',r[3])}</div>`).join('')}</div>
  <div class="nt">${I('cloud-rain')}<span>Contra 2025, com a mesma chuva, as panes de freio caíram 31%</span></div></div>`;
const prevR=(s)=>{if(s==='hover'){ATTHOV=true;const h=prevR('ok');ATTHOV=false;return h;}const ef=s==='efeito';return resumo(ef?'ok':s,{k:'prev',
  v:[{l:'Panes evitáveis',v:'R$ 84 mil',few:'2 panes',learn:'vale com os planos e 30 dias de chamados',d:'31 panes, 38% de todas',m:{t:'Limite R$ 50 mil',ok:0}},
     {l:'Panes na estrada por 100 mil km',v:'4,8',few:'2 panes',d:'0,3 a mais que novembro'},
     {l:'Horas paradas por pane evitável',v:'9',u:'h',few:'2 panes',d:'da pane à liberação'}],
  att:[{imp:'R$ 41 mil',h:'9 panes vieram de preventiva vencida',dt:'6 em rodotrens da Rota Verde, adiados por veículo em viagem',a:'Ver os 9 chamados'},
       {imp:'R$ 23 mil',h:'17 itens reprovados no checklist viraram pane',dt:'Ficaram sem OS por 9 dias ou mais',a:'Ver os 17 itens'},
       {imp:'R$ 12 mil',h:'Preventivas adiadas voltaram a crescer na Rota Verde',dt:'Preventiva em dia de 79% contra a meta de 90%',a:'Ver os 8 adiamentos'}],attSub:'3 pontos fora da meta, do que mais pesa',
  story:(ef?effect:'')+card('A preventiva vencida pesa mais a cada mês',`${lgd2([['Preventiva vencida'],['Checklist sem OS'],['Retrabalho'],['Pneu no limite']],1)}${colsM(MONTHS,4,PANES6,{w:1120,h:250,step:20,max:100,fy:t=>'R$ '+t+' mil',hi:5,cap:50,capLabel:'Limite R$ 50 mil',bands:[{a:3,b:5,l:'Chuva'}],tip:(y,pl,cw,bw)=>`<foreignObject x="${pl+cw*5-236}" y="60" width="226" height="108"><div class="ttip"><b>Dezembro, R$ 84 mil</b><span><i class="ac"></i>Preventiva vencida R$ 41 mil</span><span><i class="n2"></i>Checklist sem OS R$ 19 mil</span><span><i class="n3"></i>Retrabalho R$ 12 mil</span><span><i class="n4"></i>Pneu no limite R$ 12 mil</span></div></foreignObject>`,decs:[{at:2,l:'Freio do rodotrem a cada 25 mil km',y:40}]})}`,{sub:'Panes evitáveis em reais, pelo sinal que avisou',table:true,right:ef?'':`<span class="lk">${I('flag','s14')}Marcar decisão</span>`}),
  ok:[['Planos','cobrem 94% dos componentes que mais quebram']],
  et:'A prevenção aparece com os planos e os primeiros chamados',eh:'Pane que a preventiva, o checklist ou a última OS avisou antes',ea:'Criar o primeiro plano',ei:'shield-check'});};
const PRV={
  emdia:()=>deep('prev','emdia',{v:[{l:'Preventiva em dia',v:'86',u:'%',d:'2 pontos abaixo de novembro',m:{t:'Meta 90%',ok:0,p:86,g:90}},{l:'Vencidas agora',v:'47',d:'em 41 ativos'},{l:'Adiadas no mês',v:'22',d:'8 por "veículo em viagem"'}],
    story:card('Trans Ribas e Rota Verde abaixo da meta de 90%',hbars([['Própria',92,'92%'],['Rodo Norte',90,'90%'],['Expresso Pantanal',89,'89%'],['Via Florestal',88,'88%'],['TransCerrado',86,'86%'],['Trans Ribas',84,'84%',1,'w'],['Rota Verde',79,'79%',1,'w']],{max:100,goal:90}),{sub:'Feitas na tolerância, das que venceram',table:true}),
    act:act('Vencidas agora',table([['Ativo'],['Transportadora'],['Preventiva'],['Vencida há','r'],['']],[[veh('RVD4A21','Rodotrem'),'Rota Verde','Freio, a cada 25 mil km','2.100 km',bt('Avisar a transportadora')],[veh('SUZ4E21','Cavalo'),'Própria','Combustível, a cada 30 mil km','1.800 km',bt('Agendar')]])+more('2 de 47, da mais atrasada para a menos'))}),
  check:()=>deep('prev','check',{story:card('17 itens reprovados viraram pane',`<div class="fun">${[['Itens reprovados no checklist',412,'412'],['Viraram serviço numa OS',318,'318'],['Ficaram sem OS',94,'94',1],['Quebraram depois',17,'17 · R$ 23 mil',1]].map(r=>`<div class="fr ${r[3]?'emph':''}"><span class="fl">${r[0]}</span><span class="ft"><i style="width:${(r[1]/412*100).toFixed(1)}%"></i></span><b>${r[2]}</b></div>`).join('')}</div><p class="cap">${I('info','s14')}Os 17 que quebraram esperaram 9 dias ou mais</p>`,{}),
    act:act('Reprovados sem OS agora',table([['Ativo'],['Item'],['Desde','r'],['']],[[veh('RTA2B33','Própria'),'Mangueira de ar','06/12',bt('Abrir OS')],[veh('TRB2F77','Trans Ribas'),'Lona de freio, 1º eixo','04/12',bt('Avisar a transportadora')]])+more('2 de 94'))}),
  risco:()=>deep('prev','risco',{story:act('Ativos com risco de pane',table([['Ativo'],['Sinal aberto'],['Desde','r'],['O mesmo sinal já custou','r'],['']],[
    [veh('SUZ4E21','Própria'),st_('w','Preventiva de freio vencida há 2.100 km'),'28/11','R$ 26 mil',bt('Agendar')],[veh('RTA2B33','Própria'),st_('w','Item reprovado sem OS: mangueira de ar'),'06/12','R$ 12 mil',bt('Abrir OS')],[veh('QTB8F02','Rodo Norte'),st_('p','Cubo trocado há 12 dias, mesma roda'),'01/12','R$ 9 mil',bt('Avisar a transportadora')]])+more('3 de 12 ativos'),{sub:'Do sinal que mais custou em panes'})}),
  planos:()=>deep('prev','planos',{story:card('Cubo e rolamento quebram sem plano em 14 ativos',hbars([['Cubo e rolamento',9,'9 panes · sem plano em 14 ativos',1],['Mangueira de ar',6,'6 panes · sem plano em 22 ativos'],['Alternador',4,'4 panes · plano em todos']]),{sub:''}),act:`<div class="nt p">${I('sparkle')}<span><b>Um plano de cubo e rolamento a cada 60 mil km nas 14 carretas</b> teria evitado 7 das 9 panes, R$ 21 mil.</span><span class="a">Criar o plano${I('caret-right','s12')}</span></div>`}),
};



/* ---------- parts worth stocking: waiting cost against the cost of holding the minimum, same scale on every row ---------- */
let WST='';
const WORTH=[
  {n:'Mangueira de ar 1/2"',dep:'Três Lagoas',lead:3,f:5,h:9,e:9,te:'0,4',tv:0.4,q:'10 unidades',un:'R$ 40',now:2,sug:10,pay:4},
  {n:'Lona de freio 4707',dep:'Água Clara',lead:6,f:6,h:18,e:18,te:'1,9',tv:1.9,q:'8 jogos',un:'R$ 240',now:0,sug:8,pay:9},
  {n:'Rolamento de cubo',dep:'Ribas do Rio Pardo',lead:10,f:3,h:11,e:11,te:'2,1',tv:2.1,q:'4 unidades',un:'R$ 525',now:1,sug:4,pay:21},
  {n:'Filtro separador',dep:'Água Clara',lead:5,f:2,h:2,e:2,te:'0,9',tv:0.9,q:'6 unidades',un:'R$ 150',now:0,sug:6,pay:30},
  {n:'Bolsa de ar',dep:'Três Lagoas',lead:8,f:1,h:2,e:2,te:'0,7',tv:0.7,q:'2 unidades',un:'R$ 350',now:0,sug:2,pay:35}];
const WMAX=18;
const wTip=r=>`<div class="wtip"><b>${r.n}</b><span>${r.f} faltas pararam veículo</span><span>${r.h} h paradas × R$ 1.000 a hora parada = R$ ${r.e} mil</span><span>${r.q} × ${r.un} = R$ ${r.te} mil no estoque</span></div>`;
const wPop=r=>`<div class="wpop"><b class="ah">Mínimo da ${r.n.toLowerCase()}</b><div class="fld"><label>Mínimo em ${r.dep}</label><div class="inp foc">${r.sug}<i class="caret"></i><span class="mut wun">${r.q.split(' ')[1]} · sugerido</span></div></div><div class="wtrack"><span class="sw on"></span><div><b>Acompanhar o efeito no custo da espera</b><span>Resultado em 60 dias</span></div></div><div class="aft"><span class="btn grey sm">Cancelar</span><span class="btn sm">Salvar mínimo</span></div></div>`;
const worthRow=(r,i,ph)=>{const hov=WST==='hover'&&i===1,pop=WST==='pop'&&i===1;const few=r.f<5?`<span class="fewc" title="O número pode mudar com mais faltas">${I('warning','s12')}Só ${r.f} ${r.f===1?'falta':'faltas'} até agora</span>`:'';
  const bars=`<div class="wbars"><div class="wb"><span class="wl">Espera</span><span class="wt"><i class="we" style="width:${r.e/WMAX*80}%"></i><b>R$ ${r.e} mil</b></span></div><div class="wb"><span class="wl" title="Ter ${r.q}">Ter ${r.q}</span><span class="wt"><i class="wh" style="width:${Math.max(r.tv/WMAX*80,1)}%"></i><b>R$ ${r.te} mil</b></span></div><span class="wmin">Mínimo hoje ${r.now} → sugerido ${r.sug}</span></div>`;
  if(ph) return `<div class="isl p pwr"><div class="pwh"><b>${r.n}</b>${few}</div><span class="mut sm">Almoxarifado ${r.dep}</span>${bars}<div class="pwf"><span class="wk">Se paga em ${r.pay} dias</span><span class="lk sm">Ajustar o mínimo</span></div></div>`;
  return `<div class="wr2 ${hov?'hov':''}" data-goto="fichas"><div class="wn"><b title="${r.n}">${r.n}</b>${few}<span class="mut" title="Almoxarifado ${r.dep}">Almoxarifado ${r.dep}</span><span class="mut">Fornecedor entrega em ${r.lead} dias</span></div>${bars}<div class="wa"><span class="wk">Se paga em ${r.pay} dias</span><span class="lk sm wadj ${pop?'on':''}">Ajustar o mínimo</span>${pop?wPop(r):''}</div>${hov?wTip(r):''}</div>`;};
const worthCard=()=>`<div class="isl p worth2"><div class="ch"><div class="cht"><h3>Peças que vale ter em estoque</h3><span class="whl">Ter estas 5 peças evita <b>R$&nbsp;42&nbsp;mil</b> de espera, com <b>R$&nbsp;6&nbsp;mil</b> parados no estoque</span></div><div class="cha"><span class="btn grey sm">Ajustar os 5 mínimos</span></div></div><div class="wleg"><span><i class="we"></i>Custo da espera</span><span><i class="wh"></i>Custo de ter o mínimo</span><span class="mut">Da que se paga mais rápido</span></div>${WORTH.map((r,i)=>worthRow(r,i)).join('')}</div>`;
const worthPhone=()=>`<div class="ph"><span class="whl">Ter estas 5 peças evita <b>R$&nbsp;42&nbsp;mil</b> de espera, com <b>R$&nbsp;6&nbsp;mil</b> parados</span>${WORTH.slice(0,3).map((r,i)=>worthRow(r,i,1)).join('')}</div>`;
/* ---------- peças e estoque ---------- */
const pecasR=(s)=>{if(s==='vhover'||s==='vpop'){WST=s==='vhover'?'hover':'pop';const h=pecasR0('ok');WST='';return h;}return pecasR0(s);};
const pecasR0=(s)=>resumo(s,{k:'pecas',fb:fbar([['Últimos 30 dias',1],['Todos os depósitos'],['Todas as peças']],{scope:false}),
  v:[{l:'Faltas que pararam ativo',v:'18',few:'1',learn:'vale com 30 dias de saídas',d:'R$ 156 mil em espera'},{l:'O estoque cobre',v:'34',u:'dias',few:'4 peças',d:'pelo consumo de 90 dias'},{l:'Dinheiro parado',v:'R$ 214 mil',few:'R$ 4 mil',d:'peças sem saída há 180 dias'}],
  att:[{imp:'R$ 18 mil',h:'Lona de freio 4707 faltou 6 vezes em Água Clara',dt:'8 jogos de estoque se pagam em 9 dias',a:'Ajustar o mínimo'},
       {imp:'R$ 6 mil',h:'Lona da Fras-le subiu 11% em 6 meses',dt:'A Cobreq está 8% mais barata, com retrabalho maior',a:'Ver as notas'}],attSub:'O estoque é só da operação própria',
  story:worthCard(WST),
  ok:[['Giro','34 dias de cobertura']],
  et:'Peças aparecem com as primeiras entradas e saídas',eh:'Com as notas, aparece o que vale ter em estoque',ea:'Dar entrada na primeira nota',ei:'package'});
const PCS={
  falta:()=>deep('pecas','falta',{fb:fbar([['Últimos 30 dias',1],['Todos os depósitos']],{scope:false}),story:act('Falta que parou ativo',table([['Peça'],['Depósito'],['Faltas','r'],['Horas paradas','r'],['Custo da espera','r']],[['Lona de freio 4707','Água Clara','6','18 h','R$ 18 mil'],['Rolamento de cubo','Ribas do Rio Pardo','3','11 h','R$ 11 mil'],['Mangueira de ar 1/2"','Três Lagoas','5','9 h','R$ 9 mil']])+more('3 de 18'))}),
  vale:()=>deep('pecas','vale',{fb:fbar([['Últimos 30 dias',1],['Todos os depósitos']],{scope:false}),story:worthCard(WST)}),
  giro:()=>deep('pecas','giro',{fb:fbar([['Hoje',1],['Todos os depósitos']],{scope:false}),story:card('R$ 214 mil sem saída há mais de 180 dias',hbars([['Até 90 dias',612,'R$ 612 mil'],['90 a 180 dias',148,'R$ 148 mil'],['180 a 365 dias',131,'R$ 131 mil',1,'w'],['Mais de 1 ano',83,'R$ 83 mil',1,'w']]),{sub:''}),act:act('Sem saída há mais de 1 ano',table([['Peça'],['Depósito'],['Quantidade','r'],['Valor','r']],[['Turbina Volvo D13','Três Lagoas','2 un','R$ 31 mil'],['Embreagem DAF XF','Ribas do Rio Pardo','3 un','R$ 14 mil']])+more('2 de 41'))}),
  preco:()=>deep('pecas','preco',{fb:fbar([['Últimos 6 meses',1],['Todas as peças']],{scope:false}),story:card('Lona da Fras-le subiu 11% em 6 meses, a inflação 2%',lineM(MONTHS,null,{w:1120,h:240,min:95,max:115,ticks:[95,100,105,110,115],fy:t=>t,series:[{v:[100,101,103,106,109,111],c:'ac'},{v:[100,102,102,104,105,106],c:'n2'},{v:[100,100.4,100.9,101.3,101.8,102.2],c:'s3 dsh'}],bands:[{a:3,b:5,l:'Chuva'}],mark:5,markTip:'<b>Dezembro</b><span><i class="ac"></i>Lona: 111</span><span><i class="n2"></i>Filtro: 106</span><span><i class="n3"></i>Inflação: 102</span>'})+legend([['Lona de freio, Fras-le'],['Filtro de óleo, Tecfil'],['Inflação do período']]),{sub:'Preço de compra, julho igual a 100',table:true})}),
  kits:()=>deep('pecas','kits',{fb:fbar([['Últimos 90 dias',1],['Todos os kits']],{scope:false}),story:act('Kits e consumo',table([['Kit'],['Saídas','r'],['Itens que voltaram sem uso','r'],['Itens perdidos','r']],[['Kit de perda de força','21','38%','R$ 1,2 mil'],['Kit de pneu','34','12%','R$ 0,4 mil'],['Kit de freio','17','9%','R$ 0']]),{sub:''})}),
};


/* ---------- parceiros ---------- */
const bench=(rows)=>`<div class="bench">${rows.map(r=>`<div class="bn"><span class="hl">${r[0]}</span><span class="bt"><i class="rg" style="left:${r[1]}%;width:${r[2]-r[1]}%"></i><i class="md" style="left:${r[3]}%"></i><i class="me ${r[6]?'good':'bad'}" style="left:${r[4]}%"></i></span><b>${r[5]}</b></div>`).join('')}</div>`;
const parcR=(s)=>resumo(s,{k:'parc',fb:fbar([['Últimos 30 dias',1],['Todas as unidades'],['Todos os parceiros']],{scope:false}),
  v:[{l:'Parceiros abaixo do contrato',v:'3',u:'de 17',few:'1 de 2',d:'Rota Verde, Rota Sul e Oficina Ribas'},{l:'Transportadoras que compartilham',v:'7',u:'de 9',few:'1 de 2',d:'2 só com a situação dos ativos'},{l:'Cobrado além do padrão',v:'R$ 21 mil',few:'1 OS',d:'horas acima da mediana do serviço'}],
  att:[{imp:'R$ 46 mil',h:'Rota Verde está há 2 meses abaixo do contrato',dt:'Desconto previsto no frete de dezembro',a:'Ver a Rota Verde'},
       {imp:'R$ 9 mil',h:'Oficina Ribas cobra 18% acima do padrão no freio',dt:'Retrabalho de 8,4% contra a meta de 5%',a:'Ver a oficina'},
       {imp:'R$ 5,1 mil',h:'Rota Sul chega atrasada desde que mudou de base',dt:'Chegou na previsão em 10 de 21 chamados',a:'Ver os 11 chamados'}],attSub:'3 pontos fora do contrato, do que mais pesa',
  story:card('Rota Verde e Trans Ribas abaixo do contrato',`<div class="dotplot">${[['Rodo Norte',95.8,94],['TransCerrado',94.4,94],['Expresso Pantanal',93.1,92],['TransLeste',92.2,92],['Via Florestal',92.6,92],['Trans Ribas',91.9,93],['Rota Verde',88.2,94]].map(r=>{const x=v=>((v-86)/12*100).toFixed(1);const bad=r[1]<r[2];return `<div class="dpr ${bad?'emph':''}"><span class="hl">${r[0]}</span><span class="dpt"><i class="gap ${bad?'bad':''}" style="left:${x(Math.min(r[1],r[2]))}%;width:${Math.abs(x(r[1])-x(r[2]))}%"></i><em style="left:${x(r[2])}%"></em><i class="me ${bad?'bad':'good'}" style="left:${x(r[1])}%"></i></span><b>${String(r[1]).replace('.',',')}% · contrato ${r[2]}%</b></div>`;}).join('')}</div><div class="lgd mt"><span><i class="mek2 good"></i>No contrato ou acima</span><span><i class="mek2 bad"></i>Abaixo do contrato</span><span><i class="cbk"></i>Contrato</span></div>`,{sub:'Logística Sul e Cargas MS não concedem a disponibilidade por ativo'}),
  et:'Parceiros aparecem quando houver transportadora, oficina ou prestador ligado',eh:'Convide as transportadoras, oficinas e prestadores',ea:'Convidar transportadora',ei:'handshake'});
const PAR={
  transp:()=>deep('parc','transp',{fb:fbar([['Últimos 30 dias',1],['Todas as unidades'],['Rodotrem']],{scope:false}),
    v:[{l:'Disponibilidade das transportadoras',v:'91,0',u:'%',d:'ponderada pela quantidade de ativos',m:{t:'Meta 93%',ok:0,p:91,g:93}},{l:'Panes por 100 mil km',v:'5,4',d:'0,6 a menos que novembro'},{l:'Compartilham tudo',v:'7',u:'de 9',d:'2 só com a situação dos ativos'}],
    story:card('A carteira de transportadoras, lado a lado',table([['Transportadora'],['Ativos','r'],['Disponibilidade','r'],['Panes por 100 mil km','r'],['Preventiva em dia','r'],['Conformidade','r'],['Custo de manutenção por km','r'],['']],[
      ['Rodo Norte','96','95,8% · 94%','4,1','90%',st_('ok','em dia'),'R$ 2,97',lk('Ficha')],
      ['TransCerrado','82','94,4% · 94%','5,0','86%',st_('d','4 AET vencem'),'R$ 3,06',lk('Ficha')],
      ['Rota Verde','74',st_('d','88,2% · 94%'),st_('d','8,9'),st_('d','79%'),st_('d','11 reprovados'),st_('d','R$ 3,84'),lk('Ficha')],
      ['Trans Ribas','58',st_('d','91,9% · 93%'),'5,6','84%',st_('w','4 reprovados'),'R$ 3,31',lk('Ficha')],
      ['Expresso Pantanal','54','93,1% · 92%','4,8','89%',st_('ok','em dia'),'R$ 3,02',lk('Ficha')],
      ['Via Florestal','48','92,6% · 92%','5,2','88%',st_('ok','em dia'),'R$ 3,10',lk('Ficha')],
      ['TransLeste','14','92,2% · 92%','4,9','91%',st_('ok','em dia'),'R$ 2,94',lk('Ficha')],
      ['Logística Sul','68','<span class="mut">só o total</span>','<span class="mut">não concedido</span>','<span class="mut">não concedido</span>','<span class="mut">não concedido</span>','<span class="mut">não concedido</span>',bt('Pedir acesso')],
      ['Cargas MS','46','<span class="mut">só o total</span>','<span class="mut">não concedido</span>','<span class="mut">não concedido</span>','<span class="mut">não concedido</span>','<span class="mut">não concedido</span>',bt('Pedir acesso')]])+`<p class="cap">${I('lock-simple','s14')}Quem não concede aparece só no total, sem placa</p>`,{sub:'Disponibilidade contra o contrato de cada transportadora',table:true}),
    diag:[card('Rota Verde contra a média das transportadoras',bench([['Disponibilidade',30,70,52,18,'88,2% · média 93,1%',0],['Panes por 100 mil km',32,68,50,84,'8,9 · média 5,4',0],['Preventiva em dia',28,72,54,22,'79% · média 87%',0],['Custo de manutenção',30,66,48,86,'R$ 3,84 por km · média R$ 3,12',0]])+`<div class="lgd"><span><i class="rgk"></i>Metade do meio da carteira</span><span><i class="mdk"></i>Média</span><span><i class="mek bad"></i>Rota Verde</span></div>`,{sub:'Na mesma tela, sem sair da carteira'}),
      card('O que fazer com a Rota Verde',`<div class="risk">${[['flag','Plano de ação de 30 dias','Preventiva de freio e os 11 itens de segurança, com acompanhamento semanal aqui'],['handshake','Reunião de contrato','O desconto previsto de R$ 46 mil e o que a traz de volta ao contrato']].map(r=>`<div class="rk"><span class="ib">${I(r[0])}</span><div class="tx"><b>${r[1]}</b><span>${r[2]}</span></div></div>`).join('')}</div><div class="acts"><span class="btn">${I('flag','s14')}Abrir plano de ação</span><span class="btn grey">${I('export','s14')}Levar para a reunião</span></div>`,{sub:'Termina numa ação'})]}),
  oficinas:()=>deep('parc','oficinas',{fb:fbar([['Últimos 90 dias',1],['Todas as unidades']],{scope:false}),story:card('Oficinas terceiras',table([['Oficina'],['OS','r'],['Tempo na oficina','r'],['Retrabalho','r'],['Horas contra o padrão','r'],['']],[['Vale das Carretas','64','2,4 dias','5,1%','1% acima',lk('Ficha')],['Oficina Ribas','38','3,1 dias',st_('d','8,4%'),st_('d','18% acima'),lk('Ficha')],['Diesel Center','12','2,9 dias','4,2%','3% abaixo',lk('Ficha')]]),{table:false})}),
  socorro:()=>deep('parc','socorro',{fb:fbar([['Últimos 90 dias',1],['Todas as unidades']],{scope:false}),story:card('Prestadores de socorro',table([['Prestador'],['Chamados','r'],['Chegou na previsão','r'],['Resolveu na 1ª ida','r'],['Pane voltou','r'],['Fatura contestada','r']],[['Rota Sul Socorro 24h','21',st_('d','10 de 21'),'76%',st_('d','3'),'R$ 5,1 mil'],['Socorro Cerrado','11','8 de 11','82%','1','R$ 0'],['Equipe própria','24','22 de 24','88%','1','<span class="mut">não se aplica</span>']]),{sub:'O prestador vê os mesmos números',table:false})}),
  recap:()=>deep('parc','recap',{fb:fbar([['Últimos 12 meses',1],['Todas as unidades']],{scope:false}),story:card('Recapadoras',table([['Recapadora'],['Recapagens','r'],['Km por recapagem','r'],['Voltou antes de 30 mil km','r'],['Custo por km','r']],[['Vipal Três Lagoas','412','74 mil km','3%','R$ 0,013'],['Recauchutadora Ribas','188','61 mil km',st_('d','11%'),'R$ 0,016'],['Bandag Água Clara','96','70 mil km','4%','R$ 0,014']]),{sub:'A troca de recapadora em agosto está marcada no Custo',table:false})}),
  eco:()=>deep('parc','eco',{fb:fbar([['Últimos 90 dias',1],['Rodotrem florestal'],['Mato Grosso do Sul']],{scope:false,cov:false}),n:[{i:'users-three',b:'Comparado com 7 empresas parecidas',f:['Você vê a mediana e a faixa do meio','o número de outra empresa nunca aparece'],a:'Como o grupo é formado'}],
    story:card('A operação contra o grupo',`${bench([['Custo de manutenção por km',22,64,48,58,'R$ 3,12 · mediana R$ 2,88',0],['Km entre falhas',30,72,52,44,'18.400 · mediana 21.000',0],['Custo por km do pneu',26,70,50,38,'R$ 0,021 · mediana R$ 0,023',1],['Preventiva em dia',34,78,58,64,'86% · mediana 83%',1],['Tempo na oficina',28,66,46,40,'2,6 dias · mediana 2,9',1]])}<div class="lgd"><span><i class="rgk"></i>Metade do meio do grupo</span><span><i class="mdk"></i>Mediana</span><span><i class="mek good"></i>Melhor que a mediana</span><span><i class="mek bad"></i>Pior que a mediana</span></div>`,{sub:'Grupo só aparece com 5 empresas ou mais'})}),
};


/* ---------- technique placements inside the deep pages ---------- */
const scatterQ=()=>{const W=1120,H=300,pl=56,pb=30,pt=14,x=v=>pl+(W-pl-16)*(v-80)/20,y=v=>pt+(H-pt-pb)*(1-(v-1.5)/3);
  const pts=[[97,2.1],[96,2.4],[95.5,2.2],[94,2.6],[93.5,2.9],[96.5,2.7],[92,3.0],[95,3.1],[91,2.5],[90,3.3],[97.5,2.0],[93,2.3],[94.5,2.8],[89,2.9],[88,3.6],[86,3.9],[84,4.2],[87,4.0],[85,3.7],[91.5,3.8],[98,2.5],[92.5,2.6],[96,3.2],[90.5,2.7],[83,4.3],[88.5,3.1],[94,3.5],[89.5,2.4],[97,2.9],[95,2.5],[89.5,3.5],[92,3.45]];
  let g=[2,3,4].map(t=>`<line class="gr${t===0?' b0':''}" x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${pl-8}" y="${y(t)+4}" text-anchor="end">R$ ${t},00</text>`).join('');
  [80,85,90,95,100].forEach(a=>g+=`<text class="ax" x="${x(a)}" y="${H-8}" text-anchor="middle">${a}%</text>`);
  g+=`<rect class="qhot" x="${pl}" y="${pt}" width="${x(93)-pl}" height="${y(3.3)-pt}"/><line class="goal" x1="${x(93)}" x2="${x(93)}" y1="${pt}" y2="${H-pb}"/><line class="goal" x1="${pl}" x2="${W}" y1="${y(3.3)}" y2="${y(3.3)}"/>`;
  g+=`<text class="ql" x="${pl+10}" y="${pt+18}">Caro e parado: 9 ativos</text><text class="ql m" x="${W-10}" y="${pt+18}" text-anchor="end">Caro e rodando</text><text class="ql m" x="${pl+10}" y="${H-pb-10}">Barato e parado</text><text class="ql m" x="${W-10}" y="${H-pb-10}" text-anchor="end">Barato e rodando: o ideal</text>`;
  pts.forEach(p=>{const hot=p[0]<93&&p[1]>3.3;g+=`<circle class="sc ${hot?'hot':''}" cx="${x(p[0])}" cy="${y(p[1])}" r="${hot?6:5}"/>`;});
  g+=`<circle class="sc hot ring" cx="${x(84)}" cy="${y(4.2)}" r="8"/><line class="xh" x1="${x(84)}" x2="${x(84)}" y1="${y(4.2)+8}" y2="${y(3.05)}"/><foreignObject x="${x(84)-115}" y="${y(3.05)}" width="230" height="78"><div class="ttip"><b>RVD4A21 · Rota Verde</b><span>84% disponível · R$ 4,20 por km</span><span>Ver a ficha</span></div></foreignObject>`;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`;};
const quadCard=card('Custo e disponibilidade de cada ativo',`${scatterQ()}<div class="lgd"><span><i class="dotk"></i>Ativo</span><span><i class="dotk hot"></i>Caro e parado</span><span><i class="lnk"></i>Meta geral 93% e custo de um novo, R$ 3,30 por km</span></div>`,{sub:'O canto de cima à esquerda pede decisão',table:true});
ATV.dispf=()=>mk('ativos','resumo')+ws(`${fbar([['Últimos 30 dias',1],['Todos os tipos']],{scope:'Rota Verde'}).replace('<div class="fr">','<div class="fr"><span class="mut sm">Clicou na barra da Rota Verde: a página toda filtrou</span>')}
  ${verdict([{l:'Disponibilidade da Rota Verde',v:'88,2',u:'%',d:'2º mês abaixo',m:{t:'Contrato 94%',ok:0,p:88.2,g:94}},{l:'Parados agora',v:'9',u:'de 74 ativos',d:'7 esperando lona de freio'},{l:'Risco de multa no mês',v:'R$ 46 mil',d:'desconto previsto no frete'}],'ok')}
  ${card('Rota Verde e Trans Ribas abaixo do contrato',hbars([['Própria',93.4,'93,4% · contrato 93%',0,'dim'],['Rodo Norte',95.8,'95,8% · contrato 94%',0,'dim'],['TransCerrado',94.4,'94,4% · contrato 94%',0,'dim'],['Trans Ribas',91.9,'91,9% · contrato 92%',0,'dim'],['Rota Verde',88.2,'88,2% · contrato 94%',1,'w']],{max:100}))}
  <div class="two">${card('Horas paradas por semana, pelo motivo',`${legend([['Corretiva na oficina'],['Preventiva'],['Esperando peça'],['Pane na estrada']])}${cols(WEEKS,4,DISP_DATA.map(d=>d.map(v=>Math.round(v*.09))),{w:540,h:230,step:20,max:80,fy:t=>t+' h',hi:11})}`,{sub:'Só a Rota Verde'})}${card('Parados agora, Rota Verde',table([['Ativo'],['Motivo'],['Há','r']],[[plt('RVD4A21'),st_('w','Esperando lona de freio'),'5d 4h'],[plt('RVD7C02'),st_('w','Esperando lona de freio'),'4d 19h'],[plt('RVD2E48'),st_('w','Esperando lona de freio'),'4d 2h']])+more('3 de 9'),{sub:'O mesmo filtro em toda a página',table:false})}</div>`);
const ATVconf=ATV.conf;ATV.conf=()=>ATVconf().replace(/<div class="isl p "><div class="ch"><div class="cht"><h3>Km entre falhas mês a mês[\s\S]*?<\/svg><\/div>/,card('Lona de freio ainda rodando, por km',`${legend([['Fras-le'],['Cobreq']])}${surv([{v:[100,96,84,61,38,19,8],c:'ac'},{v:[100,91,70,44,22,9,3],c:'n2'}],{w:540,h:220})}`,{sub:'Metade da Cobreq sai até 66 mil km, da Fras-le até 82 mil'}));
ATV.pneus2=ATV.pneus;ATV.pneus=()=>ATV.pneus2().replace('<div class="two">',card('Pneus ainda rodando, por km, na 1ª vida',`${legend([['Michelin X Multi'],['Bridgestone R268'],['Firestone FS400']])}${surv([{v:[100,99,96,90,78,52,24],c:'ac'},{v:[100,98,93,84,66,41,17],c:'n2'},{v:[100,96,85,63,38,16,5],c:'n3'}],{mark:5,markTip:'<b>125 mil km</b><span><i class="ac"></i>Michelin: 52% rodando</span><span><i class="n2"></i>Bridgestone: 41%</span><span><i class="n3"></i>Firestone: 16%</span>'})}`,{sub:'Conta também os pneus que ainda rodam',table:true})+'<div class="two">');
ATV.marcas2=ATV.marcas;ATV.marcas=()=>ATV.marcas2().replace('<div class="two">',card('Comprados no mesmo ano, comparados na mesma idade',`${legend([['Comprados em 2016'],['Em 2018'],['Em 2020'],['Em 2022']])}${line(['1 ano','2 anos','3 anos','4 anos','5 anos','6 anos','7 anos','8 anos'],null,{w:1120,h:230,min:1.5,max:4,ticks:[1.5,2,2.5,3,3.5,4],fy:t=>'R$ '+t.toFixed(2).replace('.',','),series:[{v:[1.9,2.2,2.5,2.8,3.1,3.4,3.7,3.9],c:'ac'},{v:[1.8,2.0,2.3,2.6,2.9,3.1,3.3,null],c:'n2'},{v:[1.7,1.9,2.1,2.3,2.5,2.7,null,null],c:'n3'},{v:[1.6,1.8,2.0,2.2,null,null,null,null],c:'n4'}],mark:3,markTip:'<b>Aos 4 anos</b><span><i class="ac"></i>2016: R$ 2,80</span><span><i class="n4"></i>2022: R$ 2,20</span>'})}`,{sub:'Cada turma de compra sai mais barata na mesma idade',table:true})+'<div class="two">');
CST.pareto=()=>deep('custo','onde',{story:card('12 ativos são metade do custo de manutenção',`${legend([['Os 12 que somam metade'],['Os outros 656','mu']])}${cols(Array.from({length:30},(_,i)=>i<12?String(i+1):(i===29?'…':'')),2,[9.1,7.4,6.2,5.1,4.4,3.8,3.2,2.8,2.4,2.1,1.9,1.6,1.4,1.3,1.2,1.1,1.0,.95,.9,.85,.8,.76,.72,.69,.66,.63,.6,.58,.56,.54].map((v,i)=>i<12?[v,0]:[0,v]),{w:1120,h:240,step:2,max:10,fy:t=>t+'%',bw:22,cls:['s1','mu']})}<p class="cap">${I('info','s14')}9 dos 12 que somam metade são da Rota Verde e da Rodo Norte</p>`,{sub:'Parte de cada ativo no custo do mês',table:true}),act:act('Os 12, do mais caro',table([['Ativo'],['Transportadora'],['Custo no mês','r'],['Parte','r'],['']],[[veh('RVD4A21','Rodotrem'),'Rota Verde','R$ 186 mil','9,1%',lk('Ver a ficha')],[veh('RNT1B77','Cavalo 2016'),'Rodo Norte','R$ 151 mil','7,4%',lk('Ver a ficha')],[veh('SUZ4E21','Cavalo 2017'),'Própria','R$ 126 mil','6,2%',lk('Ver a ficha')]])+more('3 de 12'))});
CST.onde=()=>deep('custo','onde',{v:[{l:'Custo de manutenção no mês',v:'R$ 2,04 mi',d:'até o dia 13'},{l:'A unidade que mais pesa',v:'Água Clara',d:'R$ 1,94 mi do provável no mês, 42%'},{l:'Ativos que somam metade',v:'12',u:'de 668',d:'9 da Rota Verde e da Rodo Norte'}],story:card('De onde vem o custo do mês',dtree([{t:'Custo do mês',n:[['Todas as unidades','R$ 4,62 mi',1,100]]},{t:'Unidade',n:[['Água Clara','R$ 1,94 mi',1,100],['Três Lagoas','R$ 1,71 mi',0,88],['Ribas do Rio Pardo','R$ 0,97 mi',0,50]]},{t:'Modelo e ano',n:[['Volvo FH 540, 2017','R$ 612 mil',1,100],['Randon 3 eixos, 2016','R$ 488 mil',0,80],['Scania R 560, 2021','R$ 302 mil',0,49]],more:'mais 9 modelos'},{t:'Sistema',n:[['Freio','R$ 231 mil',1,100],['Rodagem','R$ 148 mil',0,64],['Motor','R$ 96 mil',0,42]],more:'mais 4 sistemas'}])+`<p class="cap">${I('cursor-click','s14')}Cada caixa abre o ramo dela, até as OS</p>`,{sub:'O caminho aberto é o que mais pesa'})});
const ATVsocorro=PAR.socorro;PAR.socorro=()=>ATVsocorro().replace(/<\/div>$/,`<div class="two">${card('1 em cada 12 chamados passa de 3 horas',`${legend([['Chegou em até 3 horas'],['Passou de 3 horas','ac']])}${hist(['0 a 30 min','30 a 60','1 a 1,5 h','1,5 a 2 h','2 a 3 h','3 a 4 h','4 h ou mais'],[4,14,17,12,7,3,2],5,{step:5,max:20})}<p class="cap">${I('info','s14')}A média é 1h 38min, mas 1 em cada 12 chamados passa de 3 horas: todos na BR-262 à noite.</p>`,{sub:'59 chamados, do pedido à chegada',table:true})}${card('Quem passa de 3 horas',table([['Prestador'],['Chamados acima de 3 h','r'],['O maior','r']],[['Rota Sul Socorro 24h','4 de 21','5h 10min'],['Socorro Cerrado','1 de 11','3h 20min'],['Equipe própria','0 de 24','2h 40min']]),{sub:'A cauda, por prestador',table:false})}</div></div>`);
const PARtransp=PAR.transp;PAR.transp=()=>PARtransp().replace('<div class="two">',card('A disponibilidade da Rota Verde cai desde agosto, a das outras só na chuva',smallM([['Rodo Norte',[95,95.4,94.8,95.9,96.2,96.0,95.7,96.1,95.8,95.1,95.3,95.8],'95,8%',0,94],['TransCerrado',[94.1,93.6,93.2,94.6,95.1,95.0,94.7,94.9,94.6,93.8,94.0,94.4],'94,4%',0,94],['Expresso Pantanal',[92.4,92.0,91.6,93.0,93.5,93.6,93.2,93.4,93.0,92.4,92.8,93.1],'93,1%',0,92],['Via Florestal',[92.0,91.6,91.0,92.6,93.0,93.2,92.9,93.1,92.6,91.9,92.2,92.6],'92,6%',0,92],['TransLeste',[92.6,92.1,91.8,92.9,93.1,93.0,92.8,92.7,92.5,91.9,92.0,92.2],'92,2%',0,92],['Trans Ribas',[93.0,92.6,92.0,93.4,93.8,93.6,93.2,93.0,92.6,92.0,91.6,91.9],'91,9%',1,93],['Rota Verde',[93.1,92.6,92.0,93.4,93.6,93.1,92.4,91.0,89.6,88.9,88.4,88.2],'88,2%',1,94]])+`<div class="lgd"><span><i class="ac"></i>Disponibilidade</span><span><i class="lnk"></i>Contrato</span></div>`,{sub:'Disponibilidade mês a mês, na mesma escala'})+'<div class="two">');


CST.mudou=()=>deep('custo','mudou',{fb:FBM,v:[{l:'Novembro',v:'R$ 4,21 mi',d:'fechado'},{l:'Dezembro, provável',v:'R$ 4,62 mi',d:'entre R$ 4,48 e R$ 4,76 mi'},{l:'Diferença',v:'R$ 410 mil',d:'10% a mais'}],story:card('Pneus e peças explicam 83% da alta do custo contra novembro',bridge({min:3.6,max:4.8,ticks:[3.6,4.0,4.4,4.8],fy:t=>'R$ '+t.toFixed(1).replace('.',',')+' mi',from:4.21,fromL:'Novembro',fromV:'R$ 4,21 mi',toL:'Dezembro, provável',toV:'R$ 4,62 mi',steps:[['Peças',.16,'R$ 160 mil'],['Pneus',.18,'R$ 180 mil'],['Socorro',.12,'R$ 120 mil'],['Serviços de fora',.02,'R$ 20 mil'],['Mão de obra',-.07,'R$ 70 mil']]})+legend([['Total do mês','wfk-tot'],['Subiu','wfk-up'],['Caiu','wfk-dn']]),{sub:''})+card('Peças subiram R$ 48 mil, dois terços por comprar mais',`<div class="pvv2">${[['Compramos mais',31,'R$ 31 mil','128 itens a mais, lona e rolamento na chuva','n2'],['Ficou mais caro',17,'R$ 17 mil','Lona da Fras-le 11% e filtros 6% mais caros','ac']].map(r=>`<div class="pvr"><div class="pvl"><b>${r[0]}</b><span>${r[3]}</span></div><span class="ht"><i class="${r[4]}" style="width:${r[1]/48*100}%"></i></span><b class="hv">${r[2]}</b></div>`).join('')}</div><p class="cap">${I('info','s14')}O preço é onde dá para negociar</p>`,{sub:''})});
const atv=(s)=>{const open=s==='menu',q=open?'trocar':s,M={trocar:[ATV.ciclo,ATV.marcas],tamanho:[ATV.uso,ATV.conj],quebra:[ATV.conf],pneus:[ATV.pneus,ATV.itens],multa:[ATV.seg,ATV.crit]};return Q('ativos',q,M[q]||M.trocar,open);};
const cst=(s)=>{const M={mudou:[CST.mudou,CST.comp],onde:[CST.onde,CST.pareto,CST.por,CST.ext],espera:[CST.espera],garantia:[CST.garantia],sap:[CST.sap]};return Q('custo',M[s]?s:'mudou',M[s]||M.mudou);};
const ofp=(s)=>Q('ofi',OFI[s]?s:'tempo',[OFI[s]||OFI.tempo]);
const pvp=(s)=>s==='panes'?drill('comp').replace(/<\/div>\s*$/,related('prev','panes')+'</div>'):Q('prev',PRV[s]?s:'emdia',[PRV[s]||PRV.emdia]);
const pcp=(s)=>Q('pecas',PCS[s]?s:'falta',[PCS[s]||PCS.falta]);
const pap=(s)=>{const M={transp:[PAR.transp],oficinas:[PAR.oficinas,PAR.recap],socorro:[PAR.socorro],eco:[PAR.eco]};return Q('parc',M[s]?s:'transp',M[s]||M.transp);};

/* ---------- drill-down ---------- */
const crumb=(parts)=>`<div class="crumb">${parts.map((p,i)=>i<parts.length-1?`<span class="cb">${p}</span>${I('caret-right','s12')}`:`<b>${p}</b>`).join('')}</div>`;
const inh=`<div class="ctxbar"><span class="cfrom">${I('arrow-u-up-left','s14')}Vindo de <b>Prevenção</b></span><span class="cchip fixed">Últimos 30 dias</span><span class="cchip">Rodotrem${I('x','s12')}</span></div>`;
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
const partRow=(p,sel,hov)=>`<div class="drow ${p.k===sel?'on':''} ${p.k===hov?'hov':''}"><b class="dn" title="${p.l}">${p.l}</b><span class="dc">${p.n}</span><span class="dsp" title="Últimos 6 meses, mês a mês">${spark(p.sp,{w:64,h:24})}</span><b class="dv">${p.v}</b>${I('caret-right','s14')}</div>`;
const parts=(sel,hov)=>`<div class="isl partl"><div class="plh"><h3>Pelo sinal que avisou antes</h3></div>${PARTS.map(p=>partRow(p,sel,hov)).join('')}</div>`;
const recPanel=(k,o={})=>{const r=REC[k],rows=o.long?[...r.rows,...r.rows,...r.rows].slice(0,8):r.rows.slice(0,5);
  return `<div class="isl rpan"><div class="lh"><div class="cht"><h3>${r.t}</h3><span class="sub">${o.long?'212 chamados':r.rows.length===9?'9 chamados':r.rows.length+' chamados'}, do que mais custou</span></div><span class="sp"></span><span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span></div>
  ${rows.map((c,i)=>`<div class="lr"><span class="lid">Chamado ${c[0]}</span>${plt(c[1])}<div class="what"><b title="${c[2]}">${c[2]}</b><span title="${c[3]}">${c[3]}</span></div><b class="r">${c[4]}</b>${I('caret-right','s14')}</div>`).join('')}
  ${o.long?`<div class="dots-load"><i></i><i></i><i></i></div><div class="sumline mut">${I('info','s14')}Mostrando 8 de 212</div>`:`<div class="rfoot">${r.rows.length>5?`<span class="lk">Ver os ${r.rows.length}${I('caret-right','s12')}</span>`:'<span></span>'}</div>`}</div>
  ${o.long?'':`<div class="isl actb"><div class="ah"><span class="ib w">${I('lightning')}</span><div class="cht"><h3>${r.at}</h3><span class="sub">${r.as}</span></div>${r.bulk?`<span class="btn">${r.bulk}</span>`:''}</div>${r.act.map(a=>`<div class="ar">${plt(a[0])}<div class="what"><b>${a[1]}</b><span>${a[2]}</span></div>${k==='rt'?`<span class="lk">${a[3]}${I('caret-right','s12')}</span>`:`<span class="btn grey sm">${a[3]}</span>`}</div>`).join('')}</div>`}`;};
const dhead=(cross)=>`<div class="dh2"><div class="bigv"><b>R$ 84 mil</b><span>em 31 panes evitáveis</span></div><div class="dha"><span class="lk">${I('question','s14')}Por que este número?</span><span class="btn grey">${I(cross?'shield-check':'currency-circle-dollar')}${cross?'Ver em Prevenção':'Ver em Custo'}</span></div></div>`;
const drill0=(s)=>{
  if(s==='cross') return ws(`${crumb(['Custo','Onde está o dinheiro','Panes evitáveis'])}${dhead(1)}<div class="nt p">${I('arrows-left-right')}<span>O mesmo recorte, agora como parte do custo: <b>14% do custo do mês</b>, junto de peças, mão de obra e pneus.</span></div>
    <div class="isl p"><div class="ch"><div class="cht"><h3>Do que é feito o custo dessas panes</h3><span class="sub">Cada parte abre os chamados que a somam</span></div></div>${hbars([['Horas paradas',38,'R$ 38 mil'],['OS que a pane gerou',24,'R$ 24 mil'],['Socorro',17,'R$ 17 mil'],['Peças de kit perdidas',5,'R$ 5 mil']])}</div>`);
  if(s==='reg') return drillReg();
  const sel={comp:'pv',pv:'pv',ck:'ck',rt:'rt',pn:'pn',muitos:'pv',listavazia:'pn'}[s];
  const path=sel&&s!=='comp'?['Prevenção','Panes evitáveis',PARTS.find(p=>p.k===sel).l]:['Prevenção','Panes evitáveis'];
  let right;
  if(s==='nenhuma') right=`<div class="isl rpan pick">${FX.empty({icon:'list',title:'Escolha uma parte para ver os chamados',hint:'A lista da parte escolhida aparece aqui',action:'<span class="btn grey">Começar pela maior: Preventiva vencida</span>'})}</div>`;
  else if(s==='listavazia') right=`<div class="isl rpan pick">${FX.empty({icon:'magnifying-glass',title:'Nenhuma pane por pneu no limite em Ribas do Rio Pardo',hint:'Nada desta parte neste recorte',action:'<span class="btn grey">Tirar o filtro da unidade</span>'})}</div>`;
  else right=recPanel(sel,{long:s==='muitos'});
  let out=ws(`${crumb(path)}${s==='listavazia'?inh.replace('Rodotrem','Ribas do Rio Pardo'):inh}${dhead()}<div class="dsplit">${parts(sel,null)}<div class="rcol">${right}</div></div>`);
  if(s==='listavazia') out=out.replace('5 chamados','0 chamados').replace('R$ 11,7 mil','R$ 0');
  return out;
};
const drillReg=()=>{
  return ws(`${crumb(['Prevenção','Panes evitáveis','Preventiva vencida','Chamado 141'])}
    <div class="rec"><div class="isl p"><div class="rh"><div><span class="eb">Chamado 141 · pane evitável</span><h2>${plt('SUZ4E21')} Perda de força</h2><span class="mut">Fazenda Santa Rita, talhão 14 · 11/12 às 09:22</span></div><span class="btn grey">${I('identification-card')}Ficha do veículo</span></div>
      <div class="sig">${I('shield-check')}<div><b>Preventiva de combustível vencida há 1.800 km</b><span>Venceu em 28/11, adiada por "veículo em viagem"</span></div><span class="lk">Ver o plano${I('caret-right','s12')}</span></div>
      <ol class="tline">${[['warning','Parou','09:22'],['paper-plane-tilt','Pedido pelo motorista','09:24'],['navigation-arrow','Rota Sul saiu com o kit','09:44'],['map-pin','Chegou, 17 min depois da previsão','10:52'],['wrench','Trocou o filtro e a mangueira','11:40'],['check-circle','Voltou a rodar, confirmado pelo motorista','12:05']].map(t=>`<li><span class="dt">${I(t[0],'s14')}</span><b>${t[1]}</b><span class="t">${t[2]}</span></li>`).join('')}</ol></div>
      <div class="isl p"><h3 class="h3 mb">Custo real da pane</h3>${hbars([['Horas paradas',2.7,'2h 43min · R$ 2.720'],['Socorro',1.9,'R$ 1.940'],['OS 1058',1.3,'R$ 1.310'],['Bomba de escorva perdida',.21,'R$ 210']],{click:false})}<div class="sumline">${I('check','s14')}Total R$ 6.920</div>
      <div class="links"><span class="lk">${I('wrench','s14')}OS 1058${I('caret-right','s12')}</span><span class="lk">${I('handshake','s14')}Rota Sul${I('caret-right','s12')}</span><span class="lk">${I('package','s14')}Kit de perda de força${I('caret-right','s12')}</span></div></div></div>`);
};

/* ---------- fichas ---------- */
const lifeLane=(l,segs)=>`<div class="ll"><span class="lln">${l}</span><div class="llt">${segs}</div></div>`;
const FT={'veiculo': 'SUZ4E21', 'novo': 'TRK5A10', 'perm': 'SUZ4E21', 'loading': 'SUZ4E21', 'componente': 'Lona de freio', 'peca': 'Lona de freio 4707', 'pneu': 'Pneu fogo 004812', 'parceiro': 'Oficina Ribas'};
const ficha1=(s)=>{let h=ficha0(s);if(['componente','peca','pneu'].includes(s)){const i=h.lastIndexOf('<div class="nt ');const nt=h.slice(i,h.lastIndexOf('</div>'));h=h.slice(0,i)+'</div>';const a=h.indexOf('</div></div></div>',h.indexOf('class="fhs"'))+18;h=h.slice(0,a)+nt+h.slice(a);}return h;};
const ficha0=(s)=>{
  if(s==='loading') return loading();
  if(s==='veiculo'||s==='novo'||s==='perm'){const nw=s==='novo',np=s==='perm';
    return ws(`<div class="fh isl p"><div class="fhl"><span class="ib lg">${I('truck','s20')}</span><div><b>${nw?'Frota 2210 · Scania R 560 2026':'Frota 1187 · Volvo FH 540 2017'}</b><span class="mut">Cavalo de rodotrem · Unidade Três Lagoas · Própria</span></div></div>
      <div class="fhs"><div><span>Km rodados</span><b>${nw?'18.200':'1,12 milhão'}</b></div><div><span>Custo de manutenção por km</span><b>${np?'<span class="mut">sem permissão</span>':nw?'R$ 0,94':'R$ 3,48'}</b></div><div><span>Panes em 12 meses</span><b>${nw?'0':'7, 3 evitáveis'}</b></div></div></div>
    ${nw?`<div class="nt p">${I('info')}<span><b>Pouca história ainda.</b> Hora de trocar e comparação com a carteira aparecem com 6 meses de histórico</span></div>`:''}
    <div class="two">${np?`<div class="isl p">${FX.empty({icon:'lock-simple',title:'Custo deste veículo',hint:'Custo só com a permissão "Ver custos"'})}</div>`:card('Peças são a maior parte do custo e subiram em todo trimestre',`${legend([['Peças','s1'],['Mão de obra','s2'],['Pneus','s3'],['Socorro','s4']])}${cols(nw?['Out','Nov','Dez']:['1º tri','2º tri','3º tri','4º tri'],4,nw?[[.4,.3,.1,0],[.5,.3,.1,0],[.5,.3,.2,0]]:[[1.3,.8,.6,.2],[1.4,.9,.6,.3],[1.5,.9,.7,.4],[1.6,1.0,.7,.5]],{w:540,h:220,max:4,step:1,cls:S,fy:t=>'R$ '+t.toFixed(2).replace('.',',')})}`,{sub:'Custo por km, por trimestre de 2026'})}
      ${np?'':card('A hora de trocar',nw?FX.empty({icon:'clock',title:'Aparece depois de 6 meses',hint:'A conta usa a média do custo por km em 6 meses.'}):line(['Jan','Mar','Mai','Jul','Set','Nov'],null,{w:540,h:220,min:2,max:4.5,ticks:[2,2.5,3,3.5,4,4.5],fy:t=>'R$ '+t.toFixed(2).replace('.',','),series:[{v:[2.7,2.9,3.1,3.35,3.6,3.9],c:'ac'}],ref:3.3,refLabel:'Novo: R$ 3,30 por km',mark:3,markTip:'<b>Julho</b><span>Passou o custo de um novo</span><span>Desde então: R$ 21 mil a mais</span>'}),{sub:'Custo por km em média de 6 meses, contra um novo'})}</div>
    ${card('A vida dele, tudo ligado',`<div class="life"><div class="ll hd"><span class="lln"></span><div class="llt">${['2025','Jan','Abr','Jul','Out','Dez'].map(m=>`<span>${m}</span>`).join('')}</div></div>
      ${lifeLane('Transportadora',`<i class="seg m" style="left:0;width:30%">Rodo Norte</i><i class="seg" style="left:30.5%;width:69.5%">Própria</i>`)}
      ${lifeLane('Unidade',`<i class="seg m" style="left:0;width:38%">Ribas do Rio Pardo</i><i class="seg" style="left:38.5%;width:61.5%">Três Lagoas</i>`)}
      ${lifeLane('Conjunto',`<i class="seg m" style="left:0;width:55%">C-214</i><i class="seg m" style="left:55.5%;width:44.5%">C-320</i>`)}
      ${lifeLane('Panes',[[14,0],[33,1],[47,0],[61,1],[72,0],[88,1],[96,0]].map(p=>`<i class="pn ${p[1]?'ev':''}" style="left:${p[0]}%" title="${p[1]?'Pane evitável':'Pane'}"></i>`).join(''))}
      ${lifeLane('Preventiva',[[8,1],[24,1],[41,1],[58,0],[74,1],[91,0]].map(p=>`<i class="pv ${p[1]?'':'late'}" style="left:${p[0]}%"></i>`).join(''))}
      ${lifeLane('Checklist',[[20,0],[45,1],[70,0],[86,1]].map(p=>`<i class="ck ${p[1]?'nc':''}" style="left:${p[0]}%"></i>`).join(''))}
      <div class="lgd"><span><i class="pnk"></i>Pane</span><span><i class="pnk ev"></i>Pane evitável</span><span><i class="pvk"></i>Preventiva no prazo</span><span><i class="pvk late"></i>Preventiva atrasada</span><span><i class="ckk nc"></i>Item reprovado</span></div></div>`,{table:true})}
    <div class="three">${[['shield-check','Preventiva de freio vencida há 2.100 km','Agendar',1],['clipboard-text','Mangueira de ar reprovada no checklist de 06/12, sem OS','Abrir OS',1],['tire','Pneu da 2ª posição com 4 mm de sulco','Ver o pneu',0]].map(r=>`<div class="nowc"><span class="ib ${r[3]?'w':''}">${I(r[0])}</span><span>${r[1]}</span><span class="lk">${r[2]}${I('caret-right','s12')}</span></div>`).join('')}</div>`);}
  if(s==='componente') return ws(`<div class="fh isl p"><div class="fhl"><span class="ib lg">${I('disc','s20')}</span><div><b>Sistema de freio</b><span class="mut">186 veículos com o componente</span></div></div><div class="fhs"><div><span>Km entre falhas</span><b>41 mil km</b></div><div><span>Falhas em 90 dias</span><b>47, 9 repetidas</b></div><div><span>Do socorro na estrada</span><b>18%</b></div></div></div>
    <div class="two">${card('Km entre falhas, por modelo',hbars([['Volvo FH 540',38,'38 mil km',1,'w'],['Scania R 560',46,'46 mil km'],['Mercedes Actros',44,'44 mil km'],['Carreta Randon',52,'52 mil km']],{max:60}),{sub:'Quanto maior, melhor'})}${card('Peças e fornecedores envolvidos',table([['Peça'],['Fornecedor'],['Vezes','r'],['Retrabalho','r']],[['Lona 4707','Fras-le','61','4%'],['Lona 4707','Cobreq','22',st_('d','11%')],['Tambor 16.5"','Master','14','2%']]),{sub:'Últimos 12 meses',table:false})}</div>
    <div class="nt w">${I('warning')}<span><b>Sem plano de preventiva que cubra este componente em 14 veículos.</b> Eles somam 61% das falhas de lona.</span><span class="a">Ver os 14 veículos${I('caret-right','s12')}</span></div>`);
  if(s==='peca') return ws(`<div class="fh isl p"><div class="fhl"><span class="ib lg">${I('package','s20')}</span><div><b>Jogo de lona, freio</b><span class="mut">Em 3 depósitos</span></div></div><div class="fhs"><div><span>Saem por mês</span><b>38 jogos</b></div><div><span>O estoque cobre</span><b>6 dias</b></div><div><span>Faltas que pararam veículo</span><b>6 · R$ 18 mil</b></div></div></div>
    <div class="two">${card('Preço por fornecedor',line(['Jul','Ago','Set','Out','Nov','Dez'],null,{w:540,h:220,min:300,max:420,ticks:[300,340,380,420],fy:t=>'R$ '+t,series:[{v:[342,346,352,362,372,380],c:'ac'},{v:[336,336,340,344,346,348],c:'n2'}]})+legend([['Fras-le'],['Cobreq']]),{sub:'Preço de compra do jogo'})}${card('Onde é consumida',hbars([['Volvo FH 540',16,'16 jogos por mês'],['Scania R 560',11,'11 jogos por mês'],['Carreta Randon',8,'8 jogos por mês']]),{sub:'Por modelo, nos últimos 90 dias'})}</div>
    <div class="nt p">${I('sparkle')}<span><b>Estoque de segurança de 8 jogos em Água Clara se paga em 9 dias.</b> É onde faltou 5 das 6 vezes.</span><span class="a">Ajustar o mínimo${I('caret-right','s12')}</span></div>`);
  if(s==='pneu') return ws(`<div class="fh isl p"><div class="fhl"><span class="ib lg">${I('tire','s20')}</span><div><b>Michelin X Multi 295/80</b><span class="mut">2ª vida · no SUZ4E21, 2º eixo, lado esquerdo de fora</span></div></div><div class="fhs"><div><span>Km na vida toda</span><b>186 mil km</b></div><div><span>Custo por km</span><b>R$ 0,019</b></div><div><span>Garantia</span><b>até 10/01/2027</b></div></div></div>
    ${card('As vidas deste pneu',`<div class="life">${lifeLane('Vida',`<i class="seg" style="left:0;width:58%">Nova · 112 mil km · R$ 0,018 por km</i><i class="seg m" style="left:58.5%;width:41.5%">Recapada na Vipal · 74 mil km até agora</i>`)}${lifeLane('Posição',`<i class="seg m" style="left:0;width:30%">1º eixo</i><i class="seg m" style="left:30.5%;width:69.5%">2º eixo</i>`)}${lifeLane('Sulco',[[10,'16'],[30,'12'],[50,'7'],[60,'15'],[80,'11'],[96,'9']].map(p=>`<i class="sulc" style="left:${p[0]}%"><b>${p[1]} mm</b></i>`).join(''))}</div>`,{table:true})}
    <div class="nt w">${I('warning')}<span><b>Trocado de novo em 21/11 dentro da garantia, sem acionamento.</b></span><span class="a">Acionar garantia${I('caret-right','s12')}</span></div>`);
  return ws(`<div class="fh isl p"><div class="fhl"><span class="ib lg">${I('garage','s20')}</span><div><b>Oficina terceira</b><span class="mut">Freio, suspensão e elétrica · 38 OS em 90 dias</span></div></div><div class="fhs"><div><span>Tempo na oficina</span><b>3,1 dias</b></div><div><span>Retrabalho</span><b>8,4%</b></div><div><span>Horas cobradas contra o padrão</span><b>18% acima</b></div></div></div>
    <div class="two">${card('Horas cobradas no mesmo serviço',hbars([['Troca de lona, por eixo',3.3,'3,3 h · padrão 2,8 h',1,'w'],['Regulagem de freio',1.1,'1,1 h · padrão 1,0 h'],['Troca de bolsa de ar',2.4,'2,4 h · padrão 2,0 h',1,'w']],{max:4}),{sub:'O padrão é a mediana do serviço em todas as oficinas'})}${card('Faturas',table([['Mês'],['Cobrado','r'],['Contestado','r'],['Recuperado','r']],[['Dezembro','R$ 48 mil','R$ 3,1 mil','em análise'],['Novembro','R$ 61 mil','R$ 2,4 mil','R$ 2,4 mil'],['Outubro','R$ 52 mil','R$ 0','não se aplica']]),{sub:'Cobrado contra o aprovado',table:false})}</div>`);
};

/* ---------- entender o número ---------- */
const ent=(s)=>{const base=custoR('ok');let ov='';
  if(s==='porque') ov=`<div class="ovl side"><div class="sheet-r"><div class="h"><h3>Por que R$ 312 mil?</h3><p>Custo da espera · últimos 30 dias</p><span class="x">${I('x')}</span></div><div class="b">
    <div class="calc">${[['Esperando peça','156 h × R$ 1.000','R$ 156.000'],['Esperando aprovação','63 h × R$ 1.000','R$ 63.000'],['Esperando box','51 h × R$ 1.000','R$ 51.000'],['Serviço de fora','42 h × R$ 1.000','R$ 42.000']].map(r=>`<div class="cr"><span>${r[0]}</span><span class="mut">${r[1]}</span><b>${r[2]}</b></div>`).join('')}<div class="cr tot"><span>Total</span><span></span><b>R$ 312.000</b></div></div>
    <div class="nt p">${I('info')}<span>Hora parada do rodotrem: R$ 1.000, em Metas e alertas</span></div>
    <div class="nt">${I('seal-check')}<span>4 OS sem motivo de pausa ficaram de fora</span><span class="a">Ver as 4 OS</span></div></div><div class="f"><span class="btn grey">Ver as 312 horas</span></div></div></div>`;
  if(s==='info') ov=`<div class="pop" style="left:540px;top:228px"><b>Custo da espera</b><p>Quanto custou, em reais, o veículo ficar parado esperando: peça, aprovação, box ou serviço de fora.</p><p class="mut">Mostra onde ter estoque de segurança</p><span class="lk">Ver como é calculado${I('caret-right','s12')}</span></div>`;
  if(s==='guia1'||s==='guia3'){const g1=s==='guia1';ov=`<div class="spot" style="${g1?'left:252px;top:150px;width:1164px;height:150px':'left:252px;top:520px;width:1164px;height:380px'}"></div><div class="gstep" style="${g1?'left:600px;top:320px':'left:600px;top:380px'}"><span class="gs">${g1?'1':'3'} de 4</span><b>${g1?'O veredito diz se o mês vai bem':'Acima da linha, trocar sai mais barato'}</b><p>${g1?'Cada número traz a meta e a variação contra o mês anterior':'Acima da linha, custa mais por km que um novo com a parcela'}</p><p class="tip">${I('info','s14')}${g1?'Dica: o "i" de cada número explica a conta.':'Dica: clique no ponto para abrir a ficha do veículo.'}</p><div class="gf"><span class="mut">Pular</span><span class="btn sm">${g1?'Próximo':'Próximo'}</span></div></div>`;}
  if(s==='glossario') ov=`<div class="ovl side"><div class="sheet-r"><div class="h"><h3>O que é cada coisa</h3><p>Custo</p><span class="x">${I('x')}</span></div><div class="b gl">${[['Custo de manutenção por km','Só manutenção, dividida pelos km rodados'],['Custo da espera','Horas de veículo parado esperando, vezes a hora parada do tipo de veículo.'],['Garantia perdida','Peça com série trocada de novo enquanto a garantia valia, sem acionamento.'],['Hora de trocar','Quando o custo por km em 6 meses passa o de um veículo novo com a parcela.'],['Selo de confiança','Quanto das OS tem todos os campos que o número precisa.']].map(g=>`<div class="gi"><b>${g[0]}</b><span>${g[1]}</span></div>`).join('')}<div class="ask2"><span>Isso ajudou?</span><span class="btn grey sm">Sim</span><span class="btn grey sm">Não</span></div></div></div></div>`;
  if(s==='nudge') ov=`<div class="nudge">${I('question','s16')}<span><b>Primeira vez no Custo?</b> Um guia de 4 passos mostra como ler a tela.</span><span class="btn sm">Ver o guia</span><span class="x">${I('x','s14')}</span></div>`;
  return base+ov;};

/* ---------- configurar, simular, perguntar ---------- */
const cfgT={dados:['dados','Qualidade do dado'],metas:['metas','Metas e alertas'],alerta:['metas','Metas e alertas'],sim:['fichas','Trocar ou manter'],simsem:['fichas','Trocar ou manter'],ask:['ask','Perguntar'],asknao:['ask','Perguntar']};
const cfg0=(s)=>{
  if(s==='dados') return ws(`${fbar([['Últimos 30 dias',1],['Todas as bases']],{cmp:false})}${verdict([{l:'OS completas',v:'86',u:'%',d:'com km, componente e motivo de pausa',m:{t:'Meta 95%',ok:0,p:86,g:95}},{l:'Leituras de km para revisar',v:'14',d:'abaixo da anterior ou fora do normal'},{l:'Chamados informados pela torre',v:'9',u:'de 56',d:'socorro de terceiro sem Truck'}],'ok')}
    ${card('O que falta, por campo e por base',table([['Campo'],['Três Lagoas','r'],['Água Clara','r'],['Ribas','r'],['Afeta']],[['Km de entrada na OS','2%',st_('d','19%'),'4%','Custo por km, km entre falhas'],['Componente do serviço','3%','6%',st_('d','14%'),'Falhas que se repetem, pane evitável'],['Motivo da pausa','1%','4%','5%','Custo da espera, tempo na oficina'],['Hora da pane no chamado','0%','2%','8%','Tempo parado']]),{sub:'Percentual de OS sem o campo',table:false})}
    ${act('Para completar agora',table([['Registro'],['Falta'],['Quem registrou'],['']],[['OS 1049 · RTA2B33','Km de entrada','Água Clara, Pedro Souza',`<span class="btn grey sm">Completar</span>`],['OS 1046 · MSK7H40','Componente de 2 serviços','Ribas, Ana Costa',`<span class="btn grey sm">Completar</span>`],['Leitura de 09/12 · SUZ4E21','Km abaixo da anterior','Portaria Três Lagoas',`<span class="btn grey sm">Revisar</span>`]])+more('3 de 61 OS, as que mais pesam primeiro'))}`);
  if(s==='metas'||s==='alerta') return ws(`<div class="isl p decsum"><span class="ib">${I('flag')}</span><div class="atx"><b>Decisões e efeito</b><span>5 decisões marcadas · 2 melhoraram, 1 sem efeito claro, 1 piorou, 1 ainda é cedo</span></div>${lk('Ver as decisões')}</div><div class="two">${card('Metas da empresa',`<div class="goals">${[['Disponibilidade da operação','93%'],['Custo de manutenção por km','R$ 3,00'],['Preventiva em dia','90%'],['Retrabalho','até 5%'],['Panes evitáveis no mês','até R$ 50 mil'],['Tempo na oficina','3 dias']].map(g=>`<div class="gr2"><span>${g[0]}</span><span class="inp">${g[1]}</span></div>`).join('')}<div class="gr2"><span>Hora parada do rodotrem</span><span class="inp">R$ 1.000</span></div><div class="gr2"><span>Custo por km de um rodotrem novo, com a parcela</span><span class="inp">R$ 3,30</span></div></div>`,{sub:'Aparecem como linha nos gráficos e barra no veredito',table:false})}
    ${card('Alertas',`<div class="alerts">${[['Projeção do mês passa o orçamento','Diretoria e controladoria',1],['Custo por km de um veículo passa o do grupo em 25%','Gerência de manutenção',1],['Pane evitável nova','Coordenação da base',1],['Peça de kit fora há mais de 2 dias','Almoxarifado',0]].map(a=>`<div class="al"><span class="sw ${a[2]?'on':''}"></span><div class="tx"><b>${a[0]}</b><span>${a[1]}</span></div></div>`).join('')}<span class="lk">${I('plus','s14')}Novo alerta</span></div>`,{sub:'Por desvio, além de vencimento',table:false})}</div>
    ${s==='alerta'?`<div class="ovl"><div class="dlg" style="width:min(560px,100%)"><div class="h"><h3>Novo alerta</h3><span class="x">${I('x')}</span></div><div class="b"><div class="fld"><label>Quando</label><div class="inp">O custo por km do pneu de uma marca piorar</div></div><div class="g2"><div class="fld"><label>Mais de</label><div class="inp">10% em 30 dias</div></div><div class="fld"><label>Avisar</label><div class="inp">${I('users','s14')}Compras e gerência</div></div></div><div class="nt p">${I('info')}<span>Nos últimos 90 dias, este alerta teria tocado 2 vezes.</span></div></div><div class="f"><span class="btn grey">Cancelar</span><span class="btn">Criar alerta</span></div></div></div>`:''}`);
  if(s==='sim'||s==='simsem') return ws(`<div class="sim"><div class="isl p simin"><h3 class="h3">Trocar o veículo</h3><div class="fld"><label>Veículo</label><div class="inp">${plt('SUZ4E21')} Frota 1187 · 9 anos</div></div>
    <div class="fld"><label>Comparar</label><div class="seg2"><span class="on">Trocar agora</span><span>Daqui a 6 meses</span></div></div>
    <div class="fld"><label>Custo por km do novo, com a parcela</label><div class="inp ${s==='simsem'?'empty':''}">${s==='simsem'?'Não configurado':'R$ 3,30'}</div></div><div class="fld"><label>Km por mês</label><div class="inp">9.800 km, média dos últimos 6 meses</div></div></div>
    ${s==='simsem'?`<div class="isl tall">${FX.empty({icon:'currency-circle-dollar',title:'Falta o custo de um veículo novo',hint:'Configure o custo de um novo em Metas e alertas',action:'<span class="btn">Configurar</span>',canvas:1})}</div>`:`<div class="isl p simout"><span class="eb">Em 6 meses</span><div class="bigv"><b>Trocar agora economiza R$ 35 mil</b></div><span class="mut">Custo por km sobe R$ 0,20 a cada 3 meses</span>
    ${line(['Jan','Fev','Mar','Abr','Mai','Jun'],null,{w:640,h:220,min:3,max:4.6,ticks:[3,3.4,3.8,4.2,4.6],fy:t=>'R$ '+t.toFixed(2).replace('.',','),series:[{v:[3.9,4.0,4.06,4.13,4.2,4.27],c:'n2'},{v:[3.3,3.3,3.3,3.3,3.3,3.3],c:'ac'}]})}${legend([['Trocar agora'],['Manter este']].map((l,i)=>[l[0],i?'s2':'ac']))}
    <div class="nt">${I('info')}<span>Projeção pela tendência dos últimos 12 meses</span></div></div>`}</div>`);
  if(s==='ask'||s==='asknao') return ws(`<div class="ask"><div class="q">${I('sparkle')}<span>${s==='ask'?'Quanto a Rota Verde cobrou de freio em novembro, contra as outras transportadoras?':'Qual motorista quebra mais o freio?'}</span></div>
    ${s==='ask'?`${insight({tone:'p',i:'sparkle',t:'A Rota Verde cobrou o freio mais caro das 7 transportadoras',f:['R$ 61.200 em 41 OS de freio','média das outras R$ 0,34 por km'],v:'R$ 0,52 por km',m:'Vem dos rodotrens de Água Clara, com lona trocada a cada 31 mil km contra 44 mil nas outras',cls:'ans'})}<div class="isl p ans" style="display:none">
      <div class="src"><span class="seal">${I('seal-check','s14')}Baseado em 39 de 41 OS completas</span><span class="lk">Ver as 41 OS${I('caret-right','s12')}</span><span class="lk">Abrir em Custo, com estes filtros${I('caret-right','s12')}</span></div></div>`:`<div class="isl p ans"><b class="av">Não respondo esta.</b><span class="mut">Dá para ver as panes de freio por veículo, componente e trecho</span><div class="src"><span class="lk">Panes de freio por veículo${I('caret-right','s12')}</span></div></div>`}
    <div class="sug">${['Quanto a garantia perdida somou no ano?','Quais ativos dos parceiros passaram da hora de trocar?','Onde faltou lona de freio?'].map(t=>`<span class="fc">${t}</span>`).join('')}</div><div class="askin"><span class="mut">Pergunte sobre a operação</span>${I('paper-plane-tilt')}</div></div>`);
  return '';
};

/* ---------- drill-down: number, parts and records side by side, then the entity's ficha with the trail continuing ---------- */
const drill=(s)=>{
  if(s==='ficha') return mkf('prev','panes','SUZ4E21')+ws(`${crumb(['Prevenção','Panes evitáveis','Preventiva vencida','SUZ4E21'])}<div class="inh"><span class="mut sm back">${I('arrow-left','s14')}Voltar para os 9 chamados, com os mesmos filtros</span></div>`+ficha0('veiculo').replace(/^<div class="ws ?">/,'').replace(/<\/div>$/,''));
  return (s==='cross'?mk('custo','onde'):mk('prev','panes'))+drill0(s);
};

/* ---------- fichas: never a menu item; they open from an entity anywhere or from the top search ---------- */
const FORIGIN={veiculo:['prev','panes',['Prevenção','Panes evitáveis','Preventiva vencida','SUZ4E21']],novo:['ativos','resumo',['Busca','TRK5A10']],perm:['ativos','trocar',['Ativos','Renovação','SUZ4E21']],loading:['ativos','trocar',['Ativos','Renovação','SUZ4E21']],componente:['ativos','quebra',['Ativos','Confiabilidade','Sistema de freio']],peca:['pecas','vale',['Peças e estoque','Peça que vale ter','Lona de freio 4707']],pneu:['ativos','pneus',['Ativos','Pneus','Fogo 004812']],parceiro:['parc','oficinas',['Parceiros','Oficinas e recapadoras','Oficina Ribas']]};
const SRCH=`<div class="pop srch"><div class="sq">${I('magnifying-glass','s16')}<b>rota</b><span class="kbd">Ctrl K</span></div>
  ${[['Parceiros',[['handshake','Rota Verde','Transportadora · 74 ativos · 88,2% de disponibilidade'],['handshake','Rota Sul Socorro 24h','Prestador de socorro · 21 chamados no mês']]],['Ativos',[['truck','RVD4A21','Rodotrem 3 eixos · Rota Verde · parado há 5 dias'],['truck','RVD7C02','Rodotrem 3 eixos · Rota Verde']]],['Pneus',[['tire','Fogo 004812','Michelin X Multi · no RVD1B09, que roda na Rota Verde']]]].map(g=>`<div class="sg"><span class="eb">${g[0]}</span>${g[1].map((r,i)=>`<div class="sr ${g[0]==='Parceiros'&&i===0?'on':''}"><span class="ib">${I(r[0])}</span><div class="tx"><b>${r[1]}</b><span>${r[2]}</span></div>${g[0]==='Parceiros'&&i===0?`<span class="mut sm">Abrir a ficha</span>`:''}</div>`).join('')}</div>`).join('')}
  <div class="sask">${I('sparkle','s14')}Perguntar "rota" sobre a operação</div></div>`;
const SRCHQ=`<div class="pop srch"><div class="sq">${I('magnifying-glass','s16')}<b>por que o custo subiu?</b><span class="kbd">Ctrl K</span></div>
  <div class="sg"><span class="eb">Páginas</span><div class="sr on"><span class="ib">${I('currency-circle-dollar')}</span><div class="tx"><b>Variação do custo</b><span>Custo · Pneus e peças explicam 83% da alta do custo contra novembro</span></div><span class="mut sm">Abrir</span></div><div class="sr"><span class="ib">${I('currency-circle-dollar')}</span><div class="tx"><b>Onde está o dinheiro</b><span>Custo · 12 ativos somam metade do custo</span></div></div></div>
  <div class="sask">${I('sparkle','s14')}Perguntar "por que o custo subiu?" sobre a operação</div></div>`;
const ficha=(s)=>{
  if(s==='busca') return mk('ativos','resumo')+ativosR('ok')+SRCH;
  if(s==='pergunta') return mk('custo','resumo')+custoR('ok')+SRCHQ;
  const o=FORIGIN[s]||FORIGIN.veiculo;let h=ficha1(s);
  return mkf(o[0],o[1],FT[s]||'SUZ4E21')+h.replace(/^<div class="ws ?">/,`<div class="ws">${crumb(o[2])}`);
};

/* ---------- configurar, simular, perguntar, exportar ---------- */
const cfgM={dados:()=>mkx('dados','Analytics','Qualidade do dado'),metas:()=>mkx('metas','Analytics','Metas e alertas'),alerta:()=>mkx('metas','Analytics','Metas e alertas'),whats:()=>mkx('metas','Analytics','Metas e alertas'),sim:()=>mk('ativos','trocar'),simsem:()=>mk('ativos','trocar'),ask:()=>mkx('ask','Analytics','Perguntar'),asknao:()=>mkx('ask','Analytics','Perguntar'),decisao:()=>mk('prev','resumo'),bi:()=>mk('custo','resumo')};
const DLG=(t,body,foot,w=560)=>`<div class="ovl"><div class="dlg" style="width:min(${w}px,100%)"><div class="h"><h3>${t}</h3><span class="x">${I('x')}</span></div><div class="b">${body}</div><div class="f">${foot}</div></div></div>`;
const cfg=(s)=>{const m=(cfgM[s]||cfgM.dados)();
  if(s==='decisao') return m+prevR('ok').replace(/^<i class="hubon"[^>]*><\/i>/,'')+DLG('Marcar uma decisão no gráfico',`<div class="fld"><label>O que mudou</label><div class="inp">Preventiva de freio do rodotrem passa de 30 para 25 mil km</div></div><div class="g2"><div class="fld"><label>A partir de</label><div class="inp">${I('calendar-blank','s14')}02/09/2026</div></div><div class="fld"><label>Vale para</label><div class="inp">Rodotrens, todas as unidades</div></div></div><div class="fld"><label>O que deve melhorar</label><div class="chips2">${['Panes de freio por 100 mil km','Horas paradas por pane'].map(t=>`<span class="fc on">${t}${I('x','s12')}</span>`).join('')}<span class="fc">${I('plus','s12')}Indicador</span></div></div><div class="nt p">${I('info')}<span>Em 90 dias o resumo mostra o efeito, já descontando a chuva</span></div>`,`<span class="btn grey">Cancelar</span><span class="btn">Marcar decisão</span>`);
  if(s==='bi') return m+custoR('ok').replace(/^<i class="hubon"[^>]*><\/i>/,'')+DLG('Levar os números para o BI',`<div class="seg2 wide"><span>Planilha deste recorte</span><span class="on">Conexão contínua</span></div><div class="fld"><label>Endereço para o BI da empresa</label><div class="inp mono">https://dados.factertruck.com.br/v1/suzano${I('copy','s14')}</div></div><div class="g2"><div class="fld"><label>Atualiza</label><div class="inp">A cada hora</div></div><div class="fld"><label>Chave de acesso</label><div class="inp">Vale por 12 meses</div></div></div><div class="nt p">${I('lock-simple')}<span>O BI recebe só o que você pode ver</span></div>`,`<span class="btn grey">Cancelar</span><span class="btn">Gerar a chave</span>`,600);
  if(s==='whats') return m+cfg0('metas')+DLG('Avisar no WhatsApp',`<div class="fld"><label>Número</label><div class="inp">+55 67 99812-4410 ${st_('ok','confirmado')}</div></div><div class="fld"><label>Quais alertas</label><div class="alerts">${[['Ativo crítico parado há mais de 1 dia',1],['Transportadora abaixo do contrato',1],['Projeção do mês passa o orçamento',1],['Resumo da semana',0]].map(a=>`<div class="al"><span class="sw ${a[1]?'on':''}"></span><div class="tx"><b>${a[0]}</b><span>${a[1]?'WhatsApp':'E-mail, toda segunda às 7h'}</span></div></div>`).join('')}</div></div><div class="nt p">${I('whatsapp-logo')}<span>Das 20h às 7h, só alerta de ativo crítico</span></div>`,`<span class="btn grey">Cancelar</span><span class="btn">Salvar</span>`);
  return m+cfg0(s);};

/* ---------- phone: pillar summary, drill as stacked sheets, alert opened from WhatsApp ---------- */
const phoneTiles=(ts)=>`<div class="pv">${ts.map(t=>`<div class="ptl"><span>${t.l}</span><b>${t.v}</b><span class="mt ${t.ok?'ok':'d'}">${I(t.ok?'check-circle':'warning-octagon','s14')}${t.m}</span></div>`).join('')}</div>`;
const pctx=(k,p)=>`<div class="pctx"><span class="fc pil" title="Trocar de pilar ou de página">${I(PIL(k).i,'s14')}${PIL(k).n}${I('caret-down','s12')}</span></div>`;
const celM={entender:['ativos','resumo'],agir:['prev','resumo'],retorno:['prev','resumo'],email:['prev','resumo'],efeito:['prev','resumo'],resumo:['ativos','resumo'],dparts:['prev','panes'],dlist:['prev','panes'],dficha:['prev','panes'],alerta:['ativos','resumo'],pilares:['ativos','resumo'],loading:['ativos','resumo'],erro:['ativos','resumo'],whats:['ativos','resumo']};
const cel=(s)=>{if(s==='vale')return mk('pecas','vale')+worthPhone();if(s==='efeito')return mkx('metas','Decisões e efeito','Freio do rodotrem')+cel0(s);if(s==='retorno')return mkx('metas','Mensagem','Facter Truck')+cel0(s);if(s==='email')return mkx('metas','E-mail de segunda','Sua semana')+cel0(s);const m=celM[s]||celM.resumo;return mk(m[0],m[1])+cel0(s);};
const cel0=(s)=>{
  if(s==='loading') return `<div class="ph">${sk('100%',40,99)}${sk('100%',96,16)}${sk('100%',72,16)}${sk('100%',72,16)}</div>`;
  if(s==='erro') return `<div class="ph">${FX.empty({icon:'wifi-slash',title:'Sem conexão',hint:'Números de 14:32, atualizam quando a conexão voltar',action:'<span class="btn">Tentar de novo</span>'})}</div>`;
  if(s==='resaberto') return phM(AV,'aberto');
  if(s==='resumo'||s==='pilares'){const base=phM(AV,'padrao');
    if(s==='resumo') return base;
    return base.replace(/<\/div>$/,'')+`<div class="ovl bot"><div class="bsh"><i class="g"></i><div class="h"><h3>Pilares</h3></div><div class="b"><div class="pgr">${PILLARS.map(p=>`<span class="${p.k==='ativos'?'on':''}"><span class="ib">${I(p.i)}</span>${p.n}${p.off?'<i class="hs-dot"></i>':''}</span>`).join('')}<span><span class="ib">${I('database')}</span>Qualidade do dado</span><span><span class="ib">${I('target')}</span>Metas e alertas</span></div></div></div></div></div>`;}
  if(s==='whats') return `<div class="ph chat"><div class="chh"><span class="ib">${I('truck')}</span><div><b>Facter Truck</b><span class="mut">alertas da operação</span></div></div><div class="bub"><span class="eb">Alerta · Ativos</span><b>Rota Verde caiu para 88,2% de disponibilidade</b><span>7 rodotrens parados há mais de 3 dias esperando lona de freio</span><span class="bl">${I('link-simple','s14')}Abrir no Truck</span><span class="bt2">07:10</span></div></div>`;
  if(s==='alerta') return `<div class="ph"><div class="palert"><span class="eb">${I('whatsapp-logo','s14')}Alerta de hoje, 07:10</span><b>Rota Verde com 88,2%</b>${st_('d','Contrato 94%, 2º mês abaixo')}<span class="pw">7 rodotrens parados há mais de 3 dias esperando lona de freio em Água Clara.</span></div>
    <div class="pgl"><div class="pgh">Os 7 rodotrens</div>${[['RVD4A21','5d 4h'],['RVD7C02','4d 19h'],['RVD2E48','4d 2h']].map(r=>`<div class="lr2">${plt(r[0])}<div class="what"><b>Esperando lona de freio</b><span>Água Clara</span></div><b>${r[1]}</b></div>`).join('')}<span class="lk">Ver os 7${I('caret-right','s12')}</span></div>
    <div class="pacts"><span class="btn">${I('flag','s14')}Pedir plano à Rota Verde</span><span class="btn grey">${I('package','s14')}Ver a lona no estoque</span></div></div>`;
  const base=`${pctx('prev','panes')}${phoneTiles([{l:'Panes evitáveis',v:'R$ 84 mil',m:'Acima do limite',ok:0},{l:'Preventiva em dia',v:'86%',m:'Abaixo da meta de 90%',ok:0}])}`;
  const partsSheet=(cls)=>`<div class="bsh ${cls}"><i class="g"></i><div class="h"><h3>R$ 84 mil em panes evitáveis</h3></div><div class="b">${PARTS.map(p=>partRow(p,cls!=='front'?'pv':null,null)).join('')}</div></div>`;
  const listSheet=(cls)=>`<div class="bsh ${cls} l2"><i class="g"></i><span class="sbk">${I('arrow-left','s14')}Panes evitáveis</span><div class="h"><h3>Preventiva vencida · R$ 41,3 mil</h3></div><div class="b">${CALLS.slice(0,3).map((c,i)=>`<div class="lr2 ${i===0?'hov':''}">${plt(c[1])}<div class="what"><b>${c[2]}</b><span>${c[3]}</span></div><b>${c[4]}</b></div>`).join('')}<span class="lk">Ver os 9 chamados${I('caret-right','s12')}</span><div class="sec">Ainda vencida hoje</div>${REC.pv.act.slice(0,2).map(a=>`<div class="ar"><div class="what"><b>${plt(a[0])}${a[1]}</b><span>${a[2]}</span></div><span class="btn grey sm">Agendar</span></div>`).join('')}</div></div>`;
  if(s==='entender') return `<div class="ph">${pctx('ativos','resumo')}${pqsec()}</div>`;
  if(s==='agir') return `<div class="ph">${base}<div class="ovl bot"><div class="bsh front"><i class="g"></i><div class="h"><h3>Vamos agir</h3></div><div class="b pform"><span class="alink">${I('link-simple','s14')}9 panes vieram de preventiva vencida · R$ 41 mil</span><div class="inp foc">Trocar a lona de freio da Rota Verde<i class="caret"></i></div>${suggest(0)}<div class="pacts"><span class="btn">${I('flag','s14')}Acompanhar</span><span class="btn grey">Cancelar</span></div></div></div></div></div>`;
  if(s==='retorno') return `<div class="ph chat"><div class="chh"><span class="ib">${I('truck')}</span><div><b>Facter Truck</b><span class="mut">alertas da operação</span></div></div><span class="chd">Segunda, 2 de novembro</span><div class="bub"><span class="eb">${I('arrow-down','s12')} Melhorou · Prevenção</span><b>A decisão de 02/09 reduziu as panes de freio em 31% contra o ano passado</b><span>Medido nos 64 rodotrens, já descontando a chuva</span><span class="bl">${I('link-simple','s14')}Ver o efeito</span><span class="bt2">07:10</span></div></div>`;
  if(s==='email') return `<div class="ph mail"><div class="mh"><span class="ib">${I('envelope')}</span><div><b>Sua semana na operação</b><span class="mut">Facter Truck · segunda, 2 de novembro</span></div></div><div class="msec"><span class="eb">Decisões com resultado</span><div class="mline"><span class="sx ok">${I('arrow-down','s14')}Melhorou</span><b>A decisão de 02/09 reduziu as panes de freio em 31% contra o ano passado.</b><span class="lk">Ver o efeito${I('caret-right','s12')}</span></div><div class="mline"><span class="sx p">${I('hourglass-medium','s14')}Ainda é cedo</span><span>Lona de freio em estoque em Três Lagoas: resultado em 12 dias.</span></div></div><div class="msec"><span class="eb">Precisa de atenção</span><div class="mline"><b>R$ 46 mil</b><span>Rota Verde está há 2 meses abaixo do contrato.</span><span class="lk">Abrir no Truck${I('caret-right','s12')}</span></div></div></div>`;
  if(s==='efeito') return `<div class="ph"><div class="pctx"><span class="fc on">${I('arrow-left','s14')}Decisões e efeito</span></div>${decIns('freio')}<span class="lk" style="padding:4px 14px">Ver as 14 panes depois da decisão${I('caret-right','s12')}</span></div>`;
  if(s==='dparts') return `<div class="ph">${base}<div class="ovl bot">${partsSheet('front')}</div></div>`;
  if(s==='dlist') return `<div class="ph">${base}<div class="ovl bot">${partsSheet('back')}${listSheet('front')}</div></div>`;
  if(s==='dficha') return `<div class="ph">${base}<div class="ovl bot">${partsSheet('back')}${listSheet('back')}<div class="bsh front l3"><i class="g"></i><span class="sbk">${I('arrow-left','s14')}Preventiva vencida</span><div class="h"><h3>${plt('SUZ4E21')} Volvo FH 540 2017</h3></div><div class="b"><div class="pfs">${[['Custo de manutenção por km','R$ 3,48'],['Panes em 12 meses','7, 3 evitáveis'],['Hora de trocar','passou em julho']].map(f=>`<div><span>${f[0]}</span><b>${f[1]}</b></div>`).join('')}</div><div class="sec">Agora</div>${[['shield-check','Preventiva de freio vencida há 2.100 km','Agendar'],['clipboard-text','Mangueira de ar reprovada, sem OS','Abrir OS']].map(r=>`<div class="ar"><div class="what"><b>${r[1]}</b></div><span class="btn grey sm">${r[2]}</span></div>`).join('')}<span class="lk">${I('desktop','s14')}A vida dele, tudo ligado, no notebook</span></div></div></div></div>`;
  return '';
};
const celFix=()=>cel('alerta');

const OVS='.ovl,.spot,.gstep,.nudge,.pop';
const mark=fn=>(...a)=>{const h=fn(...a);return /class="(ovl|spot|gstep|nudge|pop)[ "]/.test(h)?h+'<i class="ovm" hidden></i>':h;};
/* ---------- decisions and their effect ---------- */
const VERD={ok:['ok','Melhorou'],sem:['m','Sem efeito claro'],pior:['d','Piorou'],cedo:['p','Ainda é cedo']};
const VIC={ok:'arrow-down',sem:'minus-circle',pior:'arrow-up',cedo:'hourglass-medium'};
const vchip=(k,extra)=>`<span class="sx ${VERD[k][0]}">${I(VIC[k],'s14')}${VERD[k][1]}${extra?` · ${extra}`:''}</span>`;
const decForm=(st)=>{const empty=st==='vazio',err=st==='erro';
  const f=(label,val,o={})=>`<div class="fld"><label>${label}</label><div class="inp ${o.err?'err':''} ${o.empty?'empty':''}">${val}</div>${o.err?`<span class="fhelp err">${I('warning','s14')}${o.err}</span>`:o.hint?`<span class="fhelp">${o.hint}</span>`:''}</div>`;
  return `${f('O que foi decidido',empty?'Ex.: preventiva de freio do rodotrem a cada 25 mil km':err?'':'Treinamento de freio com os motoristas da Rota Verde',{empty:empty,err:err?'Escreva o que foi decidido':''})}
  <div class="g2">${f('Desde quando',`${I('calendar-blank','s14')}${err?'20/12/2026':'13/12/2026'}`,{err:err?'A data não pode ser depois de hoje':'',hint:'Pode ser uma data passada'})}${f('Onde vale',`Transportadora: Rota Verde${I('caret-down','s12')}`,{hint:'Toda a operação, uma unidade, um modelo ou uma transportadora'})}</div>
  <div class="fld"><label>O que deve melhorar</label>${empty?`<div class="inp empty">Escolha 1 ou 2 indicadores${I('caret-down','s12')}</div>`:`<div class="ind"><span class="indn" title="Panes de freio por 100 mil km">Panes de freio por 100 mil km</span><span class="seg2 sm"><span class="on">${I('trend-down','s12')}Cair</span><span>${I('trend-up','s12')}Subir</span></span><span class="x2">${I('x','s12')}</span></div><span class="lk sm">${I('plus','s12')}Mais um indicador</span>`}<span class="fhelp">Veio do gráfico em que você clicou</span></div>
  ${f('Avaliar depois de','60 dias ou 20 mil km, o que vier primeiro',{hint:'Tempo para juntar panes suficientes'})}`;};
const decFoot=(st)=>`<span class="btn grey">Cancelar</span><span class="btn ${st==='vazio'||st==='erro'?'dis':''}">${I('flag','s14')}Marcar decisão</span>`;
const decDialog=(st)=>DLG('Marcar decisão',decForm(st),decFoot(st),620);
const DECS=[
  {v:'ok',t:'Preventiva de freio do rodotrem a cada 25 mil km',p:'Prevenção',w:'02/09/2026',o:'Rodotrens, todas as unidades',by:'Carla Mendes',e:'Panes de freio 31% menores contra 2025',src:'Do plano publicado'},
  {v:'ok',t:'Lona de freio em estoque em Água Clara',p:'Ativos',w:'10/06/2026',o:'Unidade Água Clara',by:'Marcos Lima',e:'Espera por peça caiu de 31 h para 9 h por OS',src:'Da reunião de segunda'},
  {v:'sem',t:'Trocamos de recapadora para a Vipal',p:'Custo',w:'05/08/2026',o:'Toda a operação',by:'Ana Ribeiro',e:'Custo por km do pneu igual ao do ano passado',src:'Da troca de prestador'},
  {v:'pior',t:'Rodízio de pneus a cada 30 mil km',p:'Ativos',w:'15/04/2026',o:'Transportadora Trans Ribas',by:'Paulo Souza',e:'Desgaste irregular subiu de 9% para 14% dos pneus',src:'Marcada no gráfico'},
  {v:'cedo',t:'Orçamento até R$ 5 mil aprovado sem a gerência',p:'Oficina',w:'20/11/2026',o:'Oficina de Água Clara',by:'Carla Mendes',e:'faltam 37 dias',x:1,src:'Do limite de aprovação'},
];
const EFF={
  ok:{t:'Preventiva de freio do rodotrem a cada 25 mil km',sh:'Freio do rodotrem a cada 25 mil km',by:'Carla Mendes',w:'02/09/2026',o:'rodotrens, todas as unidades',ind:'Panes de freio por 100 mil km',s:'Funcionou: 31% menos panes de freio que no ano passado, com a mesma chuva',a:'1,9',d:'1,4',dd:'60 dias depois',m:{t:'26% menos',ok:1},y:'1,6 → 1,7',
    v26:[1.8,1.9,1.7,1.6,1.7,1.8,1.9,1.9,1.5,1.4,1.3,1.4],v25:[2.0,2.1,1.9,1.6,1.5,1.6,1.6,1.6,1.7,1.7,1.7,1.7],at:8,band:[1.55,1.95],mk:10,tip:'<b>Novembro</b><span><i class="ac"></i>2026: 1,3</span><span><i class="n2"></i>2025: 1,7</span>',
    rows:[['Chamado 152',veh('RVD4A21','Rota Verde'),'Freio travado',st_('w','Vencida há 2.100 km')],['Chamado 147',veh('TCR3A55','TransCerrado'),'Lona gasta',st_('ok','Em dia')],['Chamado 139',veh('SUZ9H33','Própria'),'Vazamento de ar no freio',st_('ok','Em dia')]],more:'3 de 14 panes, quem não seguiu o plano novo primeiro',lt:'As panes de freio depois da decisão',cols:['Chamado','Ativo','O que aconteceu','Preventiva em dia?']},
  cedo:{t:'Orçamento até R$ 5 mil aprovado sem a gerência',sh:'Orçamento até R$ 5 mil sem a gerência',by:'Carla Mendes',w:'20/11/2026',o:'oficina de Água Clara',ind:'Dias até aprovar o orçamento',s:'Aprovação mais rápida, ainda dentro da variação normal',a:'2,1',d:'1,3',dd:'23 de 60 dias',m:null,y:'2,1 → 2,2',
    v26:[1.9,2.0,2.1,2.0,1.9,2.0,2.1,2.0,2.1,2.2,1.6,1.3],v25:[1.8,1.9,2.0,2.0,1.9,1.9,2.0,2.1,2.0,2.1,2.2,2.2],at:10,band:[1.85,2.25],mk:11,tip:'<b>Dezembro, até agora</b><span><i class="ac"></i>2026: 1,3</span><span><i class="n2"></i>2025: 2,2</span>',
    rows:[['OS 1.483',veh('SUZ4E21','Própria'),'Troca de lona, R$ 3.900','0,4 dia'],['OS 1.476',veh('RVD2B17','Rota Verde'),'Mangueira de ar, R$ 1.200','0,2 dia'],['OS 1.461',veh('TCR8D14','TransCerrado'),'Rolamento, R$ 4.700','2,8 dias']],more:'3 de 41 orçamentos aprovados depois da decisão',lt:'Os orçamentos depois da decisão',cols:['OS','Ativo','O que foi aprovado','Até aprovar']}};
EFF.sem={...EFF.ok,s:'Subiram menos que os 24% de 2025, ainda dentro da variação normal',d:'2,1',m:{t:'11% mais',ok:0},y:'1,7 → 2,1',v26:[1.8,1.9,1.7,1.6,1.7,1.8,1.9,1.9,2.0,2.0,2.1,2.1],v25:[2.0,2.1,1.9,1.6,1.5,1.6,1.7,1.7,1.7,1.9,2.1,2.1],y:'1,7 → 2,1',tip:'<b>Novembro</b><span><i class="ac"></i>2026: 2,1</span><span><i class="n2"></i>2025: 2,1</span>',more:'3 de 21 panes, quem não seguiu o plano novo primeiro'};
const effChart=(e)=>card(`${e.ind}, contra o mesmo período de 2025`,`${lgd2([['2026'],['2025']],1,1)}${lineM(M12,null,{w:1120,h:250,min:.8,max:2.4,ticks:[.8,1.2,1.6,2.0,2.4],fy:t=>t.toFixed(1).replace('.',','),series:[{v:e.v26,c:'ac'},{v:e.v25,c:'n2'}],band:e.band,bands:[...RAIN,SAFRA],decs:[{at:e.at,l:e.sh,y:150,left:e.at>9}],mark:e.mk,markTip:e.tip})}<div class="lgd"><span><i class="bandk ctl"></i>Variação normal antes da decisão</span></div>`,{sub:'Efeito medido contra o mesmo período do ano anterior',table:true});
const effPage=(v)=>{const e=EFF[v];
  return mkx('metas','Metas e alertas',e.sh)+ws(`${crumb(['Metas e alertas','Decisões e efeito',e.sh])}
  ${decIns(v==='ok'?'freio':v==='sem'?'freioSem':'orc','big')}
  ${effChart(e)}
  ${act(e.lt,table([...e.cols.map(c=>[c]),['']],e.rows.map(r=>[...r,lk('Abrir')]))+more(e.more),{sub:v==='cedo'?'Do que levou mais tempo para o que levou menos':'Quem não seguiu o plano novo aparece primeiro'})}`);};
/* insight card (to become InsightCard in the DS): tone chip, the conclusion as title, two short facts, the decisive value on the right */
const TONE={ok:'ok',sem:'mu',pior:'d',cedo:'p'};
const insight=(o)=>`<div class="ins3 ${o.tone||'p'} ${o.cls||''}"><span class="ich">${I(o.i||'sparkle','s18')}</span><div class="ibd"><b class="itl">${o.t}</b>${o.f?`<div class="ifa">${o.f.map(x=>`<span>${x}</span>`).join('<i>·</i>')}</div>`:''}${o.m?`<span class="ime" title="${o.m}">${o.m}</span>`:''}</div><div class="irt">${o.v?`<b class="iv">${o.v}</b>`:''}${o.a?lk(o.a):''}${o.x||''}</div></div>`;
const DINS={
  freio:{v:'ok',t:'Reduziu as panes de freio',f:['Panes −26% depois da decisão','+6% no mesmo período de 2025'],val:'−31% contra 2025',a:'Ver o efeito',m:'Marcada por Carla Mendes em 02/09/2026'},
  freioSem:{v:'sem',t:'Pode ter ajudado, ainda não dá para afirmar',f:['Panes +11% depois da decisão','+24% no mesmo período de 2025'],val:'−13 pontos contra 2025',a:'Reavaliar em 12/01',m:'Marcada por Carla Mendes em 02/09/2026'},
  lona:{v:'ok',t:'Reduziu a espera por peça',f:['Espera de 31 h para 9 h por OS','de 29 h para 27 h em 2025'],val:'−69% contra 2025',a:'Ver o efeito',m:'Lona de freio em estoque em Água Clara · Marcos Lima · desde 10/06/2026 · unidade Água Clara'},
  recap:{v:'sem',t:'Pode ter ajudado, ainda não dá para afirmar',f:['Custo do pneu por km igual depois da troca','+2% no mesmo período de 2025'],val:'−2 pontos contra 2025',a:'Reavaliar em 05/01',m:'Trocamos de recapadora para a Vipal · Ana Ribeiro · desde 05/08/2026 · toda a operação'},
  rodizio:{v:'pior',t:'O desgaste irregular subiu depois da decisão',f:['De 9% para 14% dos pneus','de 9% para 10% em 2025'],val:'+4 pontos contra 2025',a:'Ver o efeito',m:'Rodízio de pneus a cada 30 mil km · Paulo Souza · desde 15/04/2026 · Trans Ribas'},
  orc:{v:'cedo',t:'Ainda é cedo para saber',f:['Aprovação 38% mais rápida até agora','+5% no mesmo período de 2025'],val:'faltam 37 dias',a:'O resultado sai em 19/01',m:'Orçamento até R$ 5 mil aprovado sem a gerência · Carla Mendes · desde 20/11/2026 · oficina de Água Clara'}};
const decIns=(k,cls)=>{const d=DINS[k];return insight({tone:TONE[d.v],i:VIC[d.v],t:d.t,f:d.f,v:d.val,a:d.a,m:d.m,cls});};
const SEEN=[['calendar-check','Novo plano de freio dos bitrens','02/09 · Preventiva · 38 bitrens','Panes de freio'],['tire','Troca de recapadora em Três Lagoas','15/08 · Pneus · Pneubras no lugar da Vipal','Custo por km do pneu'],['package','Kit do sintoma "perda de força" mudou','03/11 · Socorro · 2 peças a menos','Kit que volta sem uso']];
const seen=()=>`<div class="isl seen"><div class="ath"><h3>Vimos mudanças que podem ter efeito</h3><span class="sub">Ninguém acompanha estas ainda</span></div>${SEEN.map(r=>`<div class="srow"><span class="ib">${I(r[0])}</span><div class="atx"><b>${r[1]}</b><span>${r[2]}</span></div><span class="dmeta">Mede: ${r[3]}</span><span class="btn grey sm">Acompanhar</span><span class="lk mu2">Agora não</span></div>`).join('')}</div>`;
const decList=(empty)=>mkx('metas','Metas e alertas','Decisões e efeito')+ws(`${crumb(['Metas e alertas','Decisões e efeito'])}<div class="fbar"><div class="chips">${['Todos os pilares','Ativos','Custo','Oficina','Prevenção','Peças e estoque','Parceiros'].map((c,i)=>`<span class="fc ${i===0?'on':''}">${c}</span>`).join('')}</div><div class="fr"><span class="btn">${I('flag','s14')}Marcar decisão</span></div></div>
  ${seen()}${empty?`<div class="isl tall">${FX.empty({icon:'flag',title:'Nenhuma decisão marcada ainda',hint:'Marque um plano novo, um fornecedor trocado ou uma regra nova para saber se funcionou',action:'<span class="btn">Marcar a primeira decisão</span>',canvas:1})}</div>`:`<div class="dlist2">${['freio','lona','recap','rodizio','orc'].map(k=>decIns(k)).join('')}</div>`}`);
const decPop=()=>prevR('ok').replace(/<foreignObject[^]*?ttip[^]*?<\/foreignObject>/,'')+`<div class="pop decpop">${decIns('freio','cmp')}</div>`;
/* the light path: what changed is already known, so only one line or one tap is asked */
const prevNoTip=()=>prevR('ok').replace(/<foreignObject[^]*?ttip[^]*?<\/foreignObject>/,'');
const suggest=(open)=>`<div class="sugg ${open?'on':''}"><span class="mut">Vamos acompanhar</span><span class="sgv">Panes de freio por 100 mil km · Rota Verde · resultado em 60 dias</span><span class="lk sm">Ajustar${I('caret-down',open?'s12 flip':'s12')}</span></div>`;
const lightForm=(err)=>`<div class="fld"><label>O que foi decidido</label><div class="inp ${err?'':''}">Treinamento de freio com os motoristas da Rota Verde</div></div>
  <div class="fld"><label>Desde quando</label><div class="inp ${err?'err':''}">${I('calendar-blank','s14')}${err?'20/12/2026':'Hoje, 13/12/2026'}</div>${err?`<span class="fhelp err">${I('warning','s14')}A data não pode ser depois de hoje</span>`:''}</div>${suggest(0)}`;
const lightDlg=(err)=>DLG('Marcar decisão',lightForm(err),`<span class="btn grey">Cancelar</span><span class="btn ${err?'dis':''}">${I('flag','s14')}Marcar decisão</span>`,460);
const agirPop=()=>`<div class="pop agirpop"><b class="ah">Vamos agir</b><span class="alink">${I('link-simple','s14')}9 panes vieram de preventiva vencida · R$ 41 mil</span><div class="inp foc">Trocar a lona de freio da Rota Verde<i class="caret"></i></div>${suggest(0)}<div class="aft"><span class="btn grey">Cancelar</span><span class="btn">${I('flag','s14')}Acompanhar</span></div></div>`;
const dec=(s)=>{
  if(s==='agir'){ATTHOV=true;const h=prevNoTip().replace('<span class="agir">','<span class="agir on">');ATTHOV=false;return h+agirPop();}
  if(s==='marcar'||s==='erro') return prevNoTip()+lightDlg(s==='erro');
  if(s==='ajustar') return prevNoTip()+decDialog('ok');
  if(s==='pop') return decPop();
  if(s==='efeito') return effPage('ok');
  if(s==='semefeito') return effPage('sem');
  if(s==='cedo') return effPage('cedo');
  if(s==='lista') return decList(0);
  if(s==='listavazia') return decList(1);
  return decPop();
};
/* inside Truck: the plan was just published, the toast offers to follow its effect */
const decT=(s)=>{const done=s==='feito';
  const svc=[['Freio: lona, tambor e regulagem','a cada 25 mil km','era 30 mil',1],['Suspensão e molas','a cada 30 mil km','',0],['Lubrificação do quinto eixo','a cada 10 mil km','',0],['Rodagem: rolamento e cubo','a cada 60 mil km','',0]];
  return `<div class="ws"><div class="isl p planh"><span class="ib">${I('calendar-check')}</span><div class="cht"><h3>Plano de preventiva · rodotrem 9 eixos</h3><span class="sub">Versão 3 · vale para 64 rodotrens das 3 unidades</span></div>${st_('ok','Publicado agora')}</div>
  <div class="isl plist">${svc.map(r=>`<div class="prow"><b>${r[0]}</b><span class="pint">${r[1]}</span><span class="mut">${r[2]?`${I('arrow-down','s12')} ${r[2]}`:''}</span></div>`).join('')}</div></div>
  <div class="pop dtoast">${done?`${I('check-circle','s16')}<div class="tt"><b>Acompanhando as panes de freio dos rodotrens</b><span>O resultado chega no WhatsApp em 60 dias</span></div><span class="lk">Ver no gráfico${I('caret-right','s12')}</span>`:`${I('check-circle','s16')}<div class="tt"><b>Plano do rodotrem publicado</b><span>Acompanhar o efeito nas panes de freio?</span></div><span class="btn sm">Acompanhar</span><span class="btn grey sm">Agora não</span>`}</div>`;};

/* context travels across pillars: the destination opens filtered, the trail tells the investigation path */
const CTX={
  ctx:{path:[['custo','resumo','Custo'],['custo','mudou','Variação do custo']],from:'Variação do custo',chips:['Água Clara','Rodotrem','Dezembro','Própria'],na:null,fb:[['Dezembro',1],['Água Clara',1],['Rodotrem',1]],scope:'propria'},
  na:{path:[['parc','resumo','Parceiros'],['parc','transp','Transportadoras']],from:'Transportadoras',chips:['Água Clara','Dezembro'],na:['Rota Verde','O estoque é só da operação própria'],fb:[['Dezembro',1],['Água Clara',1],['Todos os tipos']],scope:null}};
const ctxCrumb=(k,q,c,sel)=>`<div class="qcr pathcr">${c.path.map(p=>`<span class="cb" data-goto="${p[1]==='resumo'?p[0]:`q-${p[0]}-${p[1]}`}" title="Voltar com os mesmos filtros">${p[2]}</span>${I('caret-right','s12')}`).join('')}${sel?`<span class="cb" title="Voltar com os mesmos filtros">${PAGE(k,q)}</span>${I('caret-right','s12')}<span class="qcur"><b>${sel}</b></span>`:`<span class="qcur"><b>${PAGE(k,q)}</b>${I('caret-down','s12')}</span>`}<span class="pillar-tag">${PIL(k).n}</span></div>`;
const ctxBar=(c,sel)=>`<div class="ctxbar"><span class="cfrom">${I('arrow-u-up-left','s14')}Vindo de <b>${c.from}</b></span>${c.chips.map(x=>`<span class="cchip">${x}${I('x','s12')}</span>`).join('')}${sel?`<span class="cchip sel">${sel}${I('x','s12')}</span>`:''}${c.na?`<span class="cchip na" title="${c.na[1]}">${I('info','s12')}${c.na[0]}: transportadora não se aplica aqui</span>`:''}<span class="lk sm">Ver tudo</span><span class="cright"><span class="lk sm">${I('link-simple','s14')}Copiar link da análise</span></span></div>`;
const withCtx=(k,fn,q,mode)=>{const c=CTX[mode==='na'?'na':'ctx'];let h=fn(q);
  const sel=mode==='sel'?'Recapadora Três Lagoas':null;
  h=h.replace(/<div class="qcr">[\s\S]*?<\/span><\/div>/,ctxCrumb(k,q,c,sel)+ctxBar(c,sel));
  h=h.replace(/<div class="fbar"><div class="chips">[\s\S]*?<\/div><div class="fr">/,`<div class="fbar"><div class="chips">${fchips([[c.fb[0][0],2],...c.fb.slice(1)],{scope:/depósitos/.test(h)?false:c.scope||'tudo'}).replace('Todos os depósitos','Água Clara')}</div><div class="fr">`);
  if(mode==='na'){h=h.replace(/<tr>(?:(?!<\/tr>)[\s\S])*?(Ribas do Rio Pardo|Três Lagoas)[\s\S]*?<\/tr>/g,'').replace('3 de 18','1 de 6 em Água Clara');}
  if(mode==='agir') h+=`<div class="pop agirpop ctxagir"><b class="ah">Vamos agir</b><span class="alink">${I('link-simple','s14')}Vindo de Variação do custo · pneus +R$ 180 mil</span><div class="inp foc">Voltar a recapar com a Vipal em Três Lagoas<i class="caret"></i></div><div class="sugg"><span class="mut">Vamos acompanhar</span><span class="sgv">Custo de pneu por km · Água Clara · rodotrem · resultado em 60 dias</span><span class="lk sm">Ajustar${I('caret-down','s12')}</span></div><div class="aft"><span class="btn grey">Cancelar</span><span class="btn">${I('flag','s14')}Acompanhar</span></div></div>`;
  if(mode==='sel') h=h.replace('<div class="ctxbar">','<div class="ctxbar">');
  if(mode==='link') h+=`<div class="pop dtoast">${I('check-circle','s16')}<div class="tt"><b>Link da análise copiado</b><span>Abre com os mesmos filtros e o mesmo caminho, de Custo até Pneus</span></div></div>`;
  return h;};
const withMenu=(k,fn)=>(s)=>{const cm=s&&s.match(/^(\w+)\+(ctx|na|link|agir|sel)$/);if(cm)return withCtx(k,fn,cm[1],cm[2]);if(s&&s.endsWith('+m')){const q=s.slice(0,-2);return fn(q)+qmenu(k,q);}return fn(s);};

/* ---------- reports: fixed formats, any hub page saved with its filters, scheduled e-mail, every sent edition kept as it was ---------- */
const RPT=[
  ['Para a diretoria',[
    {n:'Pacote da diretoria',w:'O mês da operação em 4 páginas',to:'Diretoria · 5 pessoas',f:'Todo dia 1º',fmt:'PDF',last:'01/12 às 07:00'}]],
  ['Controladoria',[
    {n:'Conciliação com o SAP',w:'Centros de custo que não fecham e o motivo',to:'Controladoria · 3 pessoas',f:'Todo dia 1º',fmt:'PDF e Excel',last:'01/12 às 07:00',go:1},
    {n:'Fechamento do mês',w:'Custo de manutenção travado no corte',to:'Controladoria · 3 pessoas',f:'Todo dia 1º',fmt:'Excel',last:'01/12 às 07:00'}]],
  ['Parceiros',[
    {n:'Medição da Rota Verde',w:'Disponibilidade contra o contrato',to:'Rota Verde · 2 pessoas',f:'Todo dia 1º',fmt:'PDF',last:'01/12 às 07:00',lock:'A Rota Verde recebe sem os valores de custo'},
    {n:'Valor cobrado contra feito',w:'Horas cobradas contra o padrão, por oficina',to:'Suprimentos · 2 pessoas',f:'Toda segunda',fmt:'Excel',last:'08/12 às 07:00',bounce:1}]],
  ['Unidades',[
    {n:'Custo do mês, Três Lagoas',w:'Custo de manutenção por km da unidade',to:'Unidade Três Lagoas · 2 pessoas',f:'Todo dia 1º',fmt:'PDF',last:'01/12 às 07:00',lock:'Uma pessoa recebe sem os valores de custo',go2:1},
    {n:'Custo do mês, Água Clara',w:'Custo de manutenção por km da unidade',to:'Unidade Água Clara · 2 pessoas',f:'Todo dia 1º',fmt:'PDF',last:'01/12 às 07:00'},
    {n:'Custo do mês, Ribas do Rio Pardo',w:'Custo de manutenção por km da unidade',to:'Unidade Ribas · 1 pessoa',f:'Todo dia 1º',fmt:'PDF',last:'01/12 às 07:00'}]]];
const rptRow=r=>`<div class="rrow" ${r.go?'data-goto="rpt-detalhe"':r.go2?'data-goto="rpt-semcusto"':''}><div class="rn"><b title="${r.n}">${r.n}</b><span title="${r.w}">${r.w}</span></div><span class="rto">${I(r.lock?'lock-simple':'users','s14')}<span title="${r.lock||r.to}">${r.to}</span></span><span class="rf">${I('calendar-blank','s14')}${r.f}</span><span class="rfmt mut">${r.fmt}</span><span class="rlast">${r.bounce?st_('w','1 e-mail voltou'):st_('ok',r.last)}</span>${lk('Abrir')}</div>`;
const rptCatalog=()=>ws(`<div class="rhead"><div class="nt p">${I('info')}<span>Qualquer página do hub vira relatório, pelo botão <b>Salvar como relatório</b></span></div></div>${RPT.map(([g,rs])=>`<div class="isl p rgrp"><div class="ch"><div class="cht"><h3>${g}</h3></div></div><div class="rlist"><div class="rrow rh"><span>Relatório</span><span>Quem recebe</span><span>Quando</span><span>Formato</span><span>Último envio</span><span></span></div>${rs.map(rptRow).join('')}</div></div>`).join('')}`);
const RPAGE=(n,o={})=>`<div class="a4"><div class="a4h"><span class="a4o">SZ</span><div><b>Suzano</b><span>${o.unit||'Operação própria'}</span></div><span class="a4d">${o.per||'Novembro de 2026'}<br><span>01/11/2026 a 30/11/2026</span></span></div><h4>${n}</h4>${o.body}<div class="a4f"><span>Gerado em 01/12/2026 às 07:00 · Facter Truck</span><span>Página 1 de ${o.pages||3}</span></div></div>`;
const SAPBODY=`<div class="a4k">${[['Fecha com o SAP','96,1%'],['Diferença','R$ 41.000'],['Centros que não fecham','3 de 14']].map(k=>`<div><span>${k[0]}</span><b>${k[1]}</b></div>`).join('')}</div><table class="a4t"><thead><tr><th>Centro de custo</th><th class="r">No hub</th><th class="r">No SAP</th><th class="r">Diferença</th><th>Motivo</th></tr></thead><tbody>${[['4110 · Manutenção Três Lagoas','412.400','412.400','0',''],['4120 · Manutenção Ribas do Rio Pardo','238.900','262.300','23.400','2 notas no SAP sem OS'],['4130 · Manutenção Água Clara','191.200','202.800','11.600','OS 1031 depois do corte'],['4140 · Pneus e recapagem','96.700','102.700','6.000','Pneu baixado sem OS'],['4150 · Socorro e serviços de fora','31.100','31.100','0','']].map(r=>`<tr><td>${r[0]}</td><td class="r">${r[1]}</td><td class="r">${r[2]}</td><td class="r">${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</tbody></table><div class="a4c"><span>Fecha com o SAP, mês a mês</span><div class="a4bars">${[98.8,99.1,99.4,99.6,99.2,96.1].map((v,i)=>`<i style="height:${(v-94)*12}px"><b>${String(v).replace('.',',')}%</b><em>${['Jun','Jul','Ago','Set','Out','Nov'][i]}</em></i>`).join('')}</div></div><p class="a4n">Valores em reais, do custo próprio fechado em 30/11/2026</p>`;
const UNITBODY=(masked)=>`<div class="a4k">${[['Custo de manutenção','R$ 412.400',1],['Custo por km','R$ 2,94',1],['Disponibilidade','92,6%'],['OS liberadas','318']].map(k=>`<div><span>${k[0]}</span>${masked&&k[2]?`<b class="a4x">Fora desta cópia</b>`:`<b>${k[1]}</b>`}</div>`).join('')}</div><table class="a4t"><thead><tr><th>Tipo de veículo</th><th class="r">Ativos</th><th class="r">Disponibilidade</th>${masked?'':'<th class="r">Custo por km</th>'}</tr></thead><tbody>${[['Rodotrem','64','91,8%','R$ 3,02'],['Bitrem','38','93,4%','R$ 2,81'],['Cavalo','102','92,9%','R$ 2,96']].map(r=>`<tr><td>${r[0]}</td><td class="r">${r[1]}</td><td class="r">${r[2]}</td>${masked?'':`<td class="r">${r[3]}</td>`}</tr>`).join('')}</tbody></table>`;
const EDS=[['Novembro de 2026','01/12/2026 às 07:00','3 pessoas'],['Outubro de 2026','01/11/2026 às 07:00','3 pessoas'],['Setembro de 2026','01/10/2026 às 07:00','3 pessoas'],['Agosto de 2026','01/09/2026 às 07:00','2 pessoas']];
const rptDetail=(s)=>{const unit=s==='semcusto'||s==='copia',masked=s==='copia';
  const name=unit?'Custo do mês, Três Lagoas':'Conciliação com o SAP';
  const who=unit?[['Ana Ribeiro','gerente da unidade'],['Paulo Souza','supervisor da oficina',1]]:[['Carla Mendes','controladoria'],['Roberto Lima','controladoria'],['Júlia Prado','controladoria']];
  const prev=RPAGE(name,unit?{unit:'Unidade Três Lagoas',body:UNITBODY(masked),pages:2}:{body:SAPBODY});
  const side=`<div class="isl p rside"><div class="racts"><span class="btn">${I('paper-plane-tilt','s14')}Enviar agora</span><span class="btn grey">${I('download-simple','s14')}Baixar PDF</span></div>
    <div class="rkv"><span>Quem recebe</span><div class="rwho">${who.map(w=>`<span class="rp ${w[2]?'nc':''}" title="${w[2]?'Sem a permissão Ver custos':w[1]}">${w[2]?I('lock-simple','s12'):''}${w[0]}<em>${w[1]}</em></span>`).join('')}</div></div>
    ${unit?`<div class="nt w">${I('lock-simple')}<span>A cópia de Paulo Souza sai sem os valores de custo</span></div>`:''}
    <div class="rkv"><span>Quando</span><b>Todo dia 1º, às 7h</b></div>
    <div class="rkv"><span>Formato</span><b>${unit?'PDF':'PDF e Excel'}</b></div>
    <div class="rkv"><span>Filtros</span><b>${unit?'Mês fechado · Três Lagoas · Própria':'Mês fechado · Todos os centros de custo'}</b></div>
    <div class="rkv"><span>Vem da página</span><span class="lk">${unit?'Custo › Resumo':'Custo › Conciliação com o SAP'}${I('caret-right','s12')}</span></div></div>
    <div class="isl p rside"><div class="ch"><div class="cht"><h3>Edições enviadas</h3><span class="sub">Cada edição fica como foi enviada</span></div></div>${EDS.map((e,i)=>`<div class="ered ${i===0?'on':''}">${I('file-arrow-down','s16')}<div class="tx"><b>${e[0]}</b><span>${e[1]} · ${e[2]}</span></div><span class="lk sm">${I('download-simple','s14')}Baixar</span></div>`).join('')}${more('4 de 9 edições')}</div>`;
  const tog=unit?`<div class="seg2 sm rtog"><span class="${masked?'':'on'}">Cópia completa</span><span class="${masked?'on':''}">${I('lock-simple','s12')}Cópia de Paulo Souza</span></div>`:'';
  let h=ws(`${crumb(['Relatórios',name])}<div class="rdet"><div class="rprev"><div class="rpt">${tog}<span class="mut" title="Edição de novembro, como sai no PDF">Edição de novembro, como sai no PDF</span></div>${prev}</div><div class="rcol">${side}</div></div>`);
  if(s==='enviado') h+=`<div class="pop dtoast">${I('check-circle','s16')}<div class="tt"><b>Conciliação de novembro enviada</b><span>Para Carla Mendes, Roberto Lima e Júlia Prado</span></div></div>`;
  return h;};
const saveDlg=(empty)=>DLG('Salvar como relatório',`<div class="fld"><label>Nome</label><div class="inp ${empty?'empty foc':''}">${empty?'<i class="caret"></i>Ex.: Conciliação para a controladoria':'Conciliação com o SAP'}</div></div>
  <div class="rkeep">${I('link-simple','s14')}<span>Leva junto</span>${['Custo › Conciliação com o SAP','Mês fechado','Todos os centros de custo'].map(c=>`<span class="cchip">${c}</span>`).join('')}</div>
  <div class="fld"><label>Quem recebe</label><div class="inp chipsin">${empty?'<span class="mut">Pessoa da empresa ou e-mail</span>':['Carla Mendes','Roberto Lima','Júlia Prado'].map(p=>`<span class="fc on">${p}${I('x','s12')}</span>`).join('')}</div></div>
  <div class="g2"><div class="fld"><label>De quanto em quanto tempo</label><div class="seg2"><span class="on">Todo dia 1º</span><span>Toda segunda</span></div></div><div class="fld"><label>Formato</label><div class="seg2"><span class="${empty?'on':'on'}">PDF</span><span class="${empty?'':'on'}">Excel</span></div></div></div>
  <div class="nt p">${I('calendar-blank')}<span>Cada envio traz o mês que fechou</span></div>`,`<span class="btn grey">Cancelar</span><span class="btn ${empty?'dis':''}">Salvar relatório</span>`,560);
const saveBase=()=>cst('sap').replace('<div class="fr">',`<div class="fr"><span class="fc ghost svr">${I('clipboard-text','s14')}Salvar como relatório</span>`);
const rel=(s)=>{s=s||'catalogo';
  const m=mkx('rel','Analytics','Relatórios');
  if(s==='salvar'||s==='salvarvazio') return saveBase()+saveDlg(s==='salvarvazio');
  if(s==='salvo') return saveBase()+`<div class="pop dtoast">${I('check-circle','s16')}<div class="tt"><b>Relatório salvo</b><span>Chega todo dia 1º às 7h para 3 pessoas</span></div><span class="lk">Ver em Relatórios${I('caret-right','s12')}</span></div>`;
  if(s==='detalhe'||s==='semcusto'||s==='copia'||s==='enviado') return mkx('rel','Relatórios',s==='detalhe'||s==='enviado'?'Conciliação com o SAP':'Custo do mês, Três Lagoas')+rptDetail(s);
  if(s==='vazio') return m+ws(`<div class="isl tall">${FX.empty({icon:'clipboard-text',title:'Nenhum relatório ainda',hint:'Abra uma página do hub e use Salvar como relatório',action:`<div class="rstepw"><div class="rsteps">${[['1','Abra a página com os filtros certos'],['2','Use Salvar como relatório'],['3','Escolha quem recebe e quando']].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div><span class="btn">Ir para o Custo</span></div>`,canvas:1})}</div>`);
  if(s==='loading') return m+ws(`<div class="isl p">${sk(220,18)}${[0,1,2,3].map(()=>`<div style="display:flex;gap:24px;margin-top:16px">${sk('30%',16)}${sk('18%',16)}${sk('12%',16)}${sk('12%',16)}</div>`).join('')}</div><div class="isl p">${sk(180,18)}${[0,1].map(()=>`<div style="display:flex;gap:24px;margin-top:16px">${sk('30%',16)}${sk('18%',16)}${sk('12%',16)}${sk('12%',16)}</div>`).join('')}</div>`);
  if(s==='erro') return m+ws(`<div class="isl tall">${FX.empty({icon:'cloud-x',title:'Não deu para carregar os relatórios agora',hint:'Os envios agendados continuam saindo',action:'<span class="btn">Tentar de novo</span>',canvas:1})}</div>`);
  if(s==='perm') return m+ws(`<div class="isl tall">${FX.empty({icon:'lock-simple',title:'Relatórios de custo pedem a permissão Ver custos',hint:'Peça a quem administra a empresa',canvas:1})}</div>`);
  return m+rptCatalog();};
const relC=(s)=>{const m=mkx('rel','Analytics','Relatórios');
  if(s==='detalhe') return mkx('rel','Relatórios','Conciliação com o SAP')+`<div class="ph"><div class="isl p pa4">${RPAGE('Conciliação com o SAP',{body:SAPBODY})}</div><div class="pacts"><span class="btn">${I('download-simple','s14')}Baixar PDF</span><span class="btn grey">${I('paper-plane-tilt','s14')}Enviar agora</span></div><div class="isl p"><b class="ph3">Edições enviadas</b>${EDS.slice(0,3).map(e=>`<div class="ered">${I('file-arrow-down','s16')}<div class="tx"><b>${e[0]}</b><span>${e[1]}</span></div>${I('download-simple','s16')}</div>`).join('')}</div></div>`;
  return m+`<div class="ph">${RPT.map(([g,rs])=>`<div class="isl p"><b class="ph3">${g}</b>${rs.map(r=>`<div class="prr" ${r.go?'data-goto="rpt-cel"':''}><div class="tx"><b>${r.n}</b><span>${r.f} · ${r.to}</span></div>${r.bounce?st_('w','voltou'):I('caret-right','s14')}</div>`).join('')}</div>`).join('')}</div>`;};


/* ---------- Resumo: two directions for the Custo summary ---------- */
const STC={novo:['nv','',''],acao:['ea','flag','Em ação'],voltou:['vt','arrows-clockwise','Voltou']};
const stc=k=>{const s=STC[k];if(!s[1])return '';return `<span class="stc ${s[0]}">${I(s[1],'s14')}${s[2]}</span>`;};
const kindTag=k=>k==='ja'?`<span class="ktg">${I('currency-circle-dollar','s12')}Já está custando</span>`:`<span class="ktg fut">${I('clock','s12')}Vai custar</span>`;
const estm=`<span class="estm" title="Calculado pela média das últimas 8 semanas">estimativa</span>`;
const AGIR=[
  {v:'R$ 156 mil',est:0,k:'ja',h:'Lona de freio falta em Água Clara e para os rodotrens',since:'há 6 semanas',st:'novo',sd:'Ninguém pegou ainda',a:'Ajustar o mínimo'},
  {v:'R$ 24 mil',est:1,k:'ja',h:'Freio da Rota Verde custa 23% mais que rodotrens iguais',since:'há 3 meses',st:'acao',sd:'Pedido por Carla Mendes em 02/12',eff:'Ver o efeito',a:'Ver as OS de freio'},
  {v:'R$ 14 mil',est:1,k:'ja',h:'Pneu da Recauchutadora Ribas volta antes de 30 mil km',since:'há 5 semanas',st:'voltou',sd:'Resolvido em 10/10, voltou em novembro',a:'Ver os pneus'},
  {v:'R$ 9 mil',est:1,k:'fut',h:'Lona da Fras-le subiu 11% em 6 meses',since:'há 2 semanas',st:'novo',sd:'Ninguém pegou ainda',a:'Ver as notas'},
  {v:'R$ 6 mil',est:1,k:'fut',h:'11 pneus abaixo de 4 mm sem troca marcada',since:'há 1 semana',st:'acao',sd:'Trocas marcadas por Paulo Souza em 12/12',a:'Ver os pneus'}];
const agirRow=r=>`<div class="agr"><div class="agv"><b>${r.v}</b>${r.est?`<span>${estm}</span>`:''}</div><div class="agm"><b title="${r.h}">${r.h}</b><span class="agt">${kindTag(r.k)}<span class="mut">${r.since}</span></span></div><div class="ags">${stc(r.st)}<span class="agd"><span class="mut" title="${r.sd}">${r.sd}</span>${r.eff?lk(r.eff):''}</span></div><div class="aga">${lk(r.a)}</div></div>`;
const confLine=`<div class="confl">${I('scales','s16')}<span class="okl">Conferir</span><span>3 centros de custo não fecham com o SAP</span>${lk('Ver na Qualidade do dado')}</div>`;
const okLine=`<div class="okstrip">${I('check-circle','s16')}<span class="okl">Dentro da meta</span><span class="oki"><b>Garantia perdida</b> R$ 18,4 mil, limite R$ 25 mil${I('caret-right','s12')}</span><span class="dot">·</span><span class="oki"><b>Serviços de fora</b> 2% acima do padrão${I('caret-right','s12')}</span></div>`;
/* metric card: name, number, judgment in tone, one muted comparison, 12-month trend with goal, bullet */
const sparkG=(v,goal,o={})=>{const W=o.w||160,H=o.h||40,all=[...v,goal],mn=Math.min(...all),mx=Math.max(...all),r=mx-mn||1,y=z=>(H-4-(z-mn)/r*(H-8)).toFixed(1),x=i=>(i/(v.length-1)*(W-6)+3).toFixed(1);return `<svg class="spg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><line x1="0" x2="${W}" y1="${y(goal)}" y2="${y(goal)}" class="spgl"/><path d="${v.map((z,i)=>`${i?'L':'M'}${x(i)} ${y(z)}`).join(' ')}"/><circle cx="${x(v.length-1)}" cy="${y(v[v.length-1])}" r="3"/></svg>`;};
const bul=b=>{const p=z=>((z-b.min)/(b.max-b.min)*100).toFixed(1);return `<div class="bul" title="Faixa boa em cinza, o traço é a meta, o ponto é hoje"><i class="bb" style="left:${p(b.good[0])}%;width:${(p(b.good[1])-p(b.good[0])).toFixed(1)}%"></i>${b.goal!=null?`<em style="left:${p(b.goal)}%"></em>`:''}<i class="bc" style="left:${p(b.cur)}%"></i></div>`;};
const mtip=o=>`<div class="cmptip mct"><b>${o.def}</b>${o.alt.map(a=>`<span>${a[0]}<em>${a[1]}</em></span>`).join('')}</div>`;
const TRI={up:'trend-up',down:'trend-down'};
const trp=(t)=>{const m=t[1].match(/^(.*?)\s*(vs .*)$/)||['',t[1],''];return `<span class="trd ${t[3]||'m'}">${t[0]==='eq'?'<span class="treq">=</span>':I(TRI[t[0]],'s14')}${m[1]?`<b>${m[1]}</b>`:''}<span class="trv">${m[2]}</span><span class="trtip">${t[2]}</span></span>`;};
const mcard=(o,hero,hov)=>hero&&o.side?mcard0(o,hero,hov).replace(/^<div class="mc ([^"]*)"([^>]*)>/,'<div class="mc $1 hside"$2><div class="hcl">').replace(/<\/div>$/,`</div><div class="hcr">${o.side.map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div></div>`):mcard0(o,hero,hov);
const mcard0=(o,hero,hov)=>`<div class="mc ${hero?'hero':''} ${hov?'hov':''}">${o.lock?`<span class="mcn">${o.n}</span><div class="mcl">${I('lock-simple','s16')}<span>Valor só com a permissão Ver custos</span></div>`:o.sk?`<span class="mcn">${o.n}</span>${sk('60%',hero?44:28)}${sk('80%',12)}`:`<span class="mcn">${o.n}${o.def&&!hov?`<span class="mdef">${o.def}</span>`:''}</span><div class="mcv"><span class="mvn"><b>${o.v}</b>${o.u?`<span class="u">${o.u}</span>`:''}</span>${o.est?estm:''}${o.tr?trp(o.tr):''}</div>${o.j?`<span class="mcj ${o.j[0]}">${st_(o.j[0],o.j[1])}</span>`:''}${o.s?`<span class="mcs">${o.s}</span>`:''}${o.lag?`<span class="mcs">${I('clock','s12')}${o.lag}</span>`:''}${hero&&o.sp?`<div class="mcg">${sparkG(o.sp,o.goal,{w:hero?260:120,h:hero?56:32})}<span class="mcs">Últimos 12 meses, a linha é a meta</span></div>`:''}${o.b?bul(o.b):''}${o.lk?`<span class="mclk" data-nav="${o.lk[1]}">${o.lk[0]}${I('arrow-right','s12')}</span>`:''}`}${hov?mtip(o):''}</div>`;
const KM={n:'Custo de manutenção por km',v:'R$ 3,12',tr:['up','1% vs 2025','1 a 13 de dezembro de 2025: R$ 3,09','d'],j:['d','4% acima da meta'],def:'Só manutenção, dividida pelos km rodados',alt:[['1 a 13 de dezembro de 2025','R$ 3,09'],['1 a 13 de novembro','R$ 3,05'],['Faixa normal de 12 meses','R$ 2,80 a 3,10']]};
const MROW=[{n:'Por tonelada levada',v:'R$ 2,41',tr:['up','2% vs 2025','1 a 13 de dezembro de 2025: R$ 2,36','d'],j:['m','Dentro do normal dos últimos 12 meses'],def:'Custo de manutenção dividido pelas toneladas do SAP',alt:[]},
  {n:'Mão de obra por km',v:'R$ 0,62',tr:['eq','vs 2025','1 a 13 de dezembro de 2025: R$ 0,62','m'],j:['ok','<span>Abaixo da meta de <b>R$ 0,65</b></span>'],def:'Horas da equipe e cobradas pelos parceiros, por km',alt:[]},
  {n:'Custo no ano, contra o orçamento',v:'R$ 49,1',u:'mi',tr:['up','3% vs 2025','1º de janeiro a 13 de dezembro: R$ 49,1 mi contra R$ 47,7 mi em 2025','d'],j:['d','<span><b>2%</b> acima do orçamento de R$ 48,2 mi</span>'],def:'Janeiro até hoje, contra o orçamento do mesmo período',alt:[]}];
const heroA=(hov)=>`<div class="mhero">${mcard(KM,1,hov)}<div class="mproj"><span class="mcn">Previsão do custo de dezembro</span><b>R$ 4,48 a 4,76 mi</b><span class="mcs">Pela média dos últimos 30 dias</span><p class="has">A espera de peça é o que mais pesa no mês</p></div></div><div class="mrow2">${MROW.map(m=>mcard(m)).join('')}</div>`;
const resK=()=>mk('custo','resumo')+ws(`<div class="mstates">${[['Padrão',{n:'Custo da espera, este mês',v:'R$ 312',u:'mil',j:['d','R$ 62 mil acima de dezembro de 2025'],s:'312 horas paradas esperando',b:{min:0,max:400,good:[0,250],goal:250,cur:312},def:'Horas paradas esperando, vezes a hora parada'}],['Estimado',{n:'Garantia perdida, este mês',v:'R$ 18,4',u:'mil',est:1,j:['ok','Abaixo do limite de R$ 25 mil'],s:'4 itens a menos que novembro',def:''}],['Mês em andamento',{n:'Custo do mês, dezembro',v:'R$ 4,48 a 4,76',u:'mi',j:['d','Acima do orçamento de R$ 4,36 mi'],s:'Até hoje, R$ 2,04 mi',def:''}],['Dado atrasado',{n:'Custo por tonelada, este mês',v:'R$ 2,41',j:['m','Dentro da faixa de 12 meses'],lag:'Até ontem, o SAP manda às 6h',def:''}],['Sem permissão',{n:'Custo da espera, este mês',lock:1}],['Carregando',{n:'Custo da espera, este mês',sk:1}]].map(s=>`<div class="mst"><span class="mstl">${s[0]}</span>${mcard(s[1])}</div>`).join('')}</div>`);
const listA=()=>`<div class="isl p agl"><div class="ath"><h3>Onde agir</h3><span class="sub">Do que mais custa</span></div><div class="agr agh"><span>Por mês</span><span>O que acontece</span><span>Situação</span><span></span></div>${AGIR.map(agirRow).join('')}</div>${confLine}${okLine}`;
const QC2=(skip)=>{const P=PIL('custo'),o=P.qs;P.qs=o.filter(q=>!skip.includes(q[0])).map(q=>q[0]==='espera'?[q[0],q[1],'R$ 312 mil de hora parada esperando peça no mês',q[3]]:q);const h=qcards('custo',HOVQ==='custo');P.qs=o;return h;};
const PERG=[['Período',[['Este mês','1 a 13 de dezembro',1],['Mês passado','1 a 30 de novembro'],['Últimos 30 dias','14/11 a 13/12'],['Este ano','1º de janeiro a 13 de dezembro'],['Últimos 12 meses','14/12/2025 a 13/12/2026'],['Escolher datas','']]]];
const perBody=()=>PERG.map(g=>`<div class="pgrp"><span class="eb">${g[0]}</span>${g[1].map(r=>`<div class="prow ${r[2]?'on':''}"><span class="rad"></span><span>${r[0]}</span><span class="mut">${r[1]}</span></div>`).join('')}</div>`).join('');
const SP=`<span class="isp">${I('sparkle','s14')}</span>`;
/* size 1, point: one line under the number or a pill on the chart; never expands, a click drills to the page that explains */
const prov=(p)=>`<div class="prov"><b>${p.per}</b><span class="mut">${p.low?`<em class="low">${I('warning','s12')}Só ${p.n} até agora</em>`:p.n}</span>${p.low?`<span class="mut">O número pode mudar com mais ${p.more}</span>`:''}${lk(p.lk)}</div>`;
const PV={pp:{per:'1 a 13 de dezembro, contra novembro',n:'212 OS e 64 pneus',lk:'Ver as OS'},pn:{per:'Novembro de 2026',n:'380 trocas de pneu',lk:'Ver as trocas'},fl:{per:'Julho a dezembro',n:'9 notas da Fras-le',low:1,more:'notas',lk:'Ver as notas'}};
const ptl=(t,o={})=>`<span class="iln ${o.hov?'hov':''}">${SP}<span>${t}</span>${I('caret-right','s12')}${o.hov?prov(o.pv||PV.pp):''}</span>`;

/* size 2, screen summary: one SuggestionCard tone="insight" at the top, closed by default, up to 3 points that link to where they live */
const sgc=(o)=>`<div class="sgc ${o.open?'open':''} ${o.cls||''}"><div class="sgh ${o.hov?'hov':''}"><span class="sgi">${I('sparkle','s16')}</span><div class="sgt"><b class="tt" title="${o.t.replace(/<[^>]+>/g,'')}">${o.t}</b><span>${o.s}</span></div>${I('caret-right','s14')}</div>${o.open?sgBody(o):''}</div>`;
/* a contribution to a gap has a direction: what pulls the indicator the wrong way is danger, what helps is success (a + in money is a cost) */
const ixTone=p=>p.tone||((/R\$/.test(p.v)?/^\s*\+/.test(p.v):!/^\s*\+/.test(p.v))?'d':'s');
const ixRow=(o,p,i)=>`<div class="ixrow ${o.hl===i?'hov':''}">${o.kind==='os'?`<span class="sev ${p.sev}"></span>`:`<span class="ixbar ${ixTone(p)}"><i style="width:${p.w}%"></i></span>`}<span class="ixn">${p.n}</span><b class="ixv">${p.v}</b><span class="ixr" title="${p.r}">${p.r}</span></div>`;
const sgBody=(o)=>`<div class="sgb ${o.kind==='os'?'ixos':''}">${o.sub?`<span class="ixsub">${o.sub}</span>`:''}<div class="ixpts">${o.pts.map((p,i)=>ixRow(o,p,i)).join('')}${o.rest?`<div class="ixrow rest"><span class="ixbar"></span><span class="ixn">${o.rest[0]}</span><b class="ixv">${o.rest[1]}</b><span class="ixr"></span></div>`:''}</div>${o.all?`<div class="ixft"><${o.href?`a href="${o.href}" target="_blank" rel="noopener"`:'span'} class="ixfl">${o.all}${I('caret-right','s12')}</${o.href?'a':'span'}></div>`:''}</div>`;
const RS={t:'O que explica os <b>4%</b> acima da meta: pneus e peças, quase tudo',s:'212 OS',sub:'O que deixa dezembro R$ 170 mil acima da meta',pts:[{n:'Pneus',v:'+ R$ 80 mil',r:'64 pneus a mais na chuva',w:100},{n:'Peças',v:'+ R$ 70 mil',r:'Compra emergencial de lona de freio',w:88},{n:'Socorro',v:'+ R$ 50 mil',r:'Chamados da Rota Verde dobraram',w:63}],rest:['Outros','− R$ 30 mil'],all:'Ver a variação do custo',href:'../analytics-hub/index.html?frame=q-custo-mudou'};
const rsCard=(open,o={})=>`<div class="rsw">${sgc({...RS,open,...o})}</div>`;

/* chart pointers: soft pills on the series */
const annFO=(x,y,w,t,cls='')=>`<foreignObject class="annfo" x="${/\bend\b/.test(cls)?x-26:x}" y="${y}" width="${w+26}" height="28"><div class="ann ${cls.replace(/\bend\b/,'')}" title="${t.replace(/<[^>]+>/g,'')}"><span>${t}</span></div></foreignObject>`;
/* an insight marker: closed by default, only the sparkle at the top of the stem; hover or focus opens the pill beside it,
   tap toggles it on the phone. The pill is placed when it opens, on the side that keeps it inside the chart */
const ANN_KEY=t=>'fx-ann:'+t.replace(/<[^>]+>/g,'');
let ANN_FORCE=null;
const annOpen=v=>/\b(open|peek)\b/.test(v||'');
const SPARK_D='M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z';
/* the chip is plain SVG (no foreignObject, no icon font), so it draws the same in every browser and with any stylesheet;
   the pill is an HTML overlay placed next to it when it opens */
const annMark=(t,stem,fo,cx,cy,force)=>{const st=annOpen(force)||annOpen(ANN_FORCE)?'open':'',txt=t.replace(/<[^>]+>/g,'');
  return `<g class="annm ${st}" data-ann="${ANN_KEY(t).replace(/"/g,'&quot;')}" data-t="${t.replace(/"/g,'&quot;')}">${stem}<g class="annk" transform="translate(${cx-14} ${cy-14})" role="button" tabindex="0" aria-label="${txt.replace(/"/g,'&quot;')}" aria-expanded="${st?'true':'false'}"><circle class="annchipc" cx="14" cy="14" r="13.5" fill="#f4eefe" stroke="#d9cdf6"/><path class="annchipi" fill="#8251d6" transform="translate(7 7) scale(.0547)" d="${SPARK_D}"/><title>${txt}</title></g></g>`;};
const ANN_GAP=6;
const annPop=g=>{const svg=g.ownerSVGElement,host=svg&&svg.parentElement;if(!host)return null;
  let pop=host.querySelector(':scope>.annpop[data-for="'+g.dataset.ann.replace(/"/g,'\\"')+'"]');
  if(!pop){pop=document.createElement('div');pop.className='ann annpop';pop.dataset.for=g.dataset.ann;pop.setAttribute('role','tooltip');pop.innerHTML=`<span>${g.dataset.t}</span>`;pop.title=pop.textContent;
    if(getComputedStyle(host).position==='static')host.style.position='relative';host.appendChild(pop);}
  return pop;};
const annPlace=g=>{const pop=annPop(g);if(!pop)return;const host=pop.parentElement,chip=g.querySelector('.annk'),card=host.closest('.isl,.phc')||host;
  const hr=host.getBoundingClientRect(),cr=chip.getBoundingClientRect(),kr=card.getBoundingClientRect(),pad=12;
  pop.style.maxWidth='none';pop.style.left='0px';pop.style.top='0px';pop.classList.add('on');const pw=Math.ceil(pop.scrollWidth)+2,ph=pop.offsetHeight;
  const minX=kr.left+pad,maxX=kr.right-pad,left=cr.left-ANN_GAP-minX,right=maxX-(cr.right+ANN_GAP),onLeft=pw<=left||(pw>right&&left>=right),w=Math.max(40,Math.min(pw,onLeft?left:right));
  const x=onLeft?cr.left-ANN_GAP-w:cr.right+ANN_GAP;pop.style.maxWidth=w+'px';pop.style.left=(x-hr.left)+'px';pop.style.top=(cr.top+cr.height/2-ph/2-hr.top)+'px';pop.classList.toggle('flip',!onLeft);};
const annHide=g=>{const pop=annPop(g);if(pop&&!g.classList.contains('open'))pop.classList.remove('on');g.querySelector('.annk')?.setAttribute('aria-expanded',g.classList.contains('open')?'true':'false');};
const annChart=(o={})=>{const W=o.w||1120,H=o.h||260,pl=linePl({w:W,ticks:o.ticks||[2.6,2.8,3.0,3.2],fy:o.fy||(t=>'R$ '+t.toFixed(2).replace('.',','))}),pb=26,pt=12,min=o.min??2.6,max=o.max??3.4,A=o.s26||C26;
  const x=i=>pl+(W-pl-prOf({w:W,endFmt:o.endFmt,series:[{v:A},{v:o.s25||C25}],ref:o.noRef?null:o.ref??3,refLabel:o.refLabel||'Meta R$ 3,00',refAt:o.refAt,refPos:o.refPos}))*i/11,y=v=>pt+(H-pt-pb)*(1-(v-min)/(max-min));
  const avoid=[];(o.pins||[]).forEach(p=>{const px=x(p.at),py=y(A[p.at]),lx=p.lx??px-p.w-16,ly=p.ly??pt+30;const pw=Math.min(p.w,labelW(p.t,6.8)+36);avoid.push({r:[lx+p.w-pw,ly+2,lx+p.w,ly+26]},[[px,py-6],[lx+p.w,ly+14]]);});
  (o.spans||[]).forEach(s=>{const x0=x(s.a),x1=x(s.b),yy=y(o.spanY??2.7),lx=s.lx??x1-s.w,sw=Math.min(s.w,labelW(s.t,6.8)+36);avoid.push({r:[lx+s.w-sw,yy-32,lx+s.w,yy-8]});if(!s.nb)avoid.push({r:[x0,yy-5,x1,yy]});});
  const svg=lineM(o.cats||M12,null,{lower:o.lower??(o.ref==null),avoid,endFmt:o.endFmt,w:W,h:H,min,max,ticks:o.ticks||[2.6,2.8,3.0,3.2],fy:o.fy||(t=>'R$ '+t.toFixed(2).replace('.',',')),series:[{v:A,c:'ac'},{v:o.s25||C25,c:o.endFmt?'n2 prev':'n2'}],ref:o.noRef?null:o.ref??3,refLabel:o.refLabel||'Meta R$ 3,00',refPos:o.refPos,refAt:o.refAt,refDy:o.refDy,bands:o.bands===false?[]:RAIN,every:o.every,brush:o.brush});
  let a='';
  (o.pins||[]).forEach(p=>{const px=x(p.at),py=y(A[p.at]),lx=p.lx??px-p.w-16,ly=p.ly??pt+30;
    a+=annMark(p.t,`<line class="annl" pathLength="1" x1="${px}" y1="${py-6}" x2="${lx+p.w}" y2="${ly+14}"/><circle class="annp" cx="${px}" cy="${py}" r="5"/>`,annFO(lx,ly,p.w,p.t,'end'+(p.hl?' hl':'')),lx+p.w,ly+14,o.annSt);});
  (o.spans||[]).forEach(s=>{const x0=x(s.a),x1=x(s.b),yy=y(o.spanY??2.7);
    a+=annMark(s.t,s.nb?'':`<path class="anns" d="M${x0} ${yy-5}V${yy}H${x1}V${yy-5}"/>`,annFO(s.lx??x1-s.w,yy-34,s.w,s.t,'end'),(s.lx??x1-s.w)+s.w-14,yy-20,o.annSt);});
  return svg.replace('</svg>',a+'</svg>');};
const annLgd=`<div class="lgd"><span><i class="ac"></i>2026</span><span><i class="n2"></i>2025</span><span class="lgi">${SP}O que explica a variação</span></div>`;
const chartI=(hl)=>card('O custo por km passa da meta desde outubro, como na chuva de 2025',annLgd+annChart({pins:[{at:10,w:230,t:'<b>64</b> pneus a mais na chuva',ly:44,hl}],spans:[{a:6,b:11,w:310,t:'Lona da Fras-le subiu 11% em 6 meses'}]}),{table:true});

/* attention card: the approved one from card.js, impact first */
const EXC=[{i:'package',t:'Falta lona de freio em Água Clara',n:'R$ 156 mil',up:1,s:'de custo da espera em 30 dias',age:'há 6 semanas'},
  {i:'arrows-clockwise',t:'Pneu recapado pela Ribas voltou a durar menos que o padrão',n:'R$ 14 mil',up:1,s:'a mais por mês',x:'Rodou menos de 30 mil km, o normal é 45 mil',age:'há 5 semanas'}];
const exc=(c,o={})=>ATTN(c,{hl:o.hl,whyhl:o.hov});
const quiet=(n=2,hi)=>`<div class="youl"><span class="lk ${hi?'hi':''}">${n} em andamento${I('caret-right','s12')}</span><span class="dot">·</span><span class="lk">3 centros de custo para conferir com o SAP${I('caret-right','s12')}</span><span class="dot">·</span><span class="lk">Dentro da meta: garantia e serviços de terceiros${I('caret-right','s12')}</span></div>`;
const YOUE=`<div class="youe">${I('check-circle','s18')}<div class="yet"><b>Nada novo precisa de atenção esta semana</b><span class="mut">Avisamos aqui quando algo sair da meta sem ninguém cuidando</span></div></div>`;
const you2=(empty,hl)=>`<div class="yous"><div class="ath"><h3>Precisa de atenção</h3></div>${empty?YOUE:`<div class="you2 two">${exc(EXC[0],{hl})}${exc(EXC[1])}</div>`}${quiet()}</div>`;
const QCI=(skip)=>QC2(skip).replaceAll('Pneus e peças explicam 83% da alta do custo contra novembro','Socorro passou R$ 50 mil da meta, com 4 chamados a mais da Rota Verde');
const quietPh=(n,hi)=>`<div class="youl ph"><span class="lk ${hi?'hi':''}">${n} em andamento${I('caret-right','s12')}</span><span class="lk">3 centros de custo para conferir com o SAP${I('caret-right','s12')}</span><span class="lk">Dentro da meta: garantia e serviços de terceiros${I('caret-right','s12')}</span></div>`;

/* pillar summary model (approved on Custo): summary strip, compact hero with a side card, small cards, the chart against 2025,
   what needs attention as sentence-first cards, the quiet line and the pages to go deeper */
const cardM=(o,x={})=>mcard({...o.kpi,sp:null,j:o.j},1,x.mh);
const sideM=o=>{const d=o.side,t=d.bar?d.bar.reduce((a,b)=>a+b[1],0):0;return `<div class="hxr"><span class="mcn">${d.n}</span><b class="hxv">${d.v}</b>${d.bar?`<div class="hxb">${d.bar.map((b,k)=>`<i class="s${k} ${b[2]?'ac':''}" style="width:${(b[1]/t*100).toFixed(1)}%"></i>`).join('')}</div>${d.bar.some(b=>b[0])?`<div class="hxl">${d.bar.map((b,k)=>`<span><i class="s${k} ${b[2]?'ac':''}"></i><b>${b[3]??b[1]}</b> ${b[0]}</span>`).join('')}</div>`:''}${(d.ss||[]).map(x=>`<span class="mcs">${x}</span>`).join('')}`:''}${d.s?`<span class="mcs">${d.s}</span>`:''}</div>`;};
const heroX=(o,x={})=>mcard({...o.kpi,sp:null,j:o.j},1,x.mh).replace(/^<div class="mc ([^"]*)"/,'<div class="mc hx $1"').replace(/<\/div>$/,sideM(o)+'</div>');
const quietL=(xs,ph)=>`<div class="youl ${ph?'ph':''}">${xs.map(x=>`<span class="lk">${x}${I('caret-right','s12')}</span>`).join(ph?'':'<span class="dot">·</span>')}</div>`;
const qcM=(o)=>{const P=PIL(o.k),orig=P.qs;P.qs=o.qlist||orig.filter(q=>!o.qskip.includes(q[0])).map(o.qfix||(q=>q));const h=qcards(o.k,HOVQ===o.k);P.qs=orig;return h;};
/* the Ativos needs-attention block is in backlog (17/12): the summary goes without it, like the code with its flag off */
const ATT_OFF=o=>o.k==='ativos'||o.noAtt;
const attM=(o,s)=>ATT_OFF(o)?'':`<div class="yous"><div class="ath"><h3>Precisa de atenção</h3></div>${s==='nada'?YOUE:`<div class="you2 ${o.exc.length===2?'two':''}">${o.exc.map(c=>exc(c)).join('')}</div>`}${quietL(o.quiet)}</div>`;
const sumM=(o,s)=>ws(`${s==='selecao'&&o.fbSel?o.fbSel:o.fb}<i class="ntm"></i><div class="mhero one">${heroX(o,{mh:s==='hover'})}</div><div class="mrow2 ${o.mrow.length===2?'two':''}">${o.mrow.map(m=>mcard(m)).join('')}</div>${sgc({...o.rs,open:s==='aberto'})}${o.chartW(s)}${attM(o,s)}${qcM(o)}`);
const skM=fb=>ws(`${fb}<div class="sgc sk"><div class="sgh"><span class="sgi"></span><div class="sgt"><i class="skv" style="width:55%"></i><i class="skv sm" style="width:25%"></i></div></div></div><div class="mhero">${mcard0({n:'',sk:1},1)}<div class="mproj">${sk(150,14)}${sk(220,30)}${sk(170,12)}</div></div><div class="mrow2">${[0,1,2].map(()=>mcard0({n:'',sk:1})).join('')}</div><div class="isl p">${sk(380,18)}<div style="height:16px"></div>${sk('100%',250,12)}</div><div class="you2 two">${[0,1].map(()=>`<div class="cd-card sk"><div class="cd-top">${sk('80%',16)}${sk(110,34)}${sk('60%',12)}</div><div class="cd-ft">${sk(90,12)}${sk(150,30,99)}</div></div>`).join('')}</div>`);
const pageM=(s,o)=>s==='loading'?skM(o.fb):['vazio','perm','erro'].includes(s)?page(s,null,o).replace(FB,o.fb):page(s,st=>sumM(o,st),o);
const pmr=(m,lean)=>m.lock?`<div class="pmr"><span>${m.n}</span><b class="mut">${I('lock-simple','s16')}</b><span class="mcj m">${st_('m','Sem a permissão de ver custos')}</span></div>`:`<div class="pmr"><span>${m.n}</span><b>${m.v}${m.u?(m.u==='%'?'':' ')+m.u:''}</b>${m.tr&&!lean?trp(m.tr):''}${m.j?`<span class="mcj ${m.j[0]}">${st_(m.j[0],m.j[1])}</span>`:''}${m.lk?`<span class="mclk" data-nav="${m.lk[1]}">${m.lk[0]}${I('arrow-right','s12')}</span>`:''}</div>`;
/* phone: one big number per screen, 44px light, unit and trend beside it */
const pbig=m=>`<div class="pbig"><span class="pbn">${m.n}</span><div class="pbv"><b>${m.v}</b>${m.u?`<span class="pbu ${m.u==='%'?'pbpct':''}">${m.u}</span>`:''}${m.tr?trp(m.tr):''}</div>${m.j?`<span class="mcj ${m.j[0]}">${st_(m.j[0],m.j[1])}</span>`:''}${m.s?`<span class="mcs">${m.s}</span>`:''}</div>`;
const pmlP=ks=>`<div class="pml">${ks.map((m,i)=>i===0&&!m.lock?pbig(m):pmr(m,1)).join('')}</div>`;
const phM=(o,s)=>s==='loading'?`<div class="ph">${sk('100%',40,99)}${sk('100%',64,16)}${sk('100%',150,16)}${sk('100%',90,16)}${sk('100%',200,16)}</div>`:s==='erro'?`<div class="ph">${FX.empty({icon:'wifi-slash',title:'Sem conexão',hint:'Números de 14:32, atualizam quando a conexão voltar',action:'<span class="btn">Tentar de novo</span>'})}</div>`:
  `<div class="ph">${pctx(o.k,'resumo').replace(/<\/div>$/,`<i class="pdiv"></i>${chipsOf(o.fb)}</div>`)}${heroX(o)}<div class="pml">${o.mrow.map(m=>pmr(m,1)).join('')}</div>${sgc({...o.rs,open:s==='aberto'})}${o.chartP()}${ATT_OFF(o)?'':`<div class="pgh pgh2">Precisa de atenção</div>${s==='nada'?YOUE:o.exc.map(c=>exc(c)).join('')}${quietL(o.quiet,1)}`}${pqs(o.k,o.qskip,o.qfix,o.qlist)}</div>`;
const pqs=(k,skip=[],fix=q=>q,list)=>`<div class="pqsec"><b class="pgh">Para entender melhor</b><div class="pqscroll">${(list||PIL(k).qs.filter(q=>!skip.includes(q[0])).map(fix)).map(q=>`<div class="qcard">${mini(MK[k][q[0]])}<span class="qn">${q[1]}</span><b title="${q[2]}">${q[2]}</b>${I('caret-right','s16')}</div>`).join('')}</div></div>`;
const phChart=(t,svg,note)=>`<div class="isl p phc"><b class="ph3">${t}</b>${svg}${note?`<div class="annn">${SP}<span>${note}</span></div>`:''}</div>`;

/* Custo */
const CU={k:'custo',fb:FBM,fbSel:fbar([['Outubro a 13 de dezembro',2],['Todas as unidades'],['Todos os tipos']]),chip:['1–13 dez','1 a 13 de dezembro'],rs:RS,
  kpi:{...KM,j:null},j:['d','<span><b>4%</b> acima da meta de R$ 3,00</span>'],
  side:{n:'Previsão do custo de dezembro',v:'R$ 4,48 a 4,76 mi',s:'Pela média dos últimos 30 dias'},mrow:MROW,
  chartW:s=>card('O custo por km passa da meta desde outubro, como na chuva de 2025',annLgd+annChart({brush:s==='selecao'?{a:9,b:11}:null,pins:[{at:10,w:230,t:'<b>64</b> pneus a mais na chuva',ly:44}],spans:[{a:6,b:11,w:310,t:'Lona da Fras-le subiu 11% em 6 meses'}]}),{sub:s==='selecao'?'Arraste no gráfico para ver só um período na página toda':'',table:true}),
  chartP:()=>phChart('Custo por km acima da meta desde outubro',annChart({w:360,h:220,cats:M12.map(m=>m[0]),bands:false,refPos:'left',pins:[{at:10,w:210,t:'64 pneus a mais na chuva',lx:80,ly:20}]}),'Lona da Fras-le subiu 11% em 6 meses'),
  exc:EXC,quiet:['2 em andamento','3 centros de custo para conferir com o SAP','Dentro da meta: garantia e serviços de terceiros'],
  qskip:['onde','garantia','sap'],qfix:q=>q[0]==='espera'?[q[0],q[1],'R$ 312 mil de hora parada esperando peça no mês',q[3]]:q[0]==='mudou'?[q[0],q[1],'Socorro passou R$ 50 mil da meta, com 4 chamados a mais da Rota Verde',q[3]]:q,
  et:'O custo aparece quando as primeiras OS tiverem peças e horas',eh:'Peças, horas da equipe e o valor cobrado pelos parceiros',ea:'Configurar orçamento e hora parada',ei:'currency-circle-dollar'};
const resA=s=>mk('custo','resumo')+sumM(CU,s==='vazio'?'nada':s)+(s==='periodo'?`<div class="pop perp" style="left:250px;top:116px">${perBody()}</div>`:'');

/* Ativos */
const D26=[93.1,92.8,93.6,94.0,94.2,94.4,94.1,93.8,93.5,92.6,91.9,91.4],D25=[92.6,92.4,93.2,93.8,94.0,94.1,93.9,93.6,93.4,92.9,92.3,92.2],OWN25=[93.6,93.4,92.6,94.0,94.6,94.8,94.4,94.1,93.6,92.4,92.1,92.6];
const AV_FB=sc=>fbar([['1 a 13 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:sc});
const PCTV=v=>v.toFixed(1).replace('.',',')+'%';
const LGD_YOY=`<span><i class="lnk ac"></i>2026</span><span><i class="lnk n2"></i>2025</span>`;
const avChart=(t,s26,s25,pin,span)=>{const Y=niceY([...s26,...s25,93,...(span?[Math.min(...s26)-1.5]:[])],{cap:100});return card(t,`<div class="lgd">${LGD_YOY}<span class="lgi">${SP}O que explica a variação</span></div>`+annChart({endFmt:PCTV,...Y,fy:t=>t+'%',s26,s25,ref:93,refLabel:'Meta 93%',spanY:Y.min+0.3,pins:[{at:10,w:pin[1],t:pin[0],ly:36}],spans:span?[{a:9,b:11,w:span[1],t:span[0],nb:1}]:[]}),{table:true});};
const avChartP=(t,s26,s25,pin,note)=>phChart(t,annChart({endFmt:PCTV,w:360,h:220,cats:M12.map(m=>m[0]),bands:false,refAt:4,refDy:-18,...niceY([...s26,...s25,93],{cap:100}),fy:t=>t+'%',s26,s25,ref:93,refLabel:'Meta 93%',pins:[{at:10,w:230,t:pin,lx:60,ly:18}]}),note);
const AV={k:'ativos',fb:AV_FB('tudo'),chip:['1–13 dez','1 a 13 de dezembro'],
  rs:{t:'O que explica os <b>1,6 p.p.</b>: Rota Verde parada por lona e cavalos acima da idade de renovação',s:'668 ativos',sub:'',
    pts:[{n:'Rota Verde parada por lona',v:'− 0,9 p.p.',r:'7 rodotrens esperando lona em Água Clara',w:100},{n:'Cavalos acima da idade',v:'− 0,7 p.p.',r:'23 cavalos de 2016 e 2017 param o dobro',w:78},{n:'Chuva',v:'− 0,3 p.p.',r:'Estradas internas fechadas em 6 dias',w:33}],rest:['Outros','+ 0,3 p.p.'],all:'Ver a variação da disponibilidade'},
  kpi:{n:'Disponibilidade de todos os ativos',v:'91,4',u:'%',tr:['down','0,8 p.p. vs 2025','0,8 ponto percentual: era 92,2% em 2025','d'],def:'Horas em que o ativo pode rodar, sobre as horas do período, sem a parada programada',alt:[]},
  j:['d','<span><b>1,6 p.p.</b> abaixo da meta de 93%</span>'],
  side:{n:'Agora',v:'38 parados de 668',bar:[['em corretiva',17],['esperando peça',14,1],['pane na estrada',7]]},
  mrow:[{n:'Utilização',v:'8.900',u:'km por ativo',tr:['down','3% vs 2025','Dezembro de 2025: 9.180 km por ativo','d'],j:['w','<span><b>17</b> ativos ociosos</span>'],def:'Km rodados no mês divididos pela quantidade de ativos',alt:[]},
    {n:'Km entre falhas',v:'18.400',u:'km',tr:['up','6% vs 2025','1 a 13 de dezembro de 2025: 17.300 km','ok'],j:['d','<span><b>8%</b> abaixo da meta de 20 mil km</span>'],def:'Km rodados divididos pelas falhas do período',alt:[]},
    {n:'Idade média de todos os ativos',v:'6,1',u:'anos',tr:['up','5% vs 2025','Dezembro de 2025: 5,8 anos','d'],j:['m','Dentro da política de até 7 anos'],def:'Cavalos, carretas e dollies, pela data de compra',alt:[]}],
  chartW:()=>avChart('Disponibilidade abaixo da meta desde outubro, pior que na chuva de 2025',D26,D25,['<b>7</b> rodotrens parados por lona',250],['Cavalos 2016–17 param o dobro',270]),
  chartP:()=>avChartP('Disponibilidade abaixo da meta desde outubro',D26,D25,'7 rodotrens parados por lona','Cavalos 2016–17 param o dobro'),
  exc:[{i:'calendar-blank',t:'23 cavalos acima da idade de renovação',n:'−0,7',u:'p.p.',s:'da disponibilidade em 30 dias',x:'<b>R$ 61 mil</b> de custo da espera em 30 dias',xCost:1,age:'há 3 meses'},
    {i:'package',t:'7 rodotrens da Rota Verde parados por lona',n:'−0,9',u:'p.p.',s:'da disponibilidade em 30 dias',x:'<b>R$ 58 mil</b> de custo da espera em 30 dias',xCost:1,age:'há 2 semanas'},
    {i:'handshake',t:'Trans Ribas em 90,6%, abaixo do contrato de 92%',n:'−0,2',u:'p.p.',s:'da disponibilidade em 30 dias',age:'há 1 semana'}],
  quiet:['2 em andamento'],
  qlist:[['disp','Disponibilidade por transportadora','Rota Verde em 88,2%, a mais baixa entre as transportadoras'],['trocar','Idade e renovação','Cavalos de 2016 e 2017 param o dobro dos mais novos'],['quebra','Confiabilidade','Freio dos rodotrens 2017 lidera as panes'],['tamanho','Utilização e tamanho da frota','17 ativos ociosos em 4 unidades']],
  qskip:['trocar','multa'],
  et:'A carteira aparece quando houver ativos cadastrados',eh:'Cadastre os veículos ou importe a carteira',ea:'Cadastrar ativos',ei:'truck'};
const AVP={...AV,fb:AV_FB('propria'),
  rs:{t:'O que explica os <b>0,4 p.p.</b> acima da meta: lona em estoque e preventiva em dia',s:'142 ativos',sub:'',all:'Ver a variação da disponibilidade',
    pts:[{n:'Lona em estoque',v:'+ 0,6 p.p.',r:'Nenhum cavalo parado esperando lona',w:100},{n:'Preventiva em dia',v:'+ 0,3 p.p.',r:'94% das revisões no prazo',w:50},{n:'Cavalos de 2016',v:'− 0,5 p.p.',r:'4 cavalos com o dobro de paradas',w:83}]},
  kpi:{...AV.kpi,n:'Disponibilidade da própria',v:'93,4',tr:['up','0,8 p.p. vs 2025','0,8 ponto percentual: era 92,6% em 2025','ok']},
  j:['ok','<span><b>0,4 p.p.</b> acima da meta de 93%</span>'],
  side:{n:'Agora',v:'9 parados de 142',bar:[['em corretiva',6,1],['em preventiva',3]]},
  mrow:[{...AV.mrow[0],v:'9.600',tr:['up','4% vs 2025','Dezembro de 2025: 9.230 km por ativo','ok'],j:['w','<span><b>3</b> ativos ociosos</span>']},
    {...AV.mrow[1],v:'21.300',tr:['up','9% vs 2025','1 a 13 de dezembro de 2025: 19.500 km','ok'],j:['ok','<span><b>7%</b> acima da meta de 20 mil km</span>']},
    {...AV.mrow[2],v:'5,4',tr:['up','4% vs 2025','Dezembro de 2025: 5,2 anos','d']}],
  chartW:()=>avChart('Disponibilidade da própria caiu menos na chuva que em 2025',OWN12,OWN25,['Lona em estoque desde junho',230]),
  exc:[{i:'calendar-blank',t:'4 cavalos acima da idade de renovação',n:'−0,5',u:'p.p.',s:'da disponibilidade em 30 dias',x:'<b>R$ 9 mil</b> de custo da espera em 30 dias',xCost:1,age:'há 3 meses'}],
  quiet:['1 em andamento','Dentro da meta: conjuntos, pneus e documentos']};
const BR=[{l:'Pneus',d:'+ R$ 80 mil',up:1,c:'28 pneus a mais na chuva, 8 da Recauchutadora Ribas',acts:[{t:'Pneu da Recauchutadora Ribas volta antes de 30 mil km',st:'voltou',sd:'Resolvido em 10/10, voltou em novembro',a:'Ver os pneus'}]},
  {l:'Peças',d:'+ R$ 70 mil',up:1,c:'Lona de freio comprada às pressas, com o ativo parado',acts:[{t:'Lona de freio falta em Água Clara',st:'novo',sd:'Ninguém pegou ainda',a:'Ajustar o mínimo'},{t:'Lona da Fras-le subiu 11% em 6 meses',st:'novo',sd:'Ninguém pegou ainda',a:'Ver as notas'}]},
  {l:'Socorro',d:'+ R$ 50 mil',up:1,c:'Freio da Rota Verde, 4 chamados a mais',acts:[{t:'Plano de freio da Rota Verde',st:'acao',sd:'Pedido por Carla Mendes em 02/12',eff:'Ver o efeito',a:'Ver os chamados'}]},
  {l:'Serviços de fora',d:'+ R$ 10 mil',ok:1,c:'Dentro do padrão'},
  {l:'Mão de obra',d:'− R$ 30 mil',ok:1,c:'Menos hora extra que em novembro'}];
const brRow=b=>b.ok?`<div class="brs ok"><div class="brh"><b>${b.l}</b><span class="brd">${b.d}</span></div><span class="mut">${b.c}</span>${I('check-circle','s14')}</div>`:`<div class="brs"><div class="brh"><b>${b.l}</b><span class="brd up">${b.d}</span></div><div class="brb"><span class="brc">${b.c}</span>${b.acts.map(a=>`<div class="bra"><b title="${a.t}">${a.t}</b>${stc(a.st)}<span class="mut" title="${a.sd}">${a.sd}</span><span class="brl">${a.eff?lk(a.eff):''}${lk(a.a)}</span></div>`).join('')}</div></div>`;
const chartB=()=>bridge({min:1.6,max:2.2,ticks:[1.6,1.8,2.0,2.2],fy:t=>'R$ '+t.toFixed(1).replace('.',',')+' mi',from:1.86,fromL:'1 a 13 de novembro',fromV:'R$ 1,86 mi',toL:'1 a 13 de dezembro',toV:'R$ 2,04 mi',steps:[['Pneus',.08,'R$ 80 mil'],['Peças',.07,'R$ 70 mil'],['Socorro',.05,'R$ 50 mil'],['Serviços de fora',.01,'R$ 10 mil'],['Mão de obra',-.03,'R$ 30 mil']],h:230});
const resB=s=>mk('custo','resumo')+ws(`${FBM}<div class="isl p heroB"><span class="eb">Dezembro, até o dia 13</span><h2 class="hbh">O custo de dezembro deve fechar acima do orçamento, quase tudo por pneus e peças</h2><span class="cmpw sm"><span class="mut">Entre R$ 4,48 e R$ 4,76 milhões, com orçamento de R$ 4,36 milhões</span><div class="cmptip"><b>Outras comparações</b><span>No ano, contra o orçamento<em>R$ 49,1 de 48,2 mi</em></span><span>Dezembro de 2025<em>R$ 4,51 mi</em></span><span>No ano, contra 2025<em>R$ 49,1 de 47,6 mi</em></span></div></span></div>
  <div class="mrow2">${[{...KM,n:'Custo de manutenção por km, 1 a 13 de dezembro'},MROW[2],MROW[0]].map(m=>mcard(m)).join('')}</div>${card('Custo de novembro para dezembro, nos mesmos 13 dias',chartB()+legend([['Total do mês','wfk-tot'],['Subiu','wfk-up'],['Caiu','wfk-dn']]),{table:true})}
  <div class="isl p brl2"><div class="ath"><h3>O que fazer em cada parte</h3></div>${BR.map(brRow).join('')}</div>${confLine}${QC2(['mudou','sap'])}`);
const pctxP=()=>pctx('custo','resumo').replace(/<\/div>$/,`<i class="pdiv"></i>${chipsOf(FBM)}</div>`);
const resAC=s=>mk('custo','resumo')+(s==='periodo'?`<div class="ovl bot"><div class="bsh front"><i class="g"></i><div class="b">${perBody()}</div></div></div>`:'')+phM(CU,s==='vazio'?'nada':s);
const resBC=s=>mk('custo','resumo')+`<div class="ph">${pctx('custo','resumo')}<div class="pha"><span class="mut">Dezembro, até o dia 13</span><b class="phh">O custo deve fechar acima do orçamento, quase tudo por pneus e peças</b><span class="mut">Entre R$ 4,48 e R$ 4,76 milhões</span></div>
  <div class="pgl"><div class="pgh">Do 1 ao 13, novembro para dezembro</div><div class="pbr">${[['Novembro','R$ 1,86 mi','tot',91],['Pneus','+ R$ 80 mil','up',40],['Peças','+ R$ 70 mil','up',35],['Socorro','+ R$ 50 mil','up',25],['Serviços de fora','+ R$ 10 mil','ok',5],['Mão de obra','− R$ 30 mil','dn',15],['Dezembro','R$ 2,04 mi','tot',100]].map(b=>`<div class="pbi ${b[2]}"><span>${b[0]}</span><i style="width:${b[3]}%"></i><b>${b[1]}</b></div>`).join('')}</div></div>
  <div class="pgl"><div class="pgh">O que fazer</div>${BR.filter(b=>!b.ok).map(b=>b.acts.slice(0,1).map(a=>`<div class="pag"><div class="pagt"><span class="mut">${b.l}</span>${stc(a.st)}</div><b class="ph1">${a.t}</b>${lk(a.a)}</div>`).join('')).join('')}</div></div>`;
const FLR=(()=>{
/* ===================== Ativos: drill-down flows, navigable =====================
   Every screen is a function of a route (screen + params). The docs page draws fixed routes in frames;
   ?nav=1 draws the route in the hash full screen, and every data-nav / data-hash element moves to its screen.
   data-nav="screen?params" pushes with from=<current route>, so the breadcrumb and back keep the path and filters. */
const PCT=v=>v.toFixed(1).replace('.',',');
const parseR=str=>{str=(str||'').replace(/^#\/?/,'');const i=str.indexOf('?');const s=(i<0?str:str.slice(0,i))||'resumo';const p=new URLSearchParams(i<0?'':str.slice(i+1));return {s,p,raw:rawOf(s,p)};};
const rawOf=(s,p)=>{const q=p.toString();return q?`${s}?${q}`:s;};
const withP=(r,o)=>{const p=new URLSearchParams(r.p);Object.entries(o).forEach(([k,v])=>v==null?p.delete(k):p.set(k,v));return rawOf(r.s,p);};
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const nv=t=>`data-nav="${esc(t)}"`;
const nh=t=>`data-hash="${esc(t)}"`;
const flFoot=f=>f?`<div class="flfoot"><span class="lk" ${f[1]}>${f[0]}${I('arrow-right','s12')}</span></div>`:'';
const tblN=(h,r)=>tbl(h,r).replace('class="tbl fltbl"','class="tbl fltbl flnat"');
const nlk=(t,attr,ic)=>`<span class="lk" ${attr}>${ic?I(ic,'s14'):''}${t}${I('caret-right','s12')}</span>`;
const nbtn=(t,attr,o={})=>`<span class="btn ${o.grey?'grey':''} ${o.out?'flout':''} ${o.sm?'sm':''}" ${attr}>${o.ic?I(o.ic,'s14'):''}${t}</span>`;
const R0=s=>parseR(s);

/* ---------- data ---------- */
/* each carrier has its own availability contract; the fleet as a whole answers to the fleet goal */
const TRANSP=[['Frota própria',93.4,92.6,6,93],['Rodo Norte',95.8,95.1,3,94],['TransCerrado',94.4,93.8,4,94],['Expresso Pantanal',93.1,93.0,4,93],['Via Florestal',92.6,92.9,4,93],['TransLeste',92.2,92.0,3,93],['Trans Ribas',91.9,92.4,5,92],['Rota Verde',88.2,91.6,9,94]];
const CTR=Object.fromEntries(TRANSP.map(x=>[x[0],x[4]]));const FLEET_GOAL=93;
const UNID=[['Inocência',93.4,93.1],['Base Curitiba',75.7,88.0],['Selvíria',92.9,92.6],['Três Lagoas',92.8,92.5],['Ribas do Rio Pardo',91.2,92.0],['Água Clara',89.6,92.1]];
/* workshops by maintenance contract: name, 2026, 2025, contract (null = fleet goal), assets, hours stopped, hours in this workshop's OS */
const OFIC=[['Diesel Center',93.6,93.1,92,34,'680','410'],['Oficina própria',92.0,92.6,null,412,'10.280','6.950'],['Vale das Carretas',91.8,91.2,93,148,'3.790','2.410'],['Oficina Ribas',86.3,90.4,92,74,'3.160','2.280'],['Auto Center Selvíria',94.1,null,93,18,'260','150']];
const TIPO=[['Dolly',95.1,94.6],['Bitrem',93.6,93.4],['Cavalo',90.9,91.9],['Rodotrem',90.7,91.8]];
/* parados agora: plate|tipo|ano|transportadora|unidade|m(peca,corr,pane)|motivo|dias|os|lona */
const PAR=`SUZ4E21|Rodotrem|2017|Rota Verde|Água Clara|peca|Esperando lona de freio|9|48213|1
RVD4A21|Rodotrem|2017|Rota Verde|Água Clara|peca|Esperando lona de freio|8|48240|1
RVD7C02|Rodotrem|2018|Rota Verde|Água Clara|peca|Esperando lona de freio|7|48266|1
RVD1B09|Rodotrem|2017|Rota Verde|Água Clara|peca|Esperando lona de freio|6|48291|1
RVD2F44|Rodotrem|2019|Rota Verde|Água Clara|peca|Esperando lona de freio|5|48302|1
RVD8H13|Rodotrem|2017|Rota Verde|Água Clara|peca|Esperando lona de freio|4|48335|1
RVD3K57|Rodotrem|2017|Rota Verde|Água Clara|peca|Esperando lona de freio|2|48371|1
RVD5M20|Cavalo|2016|Rota Verde|Água Clara|corr|Embreagem|3|48344|
RVD6P31|Cavalo|2018|Rota Verde|Água Clara|corr|Suspensão|1|48390|
SUZ1A33|Cavalo|2020|Própria|Três Lagoas|peca|Esperando turbina|4|48228|
SUZ2C14|Cavalo|2019|Própria|Três Lagoas|corr|Câmbio|3|48310|
SUZ3D05|Rodotrem|2021|Própria|Inocência|corr|Freio|2|48352|
SUZ5F27|Cavalo|2022|Própria|Selvíria|corr|Elétrica|1|48377|
SUZ6G48|Bitrem|2020|Própria|Três Lagoas|corr|Suspensão|1|48381|
SUZ7H19|Cavalo|2018|Própria|Ribas do Rio Pardo|pane|Pane de motor na estrada|1|48394|
RDN1A20|Cavalo|2016|Rodo Norte|Três Lagoas|corr|Motor|4|48298|
RDN2B31|Cavalo|2017|Rodo Norte|Três Lagoas|corr|Arrefecimento|2|48349|
RDN3C42|Cavalo|2016|Rodo Norte|Inocência|pane|Pane elétrica na estrada|1|48396|
TCD2B10|Rodotrem|2019|TransCerrado|Três Lagoas|peca|Esperando mangueira de ar|3|48318|
TCD3C21|Cavalo|2020|TransCerrado|Três Lagoas|corr|Freio|2|48356|
TCD4D32|Bitrem|2021|TransCerrado|Selvíria|corr|Pneu e rodagem|1|48383|
TCD5E43|Cavalo|2019|TransCerrado|Três Lagoas|pane|Pneu estourado na estrada|1|48397|
EXP3E40|Cavalo|2019|Expresso Pantanal|Selvíria|peca|Esperando alternador|3|48325|
EXP4F51|Rodotrem|2018|Expresso Pantanal|Selvíria|corr|Freio|2|48360|
EXP5G62|Cavalo|2020|Expresso Pantanal|Selvíria|corr|Suspensão|1|48386|
EXP6H73|Cavalo|2018|Expresso Pantanal|Selvíria|pane|Superaquecimento na estrada|1|48398|
VFL1D02|Bitrem|2021|Via Florestal|Inocência|peca|Esperando rolamento de cubo|2|48333|
VFL2E13|Cavalo|2019|Via Florestal|Inocência|corr|Motor|3|48337|
VFL3F24|Cavalo|2020|Via Florestal|Inocência|corr|Elétrica|1|48388|
VFL4G35|Rodotrem|2018|Via Florestal|Inocência|pane|Freio travado na estrada|1|48399|
TRB4C77|Cavalo|2017|Trans Ribas|Ribas do Rio Pardo|peca|Esperando bomba d'água|5|48301|
TRB2F18|Rodotrem|2018|Trans Ribas|Ribas do Rio Pardo|peca|Esperando cuíca de freio|2|48363|
TRB5D88|Cavalo|2016|Trans Ribas|Ribas do Rio Pardo|corr|Câmbio|3|48341|
TRB6E99|Bitrem|2019|Trans Ribas|Ribas do Rio Pardo|corr|Suspensão|2|48365|
TRB7F10|Cavalo|2018|Trans Ribas|Ribas do Rio Pardo|pane|Pane elétrica na estrada|1|48400|
TLS5G61|Cavalo|2020|TransLeste|Três Lagoas|peca|Esperando sensor ABS|1|48392|
TLS6H72|Rodotrem|2019|TransLeste|Três Lagoas|corr|Freio|2|48368|
TLS7J83|Cavalo|2017|TransLeste|Três Lagoas|pane|Pane de motor na estrada|1|48401|`.split('\n').map(l=>{const c=l.split('|');return {pl:c[0],tipo:c[1],ano:c[2],t:c[3],u:c[4],m:c[5],mot:c[6],dias:+c[7],os:c[8],lona:!!c[9]};});
const MOT={peca:'Esperando peça',corr:'Em corretiva',pane:'Pane na estrada',lona:'Parados por lona'};
/* cavalos acima da idade de renovação: 14 Rodo Norte 2016 e 2017, 9 Rota Verde */
const CAV=[...Array(14)].map((_,i)=>({pl:'RDN'+(4+i)+String.fromCharCode(65+i)+(10+i*3),t:'Rodo Norte',ano:i<8?2016:2017,par:[9,9,9,8,9,8,9,9,8,7,8,7,8,7][i],cus:[2.9,2.6,3.1,2.7,2.8,2.4,2.9,2.6,2.3,2.6,2.8,2.4,2.6,2.6][i]}))
  .concat([...Array(9)].map((_,i)=>({pl:'RVD'+(9-i)+String.fromCharCode(75+i)+(40+i*4),t:'Rota Verde',ano:[2016,2016,2017,2017,2017,2018,2018,2016,2017][i],par:[10,9,9,8,8,8,9,10,9][i],cus:[2.9,2.7,2.6,2.5,2.4,2.5,2.6,2.8,2.6][i]})));
/* rodotrens 2017 com falha de freio no ano: 18 falhas em 11 rodotrens */
const R17=[['SUZ4E21','Rota Verde',3,'04/12'],['RVD4A21','Rota Verde',2,'05/12'],['RVD1B09','Rota Verde',2,'07/12'],['RVD8H13','Rota Verde',2,'09/12'],['RVD3K57','Rota Verde',2,'13/12'],['TRB3K40','Trans Ribas',2,'30/11'],['TRB8L51','Trans Ribas',1,'12/11'],['TLS2M62','TransLeste',1,'18/11'],['EXP7N73','Expresso Pantanal',1,'02/11'],['VFL5P84','Via Florestal',1,'26/10'],['SUZ8R95','Própria',1,'14/10']];
const AET=[['SZC1A10','RVD4A21','Rota Verde','18/12'],['SZC2B21','TRB2F18','Trans Ribas','21/12'],['SZC3C32','RDN2B31','Rodo Norte','26/12'],['SZC4D43','SUZ3D05','Própria','29/12']];
const OCIO=[['Três Lagoas',7],['Água Clara',4],['Inocência',3],['Selvíria',3]].flatMap(([u,n],k)=>[...Array(n)].map((_,i)=>({pl:['SUZ','TCD','EXP','VFL'][k]+(i+1)+String.fromCharCode(80+i)+(11+i*7),tipo:['Bitrem','Rodotrem','Dolly','Cavalo'][(i+k)%4],u,d:Math.max(8,[29,41,22,35,26,44,32][i%7]-i*2-k*3),ult:['14/11','02/11','21/11','08/11','17/11','29/10','11/11'][i%7]}))).sort((a,b)=>b.d-a.d);
const resvSt=x=>x[2]>=x[3]?'Completa':x[2]===0?'Sem reserva':`Falta ${x[3]-x[2]}`;
const resvRank=ph=>rank([...RESV].sort((a,b)=>(b[3]-b[2])-(a[3]-a[2])).map(x=>({l:x[0],v:x[2],d:`${x[2]} de ${x[3]}`,sub:x[2]>=x[3]?'completa':`falta ${x[3]-x[2]}`,goal:x[3],goalTip:`Reserva planejada de ${x[0]}: ${x[3]}`,emph:x[2]===0})).map((x,i)=>i===0?{...x,goalLab:'planejada'}:x),{min:0,max:8,ticks:[0,2,4,6,8],fy:String,unit:'ativos de reserva',tu:'ativos',ph,wide:1});
const RESV=[['Três Lagoas',7,5,4],['Água Clara',4,3,4],['Inocência',3,2,3],['Selvíria',3,2,3],['Ribas do Rio Pardo',0,0,4]];
/* faltas de peça no período: date|peça|unidade|transportadora|ativos|dias */
const FALT=`06/12|Lona de freio 4707|Água Clara|Rota Verde|2|17
04/12|Lona de freio 4707|Água Clara|Rota Verde|1|7
03/12|Lona de freio 4707|Água Clara|Rota Verde|1|6
02/12|Lona de freio 4707|Água Clara|Rota Verde|1|5
02/12|Lona de freio 4707|Água Clara|Rota Verde|1|4
01/12|Lona de freio 4707|Água Clara|Rota Verde|1|2
05/12|Mangueira de ar|Água Clara|Rota Verde|1|3
08/12|Rolamento de cubo|Água Clara|Rota Verde|1|2
10/12|Lâmpada de freio|Água Clara|Rota Verde|1|1
07/12|Lona de freio 4707|Três Lagoas|TransCerrado|1|5
09/12|Lona de freio 4707|Ribas do Rio Pardo|Trans Ribas|1|4
03/12|Turbina|Três Lagoas|Própria|1|12
01/12|Bomba d'água|Ribas do Rio Pardo|Trans Ribas|1|10
02/12|Alternador|Selvíria|Expresso Pantanal|1|9
04/12|Cuíca de freio|Ribas do Rio Pardo|Trans Ribas|1|8
05/12|Mangueira de ar|Três Lagoas|TransCerrado|1|7
06/12|Rolamento de cubo|Inocência|Via Florestal|1|5
08/12|Sensor ABS|Três Lagoas|TransLeste|1|3`.split('\n').map(l=>{const c=l.split('|');return {d:c[0],p:c[1],u:c[2],t:c[3],a:+c[4],dias:+c[5]};});
const WAIT_PER_DAY=156/110;

/* ---------- route labels, breadcrumb and context ---------- */
const recLabel=(r,short)=>{const k=r.p.get('k');if(k==='cav23')return r.p.get('t')?`Acima da idade · ${r.p.get('t')}`:'Ativos acima da idade';if(k==='rv17')return 'Rodotrens 2017 com falha de freio';if(k==='aet')return 'AETs que vencem em 15 dias';if(k==='ocio')return r.p.get('u')?`Ociosos · ${r.p.get('u')}`:'Ativos ociosos';
  const t=r.p.get('t'),m=r.p.get('m');if(t&&m)return short?t:`${t} · ${MOT[m].toLowerCase()}`;if(t)return `${t} · parados agora`;if(m)return MOT[m];return 'Parados agora';};
const recTitle=r=>{const k=r.p.get('k');if(k==='ocio')return 'Ativos ociosos';if(k==='cav23')return 'Ativos acima da idade';if(k==='rv17')return 'Rodotrens 2017 com falha de freio';if(k==='aet')return 'AETs que vencem em 15 dias';const m=r.p.get('m');return m?MOT[m]:'Parados agora';};
const LBL={metas:()=>'Metas e alertas',resumo:()=>'Ativos',disp:()=>'Disponibilidade',conf:()=>'Confiabilidade',idade:()=>'Idade e renovação',tam:()=>'Utilização e tamanho da frota',recorte:(r,prev)=>recLabel(r,prev&&prev.s==='disp'),ficha:r=>r.p.get('pl')||'SUZ4E21',paradas:()=>'Paradas',pecas:()=>'Faltas',sistema:()=>'No Truck',andamento:()=>'Em andamento'};
const labelOf=(r,prev)=>(LBL[r.s]||(()=>r.s))(r,prev);
const chainOf=r=>{const out=[];let c=r,n=0;while(c&&n<8){out.unshift(c);const f=c.p.get('from');c=f?parseR(f):null;n++;}if(out[0].s!=='resumo')out.unshift(R0('resumo'));return out;};
const flCrumb=(r,noCur)=>{const ch=chainOf(r);return `<div class="qcr pathcr">${ch.map((c,i)=>i<ch.length-1?`<span class="cb" ${nh(c.raw)}>${labelOf(c,ch[i-1])}</span>${noCur&&i===ch.length-2?'':I('caret-right','s12')}`:noCur?'':`<span class="qcur"><b>${labelOf(c,ch[i-1])}</b></span>`).join('')}${r.s==='pecas'?`<span class="pillar-tag">Peças e estoque</span>`:''}</div>`;};
const parentOf=r=>{const ch=chainOf(r);return ch.length>1?ch[ch.length-2]:null;};
const flBack=r=>{const p=parentOf(r);if(!p)return '';if(p.s==='resumo')return `<i class="phbk" hidden data-hash="${p.raw}"></i>`;const ch=chainOf(r);return `<div class="flb" ${nh(p.raw)}>${I('caret-left','s16')}<span>${labelOf(p,ch[ch.length-3])}</span></div>`;};
const flCtx=(from,chips)=>`<div class="ctxbar flctx">${from?`<span class="cfrom">${I('arrow-u-up-left','s14')}Vindo de <b>${from}</b></span>`:''}${chips.map(c=>c[1]==null?`<span class="cchip fixed">${c[0]}</span>`:`<span class="cchip">${c[0]}<span class="cx" ${nh(c[1])} title="Tirar este filtro">${I('x','s12')}</span></span>`).join('')}</div>`;
const flTitle=(t,ph)=>`<h1 class="flh1 ${ph?'ph':''}">${t}</h1>`;
const titleOf=(r,o)=>o.title||labelOf(r,parentOf(r));
const fbA=(u,t,per)=>fbar([[per||'1 a 13 de dezembro',per?2:1],[u||'Todas as unidades',!!u],[t||'Todos os tipos',!!t]],{scope:'tudo'});

/* ---------- shared page frame: conclusion, a few numbers, one main chart, related pages ---------- */
const flSk=fb=>ws(`${fb}${sk(320,16)}<div class="fl-conc">${sk('55%',22)}${sk('35%',14)}</div><div class="mrow2">${[0,1,2].map(()=>mcard0({n:'',sk:1})).join('')}</div><div class="isl p">${sk(380,18)}<div style="height:16px"></div>${sk('100%',240,12)}</div>`);
const flEmpty=(st,o)=>st==='perm'?FX.empty({icon:'lock-simple',title:o.pt||'Esta página mostra valores que você não pode ver',hint:o.ph||'Peça a permissão "Ver custos" a quem administra a empresa',canvas:1}):st==='erro'?FX.empty({icon:'cloud-x',title:'Não deu para carregar os números agora',hint:'Tente de novo em instantes, com os mesmos filtros',action:'<span class="btn">Tentar de novo</span>',canvas:1}):FX.empty({icon:o.ei||'chart-line-up',title:o.et,hint:o.eh,action:o.ea?`<span class="btn">${o.ea}</span>`:'',canvas:1});
const FIRST=`<div class="nt p few sb">${I('warning','s14')}<span><b>Só 3 semanas de histórico.</b> O número pode mudar com mais OS</span></div>`;
const fmini=k=>{const W=150,H=48;if(k==='none')return '';
  if(k==='dotplot'){const rs=[[.78,.72],[.7,.66],[.62,.6],[.56,.52],[.3,.5]];return `<svg class="mini" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><line class="mref" x1="${W*.62}" x2="${W*.62}" y1="0" y2="${H}"/>${rs.map((r,i)=>`<line class="mln" x1="0" x2="${W}" y1="${i*10+4}" y2="${i*10+4}"/><circle class="${i===4?'mad':'mmd'}" cx="${r[0]*W}" cy="${i*10+4}" r="3.6"/>`).join('')}</svg>`;}
  if(k==='age'){const vs=[.36,.4,.44,.48,.53,.56,.64,.71,.8,.9];const w=W/vs.length;return `<svg class="mini" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${vs.map((v,i)=>`<rect class="${i>7?'ma':'mm'}" x="${i*w+2}" y="${H-v*(H-4)}" width="${w-4}" height="${v*(H-4)}" rx="2"/>`).join('')}<line class="mref" x1="${8*w}" x2="${8*w}" y1="0" y2="${H}"/></svg>`;}
  if(k==='fall')return `<svg class="mini" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><line class="mref" x1="0" x2="${W}" y1="${H*.6}" y2="${H*.6}"/><path class="mlm" d="M0 14 L30 18 L60 15 L90 19 L120 16 L150 18"/><path class="mla" d="M0 20 L30 28 L60 34 L90 40 L120 46 L150 40"/></svg>`;
  if(k==='kef')return `<svg class="mini" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><line class="mref" x1="0" x2="${W}" y1="${H*.35}" y2="${H*.35}"/><path class="mlm" d="M0 30 L25 27 L50 24 L75 26 L100 30 L125 36 L150 38"/><path class="mla" d="M0 22 L25 18 L50 14 L75 16 L100 22 L125 28 L150 32"/></svg>`;
  return mini(k);};
const relW=rel=>rel&&rel.length?`<div class="relsec"><div class="ath"><h3>Análises relacionadas</h3></div><div class="relc">${rel.map(x=>`<div class="rcard" ${nv(x[0])}>${fmini(x[4]||'bars')}<span class="qn">${x[1]}</span><b title="${x[2]}">${x[2]}</b><span class="rwhy">${I('link-simple','s12')}${x[3]}</span>${I('caret-right','s16')}</div>`).join('')}</div></div>`:'';
const relP=rel=>rel&&rel.length?`<div class="pqsec"><b class="pgh">Análises relacionadas</b><div class="pqscroll">${rel.map(x=>`<div class="qcard rq" ${nv(x[0])}>${fmini(x[4]||'bars')}<span class="qn">${x[1]}</span><b title="${x[2]}">${x[2]}</b>${I('caret-right','s16')}</div>`).join('')}</div></div>`:'';
const flIns=(c,ph)=>`<div class="sgc flins"><div class="sgh"><span class="sgi">${I('sparkle','s16')}</span><div class="sgt"><b>${c[0]}</b>${c[1]?`<span>${c[1]}</span>`:''}</div></div></div>`;
/* how to read an unfamiliar chart type: one text per type for the whole product, never the conclusion */
const CHART_GUIDES={
  ponte:{n:'a ponte',ann:v=>[{role:'Referência',detail:`a meta, ${v.ref}`},{role:'Quanto cada grupo muda',detail:v.step},{role:'Resultado',detail:`todos os ativos, ${v.tot}`}],foot:v=>`Somando os grupos, o resultado fica ${v.diff}.`,l:['Cada barra do meio é quanto um grupo piora (laranja) ou melhora (cinza) o indicador.','A primeira barra é a referência e a última, o total.'],
    s:'<rect class="cgg" x="4" y="8" width="16" height="40" rx="2"/><rect class="cgw2" x="28" y="8" width="16" height="12" rx="2"/><rect class="cgw2" x="52" y="20" width="16" height="8" rx="2"/><rect class="cgg" x="76" y="22" width="16" height="6" rx="2"/><rect class="cgd" x="100" y="22" width="16" height="26" rx="2"/><path class="cgl" d="M20 8H28M44 20H52M68 28H76M92 22H100"/>'},
  pontos:{n:'o gráfico de pontos',ann:v=>[{role:'2026',detail:`${v.who}, ${v.now}`},{role:'2025',detail:v.ly}].concat(v.ref?[v.ref]:[]),foot:()=>'Quanto mais à direita, melhor.',l:['Cada ponto é o valor de 2026.','O traço cinza é 2025 e o tracejado, o contrato ou a meta.','Quanto mais à direita, melhor.'],
    s:[14,28,42].map((y,i)=>`<line class="cgr" x1="4" x2="116" y1="${y}" y2="${y}"/><line class="cgt" x1="${[70,58,80][i]}" x2="${[70,58,80][i]}" y1="${y-6}" y2="${y+6}"/><line class="cgk" x1="${[76,72,74][i]}" x2="${[76,72,74][i]}" y1="${y-6}" y2="${y+6}"/><circle class="${i===2?'cgp1':'cgp0'}" cx="${[88,64,36][i]}" cy="${y}" r="4"/>`).join('')},
  meta:{n:'as barras em torno da meta',l:['A linha do meio é a meta.','Barra para a esquerda fica abaixo dela (laranja) e para a direita, acima (cinza).','O número diz a distância.'],
    s:'<line class="cgk" x1="60" x2="60" y1="2" y2="54"/><rect class="cgw2" x="24" y="8" width="36" height="9" rx="2"/><rect class="cgg" x="60" y="23" width="22" height="9" rx="2"/><rect class="cgw2" x="40" y="38" width="20" height="9" rx="2"/>'},
  decomp:{n:'a decomposição',l:['Cada caixa abre o total em partes, da esquerda para a direita.','A barra de cada caixa compara com a meta, no tracejado.','O caminho destacado leva à parte que mais pesa.'],
    s:'<rect class="cgb" x="2" y="22" width="30" height="12" rx="3"/><rect class="cgb on" x="44" y="10" width="30" height="12" rx="3"/><rect class="cgb" x="44" y="34" width="30" height="12" rx="3"/><rect class="cgb on" x="86" y="4" width="30" height="12" rx="3"/><rect class="cgb" x="86" y="20" width="30" height="12" rx="3"/><path class="cgl on" d="M32 28C38 28 38 16 44 16M74 16C80 16 80 10 86 10"/><path class="cgl" d="M32 28C38 28 38 40 44 40M74 16C80 16 80 26 86 26"/>'}};
const cgSvg=k=>`<svg class="cgs" viewBox="0 0 120 56" width="120" height="56" aria-hidden="true">${CHART_GUIDES[k].s}</svg>`;
const cgBody=k=>`${cgSvg(k)}<ul class="cgx">${CHART_GUIDES[k].l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
/* how to read: the info sits in the card header; open, it annotates the real chart with numbered callouts */
const cgState=r=>({k:r.p.get('cg'),step:+(r.p.get('cgs')||1),first:!!r.p.get('cgf')});
const cgIcon=(b,r)=>{if(!b.cg)return '';const c=cgState(r),open=c.k===b.cg;return `<span class="cgi ${c.first?'first':''} ${open?'on':''}" ${nh(withP(r,{cg:open?null:b.cg,cgs:null,cgf:null}))} data-tip="Como ler ${CHART_GUIDES[b.cg].n}">${I('info','s16')}</span>`;};
const cgIconW=(b,r)=>b.cg?`<span class="cghint">${CHART_GUIDES[b.cg].foot(b.cgv)}</span><span class="cgi ${cgState(r).first?'first':''}" tabindex="0" role="button" aria-label="Como ler ${CHART_GUIDES[b.cg].n}">${I('info','s16')}</span>`:'';
const cgMark=(m,x,y,side)=>`<span class="cgm ${side||m.side||'dn'}" style="left:${x}%;${y!=null?`top:${y}%`:''}"><b>${m.n}</b><span class="cgc"><b>${m.t.role}</b><span>${m.t.detail}</span></span></span>`;
const cgMarks=(k,vals,ph,step)=>CHART_GUIDES[k].ann(vals).map((t,i)=>({n:i+1,t})).filter(m=>!ph||m.n===step);
const cgFoot=(k,vals,r,ph,count)=>{const c=cgState(r),last=!ph||c.step>=count;
  return `<div class="cgft"><span>${CHART_GUIDES[k].foot(vals)}</span>${ph?`<span class="mut cgstep">${c.step} de ${count}</span>`:''}${last?`<span class="btn sm" ${nh(withP(r,{cg:null,cgs:null}))}>Entendi</span>`:`<span class="btn sm" ${nh(withP(r,{cgs:String(c.step+1)}))}>Próximo</span>`}</div>`;};
const flBlocks=(bs,one)=>{let h='';for(let i=0;i<bs.length;i++){if(bs[i].half&&bs[i+1]&&bs[i+1].half){h+=`<div class="flpair">${one(bs[i])}${one(bs[i+1])}</div>`;i++;}else h+=one(bs[i]);}return h;};
const pageW=(o,r,st)=>{const head=`${o.fb||fbA()}${o.noTitle?flCrumb(r,o.noCur):`<div class="flhd">${flCrumb(r,1)}${flTitle(titleOf(r,o))}</div>`}${o.ctx||''}`;
  if(st==='loading')return flSk(head);
  if(['vazio','perm','erro'].includes(st))return ws(`${head}<div class="isl tall">${flEmpty(st,o)}</div>`);
  return ws(`${head}${o.top||''}${st==='primeiro'?FIRST:(o.first||'')}${o.k?`<div class="mrow2 ${o.k.length===2?'two':''} ${o.k.length===4?'fl4':''}">${o.k.map(m=>mcard(m)).join('')}</div>`:''}${flIns(o.c)}${o.c2?flIns(o.c2):''}${flBlocks(o.blocks||[],b=>b.raw?b.w():card(b.t,b.w()+flFoot(b.foot),{sub:b.sub,right:`${b.right||''}${cgIconW(b,r)}`,table:b.table,cls:cgState(r).k&&cgState(r).k===b.cg?'cgon cgpin':''}))}${o.acts?`<div class="fl-acts">${o.acts}</div>`:''}${relW(o.rel)}`);};
const pageP=(o,r,st)=>{const head=`${flBack(r)}${o.noTitle?'':flTitle(titleOf(r,o),1)}${o.ctx||''}`;
  if(st==='loading')return `<div class="ph">${head}${sk('80%',22)}${sk('100%',64,16)}${sk('100%',200,16)}${sk('100%',120,16)}</div>`;
  if(['vazio','perm','erro'].includes(st))return `<div class="ph">${head}${flEmpty(st,o)}</div>`;
  return `<div class="ph">${head}${o.top||''}${st==='primeiro'?FIRST:(o.first||'')}${o.k?pmlP(o.k):''}${flIns(o.c,1)}${(o.blocks||[]).map(b=>b.raw?(b.p||b.w)():`<div class="isl p phc ${cgState(r).k&&cgState(r).k===b.cg?'cgon':''}"><b class="ph3 ${b.cg?'cgrow':''}"><span>${b.pt||b.t}</span>${cgIcon(b,r)}</b>${(b.p||b.w)()}${cgState(r).k&&cgState(r).k===b.cg&&b.cgv?cgFoot(b.cg,b.cgv,r,1,CHART_GUIDES[b.cg].ann(b.cgv).length):flFoot(b.foot)}</div>`).join('')}${o.acts?`<div class="fl-acts ph">${o.actsP||o.acts}</div>`:''}${relP(o.rel)}${o.sheet||''}</div>`;};

/* ranking with the contract line and 2025 in gray: bars from zero, or dots when the axis does not start at zero */
const rank=(rows,o)=>{const pos=v=>((v-o.min)/(o.max-o.min)*100).toFixed(1),dot=o.min>0,A=o.ann;return `<div class="flk ${o.ph?'ph':''} ${dot?'dot':''} ${o.wide?'wide':''} ${A?'cgdim':''}">${o.ph&&o.unit&&!o.noAx?`<div class="flkuh">${o.unit}</div>`:''}${o.ph||o.noAx?'':`<div class="flkx"><span class="flku"></span><span class="flkax">${o.ticks.map(t=>`<i style="left:${pos(t)}%">${o.fy(t)}${o.unit?` ${o.tu||o.unit}`:''}</i>`).join('')}</span><span></span></div>`}${rows.map(x=>`<div class="flkr ${x.emph?'emph':''} ${x.nav?'clk':''} ${A&&A.row===x.l?'cgk':''}" ${x.nav?nv(x.nav):''} data-tip="${x.tip||[`${x.l}: ${String(x.d).replace(/<[^>]+>/g,' ')}`].concat(x.ly!=null?[`2025: ${o.fy(x.ly)}`]:[]).concat(x.goalTip?[x.goalTip]:[]).join(' · ')}"><span class="flkl">${x.l}</span><span class="flkt">${dot?'':x.segs?`<span class="flsg" style="width:${pos(x.v)}%">${x.segs.map(g=>`<i class="${g.cls}" style="flex:${g.v}" data-tip="${g.tip}" ${g.nav?nv(g.nav):''}>${!o.ph&&g.v>=5?`<span class="flsgt">${g.lab}</span>`:''}</i>`).join('')}</span>`:`<i style="width:${pos(x.v)}%"></i>`}${x.ly!=null?`<em class="ly" style="left:${pos(x.ly)}%"></em>`:''}${x.goal!=null?`<em class="g own" style="left:${pos(x.goal)}%">${x.goalLab?`<span class="flgl">${x.goalLab}</span>`:''}</em>`:o.goal!=null?`<em class="g" style="left:${pos(o.goal)}%"></em>`:''}${dot?`<b class="fldot" style="left:${pos(x.v)}%"></b>`:''}${A&&A.row===x.l?A.marks.map(m=>cgMark(m,pos([x.v,x.ly,x.goal??o.goal][m.n-1]),null,o.ph?'dn':'up')).join(''):''}</span><b class="flkv">${x.d}${x.sub?`<span class="flks">${x.sub}</span>`:''}</b>${x.nav?I('caret-right','s14'):'<span></span>'}</div>${o.ph&&x.segs?`<div class="flsgl">${x.segs.map(g=>`<span class="${g.cls}"><i></i>${g.l} <b>${g.v}</b></span>`).join('')}</div>`:''}${x.pill?`<div class="flkp"><span class="flkpw" style="--x:${o.ph?0:Math.min(+pos(x.pillAt??x.v),62)}%;--l:${pos(x.pillAt??x.v)}%"><i class="flkld"></i><span class="ann" title="${x.pill[0]} · ${x.pill[1]}" ${x.pill[2]?nv(x.pill[2]):''}>${SP}<span>${x.pill[0]}</span></span></span></div>`:''}`).join('')}</div>`;};
const rankLgd=(goal,dot,ly=true)=>`<div class="lgd"><span><i class="ac ${dot?'fldk':''}"></i>2026</span>${ly?'<span><i class="lyk"></i>2025</span>':''}${goal?`<span><i class="gk"></i>${goal}</span>`:''}</div>`;

/* regrouping a chart: the choice is the last word of the title, never tabs */
const cap=t=>t[0].toUpperCase()+t.slice(1);
const grpMenu=(r,ph,prefix,opts,on)=>{const open=r.p.get('gm')==='1',cur=opts.find(o=>o[0]===on);
  const items=opts.map(o=>`<div class="flmi ${o[0]===on?'on':''}" ${nh(o[3])}><span>${cap(o[1])}</span><span class="mut">${o[2]}</span>${o[0]===on?I('check','s14'):'<i></i>'}</div>`).join('');
  const trig=`<span class="ttm ${open?'on':''}" role="button" aria-haspopup="menu" ${nh(withP(r,{gm:open?null:'1'}))}>${cur[1]}${I('caret-down','s14')}${!ph&&open?`<div class="flmenu ttmm" role="menu"><div class="ttmq">Agrupar por</div>${items}</div>`:''}</span>`;
  return {t:`${prefix} ${trig}`,sheet:ph&&open?`<div class="ovl bot ttmov"><div class="bsh front"><i class="g"></i><div class="h"><h3>Agrupar por</h3></div><div class="b ttmsb">${items}</div></div></div>`:''};};
/* the gap to each row's own reference: its contract, or the meta geral when it has none */
const SGN=d=>{const t=PCT(Math.abs(d));return t==='0,0'?'0,0':(d>0?'+':'−')+t;};
const refOf=x=>x.own?`contrato de ${x.g}%`:`meta${x.mix?' geral':''} de ${x.g}%`;
const refShort=x=>x.own?`contrato ${x.g}%`:`meta${x.mix?' geral':''} ${x.g}%`;
const gapTip=x=>[`${x.l}: ${PCT(x.v)}%`,`${SGN(x.v-x.g)} p.p. ${x.own?'do':'da'} ${refOf(x)}`,x.ly!=null?`2025: ${PCT(x.ly)}%`:'sem 2025 para comparar'].join(' · ');
/* A: one dot per row against its own labelled tick; color by meaning */
const rankA=(rows,o)=>{const pos=v=>((v-o.min)/(o.max-o.min)*100).toFixed(1);
  return `<div class="gpa ${o.ph?'ph':''}">${o.ph?'':`<div class="gpax"><span></span><span class="gpat">${o.ticks.map(t=>`<i style="left:${pos(t)}%">${t}%</i>`).join('')}</span><span></span><span></span></div>`}${rows.map(x=>{const d=x.v-x.g,bad=SGN(d).startsWith('−');
    return `<div class="gpr ${x.nav?'clk':''}" ${x.nav?nv(x.nav):''} data-tip="${gapTip(x)}"><span class="gpl">${x.l}</span><span class="gpt"><em class="gptk ${x.own?'':'fleet'}" style="left:${pos(x.g)}%"><span>${x.own?'':'meta '}${x.g}%</span></em><b class="gpd ${bad?'bad':'good'}" style="left:${pos(x.v)}%"></b></span><span class="gpv"><b>${PCT(x.v)}%</b><span class="${bad?'bad':'good'}">${SGN(d)} p.p. ${x.own?'do':'da'} ${refOf(x)}</span></span>${x.nav?I('caret-right','s14'):'<span></span>'}</div>`;}).join('')}</div>`;};
/* B: the gap itself, diverging from the row's own reference, worst first */
const rankB=(rows,o)=>{const M=Math.max(o.span,Math.ceil(Math.max(...rows.map(x=>Math.abs(x.v-x.g)))/2)*2+2),grid=[-6,-4,-2,2,4,6].filter(g=>Math.abs(g)<M).concat([-M,M]).map(g=>`<u style="left:${(50+g/M*50).toFixed(1)}%"></u>`).join(''),pos=v=>(50+v/M*50).toFixed(1),sorted=[...rows].sort((a,b)=>(a.v-a.g)-(b.v-b.g));
  return `<div class="gpb ${o.ph?'ph':''}">${o.ph?'':`<div class="gpbx"><span></span><span class="gpbt"><i style="left:0">−${M} p.p.</i><i style="left:25%">−${M/2} p.p.</i><i style="left:50%">${rows.some(x=>x.mix)?'contrato ou meta':'meta'}</i><i style="left:75%">+${M/2} p.p.</i><i style="left:100%">+${M} p.p.</i></span><span></span><span></span></div>`}${sorted.map(x=>{const d=x.v-x.g,bad=SGN(d).startsWith('−'),w=Math.abs(d)/M*50;
    return `<div class="gbr ${x.nav||o.pick?'clk':''} ${o.sel===x.l?'on':''}" ${o.pick?nh(o.pick(x.l)):x.nav?nv(x.nav):''} data-tip="${gapTip(x)}"><span class="gpl">${x.l}</span><span class="gbt">${grid}<s></s>${o.tip===x.l?ttip({h:x.l,v:PCT(x.v)+'%',pill:[SGN(d)+' p.p.',SGN(d).startsWith('−')?'d':SGN(d)==='0,0'?'n':'s'],ref:x.own?`Contrato ${x.g}%`:`Meta${x.mix?' geral':''} ${x.g}%`,rows:x.ly!=null?[['ly','2025',PCT(x.ly)+'%']]:[]},bad||SGN(d)==='0,0'?'rgt up':'lft dn'):''}<i class="${bad?'bad':'good'}" style="${bad?`right:50%`:`left:50%`};width:${w.toFixed(1)}%"></i><em class="${bad?'bad':'good'}" style="${bad?`right:${(50+w).toFixed(1)}%`:`left:${(50+w).toFixed(1)}%`}">${SGN(d)} p.p.</em></span><span class="gbv"><b>${PCT(x.v)}%</b> · ${refShort(x)}</span>${x.nav?(o.pick?`<span class="gbgo" ${nv(x.nav)} title="Ver os ativos de ${x.l}">${I('caret-right','s14')}</span>`:I('caret-right','s14')):'<span></span>'}</div>`;}).join('')}${o.extra||''}</div>`;};
const seg=(items,on)=>`<div class="seg2 flseg">${items.map(x=>`<span class="${x[0]===on?'on':''}" ${nh(x[1])}>${x[2]}</span>`).join('')}</div>`;
const tbl=(head,rows)=>`<table class="tbl fltbl"><thead><tr>${head.map(h=>`<th class="${h[1]||''}">${h[0]}</th>`).join('')}</tr></thead><tbody>${rows.map(x=>`<tr class="${x.cls||''}" ${x.nav?nv(x.nav):''}>${x.c.map((c,i)=>`<td class="${head[i][1]||''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const plist=rows=>`<div class="flpl">${rows.map(x=>`<div class="flpr ${x.cls||''}" ${x.nav?nv(x.nav):''}><div class="flpt">${x.a}</div><div class="flps">${x.b}</div>${x.nav?I('caret-right','s16'):''}</div>`).join('')}</div>`;

const padL=(svg,L)=>svg.replace(/viewBox="0 (-?\d+(?:\.\d+)?) (\d+(?:\.\d+)?) /,(m,y,w)=>`viewBox="-${L} ${y} ${+w+L} `);
const withUnit=(svg,unit,pl=48)=>svg.replace(/<svg class="chart" viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"([^>]*)>/,(m,w,h,rest)=>`<svg class="chart" viewBox="0 -24 ${w} ${+h+24}"${rest}><text class="yu" x="${pl-22}" y="-8">${unit}</text>`);
const pinGeo=(pl,o)=>{const W=o.w,H=o.h,pb=26,pt=12,x=i=>pl+(W-pl-prOf(o))*i/(o.n-1),y=v=>pt+(H-pt-pb)*(1-(v-o.min)/(o.max-o.min));const px=x(o.at),py=y(o.v),lx=o.side==='left'?px-o.pw+14:Math.max(pl,Math.min(W-o.pw-4,px-o.pw/2)),ly=o.ly??pt+4;return {px,py,lx,ly};};
/* a month chart that filters the list under it: the chosen month gets a band (the list's chip has the same tone), the hovered one a light band and a tip, every month a hit area that takes the keyboard */
const monthLayer=(svg,o)=>{const W=o.w,H=o.h,pt=12,pl=o.pl,pr=prOf(o),n=o.v.length,st=(W-pl-pr)/(n-1),x=i=>pl+(W-pl-pr)*i/(n-1),y=v=>pt+(H-pt-26)*(1-(v-o.min)/(o.max-o.min));
  const x0=i=>Math.max(pl-10,x(i)-st/2),x1=i=>Math.min(W-pr+4,x(i)+st/2),band=(i,c,tail)=>`<rect class="mband ${c}" x="${x0(i)}" width="${x1(i)-x0(i)}" y="${pt-10}" height="${(tail?H:H-2)-(pt-10)}" rx="${tail?0:8}"/>`;
  let back='',front='';
  if(o.sel!=null){back+=band(o.sel,'sel',o.tail);front+=selDot(x(o.sel),y(o.v[o.sel]),o.sel);svg=svg.replace(`<text class="ax tk" x="${x(o.sel)}"`,`<text class="ax tk mon" x="${x(o.sel)}"`);}
  if(o.hov!=null&&o.hov!==o.sel){const i=o.hov,tx=x(i)+290>W-pr?x(i)-286:x(i)+14;back+=band(i,'hov');front+=`<circle class="mdot hov" cx="${x(i)}" cy="${y(o.v[i])}" r="5"/><foreignObject x="${tx}" y="${Math.min(y(o.v[i])+10,H-150)}" width="272" height="150"><div class="ttip mtip">${o.tip(i)}</div></foreignObject>`;}
  if(o.foc!=null)front+=`<rect class="mfoc" x="${x0(o.foc)}" width="${x1(o.foc)-x0(o.foc)}" y="${pt-10}" height="${H-2-(pt-10)}" rx="8"/>`;
  o.v.forEach((v,i)=>front+=`<rect class="mhit" x="${x0(i)}" y="0" width="${x1(i)-x0(i)}" height="${H}" tabindex="0" role="button" aria-pressed="${o.sel===i}" aria-label="${o.aria(i)}" ${nh(o.link(i))}/>`);
  const s1=svg.replace(/(<svg[^>]*>)/,'$1'+back),am=s1.indexOf('<g class="annm');return am<0?s1.replace('</svg>',front+'</svg>'):s1.slice(0,am)+front+s1.slice(am);};
const pinAvoid=(pl,o)=>{const {px,py,lx,ly}=pinGeo(pl,o);const pw=Math.min(o.pw,labelW(o.t,6.8)+36),l0=lx+(o.pw-pw)/2;return [{r:[l0,ly+2,l0+pw,ly+26]},{r:[px-1,Math.min(py-6,ly+26),px+1,Math.max(py-6,ly+26)]}];};
const pinLine=(svg,o)=>{const W=o.w,pl=+((svg.match(/data-pl="(\d+)"/)||[0,48])[1]),{px,py,lx,ly}=pinGeo(pl,o);
  return svg.replace('</svg>',annMark(o.t,`<line class="annl" pathLength="1" x1="${px}" y1="${py-6}" x2="${px}" y2="${ly+26}"/><circle class="annp" cx="${px}" cy="${py}" r="5"/>`,annFO(lx,ly,o.pw,o.t,''),px,ly+14,o.annSt)+'</svg>');};
/* ---------- Disponibilidade, mês a mês under the gap list ---------- */
/* always on: the whole cut against its goal; a clicked row draws over it (the cut goes muted) against the row's own contract.
   The reference is a step line, one value per month as it was valid then; the end label and the tooltip read the same month. */
const DM={min:86,max:96,ticks:[86,88,90,92,94,96]};
const DM_ROWS={
  'Rota Verde':{v:[93.8,93.5,94.2,94.4,94.6,94.8,94.3,93.1,91.8,90.4,89.1,88.2],ly:[93.2,93.0,93.6,94.0,94.2,94.4,94.0,93.5,93.0,92.4,91.9,91.6],ref:[{a:0,b:11,v:94}]},
  'Rodo Norte':{v:[95.6,95.9,96.2,96.8,97.0,97.4,100.0,96.9,96.5,96.2,96.0,95.8],ly:[94.9,95.0,95.3,95.6,95.9,96.0,96.2,95.8,95.5,95.3,95.2,95.1],ref:[{a:0,b:11,v:94}]},
  'Trans Ribas':{v:[93.9,93.6,94.1,94.3,94.4,94.2,93.8,93.4,92.6,92.3,92.0,91.9],ly:[93.6,93.4,93.8,94.0,94.2,94.1,93.7,93.4,93.0,92.8,92.6,92.4],ref:[{a:0,b:7,v:95},{a:8,b:11,v:92}]}};
const MONTH_NAME=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DM_ALL={t:'todas as transportadoras',o:'todas as oficinas',u:'todas as unidades',tipo:'todos os tipos'};
const refAt=(ref,i)=>ref.find(z=>i>=z.a&&i<=z.b).v;
const dmRange=(lines,ref)=>niceY([...lines.flatMap(l=>l.v),...(ref||[]).map(z=>z.v)],{cap:100});
const dmSvg=o=>{const R0=dmRange(o.lines,o.ref),W=o.w,H=o.h,ph=o.ph,pl=ph?36:46,dmEnd=o.lines.filter(l=>l.c==='ac').map(l=>PCT(l.v[11])+'%'),pr=dmEnd.length?Math.ceil(Math.max(...dmEnd.map(t=>labelW(t,7))))+END_GAP+8:16,pt=22,pb=26,x=i=>pl+(W-pl-pr)*i/11,y=v=>pt+(H-pt-pb)*(1-(v-R0.min)/(R0.max-R0.min)),DMr=R0;
  const path=v=>'M'+v.map((n,i)=>`${x(i).toFixed(1)} ${y(n).toFixed(1)}`).join(' L');
  const st=(W-pl-pr)/11,bx0=i=>Math.max(pl-10,x(i)-st/2),bx1=i=>Math.min(W-pr+4,x(i)+st/2);
  let g=o.sel!=null?`<rect class="mband sel" x="${bx0(o.sel)}" width="${bx1(o.sel)-bx0(o.sel)}" y="${pt-14}" height="${(o.tail?H:H-2)-(pt-14)}" rx="${o.tail?0:8}"/>`:'';DMr.ticks.forEach(t=>g+=`<line class="gr" x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${pl-8}" y="${y(t)+4}" text-anchor="end">${t}%</text>`);
  M12.forEach((m,i)=>{if(!ph||[0,3,6,9,11].includes(i))g+=`<text class="ax${i===o.sel?' mon':''}" x="${x(i)}" y="${H-6}" text-anchor="middle">${m}</text>`;});
  if(o.tipAt!=null)g+=`<line class="xh" x1="${x(o.tipAt)}" x2="${x(o.tipAt)}" y1="${pt}" y2="${H-pb}"/>`;
  if(o.ref){const R=o.ref;let d='';R.forEach((z,k)=>{const x0=k===0?x(0):(x(z.a-1)+x(z.a))/2,x1=k===R.length-1?x(11):(x(z.b)+x(z.b+1))/2;d+=(k===0?`M${x0} ${y(z.v)}`:` V${y(z.v)}`)+` H${x1}`;});
    g+=`<path class="dmref" d="${d}"/>`;const last=R[R.length-1];
    if(R.length>1&&!ph){const f=R[0];g+=`<text class="gl dmrl" x="${x(0)}" y="${y(f.v)-7}">${o.refName} ${f.v}% até ${MONTH_NAME[f.b]}</text>`;}
    const lx=R.length>1?(x(last.a-1)+x(last.a))/2+4:x(0),mA=(o.lines.find(l=>l.c==='ac')||o.lines[o.lines.length-1]).v[R.length>1?last.a:0],ly=mA>last.v?y(last.v)+15:y(last.v)-7;if(R.length===1||!ph)g+=`<text class="gl dmrl" x="${lx}" y="${ly}">${o.refName} ${last.v}%</text>`;}
  o.lines.forEach(l=>{const op=l.c!=='n2';g+=`<path class="ln dm ${l.c}" d="${path(op?l.v.slice(0,OPEN_M):l.v)}"/>`;if(op)g+=`<path class="ln dm ${l.c} part" d="M${x(OPEN_M-1).toFixed(1)} ${y(l.v[OPEN_M-1]).toFixed(1)} L${x(OPEN_M).toFixed(1)} ${y(l.v[OPEN_M]).toFixed(1)}"/>`;});
  const fv=n=>n.toFixed(1).replace('.',',')+'%',goal=o.ref?o.ref[o.ref.length-1].v:null,L=o.lines.filter(l=>l.c==='ac').map(l=>({y:y(l.v[11]),t:fv(l.v[11]),c:'el '+l.c+judge(l.v[11],goal,false)}));
  o.lines.forEach(l=>g+=`<circle class="edot ${l.c}${l.c!=='n2'?' open':''}" cx="${x(11)}" cy="${y(l.v[11])}" r="${l.c!=='n2'?4:3.5}">${l.c!=='n2'?`<title>Dez · ${OPEN_TXT}</title>`:''}</circle>`);
  stackLabels(L).forEach(l=>g+=drawL(l,W-pr+END_GAP));
  const polys=o.lines.map(l=>l.v.map((n,k)=>[x(k),y(n)]));
  if(o.ref){const R=o.ref,pts=[];R.forEach((z,k)=>{const x0=k===0?x(0):(x(z.a-1)+x(z.a))/2,x1=k===R.length-1?x(11):(x(z.b)+x(z.b+1))/2;pts.push([x0,y(z.v)],[x1,y(z.v)]);});polys.push(pts);
    if(R.length>1&&!ph)polys.push(boxPoly({x:x(0),y:y(R[0].v)-7,a:'start'},labelW(`${o.refName} ${R[0].v}% até ${MONTH_NAME[R[0].b]}`)));const lz=R[R.length-1],mZ=(o.lines.find(l=>l.c==='ac')||o.lines[o.lines.length-1]).v[R.length>1?lz.a:0];polys.push(boxPoly({x:R.length>1?(x(lz.a-1)+x(lz.a))/2+4:x(0),y:mZ>lz.v?y(lz.v)+15:y(lz.v)-7,a:'start'},labelW(`${o.refName} ${lz.v}%`)));}
  if(!ph)o.lines.filter(l=>l.c==='ac').forEach(l=>{const gy=i=>{const z=(o.ref||[]).find(r=>i>=r.a&&i<=r.b);return z?z.v:goal;};
    l.v.forEach((n,i)=>{if(i===11)return;const t=SHORT(n),w=labelW(t,6.1),px=x(i),py=y(n),a=px-w/2<pl?'start':'middle',X=a==='start'?px-3:px;
      const up=[{x:X,y:py-8,a},{x:X,y:py-16,a}],dn=[{x:X,y:py+16,a},{x:X,y:py+24,a}],c=(gy(i)!=null&&n<gy(i)?[...dn,...up]:[...up,...dn]).filter(k=>k.y-10>=pt-12&&k.y<=H-pb-2),S=freeSpot(c,w,polys,10);
      if(!S)return;polys.push(boxPoly(S,w,10));g+=`<text class="pv ${l.c}" x="${S.x}" y="${S.y}" text-anchor="${S.a}">${t}</text>`;});});
  if(o.tipAt!=null)o.lines.forEach(l=>{if(l.c!=='n2')g+=`<circle class="dmdot ${l.c}" cx="${x(o.tipAt)}" cy="${y(l.v[o.tipAt])}" r="4"/>`;});
  if(o.sel!=null){const l=o.lines[o.lines.length-1];g+=selDot(x(o.sel),y(l.v[o.sel]),o.sel);}
  if(o.link)M12.forEach((m,i)=>g+=`<rect class="mhit" x="${bx0(i)}" y="0" width="${bx1(i)-bx0(i)}" height="${H}" tabindex="0" role="button" aria-pressed="${o.sel===i}" aria-label="${MONTH_NAME[i]}${i===OPEN_M?', '+OPEN_TXT:''}, ${PCT(o.lines[o.lines.length-1].v[i])}%" data-tip="${o.sel===i?'Clicar de novo mostra o ano todo':`${i===OPEN_M?`Dez · ${OPEN_TXT}. `:''}Clicar mostra as paradas de ${MONTH_NAME[i]}`}" ${nh(o.link(i))}/>`);
  return {svg:`<svg class="chart dmc" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria}">${g}</svg>`,xp:x(o.tipAt??0)/W*100,yp:y(92.2)/H*100,bx:x(o.sel??0)/W};};
const dmK=(c,t)=>`<span><i class="dmk ${c}"></i>${t}</span>`;
/* the chart block: title, the x that goes back to the cut, legend and the chart, or the bullet when the row has fewer than 3 months */
const dmBlock=(r,by,ph,gr)=>{const sel=r.p.get('sel'),all=DM_ALL[by],ALL=all[0].toUpperCase()+all.slice(1);const W=ph?360:1120,H=ph?230:300;
  const back=sel?`<span class="dmx" role="button" aria-label="Tirar ${sel} do gráfico" title="Voltar para ${all}" ${nh(withP(r,{sel:null,mt:null}))}>${I('x','s14')}</span>`:'';
  const title=sel?`<span class="dmt">${sel} contra o geral${back}</span>`:`Disponibilidade de ${all}`;
  if(sel==='Auto Center Selvíria'){const pos=v=>((v-DM.min)/(DM.max-DM.min)*100).toFixed(1);
    return {t:title,body:`<div class="kbul dmb ${ph?'ph':''}"><div class="kbulh"><b>94,1%</b><span>de 1 a 13 de dezembro, <b>1,1 p.p.</b> acima do contrato de 93%</span></div>
      <div class="kbult dmbt"><i class="dot" style="left:${pos(94.1)}%"></i><em style="left:${pos(93)}%"></em><span class="kbulg" style="left:${pos(93)}%">Contrato 93%</span></div>
      <div class="kbulx dmbx">${DM.ticks.map(t=>`<span style="left:${pos(t)}%">${t}%</span>`).join('')}</div>
      <p class="dmgen">${ALL}: 91,4% no mesmo período</p>
      <div class="kbulm"><span class="v" data-tip="Novembro: 93,8%, contrato 93%"><b>Nov</b> 93,8%</span><span class="v" data-tip="1 a 13 de dezembro: 94,1%, contrato 93%"><b>Dez</b> 94,1%</span></div>
      <p class="kbuln">A linha mês a mês aparece com 3 meses de dados. A Auto Center Selvíria entrou em novembro</p></div>`};}
  if(sel==='Agregado João Batista'){const c=dmSvg({w:W,h:H,ph,lines:[{v:D26,c:'gen'}],aria:`Disponibilidade de ${all} por mês`});
    return {t:title,body:`<div class="lgd dmlgd">${dmK('gen',`${ALL}, 2026`)}</div><div class="dmw">${c.svg}<div class="dmnone"><b>Sem disponibilidade do Agregado João Batista nos últimos 12 meses</b><span>O contrato começou em 14/12. A linha aparece no primeiro mês com horas contadas</span></div></div>`};}
  const mt=r.p.get('mt')!=null?+r.p.get('mt'):null,mes=r.p.get('mes')!=null?+r.p.get('mes'):null,mk={sel:mes,tail:mes!=null&&!ph,link:i=>withP(r,{mes:mes===i?null:String(i),mt:null})};
  const hint=ph?'':`<span class="dmhint">${I('cursor-click','s14')}Clicar num mês mostra as paradas dele</span>`;
  if(!sel){const c=dmSvg({...mk,w:W,h:H,ph,ref:[{a:0,b:11,v:FLEET_GOAL}],refName:'Meta',lines:[{v:D25,c:'n2'},{v:D26,c:'ac'}],aria:`Disponibilidade de ${all} por mês, 2026 e 2025, contra a meta de 93%`});
    return {t:title,bx:c.bx,body:`<div class="lgd dmlgd">${dmK('ac','2026')}${dmK('n2','2025')}${hint}</div><div class="dmw">${c.svg}</div>`};}
  const row=dmRow(gr.find(x=>x.l===sel));if(!row)return {t:title,body:''};
  const refName=row.own?'Contrato':'Meta',now=row.ref[row.ref.length-1].v;
  const c=dmSvg({...mk,w:W,h:H,ph,ref:row.ref,refName,tipAt:mt,lines:[{v:D26,c:'gen'},{v:row.v,c:'ac'}],aria:`Disponibilidade de ${sel} por mês contra ${all} e ${refName.toLowerCase()} de ${now}%`});
  let tip='';if(mt!=null){const v=row.v[mt],rv=refAt(row.ref,mt),d=v-rv,f=n=>n.toFixed(1).replace('.',','),z=f(Math.abs(d))==='0,0',o={h:`${sel} · ${MONTH_NAME[mt]}`,v:f(v)+'%',pill:[z?'0,0 p.p.':(d<0?'−':'+')+f(Math.abs(d))+' p.p.',z?'n':d<0?'d':'s'],ref:`${refName} em ${MONTH_NAME[mt]}: ${rv}%`,rows:[['gen',ALL,f(D26[mt])+'%']].concat(row.ly?[['ly',`${sel} em 2025`,f(row.ly[mt])+'%']]:[])};
    tip=ph?ctipP(o):`<div class="dmtip" style="left:calc(${c.xp.toFixed(1)}% - 14px);top:${c.yp.toFixed(1)}%">${ttip(o,'at')}</div>`;}
  return {t:title,bx:c.bx,body:`<div class="lgd dmlgd">${dmK('ac',sel)}${dmK('gen',ALL)}${hint}</div><div class="dmw">${c.svg}${ph?'':tip}</div>${ph?tip:''}`};};
/* the stopped hours of a cut in a month: the fleet size and the chart value give them, so the list's sentence closes on the chart point */
const MDAYS=[31,28,31,30,31,30,31,31,30,31,30,13];
const DM_SIZE={t:{'Frota própria':260,'Rota Verde':120,'Trans Ribas':80,'Via Florestal':60,'TransLeste':50,'Expresso Pantanal':48,'TransCerrado':30,'Rodo Norte':20},
  u:{'Três Lagoas':220,'Inocência':140,'Selvíria':120,'Ribas do Rio Pardo':98,'Água Clara':66,'Base Curitiba':24},tipo:{'Rodotrem':244,'Cavalo':214,'Bitrem':150,'Dolly':60}};
const sizeOf=(by,l)=>by==='o'?(OFIC.find(x=>x[0]===l)||[])[4]:(DM_SIZE[by]||{})[l];
const HN=n=>n.toLocaleString('pt-BR');
const lostOf=(n,i,v)=>{const h=n*MDAYS[i]*24,plan=Math.round(h*.0129),base=h-plan;return {plan,base,lost:Math.round(base*(1-v/100))};};
/* what narrows a card under a chart: the band (and the highlighted row) say it above, the sentence names it, so the notebook header only offers the way back; the phone, with the chart off screen, keeps a sticky line */
const mClear=(items,ph)=>!items.length?'':ph?`<div class="mstk"><div class="mchipbar mline">${items.map(x=>`<span class="mlr"><b>${x[0]}</b><span class="lk mclr" role="button" ${nh(x[2])}>${x[1]}</span></span>`).join('')}</div></div>`:`<span class="mclrs">${items.map(x=>`<span class="lk mclr" role="button" ${nh(x[2])}>${x[1]}</span>`).join('')}</span>`;
/* a month click on Disponibilidade lists the stops of that month, the same list as the Ficha: longest first, each opening the asset's Ficha in that month.
   Above it, one row of cause chips with their hours; the sentence compares the month once with the cut's average of the 12 months before */
const PFX={'Rota Verde':'RTV','Trans Ribas':'TRB','Via Florestal':'VFL','TransLeste':'TLS','Expresso Pantanal':'EXP','Frota própria':'FPR','TransCerrado':'TRC','Rodo Norte':'RDN'};
const CZ={peca:'Esperando peça',rep:'Reparo',ofi:'Esperando a oficina',soc:'Socorro',out:'Outros'};
const CZ_WHY={peca:['Esperando lona de freio','Esperando mola de retorno','Esperando cuíca'],rep:['Reparo de motor','Reparo de freio','Reparo de suspensão','Reparo de pneus e rodagem','Reparo de lanterna'],ofi:['Esperando box na oficina','Esperando mecânico'],soc:['Socorro na estrada'],out:['Vistoria e documentos']};
const CZ_AVG={peca:120,rep:80,ofi:40,soc:30,out:24};
const CZ_NOW={all:{peca:.41,rep:.42,ofi:.079,soc:.047,out:.044},'Rota Verde':{peca:.58,rep:.24,ofi:.07,soc:.065,out:.045},'Base Curitiba':{ofi:.345,peca:.3,soc:.173,rep:.159,out:.023},'Rodo Norte':{peca:.457,rep:.36,soc:.183}};
const split=(tot,sh)=>{const raw=sh.map(x=>tot*x),fl=raw.map(Math.floor);const left=tot-fl.reduce((a,b)=>a+b,0);raw.map((v,i)=>[v-fl[i],i]).sort((a,b)=>b[0]-a[0]).slice(0,left).forEach(([,i])=>fl[i]++);return fl;};
const prev12=(v,ly,i)=>{const a=[...(ly||[]).slice(i+1),...v.slice(0,i)];return a.length>=3?a.reduce((x,y)=>x+y,0)/a.length:null;};
const durTxt=h=>{const d=Math.floor(h/24),r=h%24;return d?`${d} ${d===1?'dia':'dias'}${r?` e ${r} ${r===1?'hora':'horas'}`:''}`:`${r} ${r===1?'hora':'horas'}`;};
const PAGE=8,FEW_STOPS=20;
/* the light big number of the stopped hours, with one quiet line under it */
const stopBig=(h,sub)=>`<div class="dsbig"><div class="dsn"><b>${h}</b><span>${h==='1'?'hora parada':'horas paradas'}</span></div><p class="dssub">${sub}</p></div>`;
/* the stops of a cut: the month (or 12 months), the cause chips with their hours, the comparison with the average, the stops longest first */
const stopsModel=(r,by,gr)=>{const sel=r.p.get('sel'),mes=r.p.get('mes')!=null?+r.p.get('mes'):null,cz=r.p.get('cz');
  const rowG=sel?gr.find(x=>x.l===sel):null,row=rowG&&sizeOf(by,sel)?dmRow(rowG):null;if(sel&&!row)return null;
  const n=row?sizeOf(by,sel):668,vAt=i=>row?row.v[i]:D26[i];
  const months=mes!=null?[mes]:[...Array(12).keys()],lost=months.reduce((a,i)=>a+lostOf(n,i,vAt(i)).lost,0);
  const SH=CZ_NOW[sel]||CZ_NOW.all,keys=Object.keys(SH),hs=split(lost,keys.map(k=>SH[k]));
  const causes=keys.map((k,j)=>({k,h:hs[j],c:Math.max(hs[j]>0?1:0,Math.round(hs[j]/CZ_AVG[k]))})).filter(x=>x.h>0).sort((a,b)=>(a.k==='out')-(b.k==='out')||b.h-a.h);
  const count=causes.reduce((a,x)=>a+x.c,0);
  /* one comparison, with the average of the 12 months before, only for a chosen month with enough stops and a real difference */
  const av=mes!=null?(row?prev12(row.v,row.ly,mes):prev12(D26,D25,mes)):null,ref=av!=null&&count>=FEW_STOPS?lostOf(n,mes,av).lost:null;
  const diff=ref!=null?lost-ref:0,dir=ref!=null&&Math.abs(diff)>ref*.05?(diff>0?1:-1):0;
  const cur=causes.find(x=>x.k===cz)||null,miss=!!cz&&!cur;
  const carriers=by==='t'&&sel?[sel]:Object.keys(PFX).filter(c=>c!=='Rodo Norte'||sel==='Rodo Norte');
  const pool=cur?[cur]:causes,tot=miss?0:cur?cur.c:count;
  /* the longest stops of the period, made up for the demo, never longer than a month */
  const list=lim=>{const L=[];for(let k=0;k<Math.min(tot,lim);k++){const x=pool[k%pool.length],i=months[(k*5+3)%months.length],cap=MDAYS[i]*24,h=Math.max(4,Math.min(cap-24,Math.round(Math.min(cap*.72,x.h*.25,CZ_AVG[x.k]*6)*Math.pow(.88,k)))),days=Math.ceil(h/24),start=Math.max(1,MDAYS[i]-days-(k*3)%Math.max(1,MDAYS[i]-days)),c=carriers[(k*3+i)%carriers.length],w=CZ_WHY[x.k];
    L.push({h,i,start,c,now:i===11&&k%4===0,pl:`${PFX[c]||'SUZ'}${(k*7+i)%9+1}${'ABCDEFGHJK'[(k*3+i)%10]}${String(10+(k*29+i*7)%89).padStart(2,'0')}`,why:w[(k+i)%w.length]});}
    return L.sort((a,b)=>b.h-a.h);};
  return {sel,mes,cz,row,n,lost,causes,count,dir,diff,cur,miss,tot,list,carriers};};
const ddtOf=x=>`${String(x.start).padStart(2,'0')}/${String(x.i+1).padStart(2,'0')}`;
const durShort=h=>h<24?`${h} ${h===1?'hora':'horas'}`:`${Math.round(h/24)} ${Math.round(h/24)===1?'dia':'dias'}`;
const CZ_OF={peca:'esperando peça',rep:'em reparo',ofi:'esperando a oficina',soc:'de socorro',out:'por outros motivos'};
const stopsNoun=(n,k)=>`${n===1?'parada':'paradas'}${k?' '+CZ_OF[k]:''}`;
const TOP_STOPS=5;
const stopChips=(r,m,ph,by,sel)=>{const goF=m.cur&&m.cur.k==='peca'?`<span class="lk dsgo" ${nv(`pecas?${by==='t'&&sel?'t='+sel+'&':''}from=disp${m.mes!=null?'&mes='+m.mes:''}`)}>Ver nas Faltas${I('caret-right','s12')}</span>`:'';
  const qchip=(lab,k,on1,h)=>`<span class="dsq ${on1?'on':''}" role="button" aria-pressed="${on1}" ${nh(withP(r,{cz:k}))}>${lab}${h!=null?`<span class="dsh">${HN(h)} h</span>`:''}</span>`;
  return `<div class="dscs">${qchip('Todas',null,!m.cz)}${m.causes.map(x=>qchip(CZ[x.k],x.k,m.cur===x,x.h)).join('')}${ph?'':goF}</div>${ph&&goF?`<div class="dsgo2">${goF}</div>`:''}`;};
const stopsCard=(r,by,gr,ph,bx)=>{const m=stopsModel(r,by,gr);if(!m)return '';const {sel,mes,count}=m,ALLN=DM_ALL[by];
  const MN=i=>MONTH_NAME[i],MC=i=>MN(i)[0].toUpperCase()+MN(i).slice(1);
  const clr=[];if(sel)clr.push([sel,`Ver ${ALLN}`,withP(r,{sel:null,mt:null,cz:null})]);if(mes!=null)clr.push([MC(mes),'Ver o ano todo',withP(r,{mes:null,cz:null})]);
  const B=mes!=null&&!ph,on=sel||mes!=null,title=`Paradas${sel?` ${by==='t'||by==='o'||/^Base /.test(sel)?'da':'de'} ${sel}`:''} ${mes==null?'em 12 meses':`em ${MN(mes)}`}`;
  let fact='';if(mes!=null&&count){
    fact=stopBig(HN(m.lost),`${count===1?'1 parada':`${HN(count)} paradas`}${m.dir?` · <span class="${m.dir>0?'tnd':'tns'}">${HN(Math.abs(m.diff))} a ${m.dir>0?'mais':'menos'} que a média</span>`:''}`);}
  const few=mes!=null&&count>0&&count<FEW_STOPS?`<div class="nt p few sb dsfew">${I('warning','s14')}<span title="O número pode mudar com mais paradas"><b>Só ${count} ${count===1?'parada':'paradas'} até agora.</b> A comparação com a média aparece a partir de ${FEW_STOPS} paradas</span></div>`:'';
  const chips=count?`<div class="dshead">${stopChips(r,m,ph,by,sel)}</div>`:'';
  /* the five longest as a ranking: the bar is the duration against the longest; the rest on the Paradas page */
  const L=m.list(TOP_STOPS),mx=L.length?L[0].h:1;
  const all=m.tot>L.length?`<div class="dsall"><span class="lk" ${nv(`paradas?${new URLSearchParams(Object.fromEntries([['by',by],['sel',sel],['mes',mes],['cz',m.cz]].filter(x=>x[1]!=null))).toString()}`)}>Ver as ${HN(m.tot)} ${stopsNoun(m.tot,m.cz)}${I('caret-right','s12')}</span></div>`:'';
  const tl=count?`<div class="dsrks">${L.map(x=>`<div class="dsrk ${x.now?'now':''}" role="link" ${nv(`ficha?pl=${x.pl}&m=${x.i}`)}><div class="dsrt"><b><span class="dspl">${x.pl}</span><span class="dsw">${x.why}</span></b><span class="mut">${ddtOf(x)}${x.now?' · parado agora':''}${by==='t'&&sel?'':' · '+x.c}</span></div><div class="dsrb"><span class="dsbt"><i style="width:${(x.h/mx*100).toFixed(1)}%"></i></span><span class="dsbv">${durShort(x.h)}</span></div>${I('caret-right','s14')}</div>`).join('')}</div>${all}`:`<div class="mempty">${mes!=null?`Nenhuma parada no mês`:'Nenhuma parada no período'}</div>`;
  return `<div class="isl p mlist ${ph?'phc ph':''} ${on?'on':''} ${B?'mB':''}" style="--mx:${(bx||0).toFixed(4)}">${B?'<i class="mcon"></i>':''}${ph?`<div class="ph3row"><b class="ph3"><span>${title}</span></b>${mClear(clr,0)}</div>${mClear(clr,1)}`:`<div class="ch"><div class="cht mlt"><h3>${title}</h3>${mClear(clr,0)}</div></div>`}${fact}${few}${chips}${tl}</div>`;};

/* any row: its own months (made-up demo shape ending at the row's value and 2025), its contract or the fleet goal */
const dmRow=x=>{if(!x)return null;const k=DM_ROWS[x.l];if(k)return {...k,own:x.own};
  const bend=(base,end)=>base.map((d,i)=>+(d+(end-base[11])*(0.3+0.7*i/11)).toFixed(1));
  return {v:bend(D26,x.v),ly:x.ly!=null?bend(D25,x.ly):null,ref:[{a:0,b:11,v:x.g}],own:x.own};};

/* ---------- Disponibilidade ---------- */
const DREL=[['conf','Confiabilidade','18.400 km entre falhas, contra a meta de 20 mil km','as falhas que param os ativos','kef'],['idade','Idade e renovação','29 ativos passaram da idade de renovação','o efeito da idade na disponibilidade','age'],['tam','Utilização e tamanho da frota','Km por ativo e reserva de cada unidade','a reserva que cobre parado','dotplot']];
const dispO=(r,dev)=>{const by=r.p.get('by')||'t',ph=dev==='phone';
  const PIN={'t:Rota Verde':['7 rodotrens parados por lona','1 a 13 de dezembro · 7 OS esperando lona','recorte?t=Rota Verde&m=lona'],'u:Água Clara':['7 rodotrens da Rota Verde parados por lona','1 a 13 de dezembro · 7 OS esperando lona','recorte?t=Rota Verde&m=lona'],'tipo:Cavalo':['23 acima da idade de renovação','Data de compra de 214 cavalos','recorte?k=cav23'],'tipo:Rodotrem':['7 parados por lona','1 a 13 de dezembro · 7 OS esperando lona','recorte?t=Rota Verde&m=lona']};
  const set=by==='u'?UNID:by==='tipo'?TIPO:by==='o'?OFIC:TRANSP;
  const own=by==='t'||by==='o',ofi=by==='o';const goalOf=x=>ofi?(x[3]??FLEET_GOAL):x[4];const rows=set.map(x=>({l:x[0],v:x[1],ly:x[2],d:PCT(x[1])+'%',goal:own?goalOf(x):null,goalTip:own?(ofi&&x[3]==null?`Meta geral: ${FLEET_GOAL}%`:`Contrato da ${x[0]}: ${goalOf(x)}%`):null,tip:ofi?`${x[4]} ativos sob contrato · das ${x[5]} horas paradas, ${x[6]} foram em OS da oficina`:null,bad:x[1]<(own?goalOf(x):FLEET_GOAL),emph:by==='t'&&x[0]==='Rota Verde'||by==='o'&&x[0]==='Oficina Ribas'||by==='u'&&x[0]==='Água Clara'||by==='tipo'&&x[0]==='Cavalo',nav:by==='t'?(x[0]==='Rota Verde'?'recorte?t=Rota Verde&m=lona':`recorte?t=${x[0]}`):by==='tipo'&&x[0]==='Cavalo'?'idade':by==='u'&&x[0]==='Água Clara'?'recorte?t=Rota Verde&m=lona':null,pill:PIN[by+':'+x[0]]}));
  const C=cgState(r),subj={t:'Rota Verde',o:'Oficina Ribas',u:'Água Clara',tipo:'Cavalo'}[by],sr=set.find(x=>x[0]===subj);
  const cgv={who:subj,now:PCT(sr[1])+'%',ly:PCT(sr[2])+'%',ref:own?{role:'Contrato',detail:`dela, ${goalOf(sr)}%`}:{role:'Meta',detail:`${FLEET_GOAL}%`}};
  const annD=ph1=>!ph1||C.k==='pontos'?{row:subj,marks:cgMarks('pontos',cgv,ph1,C.step)}:null;
  const gm=grpMenu(r,ph,'Disponibilidade por',[['t','transportadora',`${TRANSP.length} transportadoras`,withP(r,{by:null,gm:null})],['o','oficina',`${OFIC.length} oficinas`,withP(r,{by:'o',gm:null})],['u','unidade',`${UNID.length} unidades`,withP(r,{by:'u',gm:null})],['tipo','tipo',`${TIPO.length} tipos`,withP(r,{by:'tipo',gm:null})]],by);
  const tt=gm.t,sg='',dir=r.p.get('v')||'b',hasLy=rows.some(x=>x.ly!=null);
  const gr=set.map(x=>{const g=own?goalOf(x):FLEET_GOAL;return {l:x[0],v:x[1],ly:x[2],g,own:own&&!(ofi&&x[3]==null),mix:own,nav:rows.find(y=>y.l===x[0]).nav};});
  const sel=r.p.get('sel'),pick=l=>withP(r,{sel:l===sel?null:l,mt:null});
  const NOD=sel==='Agregado João Batista'?`<div class="gbr clk on"><span class="gpl">Agregado João Batista</span><span class="gbt"><s></s><em class="dmnd">Sem horas no período</em></span><span class="gbv">Sem dado · contrato 90%</span><span></span></div>`:'';
  const dirW=ph1=>rankB(gr,{span:ph1?12:8,ph:ph1,tip:ph1?null:r.p.get('tip'),pick,sel,extra:NOD});
  const dm=ph1=>dmBlock(r,by,ph1,gr);
  const below=gr.filter(x=>x.v<x.g),worst=[...gr].sort((a,b)=>(a.v-a.g)-(b.v-b.g))[0];
  const belowK={n:{o:'Oficinas abaixo do contrato',u:'Unidades abaixo da meta',tipo:'Tipos abaixo da meta'}[by],v:String(below.length),u:`de ${gr.length}`,j:below.length?['d',`${worst.l}, ${PCT(worst.g-worst.v)} p.p. abaixo ${worst.own?'do':'da'} ${refOf(worst)}`]:['m','Nenhuma abaixo'],def:'',alt:[]};
  const lgdTxt=ofi?'Contrato de cada oficina':own?'Contrato de cada transportadora':'Meta 93%';
  return {fb:fbA(),c:['Rota Verde responde por 1,0 dos 1,6 p.p. abaixo da meta','120 ativos, 18% dos ativos do recorte'],
    k:[{n:'Disponibilidade de todos os ativos',v:'91,4',u:'%',tr:['down','0,8 p.p. vs 2025','0,8 ponto percentual: era 92,2% de 1 a 13 de dezembro de 2025','d'],j:['d','<span><b>1,6 p.p.</b> abaixo da meta de 93%</span>'],def:'Horas em que o ativo pode rodar, sobre as horas do período, sem a parada programada',alt:[]},
      by==='t'?{n:'Transportadoras abaixo do contrato',v:'4',u:NOD?'de 8':'de 7',j:['d','Rota Verde, 5,8 p.p. abaixo do contrato de 94%'],def:'',alt:[]}:belowK,
      {n:'Parados agora',v:'38',u:'de 668',j:['m','14 esperando peça'],lk:['Ver os 38 parados agora','recorte'],def:'',alt:[]}],
    sheet:gm.sheet,
    blocks:[{t:tt,cg:null,w:()=>dir?dirW(0):`<div class="flcrow">${rankLgd(lgdTxt,1,hasLy)}</div>`+rank(rows,{min:86,max:97,goal:own?null:FLEET_GOAL,ticks:[86,88,90,92,94,96],fy:v=>v+'%',ph,ann:annD(0)}),cgv,p:()=>dir?dirW(1):rank(rows,{min:86,max:97,goal:own?null:FLEET_GOAL,ticks:[],fy:v=>PCT(v)+'%',ph:1,ann:annD(1)})+rankLgd(lgdTxt,1,hasLy),table:!ph},
      {t:dm(0).t,pt:dm(1).t,w:()=>dm(0).body,p:()=>dm(1).body,table:!ph},{raw:1,w:()=>stopsCard(r,by,gr,0,dm(0).bx),p:()=>stopsCard(r,by,gr,1,0)}],
    rel:DREL,
    et:'A disponibilidade aparece quando houver ativos cadastrados',eh:'Cadastre os veículos ou importe a carteira',ea:'Cadastrar ativos',ei:'truck'};};

/* ---------- Confiabilidade ---------- */
/* brake failures by component: 2026, 2025; they add up to the 44 brake failures */
const BRK=[['Lona de freio',21,14],['Tambor',9,8],['Cuíca',6,6],['Válvula',5,4],['Outros',3,3]];
const BRKT=['brk1','brk2','brk3','brk4','brk5'];
const brkSegs=()=>BRK.map((x,i)=>({l:x[0],v:x[1],cls:BRKT[i],tip:`${x[0]}: ${x[1]} falhas, ${x[2]} em 2025`,nav:i===0?'pecas?t=Rota Verde&lona=1':null,lab:i===0?`Lona ${x[1]}`:`${x[0]} ${x[1]}`}));
const SYS_NONE='<p class="flsysnone">4 falhas sem o sistema na OS · <a data-nav="recorte?k=rv17">Completar</a></p>';
const sysChart=ph=>rankLgd()+rank(SYS.map(x=>({l:x[0],v:x[1],ly:x[2],d:String(x[1]),emph:x[0]==='Freio',segs:x[0]==='Freio'?brkSegs():null,pillAt:null,pill:null,tip:x[0]==='Freio'?null:`${x[0]}: ${x[1]} falhas, ${x[2]} em 2025`})),{min:0,max:50,ticks:[0,10,20,30,40,50],fy:v=>String(v),unit:'falhas',ph});
const brkComp=ph=>rankLgd()+rank(BRK.map(x=>({l:x[0],v:x[1],ly:x[2],d:String(x[1]),emph:x[0]==='Lona de freio',nav:x[0]==='Lona de freio'?'pecas?t=Rota Verde&lona=1':null,pill:x[0]==='Lona de freio'?['A lona que falta em Água Clara','Estoque de lona abaixo do mínimo desde 9 de novembro','pecas?t=Rota Verde&lona=1']:null})),{min:0,max:30,ticks:[0,10,20,30],fy:v=>String(v),unit:'falhas',ph});
const SYS=[['Freio',44,35],['Pneu e rodagem',30,31],['Suspensão',22,20],['Elétrica',19,21],['Motor',15,16],['Outros',12,13]];
const KEF26=[19.8,19.5,19.9,20.6,21.0,21.2,20.8,20.4,20.1,19.2,18.7,18.4],KEF25=[18.6,18.4,18.9,19.4,19.8,20.0,19.6,19.2,18.8,17.9,17.5,17.3];
/* km between failures by model year, grouped by kind: name, km, brake failures, link */
/* name, km between failures, brake failures, link, all failures (km run = km between failures x failures) */
const MODY=[['Cavalo',[['Cavalo 2016',12900,6,null,12],['Cavalo 2017',13600,5,null,11],['Cavalo 2020',22100,3,null,18],['Cavalo 2022',27400,1,null,12],['Outros cavalos',25800,2,null,27]]],['Rodotrem',[['Rodotrem 2017',9800,18,'recorte?k=rv17',28],['Rodotrem 2019',14200,7,null,16],['Outros rodotrens',21300,2,null,18]]]];
const grank=(groups,o)=>(o.ph?'':rank([],o))+groups.map(g=>`<div class="flgrh"><b>${g.h}</b>${g.note?`<span>${g.note}</span>`:''}</div>`+rank(g.rows,{...o,noAx:1})).join('');
/* who explains the gap: a bridge from the goal to the fleet; each step is a model's weighted share of the gap */
const KGOAL=20000,F1k=v=>(Math.round(v/100)/10).toLocaleString('pt-BR',{minimumFractionDigits:1});
const kAgg=xs=>{const km=xs.reduce((a,x)=>a+x[1]*x[4],0),f=xs.reduce((a,x)=>a+x[4],0);return {kef:km/f,f,br:xs.reduce((a,x)=>a+x[2],0)};};
const KALL=MODY.flatMap(g=>g[1]),KFLEET=kAgg(KALL);
const kStep=(l,names,short)=>{const xs=KALL.filter(x=>names.includes(x[0])),a=kAgg(xs);return {l,short,xs,v:xs.reduce((t,x)=>t+x[4]/KFLEET.f*(x[1]-KGOAL),0),...a};};
const KSTEPS=[kStep('Rodotrem 2017',['Rodotrem 2017'],'Rod. 2017'),kStep('Rodotrem 2019',['Rodotrem 2019'],'Rod. 2019'),kStep('Cavalo 2016',['Cavalo 2016'],'Cav. 2016'),kStep('Cavalo 2017',['Cavalo 2017'],'Cav. 2017'),kStep('Cavalo 2020 e 2022',['Cavalo 2020','Cavalo 2022'],'Cav. 2020 e 22'),kStep('Cavalo, outros anos',['Outros cavalos'],'Cav., outros'),kStep('Rodotrem, outros anos',['Outros rodotrens'],'Rod., outros')];
const kSg=v=>(v<0?'−':'+')+F1k(Math.abs(v));
const kTip=s=>{const one=s.xs.length===1?s.xs[0]:null;return `${s.l}: ${(one?one[1]:Math.round(s.kef/100)*100).toLocaleString('pt-BR')} km entre falhas, ${s.br} ${s.br===1?'falha':'falhas'} de freio · ${s.v<0?'tira':'soma'} ${F1k(Math.abs(s.v))} mil km ${s.v<0?'do':'ao'} resultado`;};
const kCgv=()=>{const rv=KSTEPS[0];return {ref:`${F1k(KGOAL)} mil km`,step:`${rv.l} tira ${F1k(Math.abs(rv.v))} mil km do resultado`,tot:`${F1k(KFLEET.kef)} mil km`,diff:`${F1k(Math.abs(KFLEET.kef-KGOAL))} mil km ${KFLEET.kef<KGOAL?'abaixo':'acima'} da meta`};};
const kBridge=(ph,r)=>{const C=r?cgState(r):{},ann=!ph||C.k==='ponte'?cgMarks('ponte',kCgv(),ph,C.step):null,mk=n=>ann&&ann.find(m=>m.n===n);let run=KGOAL;const st=KSTEPS.map(s=>{const a=run;run+=s.v;return {...s,a,b:run,link:s.l==='Rodotrem 2017'?'recorte?k=rv17':null};});
  const meta={l:'Meta',v:KGOAL,tot:1,tip:'Meta: 20 mil km entre falhas, definida em Metas e alertas'},frota={l:'Todos os ativos',v:KFLEET.kef,tot:1,tip:`Todos os ativos: ${(Math.round(KFLEET.kef/100)*100).toLocaleString('pt-BR')} km entre falhas, ${KFLEET.f} falhas no período`};
  const cls=s=>s.l==='Rodotrem 2017'?'subj':s.v<0?'lo':'hi';
  if(ph){const lo=15000,hi=21000,x=v=>((v-lo)/(hi-lo)*100).toFixed(1);
    const tot=(t,n)=>`<div class="brr tot ${mk(n)?'cgk':''}" data-tip="${t.tip}"><span class="brl">${t.l}</span><span class="brt"><i style="left:0;width:${x(t.v)}%"></i><s></s>${mk(n)?cgMark(mk(n),x(t.v)/2,null,'dn'):''}</span><b>${F1k(t.v)} mil</b></div>`;
    return `<div class="chart brp ${ann?'cgdim':''}"><div class="bru">mil km · eixo a partir de 15</div>${tot(meta,1)}${st.map((s,k)=>`<div class="brr ${cls(s)} ${s.link?'clk':''} ${k===0&&mk(2)?'cgk':''}" ${s.link?nv(s.link):''} data-tip="${kTip(s)}"><span class="brl">${s.l}</span><span class="brt"><i style="left:${x(Math.min(s.a,s.b))}%;width:${Math.abs(x(s.b)-x(s.a)).toFixed(1)}%"></i>${k===0&&mk(2)?cgMark(mk(2),x(Math.min(s.a,s.b)),null,'dn out'):''}</span><b>${kSg(s.v)}</b></div>`).join('')}${tot(frota,3)}</div>`;}
  const W=1120,H=290,pl=axW(['21 mil km'])+10,pb=40,pt=26,lo=15,hi=21,y=v=>pt+(H-pt-pb)*(1-(v/1000-lo)/(hi-lo)),n=st.length+2,bw=(W-pl-8)/n,bwi=bw*.56,cx=i=>pl+bw*i+bw/2;
  let g=[15,16,17,18,19,20,21].map(t=>`<line class="gr${t===lo?' b0':''}" x1="${pl}" x2="${W}" y1="${y(t*1000)}" y2="${y(t*1000)}"/><text class="ax tk" x="0" y="${y(t*1000)+4}">${t} mil km</text>`).join('');
  const brk=xc=>`<path class="brk" d="M${xc-bwi/2-3} ${y(15400)+4} l${bwi/4+1.5} -5 l${bwi/4+1.5} 5 l${bwi/4+1.5} -5 l${bwi/4+1.5} 5"/>`;
  const totBar=(t,i,c)=>`<g class="brg ${c} ${ann?'cgk':''}" data-tip="${t.tip}"><rect x="${cx(i)-bwi/2}" y="${y(t.v)}" width="${bwi}" height="${y(15000)-y(t.v)}" rx="3"/>${brk(cx(i))}<text class="brv" x="${cx(i)}" y="${y(t.v)-7}" text-anchor="middle">${F1k(t.v)} mil km</text><text class="ax" x="${cx(i)}" y="${H-20}" text-anchor="middle">${t.l}</text></g>`;
  g+=totBar(meta,0,'tot meta');
  st.forEach((s,k)=>{const i=k+1,top=Math.max(s.a,s.b),bot=Math.min(s.a,s.b);
    g+=`<line class="brc" x1="${cx(i-1)+bwi/2}" x2="${cx(i)-bwi/2}" y1="${y(s.a)}" y2="${y(s.a)}"/>`;
    g+=`<g class="brg ${cls(s)} ${s.link?'clk':''} ${ann&&k===0?'cgk':''}" ${s.link?nv(s.link):''} data-tip="${kTip(s)}"><rect x="${cx(i)-bwi/2}" y="${y(top)}" width="${bwi}" height="${Math.max(2,y(bot)-y(top))}" rx="3"/><text class="brv" x="${cx(i)}" y="${s.v<0?y(bot)+15:y(top)-7}" text-anchor="middle">${kSg(s.v)} mil km</text>${s.short.includes(' e ')?`<text class="ax" x="${cx(i)}" y="${H-20}" text-anchor="middle">${s.l.split(' e ')[0]}</text><text class="ax" x="${cx(i)}" y="${H-6}" text-anchor="middle">e ${s.l.split(' e ')[1]}</text>`:`<text class="ax" x="${cx(i)}" y="${H-20}" text-anchor="middle">${s.l}</text>`}</g>`;});
  g+=`<line class="brc" x1="${cx(n-2)+bwi/2}" x2="${cx(n-1)-bwi/2}" y1="${y(st[st.length-1].b)}" y2="${y(st[st.length-1].b)}"/>`;
  g+=totBar(frota,n-1,'tot frota');
  const svg=`<svg class="chart brw ${ann?'cgdim':''}" viewBox="0 0 ${W} ${H}">${g}</svg>`;if(!ann)return svg;const s0=st[0],P=(xx,yy)=>[(xx/W*100).toFixed(1),(yy/H*100).toFixed(1)];
  const at=[P(cx(0)+bwi/2,y(16500)),P(cx(1)+bwi/2,y((s0.a+s0.b)/2)),P(cx(n-1)-bwi/2,y(16500))];
  return `<div class="cgwrap">${svg}${ann.map(m=>cgMark(m,at[m.n-1][0],at[m.n-1][1],m.n===3?'lt':'rt')).join('')}</div>`;};
const confO=(r,dev)=>{const ph=dev==='phone';const W=ph?360:1120,H=ph?200:240;
  let ch=lineM(ph?M12.map(m=>m[0]):M12,null,{w:W,h:H,min:16,max:22,ticks:[16,18,20,22],fy:t=>ph?String(t):`${t} mil km`,endFmt:v=>Math.round(v*1000).toLocaleString('pt-BR')+' km',series:[{v:KEF26,c:'ac'},{v:KEF25,c:'n2 prev'}],ref:20,refLabel:'Meta 20 mil km',refPos:null,refDy:ph?14:6,bands:[]});if(ph)ch=withUnit(ch,'mil km');
  return {c:['Rodotrem 2017 roda 9.800 km entre uma falha e outra','Freio: 9 falhas a mais que em 2025'],
    k:[{n:'Km entre falhas',v:'18.400',u:'km',tr:['up','6% vs 2025','1 a 13 de dezembro de 2025: 17.300 km','ok'],j:['d','<span><b>8%</b> abaixo da meta de 20 mil km</span>'],def:'Km rodados divididos pelas falhas do período',alt:[]},
      {n:'Falhas no período',v:'142',tr:['up','4% vs 2025','1 a 13 de dezembro de 2025: 136','d'],def:'',alt:[]},
      {n:'Falhas de freio',v:'44',tr:['up','26% vs 2025','1 a 13 de dezembro de 2025: 35','d'],j:['m','44 das 142 falhas no período'],def:'',alt:[]}],
    blocks:[{t:'Km entre falhas',w:()=>`<div class="lgd">${LGD_YOY}</div>`+ch,p:()=>ch,table:!ph},
      {t:'Km entre falhas, da meta ao resultado',cg:'ponte',w:()=>kBridge(0,r),p:()=>kBridge(1,r),cgv:kCgv()},
      {t:'Falhas por sistema',w:()=>sysChart(ph)+SYS_NONE,p:()=>sysChart(1)+SYS_NONE,table:!ph,foot:['Ver os 31 ativos com falha',nv('recorte?k=rv17')]}],
    rel:[['disp','Disponibilidade','Disponibilidade em 91,4%, abaixo da meta de 93%','o efeito das falhas','dotplot'],['idade','Idade e renovação','Cavalos acima de 8 anos param 70% mais que os outros','falha que cresce com a idade','age'],['tam','Utilização e tamanho da frota','Três Lagoas roda 15% menos por ativo','o km rodado por ativo','dotplot']],
    et:'O km entre falhas aparece com 90 dias de km lido ou 20 falhas',eh:'Enquanto isso, a disponibilidade já vale',ei:'wrench'};};

/* Confiabilidade with fewer than 3 months with failures (demo-like): the km chart is a bar against the goal with the months as chips, each saying what the data says (no history, no failure recorded, no km read, the value); the line comes from 3 months on */
const ONE_M=[['Ago','none'],['Set','none'],['Out','nokm'],['Nov','none'],['Dez',900]];
const oneB=ph=>{const pct=v=>(v/22000*100).toFixed(1);
  return `<div class="kbul ${ph?'ph':''}"><div class="kbulh"><b>900 km</b><span>entre falhas em dezembro, <b>95%</b> abaixo da meta</span></div>
  <div class="kbult"><i style="width:${pct(900)}%"></i><em style="left:${pct(20000)}%"></em><span class="kbulg" style="left:${pct(20000)}%">Meta 20 mil km</span></div>
  <div class="kbulx"><span>0</span><span style="left:${pct(10000)}%">10 mil km</span></div>
  <div class="kbulm">${ONE_M.map(([m,v])=>{const W={none:['nenhuma falha registrada','sem registro'],nokm:['sem km lido','sem km lido']}[v];return `<span class="${W?'z':'v'}" data-tip="${m}: ${W?W[0]:'900 km entre falhas'}"><b>${m}</b> ${W?W[ph?1:0]:'900 km'}</span>`;}).join('')}</div>
  <p class="kbuln">A linha mês a mês aparece com 3 meses com falha</p></div>`;};
const oneBridge=ph=>{const steps=[['Cavalo',-19700,'subj'],['Bitrem',600,'hi']];
  if(ph){const x=v=>(v/21000*100).toFixed(1);let run=20000;
    const tot=(l,v)=>`<div class="brr tot"><span class="brl">${l}</span><span class="brt"><i style="left:0;width:${x(v)}%"></i></span><b>${F1k(v)} mil</b></div>`;
    return `<div class="chart brp"><div class="bru">mil km</div>${tot('Meta',20000)}${steps.map(([l,v,c])=>{const a=run;run+=v;return `<div class="brr ${c}"><span class="brl">${l}</span><span class="brt"><i style="left:${x(Math.min(a,run))}%;width:${Math.max(1,Math.abs(x(run)-x(a)))}%"></i></span><b>${kSg(v)}</b></div>`;}).join('')}${tot('Todos os ativos',900)}</div>`;}
  const W=1120,H=250,pl=80,pb=34,pt=26,y=v=>pt+(H-pt-pb)*(1-v/21000),n=4,bw=(W-pl-8)/n,bwi=bw*.5,cx=i=>pl+bw*i+bw/2;
  let g=[0,5,10,15,20].map(t=>`<line class="gr${t===0?' b0':''}" x1="${pl}" x2="${W}" y1="${y(t*1000)}" y2="${y(t*1000)}"/><text class="ax tk" x="0" y="${y(t*1000)+4}">${t} mil km</text>`).join('');
  const tb=(l,v,i,c)=>`<g class="brg ${c}"><rect x="${cx(i)-bwi/2}" y="${y(v)}" width="${bwi}" height="${y(0)-y(v)}" rx="3"/><text class="brv" x="${cx(i)}" y="${y(v)-7}" text-anchor="middle">${F1k(v)} mil km</text><text class="ax" x="${cx(i)}" y="${H-12}" text-anchor="middle">${l}</text></g>`;
  g+=tb('Meta',20000,0,'tot meta');let run=20000;
  steps.forEach(([l,v,c],k)=>{const i=k+1,a=run;run+=v;const top=Math.max(a,run),bot=Math.min(a,run);
    g+=`<line class="brc" x1="${cx(i-1)+bwi/2}" x2="${cx(i)-bwi/2}" y1="${y(a)}" y2="${y(a)}"/><g class="brg ${c}"><rect x="${cx(i)-bwi/2}" y="${y(top)}" width="${bwi}" height="${Math.max(2,y(bot)-y(top))}" rx="3"/><text class="brv" x="${cx(i)}" y="${v<0?y(top)-7:y(top)-7}" text-anchor="middle">${kSg(v)} mil km</text><text class="ax" x="${cx(i)}" y="${H-12}" text-anchor="middle">${l}</text></g>`;});
  g+=`<line class="brc" x1="${cx(2)+bwi/2}" x2="${cx(3)-bwi/2}" y1="${y(run)}" y2="${y(run)}"/>`+tb('Todos os ativos',900,3,'tot frota');
  return `<svg class="chart brw" viewBox="0 0 ${W} ${H}">${g}</svg>`;};
const confOne=(o,dev,s)=>{if(s!=='um')return o;const ph=dev==='phone';
  const km={t:'Km entre falhas',w:()=>oneB(0),p:()=>oneB(1),table:!ph};
  return {...o,first:`<div class="nt p few sb">${I('warning','s14')}<span title="O número pode mudar com mais falhas"><b>Só 1 falha até agora</b></span></div>`,
    c:['A comparação por grupo aparece a partir de 20 falhas. Hoje é 1.'],
    k:[{n:'Km entre falhas',v:'900',u:'km',j:['d','<span><b>95%</b> abaixo da meta de 20 mil km</span>'],def:'Km rodados divididos pelas falhas do período',alt:[]},
      {n:'Falhas no período',v:'1',s:'0 no período anterior',def:'',alt:[]},
      {n:'Falhas de freio',v:'1',j:['m','1 de 1 falha no período'],def:'',alt:[]}],
    blocks:[km,{t:'Km entre falhas, da meta ao resultado',w:()=>oneBridge(0),p:()=>oneBridge(1)},
      {t:'Falhas por sistema',w:()=>rank([{l:'Freio',v:1,d:'1',emph:1}],{min:0,max:5,ticks:[0,1,2,3,4,5],fy:v=>`${v} ${v===1?'falha':'falhas'}`,unit:'',ph:0}),p:()=>rank([{l:'Freio',v:1,d:'1',emph:1}],{min:0,max:5,ticks:[0,1,2,3,4,5],fy:v=>String(v),unit:'falhas',ph:1}),table:!ph,foot:['Ver o ativo com falha',nv('recorte?k=rv17')]}]};};

/* shortage log: a column whose value is the same on every row says nothing, the filter chips already do */
const faltCols=rows=>[['p','Peça'],['u','Depósito'],['t','Transportadora']].filter(c=>new Set(rows.map(f=>f[c[0]])).size>1);
const faltTbl=rows=>{const cs=faltCols(rows),mx=Math.max(...rows.map(f=>f.dias));
  return `<table class="tbl fltbl flfull"><thead><tr><th>Data</th>${cs.map(c=>`<th>${c[1]}</th>`).join('')}<th class="r">Ativos parados</th><th class="flgrow">Dias parado</th></tr></thead><tbody>${rows.map(f=>`<tr><td>${f.d}</td>${cs.map(c=>`<td>${f[c[0]]}</td>`).join('')}<td class="r">${f.a}</td><td class="flgrow"><div class="flcbar"><i><b style="width:${Math.round(f.dias/mx*100)}%"></b></i><em>${f.dias} ${f.dias===1?'dia':'dias'}</em></div></td></tr>`).join('')}</tbody></table>`;};
const faltPh=rows=>{const cs=faltCols(rows);return plist(rows.slice(0,6).map(f=>({a:`<b>${f.d}</b><span>${f.dias} ${f.dias===1?'dia':'dias'} parado</span>`,b:`<span class="mut">${cs.length?f[cs[0][0]]:f.a+(f.a===1?' ativo':' ativos')}</span>`})));};
/* ---------- Idade e renovação ---------- */
/* rodotrens above their renewal age (12 years): 3 Trans Ribas, 3 Própria */
const ROD6=[['TRB1R12','Trans Ribas',2012,4,1.4],['TRB2R13','Trans Ribas',2013,4,1.3],['TRB4R13','Trans Ribas',2013,4,1.2],['TRB3R14','Trans Ribas',2014,3,1.1],['SUZ8R13','Própria',2013,3,1.1],['SUZ7R14','Própria',2014,3,0.9]].map(x=>({pl:x[0],t:x[1],ano:x[2],par:x[3],cus:x[4],tipo:'Rodotrem'}));
const OLD=CAV.map(c=>({...c,tipo:'Cavalo'})).concat(ROD6);
const TPL={Cavalo:'cavalos',Rodotrem:'rodotrens',Bitrem:'bitrens',Dolly:'dollies',Carreta:'carretas'};
const avgPar=xs=>Math.round(xs.reduce((t,c)=>t+c.par,0)/xs.length*10)/10;
const byT=xs=>{const m={};xs.forEach(c=>{m[c.t]=(m[c.t]||0)+1;});return Object.entries(m);};
const young=(labels,vals,counts,split)=>labels.map((l,i)=>({l,v:vals[i],n:counts[i],sp:split(counts[i],i)}));
const AGET=(()=>{
  const cav=young(['0–1','1–2','2–3','3–4','4–5','5–6','6–7','7–8'],[3.6,4.0,4.4,4.8,5.3,5.6,6.4,7.1],[24,26,28,27,25,24,21,16],(n,i)=>[['Rodo Norte',[3,3,2,3,2,2,3,2][i]],['Rota Verde',[2,3,3,2,3,2,2,3][i]]]);
  const c89=OLD.filter(c=>c.tipo==='Cavalo'&&c.ano>=2017),c9=OLD.filter(c=>c.tipo==='Cavalo'&&c.ano<=2016);
  const L2=['0–2','2–4','4–6','6–8','8–10','10–12'],imp=(vals,counts)=>young(L2,vals,counts,n=>[['Própria',Math.round(n/3)]]);
  const r1214=ROD6.filter(c=>c.ano>=2013),r14=ROD6.filter(c=>c.ano<=2012);
  const old=(l,xs)=>({l,v:xs.length?avgPar(xs):0,n:xs.length,sp:byT(xs),old:1});
  return {
    Cavalo:{renew:8,max:10,ticks:[0,2,4,6,8,10],b:cav.concat([old('8–9',c89),old('9+',c9)])},
    Rodotrem:{renew:12,max:5,ticks:[0,1,2,3,4,5],b:imp([1.5,1.7,2.0,2.3,2.6,3.0],[34,34,30,26,22,28]).concat([old('12–14',r1214),old('14+',r14)])},
    Bitrem:{renew:12,max:5,ticks:[0,1,2,3,4,5],b:imp([1.4,1.6,1.9,2.2,2.5,2.9],[22,24,20,20,18,16]).concat([old('12–14',[]),old('14+',[])])},
    Dolly:{renew:12,max:5,ticks:[0,1,2,3,4,5],b:imp([1.2,1.4,1.6,1.8,2.1,2.4],[16,18,16,14,14,12]).concat([old('12–14',[]),old('14+',[])])},
    Carreta:{renew:12,max:5,ticks:[0,1,2,3,4,5],b:imp([1.5,1.8,2.0,2.4,2.7,3.1],[12,12,10,10,10,10]).concat([old('12–14',[]),old('14+',[])])}};})();
const aboveN=tp=>AGET[tp].b.filter(b=>b.old).reduce((a,b)=>a+b.n,0);
const fleetN=tp=>AGET[tp].b.reduce((a,b)=>a+b.n,0);
const TYPES=Object.keys(AGET).filter(tp=>fleetN(tp)>0).sort((a,b)=>aboveN(b)-aboveN(a)||fleetN(b)-fleetN(a));
const TOPTYPE=TYPES.slice().sort((a,b)=>aboveN(b)-aboveN(a))[0];
const ageFull=l=>{if(l.endsWith('+'))return `${l.slice(0,-1)} anos ou mais`;const [a,b]=l.split('–');return a==='0'?`Até ${b} ${b==='1'?'ano':'anos'}`:`${a} a ${b} anos`;};
const ageBand=(tp,l)=>{const P=TPL[tp][0].toUpperCase()+TPL[tp].slice(1);if(l.endsWith('+'))return `${P} com ${l.slice(0,-1)} anos ou mais`;const [a,b]=l.split('–');return `${P} de ${a} a ${b} ${b==='1'?'ano':'anos'}`;};
const ageTip=(tp,b)=>{const named=b.sp.filter(x=>x[1]>0),rest=b.n-named.reduce((a,x)=>a+x[1],0),parts=named.map(x=>`${x[0]} ${x[1]}`).concat(rest>0?[`outras ${rest}`]:[]).join(', ');
  return `${ageBand(tp,b.l)}: ${PCT(b.v)} paradas corretivas em média, de 1º de janeiro a 13 de dezembro · ${b.n} ${TPL[tp]} (${parts})`;};
const ageChart=(ph,tp)=>{const T=AGET[tp],B=T.b,W=ph?360:1120,H=ph?240:290,pl=ph?28:axW(T.ticks.map(t=>`${t} paradas`))+10,pb=28,pt=36,n=B.length,bw=(W-pl-8)/n,y=v=>pt+(H-pt-pb)*(1-v/T.max);
  let g=T.ticks.map(t=>`<line class="gr${t===0?' b0':''}" x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}"/><text class="ax tk" x="${ph?pl-8:0}" y="${y(t)+4}" text-anchor="${ph?'end':'start'}">${ph?t:`${t} ${t===1?'parada':'paradas'}`}</text>`).join('');
  B.forEach((b,i)=>{const cx=pl+i*bw+bw/2,w=bw*(ph?.66:.56);
    g+=`<g class="flab ${b.old?'old':''}" ${b.n?`data-tip="${ageTip(tp,b)}"`:''}>${b.n?`<rect x="${(cx-w/2).toFixed(1)}" y="${y(b.v).toFixed(1)}" width="${w.toFixed(1)}" height="${(y(0)-y(b.v)).toFixed(1)}" rx="3"/><text class="flabv" x="${cx.toFixed(1)}" y="${(y(b.v)-6).toFixed(1)}" text-anchor="middle">${PCT(b.v)}</text>`:''}${!b.n&&!ph?`<text class="ax" x="${cx.toFixed(1)}" y="${(y(0)-8).toFixed(1)}" text-anchor="middle">nenhum</text>`:''}<text class="ax" x="${cx.toFixed(1)}" y="${H-8}" text-anchor="middle">${ph?b.l:ageFull(b.l)}</text></g>`;});
  const lx=pl+B.findIndex(b=>b.old)*bw;
  if(ph)g+=`<text class="yu" x="${pl-22}" y="${pt-16}">paradas</text>`;
  g+=`<line class="goal" x1="${lx}" x2="${lx}" y1="${pt-18}" y2="${H-pb}"/><text class="gl" x="${lx-6}" y="${pt-8}" text-anchor="end" data-tip="Idade de renovação definida em Metas e alertas">Renovar aos ${T.renew} anos</text>`;
  return `<svg class="chart flage" viewBox="0 0 ${W} ${H}">${g}</svg>${ph?'<div class="flaxl"><span>anos</span></div>':''}`;};
/* chip select on the chart title row, like the top filter chips; counts live in the menu */
const typePick=(r,on)=>{const open=r.p.get('open'),go=tp=>nh(withP(r,{tp:tp===TOPTYPE?null:tp,open:null}));
  return `<span class="flpka"><span class="fc flselc" ${nh(withP(r,{open:open?null:'1'}))}>${on}${I('caret-down','s12')}</span>${open?`<div class="flmenu">${TYPES.map(tp=>{const n=aboveN(tp);return `<div class="flmi ${tp===on?'on':''}" ${go(tp)}><span>${tp}</span>${n?`<span class="mut">${n} acima</span>`:'<i></i>'}${tp===on?I('check','s14'):'<i></i>'}</div>`;}).join('')}</div>`:''}</span>`;};
/* above the renewal age, by carrier and type */
/* in-age average of corrective stops per type, from the age chart bands */
const INAGE=tp=>{const ys=AGET[tp].b.filter(b=>!b.old);return Math.round(ys.reduce((a,b)=>a+b.v*b.n,0)/ys.reduce((a,b)=>a+b.n,0)*10)/10;};
const OLDG=(()=>{const m=new Map();OLD.forEach(c=>{const k=c.t+'|'+c.tipo;if(!m.has(k))m.set(k,[]);m.get(k).push(c);});
  return [...m].map(([k,xs])=>{const [t,tipo]=k.split('|'),anos=[...new Set(xs.map(c=>c.ano))].sort();return {t,tipo,n:xs.length,anos:anos.length===1?String(anos[0]):`${anos[0]} a ${anos[anos.length-1]}`,par:avgPar(xs),cus:Math.round(xs.reduce((a,c)=>a+c.cus,0))};}).sort((a,b)=>b.cus-a.cus);})();
const OLDT=[...new Set(OLDG.map(g=>g.tipo))].map(tp=>({tp,n:OLD.filter(c=>c.tipo===tp).length,rows:OLDG.filter(g=>g.tipo===tp)}));
const oldPct=g=>`+${Math.round((g.par/INAGE(g.tipo)-1)*100)}%`;
const oldVs=(g,first)=>`<span class="mut">${oldPct(g)}${first?` vs ${TPL[g.tipo]} dentro da idade`:''}</span>`;
const oldBar=g=>`<div class="flcbar"><i><b style="width:${Math.round(g.cus/Math.max(...OLDG.map(x=>x.cus))*100)}%"></b></i><em>R$ ${g.cus} mil</em></div>`;
const oldTbl=()=>{const cols=[['Transportadora'],['Ativos','r'],['Anos de fabricação'],['Paradas corretivas'],['Custo a mais por mês','flgrow'],['','r flcar']];
  return `<table class="tbl fltbl flfull"><thead><tr>${cols.map(c=>`<th class="${c[1]||''}">${c[0]}</th>`).join('')}</tr></thead><tbody>${OLDT.map(T=>`<tr class="flgh"><td colspan="${cols.length}"><b>${T.tp}</b><span>· ${T.n}</span></td></tr>${T.rows.map((g,i)=>`<tr class="clk" ${nv(`recorte?k=cav23&t=${g.t}`)}><td>${g.t}</td><td class="r">${g.n}</td><td>${g.anos}</td><td><b class="flpv">${PCT(g.par)}</b>${oldVs(g,i===0)}</td><td class="flgrow">${oldBar(g)}</td><td class="r flcar">${I('caret-right','s14')}</td></tr>`).join('')}`).join('')}</tbody></table>`;};
const oldPh=()=>`<div class="flpgx">${OLDT.map(T=>`<div class="flpgh"><b>${T.tp}</b><span>· ${T.n}</span></div>${T.rows.map((g,i)=>`<div class="flpr" ${nv(`recorte?k=cav23&t=${g.t}`)}><div class="flpt"><b>${g.t}</b><b class="flpm">R$ ${g.cus} mil por mês</b></div><div class="flps"><span class="flpv">${PCT(g.par)} paradas</span> ${oldVs(g,i===0)}</div><div class="flps flpbar">${oldBar(g).replace(/<em>.*?<\/em>/,'')}</div>${I('caret-right','s16')}</div>`).join('')}`).join('')}</div>`;
const OLDCUS=Math.round(OLD.reduce((a,c)=>a+c.cus,0));
const idadeO=(r,dev)=>{const ph=dev==='phone',fixed=r.p.get('tipo'),tp=fixed||r.p.get('tp')||TOPTYPE;
  const cav=OLD.filter(c=>c.tipo==='Cavalo').length,rod=OLD.filter(c=>c.tipo==='Rodotrem').length;
  const pick=fixed?'':typePick(r,tp);
  const titleP=pick?`<span class="flphh"><span>Paradas corretivas por ativo, por idade</span>${pick}</span>`:'Paradas corretivas por ativo, por idade';
  return {fb:fbA(null,fixed),c:[`${OLD.length} ativos passaram da idade de renovação: ${cav} cavalos e ${rod} rodotrens`,'Os cavalos acima de 8 anos param 70% mais que os outros cavalos'],
  k:[{n:'Idade média de todos os ativos',v:'6,1',u:'anos',tr:['up','5% vs 2025','Dezembro de 2025: 5,8 anos','d'],s:'Baseado em 640 de 668 ativos',def:'Cavalos, carretas e dollies, pela data de compra',alt:[]},
    {n:'Ativos acima da idade de renovação',v:String(OLD.length),u:'de 668',j:['w',`<span><b>0,7 p.p.</b> de disponibilidade a menos que os ativos na idade</span>`],def:'Idade de renovação de cada tipo, definida em Metas e alertas',alt:[]},
    {n:'Custo a mais dos ativos acima da idade',v:'R$ '+OLDCUS,u:'mil por mês',s:'Contra os do mesmo tipo dentro da idade',def:'',alt:[]}],
  blocks:[{t:'Paradas corretivas por ativo, por idade',right:pick,w:()=>ageChart(ph,tp),pt:titleP,p:()=>ageChart(1,tp)},
    {t:'Ativos acima da idade por transportadora',foot:[`Ver os ${OLD.length} ativos acima da idade`,nv('recorte?k=cav23')],w:oldTbl,p:oldPh}],
  rel:[['disp','Disponibilidade','Disponibilidade em 91,4%, abaixo da meta de 93%','o efeito da idade','dotplot'],['conf','Confiabilidade','18.400 km entre falhas, contra a meta de 20 mil km','falha que cresce com a idade','kef'],['tam','Utilização e tamanho da frota','Km por ativo e reserva de cada unidade','renovar sem crescer a frota','dotplot']],
  et:'A renovação aparece com a data de compra de cada ativo',eh:'Importe a carteira com o ano e a data de compra',ea:'Importar carteira',ei:'calendar-blank'};};

/* ---------- Utilização e tamanho da frota ---------- */
const UTU=[['Ribas do Rio Pardo',10400,10100],['Água Clara',9600,9800],['Inocência',9100,8900],['Selvíria',8700,8500],['Três Lagoas',7600,7900]];
const UTT=[['Cavalo',10900,10500],['Rodotrem',9400,9300],['Bitrem',8200,8100],['Dolly',6100,6300]];
const UPU=[['Ribas do Rio Pardo',88,87],['Água Clara',84,85],['Inocência',79,80],['Selvíria',77,79],['Três Lagoas',66,72]];
const UPT=[['Cavalo',84,85],['Rodotrem',80,82],['Bitrem',74,76],['Dolly',63,67]];
const tamO=(r,dev)=>{const ph=dev==='phone',by=r.p.get('by')||'u',tele=r.p.get('tele')==='1';const kset=by==='tipo'?UTT:UTU,pset=by==='tipo'?UPT:UPU;
  const CU=cgState(r),subjU=by==='tipo'?'Dolly':'Três Lagoas',su=pset.find(x=>x[0]===subjU),cgvU={who:subjU,now:su[1]+'%',ly:su[2]+'%'};
  const annU=ph1=>!ph1||CU.k==='pontos'?{row:subjU,marks:cgMarks('pontos',cgvU,ph1,CU.step)}:null;
  const prow=pset.map(x=>({l:x[0],v:x[1],ly:x[2],d:x[1]+'%',emph:x[0]==='Três Lagoas'||x[0]==='Dolly',nav:x[0]==='Três Lagoas'?'recorte?k=ocio&u=Três Lagoas':null,pill:x[0]==='Três Lagoas'?['7 dos 17 ociosos estão aqui','Disponíveis e sem rodar há mais de 7 dias','recorte?k=ocio&u=Três Lagoas']:null}));
  const krow=kset.map(x=>({l:x[0],v:x[1],ly:x[2],d:x[1].toLocaleString('pt-BR'),emph:x[0]==='Três Lagoas'||x[0]==='Dolly'}));
  const gmU=grpMenu(r,ph,'Utilização por',[['u','unidade',`${UPU.length} unidades`,withP(r,{by:null,gm:null})],['tipo','tipo',`${UPT.length} tipos`,withP(r,{by:'tipo',gm:null})]],by);
  const fk=v=>v.toLocaleString('pt-BR'),oc=OCIO.slice(0,5);
  const gmK=grpMenu(r,ph,'Km por ativo por',[['u','unidade',`${UTU.length} unidades`,withP(r,{by:null,gm:null})],['tipo','tipo',`${UTT.length} tipos`,withP(r,{by:'tipo',gm:null})]],by);
  const KAVG=8900,kAvg=`<div class="lgd"><span><i class="gk"></i>Média de todos os ativos ${fk(KAVG)} km</span></div>`;
  const kmBlock={t:tele?(by==='tipo'?'Km por ativo por tipo':'Km por ativo por unidade'):gmK.t,half:1,w:()=>rankLgd()+rank(krow,{min:0,max:12000,ticks:[0,3000,6000,9000,12000],fy:fk,unit:'km',ph,goal:KAVG})+kAvg,p:()=>rank(krow,{min:0,max:12000,ticks:[],fy:fk,unit:'km',ph:1,goal:KAVG})+rankLgd()+kAvg,table:!ph};
  const UTN={n:'Utilização de todos os ativos',v:'<span class="mcnos">Sem o movimento diário</span>',s:`${I('plugs','s12')} Conectar telemetria ou viagens do SAP`,def:'Dias rodando sobre dias disponíveis',alt:[]};
  const KMK={n:'Km por ativo de todos os ativos',v:'8.900',u:'km',tr:['down','3% vs 2025','1 a 13 de dezembro de 2025: 9.180 km','d'],s:'Nos 640 de 668 ativos com km lido no período',def:'Km rodados divididos pela quantidade de ativos',alt:[]};
  const RSK={n:'Reserva',v:'12',u:'de 18 planejados',j:['d','<span>Falta em <b>4</b> unidades</span>'],def:'',alt:[]};
  if(!tele)return {c:['Três Lagoas roda 15% menos por ativo que a média de todos os ativos','7.600 km por ativo contra 8.900 km'],c2:['Ribas do Rio Pardo está sem reserva: 0 de 4 planejados'],
    k:[UTN,KMK,RSK],sheet:gmK.sheet,
    blocks:[kmBlock,{t:'Reserva por unidade',half:1,w:()=>resvRank(0),p:()=>resvRank(1)}],
    rel:[['disp','Disponibilidade','Disponibilidade em 91,4%, abaixo da meta de 93%','parado que a reserva cobre','dotplot'],['conf','Confiabilidade','18.400 km entre falhas, contra a meta de 20 mil km','o km rodado entre falhas','kef'],['idade','Idade e renovação','29 ativos passaram da idade de renovação','renovar sem crescer a frota','age']],
    et:'O km por ativo aparece com 30 dias de km lido',eh:'A reserva sai da reserva planejada de cada unidade',ei:'truck'};
  return {c:['Três Lagoas tem 7 dos 17 ociosos','Mandar 4 de Três Lagoas completa a reserva de Ribas do Rio Pardo sem comprar'],
  k:[UTK,{...KMK,s:null,j:['m','<span title="7.600 km contra 8.900 km da média de todos os ativos, 1 a 13 de dezembro">Km por ativo em Três Lagoas: 15% abaixo da média de todos os ativos</span>']},
    {n:'Reserva',v:'12',u:'de 18 planejados',j:['d','<span>Falta em <b>4</b> unidades</span>'],def:'',alt:[]}],
  sheet:gmU.sheet,
  blocks:[{t:gmU.t,cg:'pontos',w:()=>`<div class="flcrow">${rankLgd(null,1)}</div>`+rank(prow,{min:55,max:95,ticks:[55,65,75,85,95],fy:v=>v+'%',ph,ann:annU(0)}),cgv:cgvU,p:()=>rank(prow,{min:55,max:95,ticks:[],fy:v=>v+'%',ph:1,ann:annU(1)})+rankLgd(null,1),table:!ph},
    kmBlock,
    {t:'Reserva por unidade',half:1,w:()=>resvRank(0),p:()=>resvRank(1)},
    {t:'Ativos ociosos',sub:'Disponíveis e sem rodar há mais de 7 dias',foot:['Ver os 17 ativos ociosos',nv('recorte?k=ocio')],w:()=>recTbl({head:ociHead.map((h,i)=>i===1?[h[0],'flgrow',h[2]]:h),full:1},oc.map(o=>({...ociRow(o,Math.max(...OCIO.map(x=>x.d)),true),nav:`ficha?pl=${o.pl}`,cls:'clk'})),null),p:()=>plistP(oc.map(o=>({...ociRow(o,Math.max(...OCIO.map(x=>x.d)),true),nav:`ficha?pl=${o.pl}`})))}],
  rel:[['idade','Idade e renovação','23 cavalos acima da idade de renovação','renovar sem crescer a frota','age'],['disp?by=u','Disponibilidade por unidade','Água Clara é a unidade mais baixa','reserva que cobre parado','dotplot']],
  et:'A utilização aparece com 30 dias de km lido',eh:'Os ociosos saem dos dias sem rodar de cada ativo',ei:'truck'};};

/* ---------- Recorte: the list behind a number. Neutral chips say what it is, a few numbers frame the decision, rows grouped by what repeats ---------- */
const F1=v=>v.toFixed(1).replace('.',',');
const OCOST={Cavalo:7.2,Rodotrem:5.8,Bitrem:4.4,Dolly:1.6};
const RIBAS_SHORT=4;
const MOVE=new Set(OCIO.filter(o=>o.u==='Três Lagoas'&&o.tipo!=='Dolly').sort((a,b)=>b.d-a.d).slice(0,RIBAS_SHORT).map(o=>o.pl));
const LONA_DUE={SUZ4E21:'18/12',RVD4A21:'18/12',RVD7C02:'18/12'};
const recAt=(pl,sub)=>`<span class="flat1">${plt(pl)}${sub?`<span class="mut">${sub}</span>`:''}</span>`;
const recBar=(txt,v,max)=>`<div class="flbr"><span>${txt}</span><i><b style="width:${Math.max(4,Math.round(v/max*100))}%"></b></i></div>`;
const grpBy=(rows,key)=>{const m=new Map();rows.forEach(x=>{const g=key(x);if(!m.has(g))m.set(g,[]);m.get(g).push(x);});return [...m].map(([h,rs])=>({h,rows:rs})).sort((a,b)=>b.rows.length-a.rows.length);};
const ociAct=o=>MOVE.has(o.pl)?`<span class="lk" ${nv('sistema?o=mover&pl='+o.pl)}>Realocar para Ribas${I('caret-right','s12')}</span>`:'';
const ociHead=[['Ativo','',170],['Sem rodar há','',240],['Custo para manter por mês','r',190],['Ação sugerida','',null]];
const ociRow=(o,max,withU)=>({pl:o.pl,c:[recAt(o.pl,withU?`${o.tipo} · ${o.u}`:o.tipo),recBar(`${o.d} dias`,o.d,max),`R$ ${F1(OCOST[o.tipo])} mil`,ociAct(o)],a:`${plt(o.pl)}<span class="mut">${o.tipo}${withU?' · '+o.u:''}</span>`,b:`<span class="mut">${o.d} dias sem rodar · R$ ${F1(OCOST[o.tipo])} mil por mês</span>${MOVE.has(o.pl)?`<span class="lk" ${nv('sistema?o=mover&pl='+o.pl)}>Realocar para Ribas${I('caret-right','s12')}</span>`:''}`,pm:`${o.d} dias sem rodar`,pd:`R$ ${F1(OCOST[o.tipo])} mil por mês para manter`,lk:ociAct(o)});
const plural=(n,t)=>n===1?t:t.replace(/m$/,'n')+'s';
const ociAside=()=>{const mv=OCIO.filter(o=>MOVE.has(o.pl));const by=grpBy(mv,o=>o.tipo);
  return {t:'Onde falta',lead:`<b>Ribas do Rio Pardo</b> precisa de ${RIBAS_SHORT} na reserva`,
    rows:by.map(g=>[`${g.rows.length} ${plural(g.rows.length,g.h.toLowerCase())}`,g.rows.map(o=>`<span ${nv('ficha?pl='+o.pl)}>${plt(o.pl)}</span>`).join('')]),
    note:'Todos ociosos em Três Lagoas',act:nbtn(`Realocar os ${RIBAS_SHORT} para Ribas`,nv('sistema?o=mover4'),{ic:'arrows-left-right',sm:1})};};
const lonaAside=rows=>{const on=rows.filter(x=>LONA_DUE[x.pl]).length,off=rows.length-on;
  return {t:'Pedidos de lona',lead:'Lona de freio 4707 para Água Clara',
    rows:[['Freios Sul',`<span>${on} ${plural(on,'rodotrem')} · chega 18/12 (7 dias)</span>`],['Distribuidora Campo Grande','<span>3 dias</span>'],['Sem pedido',`<span class="flaw">${off} ${plural(off,'rodotrem')}</span>`]],
    act:nbtn('Pedir lona no Truck',nv('sistema?o=pedido'),{ic:'arrow-square-out',sm:1})};};
const recO=(r,dev,st)=>{const k=r.p.get('k'),pr=parentOf(r),up=(pr||R0('resumo')).raw;
  if(k==='ocio'){const u=r.p.get('u');const rows=OCIO.filter(o=>!u||o.u===u);const max=Math.max(...OCIO.map(o=>o.d));const cost=rows.reduce((a,o)=>a+OCOST[o.tipo],0);
    return {chips:[['Ociosos',up,'Disponíveis e sem rodar há mais de 7 dias']].concat(u?[[u,withP(r,{u:null})]]:[]),
      nums:[[String(rows.length),'ociosos'],[`R$ ${Math.round(cost)} mil`,'por mês para manter'],[String(RIBAS_SHORT),'faltam em Ribas do Rio Pardo']],
      head:ociHead,act:null,group:u?null:o=>o.u,src:rows,row:o=>ociRow(o,max,false),noCaret:1,aside:ociAside(),
      empty:{t:'Nenhum ativo ocioso agora',h:'Tire um filtro para ver as outras unidades'}};}
  if(k==='cav23'){const t=r.p.get('t');const rows=OLD.filter(c=>!t||c.t===t).sort((a,b)=>b.cus-a.cus);const tot=rows.reduce((a,c)=>a+c.cus,0);const max=Math.max(...OLD.map(c=>c.par));const one=new Set(rows.map(c=>c.tipo)).size===1;
    return {chips:[['Acima da idade',up,'Acima da idade de renovação do tipo, definida em Metas e alertas: cavalo 8 anos, implementos 12 anos']].concat(t?[[t,withP(r,{t:null})]]:[]),
      nums:[[String(rows.length),one?TPL[rows[0].tipo]:'ativos'],[`R$ ${Math.round(tot)} mil`,'a mais por mês']].concat(t?[]:[['0,7 p.p.','a menos na disponibilidade']]),
      head:[['Ativo','',170],['Paradas corretivas no ano','',240],['Custo a mais por mês','r',170]],group:t?null:c=>c.t,src:rows,
      row:c=>({pl:c.pl,c:[recAt(c.pl,one?String(c.ano):`${c.tipo} ${c.ano}`),recBar(String(c.par),c.par,max),`R$ ${F1(c.cus)} mil`],a:`${plt(c.pl)}<span class="mut">${one?c.ano:c.tipo+' '+c.ano}</span>`,b:`<span class="mut">${c.par} paradas corretivas no ano · R$ ${F1(c.cus)} mil a mais por mês</span>`,pm:`${c.par} paradas no ano`,pd:`R$ ${F1(c.cus)} mil a mais por mês`}),
      act:'Vamos agir',acts2:nbtn('Simular a troca',nv('sistema?o=sim'),{grey:1,sm:1})};}
  if(k==='rv17'){const now=pl=>PAR.find(p=>p.pl===pl);const rows=R17.map(x=>({pl:x[0],t:x[1],n:x[2],ult:x[3],par:now(x[0])}));
    return {chips:[['Rodotrens 2017 com falha de freio',up,'Rodotrens de 2017 com uma falha de freio ou mais em 2026']],
      nums:[[String(rows.length),'rodotrens'],[String(rows.reduce((a,x)=>a+x.n,0)),'falhas de freio no ano'],[String(rows.filter(x=>x.par).length),'parados agora']],
      head:[['Ativo','',170],['Falhas de freio no ano','',240],['Última falha','',130],['Agora','',190]],group:x=>x.t,src:rows,
      row:x=>({pl:x.pl,c:[recAt(x.pl,''),recBar(String(x.n),x.n,3),x.ult,x.par?st_('d',`Parado há ${x.par.dias} dias`):'<span class="mut">Rodando</span>'],a:`${plt(x.pl)}<span class="mut">${x.n} ${x.n===1?'falha':'falhas'} de freio</span>`,b:`<span class="mut">Última em ${x.ult}</span>${x.par?st_('d',`Parado há ${x.par.dias} dias`):''}`,pm:`${x.n} ${x.n===1?'falha':'falhas'} de freio`,pd:x.par?`Parado há ${x.par.dias} dias`:`Rodando, última falha em ${x.ult}`})};}
  if(k==='aet'){const days=d=>Number(d.slice(0,2))-15;const rows=AET.map(x=>({c:x[0],pl:x[1],t:x[2],d:x[3]}));
    return {chips:[['AETs que vencem em 15 dias',up,'Sem a AET o rodotrem não roda na rodovia']],
      nums:[[String(rows.length),'AETs'],[String(rows.filter(x=>days(x.d)<=7).length),'vencem em até 7 dias']],
      head:[['Conjunto','',170],['Transportadora','',180],['Vence em','',150],['Ação','',null]],group:null,src:rows,noCaret:1,
      row:x=>({pl:x.pl,go:'sistema?o=aet&c='+x.c,c:[recAt(x.c,`Cavalo ${x.pl}`),x.t,`<div class="flat2"><span>${x.d}</span><span class="mut">em ${days(x.d)} dias</span></div>`,`<span class="lk" ${nv('sistema?o=aet&c='+x.c)}>Renovar no sistema${I('arrow-square-out','s12')}</span>`],a:`${plt(x.c)}<span class="mut">vence em ${x.d}</span>`,b:`<span class="mut">${x.t} · cavalo ${x.pl}</span>`,pm:`Vence em ${x.d}`,pd:x.t}),
      act:'Vamos agir'};}
  const t=r.p.get('t'),m=r.p.get('m'),lona=m==='lona';
  const rows=PAR.filter(x=>(!t||x.t===t)&&(!m||(lona?x.lona:x.m===m))).sort((a,b)=>b.dias-a.dias);
  const max=Math.max(...PAR.map(x=>x.dias)),wait=x=>x.dias*WAIT_PER_DAY,tot=rows.reduce((a,x)=>a+wait(x),0);
  const tipos=[...new Set(rows.map(x=>x.tipo))];
  const noun=tipos.length===1&&m?tipos[0].toLowerCase().replace(/m$/,'n')+'s parados':'parados';
  const chips=[];if(t)chips.push([t,withP(r,{t:null})]);
  if(m)chips.push([MOT[m],withP(r,{m:null}),{peca:'Parados esperando peça chegar',corr:'Parados em manutenção corretiva na oficina',pane:'Parados por pane na estrada, à espera de socorro',lona:'Parados esperando lona de freio'}[m]]);
  if(!t&&!m)chips.push(['Parados agora',up,'Em corretiva, esperando peça ou em pane na estrada']);
  const third=lona?[String(rows.filter(x=>!LONA_DUE[x.pl]).length),'sem pedido de lona']:!m?[String(rows.filter(x=>x.m==='peca').length),'esperando peça']:null;
  const due=x=>LONA_DUE[x.pl]?`Chega ${LONA_DUE[x.pl]}`:st_('w','Sem pedido');
  const os=x=>`<span class="lk flmlk" ${nv('sistema?os='+x.os)}>${x.os}</span>`;
  return {chips,nums:[[String(rows.length),noun],[`R$ ${Math.round(tot)} mil`,'de espera até agora']].concat(third?[third]:[]),
    head:[['Ativo','',200],['Parado há','',220]].concat([[lona?'Lona':m==='peca'?'Peça':'Motivo','',lona?150:230]]).concat([['OS','',90],['Custo da espera','r',150]]),
    group:!m?x=>MOT[x.m]:!t?x=>x.t:null,src:rows,
    row:x=>({pl:x.pl,c:[recAt(x.pl,`${x.tipo} ${x.ano}${t||m?'':' · '+x.t}`),recBar(`${x.dias} ${x.dias===1?'dia':'dias'}`,x.dias,max),lona?due(x):m==='peca'?x.mot.replace(/^Esperando /,'').replace(/^./,c=>c.toUpperCase()):x.mot,os(x),`R$ ${F1(wait(x))} mil`],a:`${plt(x.pl)}<span class="mut">${x.tipo} ${x.ano}${t||m?'':' · '+x.t}</span>`,b:`<span class="mut">${x.dias} ${x.dias===1?'dia':'dias'} parado · ${lona?(LONA_DUE[x.pl]?'lona chega '+LONA_DUE[x.pl]:'sem pedido de lona'):x.mot.toLowerCase()}</span>`,pm:`${x.dias} ${x.dias===1?'dia':'dias'} parado`,pd:lona?(LONA_DUE[x.pl]?'Lona chega '+LONA_DUE[x.pl]:'Sem pedido de lona'):m==='peca'?x.mot.replace(/^Esperando /,'').replace(/^./,c=>c.toUpperCase()):x.mot}),
    act:t==='Rota Verde'&&lona?'Vamos agir':null,cause:t==='Rota Verde'&&lona,aside:lona&&rows.length?lonaAside(rows):null,empty:{t:`Nenhum ativo ${t?'da '+t+' ':''}${m?MOT[m].toLowerCase():'parado'} agora`,h:'Tire um filtro para ver os outros parados'}};};
const recChips=chips=>chips.map(c=>`<span class="flfc">${c[2]?`<span class="fltip" data-tip="${c[2]}">${c[0]}${I('info','s14')}</span>`:`<span>${c[0]}</span>`}<span class="cx" ${nh(c[1])} title="Tirar este filtro">${I('x','s12')}</span></span>`).join('');
const plistP=rows=>`<div class="flpl flplp">${rows.map(x=>`<div class="flpr ${x.cls||''}" ${x.nav?nv(x.nav):''}><div class="flpt">${plt(x.pl)}<b class="flpm">${x.pm}</b></div><div class="flps"><span class="mut">${x.pd}</span></div>${x.lk?`<div class="flpk">${x.lk}</div>`:''}${x.nav?I('caret-right','s16'):''}</div>`).join('')}</div>`;
const recNumsP=nums=>`<div class="pml"><div class="pbig"><div class="pbv"><b>${nums[0][0]}</b><span class="pbu">${nums[0][1]}</span></div></div>${nums.slice(1).map(n=>`<div class="pbx"><b>${n[0]}</b> ${n[1]}</div>`).join('')}</div>`;
const recNums=nums=>`<div class="fldv">${nums.map(n=>`<span><b>${n[0]}</b> ${n[1]}</span>`).join('<i></i>')}</div>`;
const recTbl=(o,rows,groups)=>{const head=o.head.concat(o.noCaret?[]:[['','r flcar',null]]);const cols='';
  const tr=x=>`<tr class="${x.cls||''}" ${nv(x.nav)}>${x.c.concat(o.noCaret?[]:[I('caret-right','s14')]).map((c,i)=>`<td class="${head[i][1]||''}">${c}</td>`).join('')}</tr>`;
  const body=groups?groups.map(g=>`<tr class="flgh"><td colspan="${head.length}"><b>${g.h}</b><span>${g.rows.length}</span></td></tr>${g.rows.map(tr).join('')}`).join(''):rows.map(tr).join('');
  return `<table class="tbl fltbl ${o.full?'flfull':'flrt'}">${cols}<thead><tr>${head.map(h=>`<th class="${h[1]||''}">${h[0]}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`;};
const recAside=(a,ph)=>a?`<aside class="flas ${ph?'ph':''}"><b class="flast">${a.t}</b><p>${a.lead}</p><div class="flasr">${a.rows.map(x=>`<div><span>${x[0]}</span><span class="flasv">${x[1]}</span></div>`).join('')}</div>${a.note?`<span class="mut flasn">${a.note}</span>`:''}${a.rows2?`<span class="flass">${a.sub}</span><div class="flasr">${a.rows2.map(x=>`<div><span>${x[0]}</span><span class="flasv">${x[1]}</span></div>`).join('')}</div>`:''}<div class="flasa">${a.act}</div></aside>`:'';
const recScreen=(r,dev,st)=>{const o=recO(r,dev,st),ph=dev==='phone',visited=st==='voltou'?'SUZ4E21':null,title=recTitle(r);
  const aside0=o.aside&&o.src.length&&st!=='vazio';
  const agir=o.act?nbtn(o.act,nh(withP(r,{agir:'1'})),{ic:'flag',sm:1,out:aside0}):'';
  const cause=o.cause?nlk('Por que falta lona',nv('pecas?t=Rota Verde&lona=1')):'';
  const fix=x=>{const y=o.row(x);return {...y,nav:y.go||`ficha?pl=${y.pl}`,cls:`clk ${visited===y.pl?'flseen':''}`};};
  const rows=st==='vazio'?[]:o.src.map(fix);const empty=!rows.length;
  const groups=o.group&&!empty?grpBy(o.src,o.group).map(g=>({h:g.h,rows:g.rows.map(fix)})):null;
  const chips=recChips(o.chips);
  const exp=`<span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span>`;
  const aside=empty?null:o.aside;
  if(ph){const head=`${flBack(r)}${flTitle(title,1)}<div class="flfcs">${chips}</div>`;if(st==='loading')return `<div class="ph">${head}${sk('80%',16)}${[0,1,2,3,4].map(()=>sk('100%',58,14)).join('')}</div>`;if(st==='erro'||st==='perm')return `<div class="ph">${head}${flEmpty(st,{})}</div>`;
    if(empty)return `<div class="ph">${head}${FX.empty({icon:'magnifying-glass',title:o.empty?o.empty.t:'Nada nesta lista agora',hint:o.empty?o.empty.h:''})}</div>`;
    const pl=groups?groups.map(g=>`<div class="flpg"><b>${g.h}</b><span>${g.rows.length}</span></div>${plistP(g.rows)}`).join(''):plistP(rows);
    return `<div class="ph">${head}${recNumsP(o.nums)}${recAside(aside,1)}${pl}${cause?`<div class="flcause">${cause}</div>`:''}${o.act?`<div class="fl-acts ph">${nbtn(o.act,nh(withP(r,{agir:'1'})),{ic:'flag',out:aside0})}</div>`:''}</div>`;}
  const fb=fbA(null,null,'Agora').replace('</div><div class="fr">',`<i class="flsep"></i>${chips}</div><div class="fr">`);
  const top=`${flCrumb(r,1)}${flTitle(title)}`;
  const wrap=(inner,side)=>ws(`${fb}<div class="flrg ${side?'':'solo'}"><div class="flrm">${top}${inner}</div>${side?`<div class="flrs">${side}</div>`:''}</div>`);
  if(st==='loading')return wrap(`<div class="fldn">${sk('60%',18)}</div><div class="isl p">${[0,1,2,3,4,5].map(()=>`<div style="padding:10px 0">${sk('100%',22)}</div>`).join('')}</div>`);
  if(st==='erro'||st==='perm')return wrap(`<div class="isl tall">${flEmpty(st,{})}</div>`);
  if(empty)return wrap(`<div class="isl tall">${FX.empty({icon:'magnifying-glass',title:o.empty?o.empty.t:'Nada nesta lista agora',hint:o.empty?o.empty.h:'',canvas:1})}</div>`);
  return wrap(`<div class="fldn">${recNums(o.nums)}<div class="flra">${cause}${o.acts2||''}${agir}${exp}</div></div><div class="isl p flrc">${recTbl(o,rows,groups)}</div>`,recAside(aside));};

/* ---------- Paradas: every stop of the cut, from "Ver as N paradas" on Disponibilidade ---------- */
const grOf=by=>{const set=by==='u'?UNID:by==='tipo'?TIPO:by==='o'?OFIC:TRANSP,own=by==='t'||by==='o',ofi=by==='o',goalOf=x=>ofi?(x[3]??FLEET_GOAL):x[4];
  return set.map(x=>({l:x[0],v:x[1],ly:x[2],g:own?goalOf(x):FLEET_GOAL,own:own&&!(ofi&&x[3]==null),mix:own}));};
const PAR_PAGE=12;
/* the title and the way back live in the top bar; the body starts with the filters */
const parMark=r=>{const p=parentOf(r);return `<i class="hubon" hidden data-k="ativos" data-p="disp" data-e="Ativos · Disponibilidade" data-t="Paradas"></i>${p?`<i class="phbk" hidden data-hash="${p.raw}"></i>`:''}`;};
const parScreen=(r,dev,st)=>{const ph=dev==='phone',by=r.p.get('by')||'t',m=stopsModel(r,by,grOf(by))||stopsModel(parseR(withP(r,{sel:null})),by,grOf(by));
  const MN=i=>MONTH_NAME[i],MC=i=>MN(i)[0].toUpperCase()+MN(i).slice(1),per=m.mes!=null?`${MC(m.mes)} de 2026`:'Últimos 12 meses';
  const fchip=(t,go)=>`<span class="flfc"><span>${t}</span><span class="cx" ${nh(go)} title="Tirar este filtro">${I('x','s12')}</span></span>`;
  const fx=m.sel?fchip(m.sel,withP(r,{sel:null})):'';
  const one=by==='t'&&m.sel,whose=m.sel?` ${by==='t'||by==='o'||/^Base /.test(m.sel)?'da':'de'} ${m.sel}`:'';
  const exp=`<span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span>`;
  const fb=ph?`<div class="flfcs">${fchip(per,withP(r,{mes:null}))}${fx}</div>`:fbA(null,null,per).replace('</div><div class="fr">',`${fx?`<i class="flsep"></i>${fx}`:''}</div><div class="fr">`);
  const wrap=inner=>parMark(r)+(ph?`<div class="ph pdph">${fb}${inner}</div>`:ws(`${fb}${inner}`));
  if(st==='loading')return wrap(`<div class="isl p pdcard">${sk(200,40,8)}<div style="height:10px"></div>${sk(260,14)}<div style="height:18px"></div>${sk('70%',32,99)}<div style="height:14px"></div>${[0,1,2,3,4,5,6].map(()=>`<div style="display:flex;gap:24px;align-items:center;padding:12px 0">${sk(48,14)}${sk(90,14)}${sk('26%',14)}${sk('22%',10,99)}${sk('14%',14)}</div>`).join('')}</div>`);
  if(st==='erro'||st==='perm')return wrap(`<div class="isl tall">${flEmpty(st,{pt:'Você não vê os indicadores de Ativos',ph:'Peça a permissão Ver indicadores a quem administra a empresa'})}</div>`);
  if(!m.count)return wrap(`<div class="isl tall">${FX.empty({icon:'check-circle',title:'Nenhuma parada no período',hint:'As paradas vêm das OS e dos períodos em que o ativo ficou fora de operação',canvas:1})}</div>`);
  const big=stopBig(HN(m.lost),`${m.count===1?'1 parada':`${HN(m.count)} paradas`}${one?whose:''}${m.dir?` · <span class="${m.dir>0?'tnd':'tns'}">${HN(Math.abs(m.diff))} a ${m.dir>0?'mais':'menos'} que a média</span>`:''}`);
  const head=`<div class="pdhd">${big}${ph?'':exp}</div><div class="pdchips">${stopChips(r,m,ph,by,m.sel)}</div>`;
  if(m.miss)return wrap(`<div class="isl p pdcard">${head}${FX.empty({icon:'magnifying-glass',title:`Nenhuma parada ${CZ_OF[m.cz]} neste recorte`,hint:`As ${HN(m.count)} paradas do recorte foram por outras causas`,action:`<span class="btn grey" ${nh(withP(r,{cz:null}))}>Ver todas as causas</span>`})}</div>`);
  const L=m.list(PAR_PAGE),mx=L[0].h,more=m.tot>L.length?`<div class="dsld" role="status"><span class="dots-ld"><i></i><i></i><i></i></span>Carregando mais paradas</div>`:'';
  const bar=x=>`<span class="pdbar"><i style="width:${(x.h/mx*100).toFixed(1)}%"></i></span>`;
  if(ph)return wrap(`<div class="isl p pdcard">${head}</div><div class="pdcds">${L.map(x=>`<div class="isl p pdcd ${x.now?'now':''}" role="link" ${nv(`ficha?pl=${x.pl}&m=${x.i}`)}><div class="pdct"><b>${x.pl}</b><span class="pddur">${durTxt(x.h)}</span></div>${bar(x)}<span class="pdcw">${x.why}${x.now?' · parado agora':''}</span><span class="mut">${ddtOf(x)}${one?'':' · '+x.c}</span></div>`).join('')}</div>${more}`);
  return wrap(`<div class="isl p pdcard">${head}<table class="tbl fltbl pdtbl"><thead><tr><th>Início</th><th>Ativo</th><th>Motivo</th><th class="r srt on" title="A mais longa primeiro">Duração${I('arrow-down','s12')}</th>${one?'':'<th class="pdc">Transportadora</th>'}<th class="r flcar"></th></tr></thead><tbody>${L.map(x=>`<tr class="clk" ${nv(`ficha?pl=${x.pl}&m=${x.i}`)}><td class="mut">${ddtOf(x)}</td><td class="pdpl">${x.pl}</td><td>${x.why}${x.now?'<span class="mut"> · parado agora</span>':''}</td><td class="r"><span class="pddc">${bar(x)}<span class="pddur">${durTxt(x.h)}</span></span></td>${one?'':`<td class="mut pdc">${x.c}</td>`}<td class="r flcar">${I('caret-right','s14')}</td></tr>`).join('')}</tbody></table>${more}</div>`);};

/* ---------- Ficha do ativo ---------- */
/* date, duration, cause, OS, stopped now, month, hours: each month's availability is 1 minus its stopped hours over the month's hours (December up to the 13th) */
const STOPS=[['04/12','Parado agora, 9 dias','Esperando lona de freio','48213',1,11,216],['17/11','1 dia','Reparo de alternador','47880',0,10,24],['05/11','2 dias','Reparo de pneus e rodagem','47655',0,10,48],['22/10','4 dias','Troca de lona de freio','47102',0,9,96],['10/10','14 horas','Preventiva de 25 mil km','46990',0,9,14],['03/09','2 dias','Reparo de pneus e rodagem','46310',0,8,48],['19/08','1 dia','Reparo de feixe de molas','45710',0,7,24],['06/08','10 horas','Aferição do tacógrafo','45588',0,7,10],['15/07','20 horas','Regulagem de freio','45120',0,6,20],['14/06','3 dias','Reparo de suspensão','44821',0,5,72],['09/05','16 horas','Preventiva de 25 mil km','43980',0,4,16],['23/04','10 horas','Reparo de chicote elétrico','43510',0,3,10],['21/03','1 dia e 6 horas','Socorro na estrada','42207',0,2,30],['14/03','14 horas','Reparo de pneus e rodagem','41980',0,2,14],['09/03','12 horas','Preventiva de 25 mil km','41870',0,2,12],['02/03','6 horas','Reparo de lanterna','41702',0,2,6],['12/01','18 horas','Preventiva de 25 mil km','40815',0,0,18]];
const MONTH_HOURS=[744,672,744,720,744,720,744,744,720,744,720,312];
const SUZ12=MONTH_HOURS.map((h,i)=>Math.round(1000*(1-STOPS.filter(s=>s[5]===i).reduce((a,s)=>a+s[6],0)/h))/10);
/* a docs state can set the model year, to show an asset near its renewal age */
const withAno=(r,x)=>r.p.get('ano')?{...x,ano:r.p.get('ano')}:x;
const fichaScreen=(r,dev,st)=>{const pl=r.p.get('pl')||'SUZ4E21',ph=dev==='phone',oc=OCIO.find(x=>x.pl===pl),old=OLD.find(x=>x.pl===pl),row=withAno(r,PAR.find(x=>x.pl===pl)||(old&&{tipo:old.tipo,ano:String(old.ano),t:old.t,u:old.t==='Trans Ribas'?'Ribas do Rio Pardo':'Três Lagoas',mot:'',dias:0})||(oc&&{tipo:oc.tipo,ano:'2020',t:'Própria',u:oc.u,mot:'',dias:0,idle:oc.d})||{tipo:'Rodotrem',ano:'2017',t:'Rota Verde',u:'Água Clara',mot:'Esperando lona de freio',dias:9,os:'48213'});
  const main=pl==='SUZ4E21';const sys=nbtn('Abrir no sistema',nv(`sistema?pl=${pl}`),{grey:1,sm:1,ic:'arrow-square-out'});
  /* who the asset is opens the KPI island; the plate is also the top bar title. The link names where it goes */
  const stt=r.p.get('stt')||(row.dias?'stop':'run'),os=row.os||'48213';
  const STAT={run:['ok','check-circle','Rodando'],stop:['d','hourglass-medium',`Parado há ${row.dias||9} dias · ${/^Esperando/.test(row.mot||'Esperando')?'esperando peça':row.mot.toLowerCase()}`],maint:['w','wrench','Em manutenção']}[stt];
  const pill=`<span class="tpl ${STAT[0]}">${I(STAT[1],'s14')}${STAT[2]}</span>`;
  const age=2026-(+row.ano),renewAt=12,near=renewAt-age<=1&&renewAt-age>=0,ageT=`<span class="fltip chip ${near?'t-wait':'t-none'} fidage" data-tip="Renovar aos ${renewAt}, pela política do ${row.tipo.toLowerCase()}">${age} ${age===1?'ano':'anos'}${near?` · renova em ${(+row.ano)+renewAt}`:''}</span>`;
  const meta=`${row.tipo} ${row.ano} · ${row.u} · ${row.t}`;
  const sysL=stt==='run'?'':`<span class="lk fidsys" ${nv(`sistema?pl=${pl}&os=${os}`)}>Ver a OS ${os}${I('caret-right','s12')}</span>`;
  const mS=(r.p.get('m')??r.p.get('mes'))!=null?+(r.p.get('m')??r.p.get('mes')):null,mH=r.p.get('hv')!=null?+r.p.get('hv'):null,mF=r.p.get('foc')!=null?+r.p.get('foc'):null,vB=r.p.get('vx')==='b';
  const fo={w:ph?360:1120,h:ph?200:240,min:20,max:100,ticks:[20,40,60,80,100],fy:t=>t+'%',endFmt:PCTV,series:[{v:SUZ12,c:'ac'},{v:D26,c:'n2 cur'}],ref:CTR[row.t]||FLEET_GOAL,refLabel:CTR[row.t]?`Contrato ${CTR[row.t]}%`:`Meta ${FLEET_GOAL}%`,refPos:ph?'left':null},po={endFmt:1,pr:prOf(fo),w:fo.w,h:fo.h,n:12,min:20,max:100,at:9,v:SUZ12[9],pw:ph?236:320,t:ph?'2 paradas por lona':'2 paradas por lona de freio desde outubro',ly:ph?100:110,side:'left'};
  const MN=i=>MONTH_NAME[i],MC=i=>MN(i)[0].toUpperCase()+MN(i).slice(1),go=i=>withP(r,{m:mS===i?null:String(i),hv:null,foc:null}),clear=withP(r,{m:null,hv:null,foc:null});
  const ch=monthLayer(pinLine(lineM(ph?M12.map(m=>m[0]):M12,null,{...fo,avoid:pinAvoid(linePl(fo),po)}),po),{...fo,pl:linePl(fo),v:SUZ12,sel:mS,hov:ph?null:mH,foc:ph?null:mF,tail:!ph&&mS!=null,link:go,
    aria:i=>`${MC(i)}, ${PCTV(SUZ12[i])}`,tip:i=>`<b>${i===OPEN_M?`Dez · ${OPEN_TXT}`:MC(i)}</b><span class="mtr"><i class="ac"></i>${pl}<b>${PCTV(SUZ12[i])}</b></span><span class="mtr"><i class="n2"></i>Média de todos os ativos<b>${PCTV(D26[i])}</b></span><span class="mtf">Clicar mostra as paradas de ${MN(i)}</span>`});
  const xp=(linePl(fo)+(fo.w-linePl(fo)-prOf(fo))*(mS??0)/11)/fo.w,inM=mS==null?STOPS:STOPS.filter(s=>s[5]===mS),hrs=inM.reduce((a,s)=>a+s[6],0);
  const clr=mS==null?[]:[[MC(mS),'Ver os 12 meses',clear]];
  const fact=mS!=null&&inM.length?stopBig(String(hrs),`${inM.length===1?'1 parada · deixa':`${inM.length} paradas · deixam`} o mês em ${PCTV(SUZ12[mS])}`):'';
  const lTitle=mS==null?'Paradas em 12 meses':`Paradas em ${MONTH_NAME[mS]}`;
  const k=[{n:'Disponibilidade',v:'92,0',u:'%',j:['d','<span class="fltip" data-tip="Média de todos os ativos: 93,2%"><b>1,2 p.p.</b> abaixo da média</span>'],def:'',alt:[]},{n:'Paradas',v:String(STOPS.length),j:['d','<span class="fltip" data-tip="Média de todos os ativos: 9 paradas"><b>8</b> a mais que a média</span>'],def:'',alt:[]},
    st==='perm'?{n:'Manutenção por km',lock:1}:{n:'Manutenção por km',v:'R$ 4,10',j:['d','<span class="fltip" data-tip="Média de todos os ativos: R$ 3,13 por km"><b>31%</b> acima da média</span>'],def:'',alt:[]}];
  const tl=inM.length?`<div class="fltl">${inM.slice(0,PAGE).map(s0=>{const s=stt==='stop'?s0:[s0[0],s0[4]?'9 dias':s0[1],s0[2],s0[3],0];return s;}).map(s=>`<div class="fltr ${s[4]?'now':''}"><span class="fltd">${s[0]}</span><div class="fltx"><b>${s[2]}</b><span class="mut">${s[1]}${s[4]?' · parado agora':''}</span></div><span class="lk" ${nv(`sistema?pl=${pl}&os=${s[3]}`)}>OS ${s[3]}${I('arrow-square-out','s12')}</span></div>`).join('')}</div>${inM.length>PAGE?`<div class="dsld" role="status"><span class="dots-ld"><i></i><i></i><i></i></span>Carregando mais paradas</div>`:''}`:`<div class="mempty">${mS!=null?`Nenhuma parada no mês`:'Nenhuma parada no mês'}</div>`;
  const listCard=p=>{const B=!p&&mS!=null;return `<div class="isl p mlist ${p?'phc':''} ${mS!=null?'on':''} ${B?'mB':''}" style="--mx:${xp.toFixed(4)}">${B?'<i class="mcon"></i>':''}${p?`<div class="ph3row"><b class="ph3"><span>${lTitle}</span></b>${mClear(clr,0)}</div>${mClear(clr,1)}`:`<div class="ch"><div class="cht mlt"><h3>${lTitle}</h3>${mClear(clr,0)}</div></div>`}${fact}${tl}</div>`;};
  const o={noCur:1,c:[main?'O SUZ4E21 custa 31% mais por km que a média de todos os ativos':`${pl} está ${row.dias?'parado há '+row.dias+' dias':'rodando'}`,main&&stt==='stop'?'Hoje são 9 dias parado, a parada mais longa em 12 meses':''],
    k,blocks:[{t:`Disponibilidade do ${pl}`,w:()=>`<div class="lgd"><span><i class="lnk ac"></i>${pl}</span><span><i class="lnk mu"></i>Média de todos os ativos</span></div>`+ch,p:()=>`<div class="lgd"><span><i class="lnk ac"></i>${pl}</span><span><i class="lnk mu"></i>Média de todos os ativos</span></div>`+ch,table:!ph},{raw:1,w:()=>listCard(0),p:()=>listCard(1)}],
    rel:[['pecas?t=Rota Verde&lona=1','Faltas · Peças e estoque','Lona de freio faltou 6 vezes em Água Clara','a peça que parou este ativo','fall'],['conf','Confiabilidade','Freio dos rodotrens 2017 lidera as panes','as falhas que param os ativos','kef'],['disp','Disponibilidade','Disponibilidade em 91,4%, abaixo da meta de 93%','a disponibilidade de todos os ativos','dotplot']]};
  if(st==='primeiro'){o.c=['TRK5A10 está na frota há 3 semanas','Disponibilidade e paradas aparecem desde o primeiro dia, custo por km com 30 dias'];o.k=[k[0],k[1]];o.blocks=[];}
  o.top=`<div class="isl p fidb n${o.k.length} ${ph?'ph':''}"><div class="fidid"><div class="fidtop"><b class="fidpl">${pl}</b>${ageT}</div><span class="fidm" title="${meta}">${meta}</span><div class="fidst">${pill}${sysL}</div></div>${o.k.map(m=>mcard(m)).join('')}</div>`;o.k=null;
  return ph?pageP({...o,noTitle:1},r,st==='perm'?'ok':st):pageW({...o,fb:fbA(null,null,'12 meses até hoje'),noTitle:1},r,st==='perm'?'ok':st);};

/* ---------- Handoff to Peças e estoque: the filter goes along and back returns to the same state ---------- */
const pecasScreen=(r,dev,st)=>{const ph=dev==='phone',t=r.p.get('t'),lona=r.p.get('lona');
  const rows=FALT.filter(f=>(!t||f.t===t)&&(!lona||/^Lona/.test(f.p)));const dias=rows.reduce((a,f)=>a+f.dias,0),atv=rows.reduce((a,f)=>a+f.a,0);
  const chips=[];if(t)chips.push([t,withP(r,{t:null})]);if(lona)chips.push(['Lona de freio',withP(r,{lona:null})]);
  const fr=r.p.get('from')?parseR(r.p.get('from')):null;
  const ctx=flCtx(t||lona?`Ativos${t?' · '+t:''}`:null,chips);
  const W=ph?360:1120,H=ph?200:230;
  const wk=['19/10','26/10','02/11','09/11','16/11','23/11','30/11','07/12'],s26=[22,18,14,9,6,3,0,4],s25=[26,24,25,22,23,21,24,22];
  let stockCh=pinLine(line(wk,null,{w:W,h:H,min:0,max:30,ticks:[0,10,20,30],fy:t=>ph?String(t):`${t} peças`,series:[{v:s26,c:'ac'},{v:s25,c:'n2'}],ref:12,refLabel:'Mínimo 12',refPos:null,every:ph?2:1}),{w:W,h:H,n:8,min:0,max:30,at:3,v:9,pw:ph?240:340,t:ph?'As 6 faltas vieram a partir daqui':'As 6 faltas vieram a partir de 9 de novembro',ly:ph?2:170});if(ph)stockCh=withUnit(stockCh,'peças');
  const byP={};rows.forEach(f=>{byP[f.p]=(byP[f.p]||0)+1;});
  const pRows=Object.entries(byP).sort((a,b)=>b[1]-a[1]).map(x=>({l:x[0],v:x[1],d:String(x[1]),emph:/^Lona/.test(x[0])}));
  const o={fb:fbar([['1 a 13 de dezembro',1],[rows.every(f=>f.u==='Água Clara')?'Água Clara':'Todos os depósitos',rows.every(f=>f.u==='Água Clara')],['Todas as peças']],{scope:false}),ctx,
    c:lona?[`Lona de freio faltou ${rows.length} vezes${t?' em Água Clara e parou '+atv+' rodotrens da '+t:''}`,'Estoque abaixo do mínimo de 12 desde 9 de novembro']:[`${rows.length} faltas pararam ativos${t?' da '+t:''}`,'Lona de freio é a peça que mais faltou'],
    k:[{n:'Faltas que pararam ativo',v:String(rows.length),j:['d',lona?'Todas em Água Clara':'Lona de freio é a maior parte'],def:'',alt:[]},{n:'Dias de ativo parado',v:String(dias),j:['m',`${atv} ativos esperando`],def:'',alt:[]},{n:'Custo da espera',v:'R$ '+Math.round(dias*WAIT_PER_DAY),u:'mil',j:['d','Horas paradas vezes a hora parada'],def:'',alt:[]}],
    blocks:[lona?{t:'Estoque de lona de freio em Água Clara',w:()=>legend([['2026','ac'],['2025','n2']])+stockCh,p:()=>stockCh,table:!ph}:{t:'Faltas por peça',w:()=>rank(pRows,{min:0,max:Math.max(...pRows.map(x=>x.v)),ticks:[],fy:String,unit:'faltas',ph:1}),p:()=>rank(pRows,{min:0,max:Math.max(...pRows.map(x=>x.v)),ticks:[],fy:String,unit:'faltas',ph:1})},
      {t:'Faltas no período',w:()=>faltTbl(rows),p:()=>faltPh(rows)}],
    acts:`${fr?nbtn(`Voltar para ${labelOf(fr,null)}`,nh(fr.raw),{grey:1,ic:'arrow-left'}):''}${nbtn('Ajustar o mínimo',nv('sistema?o=min'),{ic:'sliders-horizontal'})}`};
  o.actsP=nbtn('Ajustar o mínimo',nv('sistema?o=min'),{ic:'sliders-horizontal'});
  return ph?pageP(o,r,st):pageW(o,r,st);};

/* ---------- Vamos agir, em andamento, sistema ---------- */
const AGIRF={rv:{t:'Comprar lona para a Rota Verde e subir o mínimo em Água Clara',kpi:'Rota Verde: disponibilidade',when:'resultado em 30 dias',from:'7 rodotrens da Rota Verde parados por lona'},cav23:{t:'Renovar os cavalos de 2016 da Rodo Norte',kpi:'Paradas por cavalo da Rodo Norte',when:'resultado em 90 dias',from:'23 cavalos acima da idade de renovação'},aet:{t:'Renovar as 4 AETs antes de vencer',kpi:'AETs vencidas',when:'resultado em 15 dias',from:'4 AETs vencem em 15 dias'},tr:{t:'Pedir à Trans Ribas o plano para voltar aos 92%',kpi:'Trans Ribas: disponibilidade',when:'resultado em 30 dias',from:'Trans Ribas abaixo do contrato'}};
const agirDlg=(which,back,dev)=>{const a=AGIRF[which]||AGIRF.rv;const body=`<div class="alink">${I('link-simple','s14')}Vindo de ${a.from}</div><div class="fld"><label>O que vamos fazer</label><div class="inp foc">${a.t}<i class="caret"></i></div></div><div class="g2"><div class="fld"><label>Quem cuida</label><div class="inp">${FX.avatar?'':''}Carla Mendes${I('caret-down','s14')}</div></div><div class="fld"><label>Prazo</label><div class="inp">${I('calendar-blank','s14')}20/12/2026</div></div></div><div class="sugg"><span class="mut">Vamos acompanhar</span><span class="sgv">${a.kpi} · ${a.when}</span></div>`;
  const foot=`<span class="btn grey" ${nh(back)}>Cancelar</span><span class="btn" ${nh(`resumo?acted=${which}`)}>${I('flag','s14')}Acompanhar</span>`;
  return '<i class="ovm" hidden></i>'+(dev==='phone'?`<div class="ovl bot"><div class="bsh front"><i class="g"></i><div class="b"><b class="ah">Vamos agir</b>${body}<div class="racts">${foot}</div></div></div></div>`:DLG('Vamos agir',body,foot));};
const ANDA=[{t:'Comprar lona para a Rota Verde e subir o mínimo em Água Clara',who:'Carla Mendes',since:'Hoje',kpi:'Rota Verde: disponibilidade · resultado em 30 dias',st:'novo',neu:1},{t:'Reserva de 2 cavalos em Ribas do Rio Pardo',who:'Carla Mendes',since:'Desde 28/11',kpi:'Disponibilidade de Ribas do Rio Pardo · resultado em 30 dias',st:'acao'},{t:'Renovar 4 cavalos de 2016 da própria',who:'Paulo Souza',since:'Desde 10/11',kpi:'Paradas por cavalo da própria · resultado em 90 dias',st:'acao'}];
const andaScreen=(r,dev)=>{const acted=r.p.get('acted')||ACTED;const rows=acted?ANDA:ANDA.slice(1);const ph=dev==='phone';
  const list=`<div class="flan">${rows.map(x=>`<div class="flar ${x.neu?'neu':''}"><div class="flat"><b>${x.t}</b><span class="mut">${x.kpi}</span></div><div class="flaw"><span>${x.who}</span><span class="mut">${x.since}</span></div>${x.neu?`<span class="stc p">${I('sparkle','s14')}Novo</span>`:`<span class="stc w">${I('clock','s14')}Acompanhando</span>`}</div>`).join('')}</div>`;
  return ph?`<div class="ph">${flBack(r)}<div class="pha"><b class="phh">${rows.length} em andamento em Ativos</b><span class="mut">O efeito aparece em Decisões e efeito no prazo de cada uma</span></div>${list}</div>`:ws(`${fbA()}${flCrumb(r)}<div class="fl-conc"><b>${rows.length} em andamento em Ativos</b><span>O efeito aparece em Decisões e efeito no prazo de cada uma</span></div><div class="isl p">${list}</div>`);};
const sysScreen=(r,dev)=>{const pl=r.p.get('pl'),os=r.p.get('os'),o=r.p.get('o');const back=parentOf(r);
  const t=o==='aet'?`Abre a renovação da AET ${r.p.get('c')} no Truck`:o==='min'?'Abre o mínimo da lona de freio em Água Clara no Truck':o==='sim'?'Abre a simulação de troca no Truck':o==='mover'?`Abre a transferência do ${pl} para Ribas do Rio Pardo no Truck`:o==='mover4'?'Abre a transferência dos 4 ativos para Ribas do Rio Pardo no Truck':o==='pedido'?'Abre o pedido de lona de freio para Água Clara no Truck':os?`Abre a OS ${os} no Truck`:`Abre o detalhe do ${pl} no Truck`;
  const e=FX.empty({icon:'arrow-square-out',title:t,hint:'Fora do Analytics. No produto, a tela do Truck abre no lugar desta',action:back?`<span class="btn grey" ${nh(back.raw)}>${I('arrow-left','s14')}Voltar</span>`:'',canvas:1});
  return dev==='phone'?`<div class="ph">${flBack(r)}${e}</div>`:ws(`${flCrumb(r)}<div class="isl tall">${e}</div>`);};

/* ---------- Ativos Resumo as the entry: same content as the Analytics Hub, wired to every destination ---------- */
let ACTED=null;
const resMonth=i=>{const v=D26[i],g=93-v;const mes=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][i];const M=mes[0].toUpperCase()+mes.slice(1);
  return {...AV,fb:fbar([[`${M} de 2026`,2],['Todas as unidades'],['Todos os tipos']],{scope:'tudo'}),chip:[M.slice(0,3),M],
    rs:{t:`Em ${mes}, a disponibilidade ficou <b>${PCT(Math.abs(g))} p.p.</b> ${g>0?'abaixo':'acima'} da meta`,s:'668 ativos',sub:'',pts:[]},
    kpi:{...AV.kpi,v:PCT(v),tr:[v<D25[i]?'down':'up',PCT(Math.abs(v-D25[i]))+' p.p. vs 2025',`${PCT(Math.abs(v-D25[i]))} ${Math.abs(v-D25[i])<2?'ponto percentual':'pontos percentuais'}: era ${PCT(D25[i])}% em ${mes} de 2025`,v<D25[i]?'d':'ok']},
    j:[g>0?'d':'ok',`<span><b>${PCT(Math.abs(g))} p.p.</b> ${g>0?'abaixo':'acima'} da meta de 93%</span>`],
    mrow:[{...UTK,v:String(U26[i]),tr:[U26[i]>=U25[i]?(U26[i]===U25[i]?'eq':'up'):'down',U26[i]===U25[i]?'vs 2025':Math.abs(U26[i]-U25[i])+' p.p. vs 2025',`${Math.abs(U26[i]-U25[i])} ${Math.abs(U26[i]-U25[i])<2?'ponto percentual':'pontos percentuais'}: era ${U25[i]}% em ${mes} de 2025`,U26[i]>=U25[i]?'ok':'d']},{...AV.mrow[1],v:KEFS(KEF26[i]),tr:[KEF26[i]>=KEF25[i]?'up':'down',Math.round((KEF26[i]/KEF25[i]-1)*100)+'% vs 2025',`${M} de 2025: ${KEFS(KEF25[i])} km`,KEF26[i]>=KEF25[i]?'ok':'d'],j:[KEF26[i]>=20?'ok':'d',KEF26[i]>=20?'Acima da meta de 20 mil km':`<span><b>${Math.round((1-KEF26[i]/20)*100)}%</b> abaixo da meta de 20 mil km</span>`]},AV.mrow[2]],
    chartW:()=>card('Disponibilidade de todos os ativos',`<div class="lgd">${LGD_YOY}</div>`+annChart({endFmt:PCTV,...niceY([...D26,...D25,93],{cap:100}),fy:t=>t+'%',s26:D26,s25:D25,ref:93,refLabel:'Meta 93%',brush:{a:i,b:i}}),{table:true}),
    chartP:()=>phChart('Disponibilidade de todos os ativos',annChart({endFmt:PCTV,w:360,h:220,cats:M12.map(m=>m[0]),bands:false,refPos:'left',...niceY([...D26,...D25,93],{cap:100}),fy:t=>t+'%',s26:D26,s25:D25,ref:93,refLabel:'Meta 93%',brush:{a:i,b:i}}))};};
const KEFS=v=>Math.round(v*1000).toLocaleString('pt-BR');
const UT26=[9400,9100,9300,9800,10100,10300,10200,10000,9700,9200,9000,8900],UT25=[9300,9000,9200,9700,9900,10100,10000,9900,9600,9400,9250,9180];
const U26=[80,79,80,82,83,84,83,82,81,79,78,78],U25=[80,79,80,81,82,83,83,82,81,80,81,81];
const UTK={n:'Utilização de todos os ativos',v:'78',u:'%',tr:['down','3 p.p. vs 2025','3 pontos percentuais: era 81% de 1 a 13 de dezembro de 2025','d'],j:['w','<span><b>17</b> ativos ociosos há mais de 7 dias</span>'],def:'Dias rodando sobre dias disponíveis',alt:[]};
const AVF={...AV,mrow:[UTK,AV.mrow[1],AV.mrow[2]],chartW:()=>avChart('Disponibilidade de todos os ativos',D26,D25,['<b>7</b> rodotrens parados por lona',250],['Cavalos acima de 8 anos param 70% mais',330]),chartP:()=>avChartP('Disponibilidade de todos os ativos',D26,D25,'7 rodotrens parados por lona','Cavalos acima de 8 anos param 70% mais')};
const resO=(r)=>{const m=r.p.get('mes'),acted=r.p.get('acted')||ACTED;let o=m!=null?resMonth(+m):AVF;
  if(acted){o={...o,exc:o.exc.filter(c=>!(acted==='rv'&&/Rota Verde/.test(c.t)||acted==='cav23'&&/cavalos/.test(c.t)||acted==='aet'&&/AET/.test(c.t))),quiet:['3 em andamento',o.quiet[1]]};}
  return o;};
/* no result for the chosen filters: the title names the combination, each way out keeps one filter; the menus count assets per option */
const NORES_TYPES=[['Todos os tipos',41],['Cavalo',18],['Rodotrem',12],['Bitrem',0],['Dolly',6],['Carreta',5]];
/* a filter menu lists only the options with assets under the other filters; a chosen option stays, even at 0 */
const TYPES_ALL=[['Todos os tipos',412],['Cavalo',168],['Rodotrem',96],['Bitrem',24],['Dolly',58],['Carreta',66]];
const typeMenu=(rows,head,chosen)=>`<div class="fqm" role="listbox" aria-label="Tipo"><div class="fqh"><span>Tipo</span><span>${head}</span></div>${rows.filter(([l,n])=>n||l===chosen).map(([l,n])=>`<div class="fqo ${l===chosen?'on':''} ${n?'':'zero'}" role="option"${l===chosen?' aria-selected="true"':''}><span class="fqk">${l===chosen?I('check','s14'):''}</span><span class="fql">${l}</span><span class="fqn">${n}</span></div>`).join('')}</div>`;
const resMenu=(r,dev,unit)=>{let h=resScreen(R0('resumo'),dev);const tAll=fchip('Todos os tipos',false,'tipo','Todos os tipos');
  if(unit)h=h.replace(fchip('Todas as unidades',false,'unidade','Todas as unidades'),fchip('Selvíria',true,'unidade','Todas as unidades'));
  return h.replace(tAll,tAll.replace(/<\/span>$/,typeMenu(unit?NORES_TYPES:TYPES_ALL,unit?'Ativos em Selvíria':'Ativos','Todos os tipos')+'</span>'));};
const noresScreen=(r,dev)=>{const day=r.p.get('nores')==='dia',many=r.p.get('nores')==='3',ph=dev==='phone';
  const fb=day?fbar([['Este mês'],['Todas as unidades'],['Todos os tipos']]):many?fbar([['Últimos 30 dias',1],['Água Clara',1],['Dolly',1]],{scope:'propria'}):fbar([['Últimos 30 dias',1],['Selvíria',1],['Bitrem',1]]);
  /* each way out drops one filter and previews its answer: the page's availability for that subset, its assets, its 12 months; a way that also comes to 0 is left out; the biggest first */
  const ways=(day?[['Mês passado','Novembro inteiro','90,2',412,[93.1,92.8,93.6,94.0,94.2,94.4,93.9,93.0,92.1,91.2,90.2]]]
    :many?[['Sem o filtro de tipo','Todos os tipos próprios em Água Clara','92,8',52,[94.0,93.8,94.3,94.6,94.9,95.0,94.6,93.9,93.4,93.0,92.9,92.8]],['Sem o filtro de unidade','Dollies próprios de todas as unidades','96,2',14,[96.8,96.5,97.0,97.2,97.1,97.4,97.0,96.6,96.4,96.1,96.3,96.2]],['Sem o filtro de frota','Dollies de Água Clara, incluindo parceiros','90,5',7,[93.2,92.4,93.8,94.1,93.5,94.0,92.8,92.0,91.4,90.6,90.9,90.5]]]
    :[['Sem o filtro de tipo','Todos os tipos em Selvíria','94,1',41,[95.0,94.7,95.3,95.6,95.8,95.9,95.4,94.9,94.6,94.3,94.0,94.1]],['Sem o filtro de unidade','Bitrens de todas as unidades','89,6',24,[92.6,92.1,93.0,93.4,93.2,93.5,92.7,91.8,91.0,90.3,89.9,89.6]],['Sem o filtro de frota','Bitrens de Selvíria, incluindo parceiros',null,0,[]]]).filter(w=>w[3]).sort((a,b)=>b[3]-a[3]);
  const title=day?'Dezembro começou hoje':many?'Nenhum ativo com esses filtros':'Selvíria não tem bitrem',lead=day?'O primeiro dia fecha à meia-noite':'Escolha um caminho para continuar';
  const tile=w=>`<div class="nrc" role="link" tabindex="0"><span class="nrcl">${w[0]}</span><b class="nrcs">${w[1]}</b><div class="nrcv"><b>${w[2]}</b><span class="u">%</span></div><span class="nrcm">Disponibilidade · ${w[3]} ativos</span>${spark(w[4],ways.length===1&&!ph?{w:220,h:40}:{w:132,h:30})}<span class="nrcgo">${I('arrow-right','s14')}</span></div>`;
  const body=`<div class="nores nrcanvas ${ph?'ph':''}"><div class="isl nrw n${ways.length}"><div class="nrt"><span class="nric">${I(day?'calendar-blank':'sliders-horizontal','s18')}</span><div><b>${title}</b><p class="nrh">${lead}</p></div></div><div class="nrg">${ways.map(tile).join('')}</div></div></div>`;
  return ph?`<div class="ph">${pctx('ativos','resumo').replace(/<\/div>$/,`<i class="pdiv"></i>${chipsOf(fb)}</div>`)}${body}</div>`:ws(fb+body);};
const resScreen=(r,dev,st)=>{if(r.p.get('tmenu'))return resMenu(r,dev,r.p.get('tmenu')==='u');if(r.p.get('nores'))return mk('ativos','resumo')+noresScreen(r,dev);const o=resO(r),m=r.p.get('mes'),acted=r.p.get('acted')||ACTED;const s=r.p.get('open')?'aberto':(st||'ok');
  let h=dev==='phone'?phM(o,s):pageM(s,o);
  if(m!=null)h=h.replace('<span class="fcx"',`<span class="fcx" ${nh(withP(r,{mes:null}))}`);
  if(r.p.get('agir'))h+=agirDlg(r.p.get('agir'),withP(r,{agir:null}),dev);
  if(acted&&st!=='loading'){const a=AGIRF[acted]||AGIRF.rv;h+=`<i class="ovm" hidden></i><div class="pop dtoast flt">${I('check-circle','s16')}<div class="tt"><b>Em andamento, com Carla Mendes</b><span>${a.from}</span></div><span class="lk" ${nv('andamento')}>Ver${I('caret-right','s12')}</span></div>`;}
  return mk('ativos','resumo')+h;};
/* the summary is drawn by the Hub builders; wiring adds the destinations to its elements */
const RES_EXC={'23 cavalos':'cav23','7 rodotrens':'rv','Trans Ribas':'tr'};
const wireRes=(root,r)=>{const set=(el,a,v)=>{if(el&&!el.hasAttribute('data-hash')&&!el.hasAttribute('data-nav'))el.setAttribute(a,v);};
  const hero=root.querySelector('.mc.hx');if(hero){hero.querySelectorAll('.hxl>span').forEach((sp,i)=>set(sp,'data-nav',['recorte?m=corr','recorte?m=peca','recorte?m=pane'][i]));hero.querySelectorAll('.hxb>i').forEach((b,i)=>set(b,'data-nav',['recorte?m=corr','recorte?m=peca','recorte?m=pane'][i]));set(hero.querySelector('.hxr .hxv'),'data-nav','recorte');set(hero,'data-nav','disp');}
  root.querySelectorAll('.mrow2 .mc, .pml .pmr').forEach((c,i)=>set(c,'data-nav',['tam','conf','idade'][i]));
  root.querySelectorAll('.sgc .sgh').forEach(h=>set(h,'data-hash',withP(r,{open:r.p.get('open')?null:'1'})));
  root.querySelectorAll('.ixrow').forEach((x,i)=>set(x,'data-nav',['pecas?t=Rota Verde&lona=1','idade','disp','disp'][i]));root.querySelectorAll('.ixfl').forEach(x=>set(x,'data-nav','disp'));
  root.querySelectorAll('.ann').forEach((a,i)=>set(a.closest('foreignObject')?a:a,'data-nav',i===0?'disp':'idade'));
  root.querySelectorAll('.annn').forEach(a=>set(a,'data-nav','idade'));
  root.querySelectorAll('svg.chart').forEach(svg=>{if(svg.closest('.mc'))return;svg.classList.add('flmon');svg.dataset.months='1';});
  root.querySelectorAll('.cd-card').forEach(c=>{const t=c.querySelector('.cd-t').textContent;const k=Object.keys(RES_EXC).find(x=>t.startsWith(x));if(!k)return;const w=RES_EXC[k];const to=w==='rv'?'recorte?t=Rota Verde&m=lona':w==='cav23'?'recorte?k=cav23':'disp';
    set(c.querySelector('.cd-why'),'data-nav',to);set(c,'data-nav',to);set(c.querySelector('.cd-agir'),'data-hash',withP(r,{agir:w}));});
  root.querySelectorAll('.youl .lk').forEach(l=>{if(/em andamento/.test(l.textContent))set(l,'data-nav','andamento');});
  root.querySelectorAll('.qcard').forEach((q,i)=>set(q,'data-nav',['disp','idade','conf','tam'][i]));
  root.querySelectorAll('.pctx .fc.on').forEach(f=>f.removeAttribute('data-nav'));};

/* ---------- Metas e alertas: every value is per company, dated, with its history ---------- */
const MT_TODAY='15/12/2026';
const MT_TR=[['Rota Verde','94%','01/07/2026','Ana Souza',[['93%','01/01/2026 a 30/06/2026','Carlos Lima']]],['Rodo Norte','94%','01/01/2026','Carlos Lima'],['TransCerrado','94%','01/01/2026','Carlos Lima'],['Própria','93%','01/01/2026','Carlos Lima'],['Expresso Pantanal','93%','01/01/2026','Carlos Lima'],['Via Florestal','93%','01/01/2026','Carlos Lima'],['TransLeste','93%','01/01/2026','Carlos Lima'],['Trans Ribas','92%','01/01/2026','Carlos Lima']];
const MT_OF=[['Diesel Center','92%','01/01/2026','Carlos Lima'],['Vale das Carretas','93%','01/01/2026','Carlos Lima'],['Oficina Ribas','92%','01/01/2026','Carlos Lima'],['Oficina própria',null]];
const MT_TY=[['Cavalo','8 anos','R$ 75','R$ 7.200','01/03/2026','Ana Souza'],['Rodotrem','12 anos','R$ 59','R$ 5.800','01/03/2026','Ana Souza'],['Bitrem','12 anos','R$ 52','R$ 4.400','01/03/2026','Ana Souza'],['Dolly','12 anos',null,'R$ 1.600','01/03/2026','Ana Souza'],['Carreta','12 anos',null,null,'01/03/2026','Ana Souza']];
const MT_RS=RESV.map(x=>[x[0],String(x[3]),'01/09/2026','Ana Souza']);
const MT_ROLES=[['Gestor',1],['Financeiro',1],['Administrador',0],['Supervisor de manutenção',0],['Leitura',0]];
const MT_CARDS=['Falta de peça parando ativos','Ativos acima da idade de renovação','Transportadora abaixo do contrato'];
const MT_SECS=[['disp','Disponibilidade'],['contratos','Contratos por parceiro'],['conf','Confiabilidade'],['renov','Renovação por tipo'],['reserva','Reserva por unidade'],['alertas','Alertas']];
const metasScreen=(r,dev,st0)=>{const ph=dev==='phone',v=(r&&r.p.get('v'))||st0||'ok';
  const pre=v==='vazio'||v==='semtipo',ro=v==='perm';
  if(v==='loading')return mtSkel(ph);
  if(v==='erro'){const e=FX.empty({icon:'cloud-x',title:'Não deu para carregar as metas agora',hint:'Tente de novo em instantes',action:'<span class="btn" data-hash="metas">Tentar de novo</span>',canvas:1});return ph?`<div class="ph">${flTitle('Metas e alertas',1)}${e}</div>`:ws(`<div class="flhd">${flTitle('Metas e alertas')}</div><div class="isl tall">${e}</div>`);}
  if(ph)return metasPhone(r,v);
  const saved=v==='saved',editing=['edit','err','date','saving','conflict','offline'].includes(v),off=v==='offline';
  const since=(d,by)=>pre?'Padrão do Facter':by?(ph?`Vale desde ${d} · ${by}`:`Vale desde ${d} · alterado por ${by}`):`Vale desde ${d} · padrão`;
  const hb=(n,k)=>n&&!pre?`<span class="mthb" ${ro?'':''} data-hash="metas?v=${v==='hist'?'ok':'hist'}" title="Ver o histórico">${I('clock-counter-clockwise','s14')}${n}</span>`:'<span></span>';
  const hl=(rows)=>`<div class="mthl">${rows.map(h=>`<div class="mthi"><b>${h[0]}</b><span>${h[1]}</span><span class="mut">${h[2]}</span></div>`).join('')}</div>`;
  const val=(t,o={})=>t==null?`<span class="mtv none ${ro?'ro':''}">${o.none||'Sem valor'}</span>`:`<span class="mtv ${ro?'ro':''} ${pre?'pre':''}" ${!ro&&o.go?`data-hash="${o.go}"`:''}>${t}${!ro?I('pencil-simple','s14 mtpen'):''}</span>`;
  const CAD='../truck-metas-cadastros/index.html';
  const rec=(f,t,st='view')=>pre?'':`<a class="lk sm mtrec" href="${CAD}?frame=${f}&state=${st}" target="_blank">${t}${I('arrow-square-out','s12')}</a>`;
  const recL=(f,name,t,st='ok')=>`<a class="mtrl" href="${CAD}?frame=${f}&state=${st}" target="_blank" title="${t}">${name}${I('arrow-square-out','s12')}</a>`;
  /* a value row: label, value, since, history */
  const row=(o)=>{const open=o.hist&&v==='hist'&&o.histOpen;
    if(ph)return `<div class="mtr ph ${o.cls||''}"><div class="mtl">${o.rec||`<span>${o.l}</span>`}${o.help?`<em>${o.help}</em>`:''}</div>${o.vh||val(o.v,o)}<div class="mts">${o.s}${o.hist&&!pre?`<span class="lk sm mthk" data-hash="metas?v=hist">${I('clock-counter-clockwise','s12')}Histórico</span>`:''}</div>${open?hl(o.hist):''}</div>`;
    return `<div class="mtr ${o.cls||''}"><div class="mtl">${o.rec||`<span>${o.l}</span>`}${o.help?`<em>${o.help}</em>`:''}</div>${o.vh||val(o.v,o)}<div class="mts">${o.s}</div>${hb(o.hist&&o.hist.length,o.k)}${open?hl(o.hist):''}</div>`;};
  /* the goal row: plain, editing, saving, conflict, saved */
  const goalHist=saved?[['93%','01/03/2026 a 14/12/2026','Ana Souza'],['92%','01/01/2025 a 28/02/2026','Carlos Lima']]:[['92%','01/01/2025 a 28/02/2026','Carlos Lima']];
  const goalRow=()=>{if(!editing||ph)return row({k:'goal',l:'Meta geral',v:pre?'93%':saved?'95%':'93%',s:saved?`Vale desde ${MT_TODAY} · ${ph?'por você':'alterado por você'}`:since('01/03/2026','Ana Souza'),hist:goalHist,histOpen:1,go:'metas?v=edit',cls:saved?'just':''});
    const bad=v==='err',dt=v==='date',sv=v==='saving',cf=v==='conflict';
    const note=off?`<div class="mtnote">Salvar volta com a conexão</div>`:cf?`<div class="nt w mtcf">${I('warning')}<span><b>Ana Souza salvou 94% enquanto você editava</b></span></div>`:bad?'':dt?'':`<div class="mtnote">93% fica no histórico até 14/12/2026</div>`;
    const btns=cf?`<span class="btn flout sm" data-hash="metas">Manter 94%</span><span class="btn sm" data-hash="metas?v=saved">Salvar 95%</span>`:`<span class="btn flout sm ${sv?'dis':''}" data-hash="metas">Cancelar</span><span class="btn sm ${bad||dt||off?'dis':''} ${sv?'busy':''}" data-hash="metas?v=saved">${sv?I('circle-notch','s14 spin')+'Salvando':'Salvar'}</span>`;
    return `<div class="mtr ed ${sv?'sv':''}"><div class="mtl"><span>Meta geral</span></div><div class="mted"><div class="mtf"><label>Nova meta</label><div class="inp foc mtin ${bad?'err':''}"><b>${bad?'130':'95'}</b><span class="mut">%</span></div>${bad?'<span class="mterr">Use um valor de 50% a 100%</span>':''}</div><div class="mtf"><label>Vale a partir de</label><div class="inp mtdt ${dt?'err':''}">${I('calendar-blank','s14')}${dt?'01/02/2026':MT_TODAY}</div>${dt?'<span class="mterr">Use uma data depois de 01/03/2026, quando a meta de 93% começou</span>':''}</div><div class="mtbt">${btns}</div></div>${note}</div>`;};
  /* how to count: two choice tiles */
  const calcOpen=v==='calc';
  const tile=(on,t,h,tag)=>`<div class="mttile ${on?'on':''} ${ro&&!on?'hide':''} ${calcOpen&&!on?'press':''}" ${!ro&&!on?'data-hash="metas?v=calc"':''}><span class="mtrad"></span><div><b>${t}${tag?`<span class="mttag">${tag}</span>`:''}</b><span>${h}</span></div></div>`;
  const calc=`<div class="mtr calc ${ph?'ph':''}"><div class="mtl"><span>Como calcular</span></div><div class="mttiles">${tile(1,'Sem contar paradas planejadas','Preventiva agendada antes de o ativo parar não conta como parada','Padrão')}${tile(0,'Contar todas as paradas','Toda parada conta, inclusive a preventiva agendada')}</div><div class="mts">${pre?'Padrão do Facter':'Vale desde 01/01/2025 · padrão'}</div><span></span>${ro?'':'<div class="mtnote wide">Trocar o cálculo refaz todos os números de disponibilidade, inclusive os de 2025</div>'}</div>`;
  /* sections */
  const group=(t,n)=>`<div class="mtg">${t}<span>${n}</span></div>`;
  const partner=(x,k)=>x[1]==null||pre?row({l:x[0],vh:`<span class="mtv none ro">Usa a meta geral</span>`,s:ro?'':`<span class="lk sm">${I('plus','s12')}Adicionar contrato</span>`,cls:'nocon',rec:/própria|^Própria$/.test(x[0])?'':recL(k==='c'?'trW':'ofW',x[0],`Editar ${x[0]} em ${k==='c'?'Transportadoras':'Oficinas parceiras'}`)}):row({k,l:x[0],v:x[1],s:since(x[2],x[3]),hist:x[4],histOpen:1,rec:/própria|^Própria$/.test(x[0])?'':recL(k==='c'?'trW':'ofW',x[0],`Editar ${x[0]} em ${k==='c'?'Transportadoras':'Oficinas parceiras'}`)});
  const types=v==='semtipo'?`<div class="mtempty">${I('truck','s20')}<div><b>Nenhum tipo de ativo ainda</b><span>Os tipos aparecem aqui quando o primeiro ativo é cadastrado no Truck</span></div><span class="btn grey sm">Cadastrar ativo no Truck</span></div>`
    :ph?MT_TY.map(t=>`<div class="mtty ph"><b>${t[0]}</b>${[['Renovar aos',pre&&t[0]!=='Cavalo'?'12 anos':t[1]],['Hora parada',pre?null:t[2]],['Para manter por mês',pre?null:t[3]]].map(c=>`<div class="mttc"><span>${c[0]}</span>${val(c[1])}</div>`).join('')}<div class="mts">${since(t[4],t[5])}</div></div>`).join('')
    :`<div class="mtth"><span>Tipo de ativo</span><span>Renovar aos</span><span>Hora parada</span><span>Para manter por mês</span><span>Vale desde</span><span></span></div>${MT_TY.map(t=>`<div class="mtty"><span class="mtl"><span>${t[0]}</span></span>${val(t[1])}${val(pre?null:t[2])}${val(pre?null:t[3])}<span class="mts">${pre?'Padrão do Facter':`${t[4]} · ${t[5]}`}</span>${hb(pre?0:1)}</div>`).join('')}`;
  const secs={
    disp:[`É a linha de meta nos gráficos e números de disponibilidade`,goalRow()+calc],
    contratos:[`Cada parceiro é comparado com o próprio contrato no ranking de disponibilidade`,group('Transportadoras',MT_TR.length)+MT_TR.map(x=>partner(x,'c')).join('')+group('Oficinas',MT_OF.length)+MT_OF.map(x=>partner(x,'o')).join('')],
    conf:[`É a linha de meta nos gráficos de km entre falhas`,row({k:'kef',l:'Meta de km entre falhas',v:'20 mil km',s:since('01/01/2026','Ana Souza'),hist:[['18 mil km','01/01/2025 a 31/12/2025','Carlos Lima']]})],
    renov:[`Marca quem passou da idade em Idade e renovação e nas listas de ativos`,types+(v==='semtipo'?'':`<div class="mtfoot"><span>Sem valor, o custo daquele tipo não aparece nas telas</span>${rec('tpW','Abrir Tipos de ativo em Configurações','ok')}</div>`)],
    reserva:[`É o que a Utilização compara com a reserva de hoje`,MT_RS.map(x=>pre?row({l:x[0],vh:`<span class="mtv none ro">Sem reserva</span>`,s:ro?'':`<span class="lk sm">${I('plus','s12')}Definir reserva</span>`}):row({l:x[0],v:x[1]==='1'?'1 ativo':x[1]+' ativos',s:since(x[2],x[3]),rec:recL('bsW',x[0],`Editar ${x[0]} em Bases e boxes`,'view')})).join('')+`<div class="mtfoot"><span>A reserva de cada ativo é marcada na ficha dele ${rec('atW','Abrir o SUZ1P11','ok')}</span>${pre?'':`<span class="lk sm">Ver os 12 ativos na reserva${I('caret-right','s12')}</span>`}</div>`],
    alertas:[`Decide o que entra em Precisa de atenção e quem recebe o resumo de segunda`,row({l:'Considerar ocioso depois de',v:'7 dias',s:since('01/01/2026'),help:'Ativo disponível e sem rodar'})+group('Cartões em Precisa de atenção',MT_CARDS.length)+MT_CARDS.map(c=>row({l:c,vh:`<span class="mtsw"><span class="sw on ${ro?'ro':''}"></span></span>`,s:pre?'Padrão do Facter':'Ligado desde 01/01/2026 · padrão'})).join('')+group('Resumo por e-mail, toda segunda às 7h','')+`<div class="mtr roles ${ph?'ph':''}"><div class="mtl"><span>Quem recebe</span></div><div class="mtchips">${MT_ROLES.map(x=>`<span class="mtchip ${(pre?x[0]==='Gestor':x[1])?'on':''} ${ro?'ro':''}">${(pre?x[0]==='Gestor':x[1])?I('check','s12'):''}${x[0]}</span>`).join('')}</div><div class="mts">${pre?'Padrão do Facter':'Vale desde 01/09/2026 · alterado por Ana Souza'}</div><span></span></div>`]};
  const sec=(k,t)=>{const s=secs[k];return `<section class="isl p mtsec ${ph?'phc':''}" id="mt-${k}"><div class="mtsh"><h3>${t}</h3><span>${s[0]}</span></div>${s[1]}</section>`;};
  const banner=ro?`<div class="nt mtbn">${I('lock-simple')}<div><b>Só leitura</b><span>Ana Souza e Carlos Lima podem alterar as metas</span></div></div>`
    :pre?`<div class="nt p mtbn">${I('info')}<div><b>Nada configurado ainda</b><span>As telas usam os valores padrão abaixo até a empresa definir os seus</span></div></div>`:'';
  const sub=pre?'':saved?'Última alteração hoje, por você':'Última alteração em 01/09/2026 por Ana Souza';
  /* overlays: the calc dialog, the phone edit sheet, the saved toast */
  const calcDlg=calcOpen?(ph?`<i class="ovm" hidden></i><div class="ovl bot"><div class="bsh front mtsheet"><i class="g"></i><div class="h"><h3>Mudar o cálculo da disponibilidade</h3></div>${calcBody()}<div class="mtsf"><span class="btn" data-hash="metas">Mudar o cálculo</span><span class="btn flout" data-hash="metas">Cancelar</span></div></div></div>`
    :`<div class="ovl mtov"><div class="dlg mtdlg"><div class="h"><h3>Mudar o cálculo da disponibilidade</h3><span class="x" data-hash="metas">${I('x')}</span></div><div class="b">${calcBody()}</div><div class="f"><span class="mtcons">Refaz os números desde janeiro de 2025</span><span class="btn flout sm" data-hash="metas">Cancelar</span><span class="btn sm" data-hash="metas">Mudar o cálculo</span></div></div></div>`):'';
  const sheet=ph&&editing?mtSheet(v):'';
  const toast=saved?`<div class="mttoast ${ph?'mtt-ph':''}">${I('check','s14')}Meta geral de 95% vale a partir de hoje</div>`:'';
  if(ph)return `<div class="ph mtph"><div class="mtphh">${flTitle('Metas e alertas',1)}${sub?`<span class="mtsub">${sub}</span>`:''}</div>${banner}${MT_SECS.map(s=>sec(s[0],s[1])).join('')}</div>${calcDlg}${sheet}${toast}`;
  return ws(`${off?`<div class="mtoff">${I('wifi-slash','s16')}<span>Sem sinal. A meta que você digitou fica guardada aqui</span></div>`:''}<div class="flhd">${flTitle('Metas e alertas')}${sub?`<span class="mtsub">${sub}</span>`:''}</div>${banner}<div class="mtw"><nav class="mtn">${MT_SECS.map((s,i)=>`<span class="${i===0?'on':''}">${s[1]}</span>`).join('')}</nav><div class="mtc">${MT_SECS.map(s=>sec(s[0],s[1])).join('')}</div></div>`)+calcDlg+toast;};
/* Metas e alertas on the phone: a row per value with a chevron, the last change once per section, a sheet per value with its history, the change in a full screen */
const metasPhone=(r,v)=>{const pre=v==='vazio'||v==='semtipo',ro=v==='perm'||v==='permrow',saved=v==='saved',editing=['edit','err','date','saving','conflict','offline'].includes(v),off=v==='offline';
  const CAD='../truck-metas-cadastros/index.html';
  const key=v==='row'?((r&&r.p.get('k'))||'Rota Verde'):v==='hist'||v==='permrow'?((r&&r.p.get('k'))||'goal'):null;
  const go=k=>`data-hash="metas?v=${ro?'permrow':'row'}&k=${encodeURIComponent(k)}"`;
  const rowP=(l,val,k,o={})=>`<div class="mpr ${o.cls||''} ${val==null?'none':''}" role="button" ${k?go(k):''}><span class="mpl">${l}</span><span class="mpv">${val==null?(o.none||'Sem valor'):val}</span>${I('caret-right','s16')}</div>`;
  const last=(d,by)=>`<div class="mplast">${pre?'Valores padrão do Facter':by==='você'?'Última alteração hoje, por você':`Última alteração em ${d} por ${by}`}</div>`;
  const group=(t,n)=>`<div class="mpg">${t}<span>${n}</span></div>`;
  const tile=(on,t,h,tag)=>`<div class="mttile mptile ${on?'on':''} ${ro&&!on?'hide':''} ${v==='calc'&&!on?'press':''}" role="radio" aria-checked="${on}" ${!ro&&!on?'data-hash="metas?v=calc"':''}><span class="mtrad"></span><div><b>${t}${tag?`<span class="mttag">${tag}</span>`:''}</b><span>${h}</span></div></div>`;
  const sec=(id,t,sub,body,lastLine)=>`<section class="isl p mtsec phc mpsec" id="mt-${id}"><div class="mpsh"><h3>${t}</h3><span>${sub}</span></div>${body}${lastLine}</section>`;
  const goalV=saved?'95%':'93%';
  const disp=sec('disp','Disponibilidade','É a linha de meta nos gráficos e números de disponibilidade',
    rowP('Meta geral',goalV,'goal',{cls:saved?'just':''})+`<div class="mpcalc"><span class="mpl">Como calcular</span>${tile(1,'Sem contar paradas planejadas','Preventiva agendada antes de o ativo parar não conta como parada','Padrão')}${tile(0,'Contar todas as paradas','Toda parada conta, inclusive a preventiva agendada')}${ro?'':`<div class="mprule">${I('info','s16')}<span>Trocar o cálculo refaz todos os números de disponibilidade, inclusive os de 2025</span></div>`}</div>`,
    saved?last(null,'você'):last('01/03/2026','Ana Souza'));
  const partner=x=>rowP(x[0],pre||x[1]==null?null:x[1],x[0],{none:'Meta geral'});
  const contratos=sec('contratos','Contratos por parceiro','Cada parceiro é comparado com o próprio contrato no ranking de disponibilidade',
    group('Transportadoras',MT_TR.length)+MT_TR.map(partner).join('')+group('Oficinas',MT_OF.length)+MT_OF.map(partner).join(''),last('01/07/2026','Ana Souza'));
  const conf=sec('conf','Confiabilidade','É a linha de meta nos gráficos de km entre falhas',rowP('Meta de km entre falhas','20 mil km','kef'),last('01/01/2026','Ana Souza'));
  const renov=sec('renov','Renovação por tipo','Marca quem passou da idade em Idade e renovação e nas listas de ativos',
    v==='semtipo'?`<div class="mpempty"><b>Nenhum tipo de ativo ainda</b><span>Os tipos aparecem aqui quando o primeiro ativo é cadastrado no Truck</span><span class="btn grey">Cadastrar ativo no Truck</span></div>`
      :MT_TY.map(t=>rowP(t[0],`Renovar aos ${pre&&t[0]!=='Cavalo'?'12 anos':t[1]}`,t[0])).join(''),v==='semtipo'?'':last('01/03/2026','Ana Souza'));
  const reserva=sec('reserva','Reserva por unidade','É o que a Utilização compara com a reserva de hoje',
    MT_RS.map(x=>rowP(x[0],pre?null:x[1]==='1'?'1 ativo':x[1]+' ativos',x[0],{none:'Sem reserva'})).join('')+(pre?'':`<span class="mplk" role="link">Ver os 12 ativos na reserva${I('caret-right','s16')}</span>`),last('01/09/2026','Ana Souza'));
  const alertas=sec('alertas','Alertas','Decide o que entra em Precisa de atenção e quem recebe o resumo de segunda',
    rowP('Considerar ocioso depois de','7 dias','ocioso')+group('Cartões em Precisa de atenção',MT_CARDS.length)+MT_CARDS.map(c=>`<div class="mpr swr ${ro?'ro':''}" role="switch" aria-checked="true"><span class="mpl">${c}</span><span class="sw on ${ro?'ro':''}"></span></div>`).join('')
    +group('Quem recebe o resumo de segunda, às 7h','')+`<div class="mpchips">${MT_ROLES.map(x=>{const on=pre?x[0]==='Gestor':x[1];return `<span class="mtchip mpchip ${on?'on':''} ${ro?'ro':''}" role="checkbox" aria-checked="${!!on}">${on?I('check','s14'):''}${x[0]}</span>`;}).join('')}</div>`,last('01/09/2026','Ana Souza'));
  const banner=ro?`<div class="nt mtbn">${I('lock-simple')}<div><b>Só leitura</b><span>Ana Souza e Carlos Lima podem alterar as metas</span></div></div>`
    :pre?`<div class="nt p mtbn">${I('info')}<div><b>Nada configurado ainda</b><span>As telas usam os valores padrão abaixo até a empresa definir os seus</span></div></div>`:'';
  /* the sheet of one value: what it is, since when, how it changed, where to change it */
  const tl=items=>`<div class="mptl">${items.map((h,i)=>`<div class="mpti ${i===0?'now':''}"><i>${i===0?I('check','s14'):''}</i><div><b>${h[0]}</b><span>${h[1]}</span></div><span class="mpwho">${h[2]}</span></div>`).join('')}</div>`;
  const sheetOf=k=>{if(!k)return null;
    if(k==='goal')return {t:`Meta geral de ${goalV}`,s:'Vale desde 01/03/2026, alterada por Ana Souza',b:tl([['93%','Desde 01/03/2026','Ana Souza'],['92%','01/01/2025 a 28/02/2026','Carlos Lima']]),a:['Alterar a meta','data-hash="metas?v=edit"']};
    if(k==='kef')return {t:'Meta de 20 mil km entre falhas',s:'Vale desde 01/01/2026, alterada por Ana Souza',b:tl([['20 mil km','Desde 01/01/2026','Ana Souza'],['18 mil km','01/01/2025 a 31/12/2025','Carlos Lima']]),a:['Alterar a meta','data-hash="metas?v=edit&k=kef"']};
    if(k==='ocioso')return {t:'Ocioso depois de 7 dias',s:'Valor padrão do Facter desde 01/01/2026',b:'',a:['Alterar o prazo','data-hash="metas?v=edit&k=ocioso"']};
    const p=MT_TR.find(x=>x[0]===k)||MT_OF.find(x=>x[0]===k);
    if(p){const tr=MT_TR.includes(p),own=/própria/i.test(p[0]),cad=tr?'Transportadoras':'Oficinas parceiras',f=tr?'trP':'ofP';
      if(p[1]==null)return {t:`${p[0]} usa a meta geral de ${goalV}`,s:'Sem contrato próprio de disponibilidade',b:'',a:own?['Definir a meta da oficina própria','data-hash="metas?v=edit&k=propria"']:[`Adicionar contrato em ${cad}`,`data-link="${CAD}?frame=${f}&state=edit"`]};
      return {t:`${own?'Meta da frota própria':'Contrato da '+p[0]}: ${p[1]}`,s:`Vale desde ${p[2]}, alterado por ${p[3]}`,b:tl([[p[1],`Desde ${p[2]}`,p[3]]].concat(p[4]||[])),a:own?['Alterar a meta da frota própria','data-hash="metas?v=edit&k=propria"']:[`Editar ${p[0]} em ${cad}`,`data-link="${CAD}?frame=${f}&state=edit"`]};}
    const t=MT_TY.find(x=>x[0]===k);
    if(t)return {t:`${t[0]}: renovar aos ${t[1]}`,s:`Vale desde ${t[4]}, alterado por ${t[5]}`,b:`<div class="mpvals">${[['Hora parada',t[2]],['Para manter por mês',t[3]]].map(c=>`<div><span>${c[0]}</span><b class="${c[1]?'':'mut'}">${c[1]||'Sem valor'}</b></div>`).join('')}</div>${t[2]&&t[3]?'':`<div class="mprule">${I('info','s16')}<span>Sem valor, o custo deste tipo não aparece nas telas</span></div>`}`,a:['Editar em Tipos de ativo',`data-link="${CAD}?frame=tpP&state=edit"`]};
    const u=MT_RS.find(x=>x[0]===k);
    if(u)return {t:`Reserva de ${u[0]}: ${u[1]==='1'?'1 ativo':u[1]+' ativos'}`,s:`Vale desde ${u[2]}, alterada por ${u[3]}`,b:`<div class="mprule">${I('info','s16')}<span>Cada ativo da reserva é marcado na ficha dele</span></div>`,a:['Editar em Bases e boxes',`data-link="${CAD}?frame=bsP&state=edit"`]};
    return null;};
  const sh=!editing&&v!=='calc'&&sheetOf(key);
  const sheet=sh?`<i class="ovm" hidden></i><div class="ovl bot"><div class="bsh front mpsheet"><i class="g"></i><h3 class="mph">${sh.t}</h3><p class="mpsub">${sh.s}</p>${sh.b}${ro?`<div class="nt mpro">${I('lock-simple','s16')}<span>Ana Souza e Carlos Lima podem alterar</span></div><div class="mpbar mpone"><span class="btn grey" data-hash="metas?v=perm">Fechar</span></div>`:`<div class="mpbar"><span class="btn grey" data-hash="metas">Fechar</span>${sh.a[1].startsWith('data-link')?`<a class="btn" href="${sh.a[1].slice(11,-1)}" target="_blank">${sh.a[0]}</a>`:`<span class="btn" ${sh.a[1]}>${sh.a[0]}</span>`}</div>`}</div></div>`:'';
  /* the change itself: full screen, the save bar where the thumb is */
  const fs=editing?(()=>{const bad=v==='err',dt=v==='date',sv=v==='saving',cf=v==='conflict';
    const bar=cf?`<span class="btn grey" data-hash="metas">Manter 94%</span><span class="btn" data-hash="metas?v=saved">Salvar 95%</span>`:`<span class="btn grey ${sv?'dis':''}" data-hash="metas">Cancelar</span>${off?'<span class="mpbarn">Salvar volta com a conexão</span>':''}<span class="btn ${bad||dt||off?'dis':''} ${sv?'busy':''}" data-hash="metas?v=saved">${sv?I('circle-notch','s16 spin')+'Salvando':'Salvar'}</span>`;
    return `<i class="ovm" hidden></i><div class="ovl mpfs" role="dialog" aria-label="Alterar a meta geral"><div class="mpfsh"><span class="mpclose" role="button" aria-label="Fechar sem salvar" data-hash="metas">${I('x','s20')}</span><b>Alterar a meta geral</b><span></span></div>${off?`<div class="mtoff">${I('wifi-slash','s16')}<span>Sem sinal. A meta que você digitou fica guardada aqui</span></div>`:''}
      <div class="mpfsb">${cf?`<div class="nt w mpcf">${I('warning','s16')}<span><b>Ana Souza salvou 94% enquanto você editava</b><span>Escolha qual meta vale a partir de hoje</span></span></div>`:''}
      <div class="fld"><label>Meta geral</label><div class="inp foc mpin ${bad?'err':''} ${sv?'sv':''}"><b>${bad?'130':'95'}</b><span class="mut">%</span></div>${bad?'<span class="mterr">Use um valor de 50% a 100%</span>':`<span class="mphelp">Hoje vale ${cf?'94%':'93%'}</span>`}</div>
      <div class="fld"><label>Vale a partir de</label><div class="inp mpdt ${dt?'err':''} ${sv?'sv':''}">${I('calendar-blank','s16')}${dt?'01/02/2026':MT_TODAY}</div>${dt?'<span class="mterr">Use uma data depois de 01/03/2026, quando a meta de 93% começou</span>':''}</div>
      ${bad||dt||cf?'':`<div class="fld"><label>Como fica o histórico</label>${tl([['95%',`A partir de ${MT_TODAY}`,'Você'],['93%','01/03/2026 a 14/12/2026','Ana Souza']])}</div>`}</div>
      <div class="mpbar fsbar">${bar}</div></div>`;})():'';
  const calcDlg=v==='calc'?`<i class="ovm" hidden></i><div class="ovl bot"><div class="bsh front mpsheet"><i class="g"></i><h3 class="mph">Mudar o cálculo da disponibilidade</h3>${calcBody()}<div class="mpbar"><span class="btn grey" data-hash="metas">Cancelar</span><span class="btn" data-hash="metas">Mudar o cálculo</span></div></div></div>`:'';
  const toast=saved?`<div class="mttoast mtt-ph">${I('check','s16')}Meta geral de 95% vale a partir de hoje</div>`:'';
  return `<div class="ph mtph mpph">${flTitle('Metas e alertas',1)}${banner}${disp}${contratos}${conf}${renov}${reserva}${alertas}</div>${sheet}${fs}${calcDlg}${toast}`;};
const calcBody=()=>`<div class="mtdl"><p>Toda parada passa a contar, inclusive a preventiva agendada.</p><p>Os números de disponibilidade são refeitos desde janeiro de 2025.</p><div class="mtimp"><span>Disponibilidade de todos os ativos, de 1 a 13 de dezembro</span><b>91,4%<span class="mut">${I('arrow-right','s12')}</span>89,7%</b></div><p class="mut">A meta e os contratos continuam como estão.</p></div>`;
const mtSheet=v=>{const bad=v==='err',dt=v==='date',sv=v==='saving',cf=v==='conflict';
  return `<i class="ovm" hidden></i><div class="ovl bot"><div class="bsh front mtsheet"><i class="g"></i><div class="h"><h3>Alterar a meta geral</h3></div><div class="b pform"><div class="fld"><label>Meta geral</label><div class="inp foc mtin big ${bad?'err':''}"><b>${bad?'130':'95'}</b><span class="mut">%</span></div>${bad?'<span class="mterr">Use um valor de 50% a 100%</span>':''}</div><div class="fld"><label>Vale a partir de</label><div class="inp mtdt big ${dt?'err':''}">${I('calendar-blank','s14')}${dt?'01/02/2026':MT_TODAY}</div>${dt?'<span class="mterr">Use uma data depois de 01/03/2026, quando a meta de 93% começou</span>':''}</div>${cf?`<div class="nt w">${I('warning')}<span><b>Ana Souza salvou 94% enquanto você editava</b></span></div>`:bad||dt?'':'<div class="mtnote">93% fica no histórico até 14/12/2026</div>'}</div><div class="mtsf">${cf?'<span class="btn" data-hash="metas?v=saved">Salvar 95%</span><span class="btn flout" data-hash="metas">Manter 94%</span>':`<span class="btn ${bad||dt?'dis':''}" data-hash="metas?v=saved">${sv?I('circle-notch','s14 spin')+'Salvando':'Salvar'}</span><span class="btn flout ${sv?'dis':''}" data-hash="metas">Cancelar</span>`}</div></div></div>`;};
const mtSkel=ph=>{const secS=n=>`<div class="isl p mtsec ${ph?'phc':''}">${sk(180,18)}<div style="height:8px"></div>${sk('60%',12)}<div style="height:18px"></div>${[...Array(n)].map(()=>`<div class="mtskr">${sk('30%',14)}${sk(70,14)}${ph?'':sk('35%',12)}</div>`).join('')}</div>`;
  return ph?`<div class="ph mtph">${flTitle('Metas e alertas',1)}${sk('70%',12)}${secS(2)}${secS(4)}</div>`:ws(`<div class="flhd">${flTitle('Metas e alertas')}${sk(300,12)}</div><div class="mtw"><nav class="mtn">${MT_SECS.map(()=>`<span>${sk('70%',12)}</span>`).join('')}</nav><div class="mtc">${secS(2)}${secS(5)}</div></div>`);};

/* ---------- one entry for every screen ---------- */
/* ---------- one chart tooltip for every chart ---------- */
/* o: {h, sw, v, pill:[text,tone], ref, rows:[[sw,label,value]]} */
const ttip=(o,cls='')=>`<div class="tt ${cls}" role="tooltip"><div class="tt-h">${o.sw?`<i class="tt-sw ${o.sw}"></i>`:''}<span>${o.h}</span></div>${o.v?`<div class="tt-hero"><b>${o.v}</b>${o.pill?`<span class="tt-pill ${o.pill[1]}">${o.pill[0]}</span>`:''}</div>`:''}${o.ref?`<div class="tt-ref">${o.ref}</div>`:''}${o.rows&&o.rows.length?`<div class="tt-rows">${o.rows.map(r=>`<div class="tt-row">${r[0]?`<i class="tt-sw ${r[0]}"></i>`:'<i></i>'}<span>${r[1]}</span><b>${r[2]}</b></div>`).join('')}</div>`:''}</div>`;
const ctipP=(o)=>`<div class="tt-strip"><div class="tt-sh"><span class="tt-h">${o.sw?`<i class="tt-sw ${o.sw}"></i>`:''}<span>${o.h}</span></span><span class="tt-x">${I('x','s16')}</span></div><div class="tt-sb"><div><div class="tt-hero"><b>${o.v}</b>${o.pill?`<span class="tt-pill ${o.pill[1]}">${o.pill[0]}</span>`:''}</div>${o.ref?`<div class="tt-ref">${o.ref}</div>`:''}</div>${o.rows&&o.rows.length?`<div class="tt-rows">${o.rows.map(r=>`<div class="tt-row">${r[0]?`<i class="tt-sw ${r[0]}"></i>`:'<i></i>'}<span>${r[1]}</span><b>${r[2]}</b></div>`).join('')}</div>`:''}</div></div>`;
const TIPS={
  gap:{t:'Disponibilidade por oficina',h:'Oficina própria',v:'92,0%',pill:['−1,0 p.p.','d'],ref:'Meta geral 93%',rows:[['ly','2025','92,6%']]},
  dot:{t:'Utilização por unidade',h:'Três Lagoas',sw:'ac',v:'72%',pill:['−4 p.p.','d'],ref:'Meta 76%',rows:[['ly','2025','75%']]},
  bar:{t:'Km por ativo por unidade',h:'Três Lagoas',sw:'ac',v:'7.600 km',pill:['−15%','d'],ref:'Média de todos os ativos 8.900 km',rows:[['ly','2025','8.100 km']]},
  bridge:{t:'Km entre falhas',h:'Rodotrem 2017',v:'−4,2 mil km',pill:null,ref:null,rows:[['','Falhas','11'],['','Km rodado','312 mil km']]},
  band:{t:'Paradas corretivas por ativo, por idade · Cavalo',h:'8 a 10 anos',sw:'wa',v:'1,8 paradas',pill:['+1,3 parada','d'],ref:'Na idade: 0,5 parada por ativo',rows:[['','Ativos','3'],['','Rota Sul','2'],['','Frota própria','1']]},
  yoy:{t:'Disponibilidade mês a mês',h:'Out',v:'91,2%',pill:['−0,8 p.p.','d'],ref:'Meta 93%',rows:[['ac','2026','91,2%'],['ly','2025','92,0%']]},
  zero:{t:'Disponibilidade por oficina',h:'Vale das Carretas',v:'93,0%',pill:['0,0 p.p.','n'],ref:'Contrato 93%',rows:[]},
  up:{t:'Disponibilidade por oficina',h:'Diesel Center',v:'93,6%',pill:['+1,6 p.p.','s'],ref:'Contrato 92%',rows:[['ly','2025','93,1%']]},
};
/* a short excerpt of each chart, with the hovered mark lit and the tooltip beside it */
const tipChart=(k,noTip)=>{const T=TIPS[k];
  if(k==='gap'||k==='zero'||k==='up'){const rows=[['Oficina Ribas',-5.7],['Vale das Carretas',0],['Oficina própria',-1.0],['Diesel Center',1.6]];const on={gap:'Oficina própria',zero:'Vale das Carretas',up:'Diesel Center'}[k];
    return `<div class="tpx gapx">${rows.map(r=>{const w=Math.abs(r[1])/8*50,b=r[1]<0;return `<div class="tpr ${r[0]===on?'on':''}"><span class="tpl">${r[0]}</span><span class="gbt">${[-6,-4,-2,2,4,6].map(g=>`<u style="left:${50+g/8*50}%"></u>`).join('')}<s></s>${w?`<i class="${b?'bad':'good'}" style="${b?'right':'left'}:50%;width:${w}%"></i>`:''}${r[0]===on&&!noTip?ttip(T,b||r[1]===0?'rgt':'lft'):''}</span></div>`;}).join('')}</div>`;}
  if(k==='dot'||k==='bar'){const rows=k==='dot'?[['Inocência',84],['Selvíria',80],['Três Lagoas',72],['Água Clara',78]]:[['Inocência',9800],['Selvíria',9300],['Três Lagoas',7600],['Água Clara',8700]];const max=k==='dot'?100:12000,min=k==='dot'?55:0;
    return `<div class="tpx">${rows.map(r=>{const x=(r[1]-min)/(max-min)*100,on=r[0]==='Três Lagoas';return `<div class="tpr ${on?'on':''}"><span class="tpl">${r[0]}</span><span class="tpt ${k}">${k==='dot'?`<b style="left:${x}%"></b>`:`<i style="width:${x}%"></i>`}${on?ttip(T,'beside" style="left:calc('+x+'% + 14px)'):''}</span></div>`;}).join('')}</div>`;}
  const ax=(xs)=>xs.map(([x,t])=>`<text x="${x}" y="186" text-anchor="middle" class="tax">${t}</text>`).join('');
  if(k==='bridge')return `<div class="tpx bridgex"><svg viewBox="0 0 540 300" class="tpsvg tall"><g transform="translate(0 104)"><line x1="0" x2="540" y1="170" y2="170" class="tx"/>
    <rect x="20" y="60" width="64" height="110" rx="3" class="tb"/><text x="52" y="52" class="tv" text-anchor="middle">14,1 mil</text>
    <rect x="124" y="60" width="64" height="34" rx="3" class="td on"/><text x="156" y="110" class="tv d" text-anchor="middle">−4,2 mil</text>
    <rect x="228" y="94" width="64" height="14" rx="3" class="td"/><text x="260" y="124" class="tv d" text-anchor="middle">−1,1 mil</text>
    <rect x="332" y="100" width="64" height="8" rx="3" class="tu"/><text x="364" y="92" class="tv s" text-anchor="middle">+0,6 mil</text>
    <rect x="436" y="100" width="64" height="70" rx="3" class="tb"/><text x="468" y="92" class="tv" text-anchor="middle">9,4 mil</text>
    <line x1="156" x2="156" y1="58" y2="-4" class="tlead"/>${ax([[52,'2025'],[156,'Rodotrem 2017'],[260,'Cavalo 2016'],[364,'Outros'],[468,'2026']])}</g></svg>${ttip(T,'at" style="left:200px;top:0')}</div>`;
  if(k==='band')return `<div class="tpx bandx"><svg viewBox="0 0 540 300" class="tpsvg tall"><g transform="translate(0 104)"><line x1="0" x2="540" y1="170" y2="170" class="tx"/>${[[20,0.3],[100,0.5],[180,0.7],[260,0.9]].map(([x,v])=>`<rect x="${x}" y="${170-v*55}" width="56" height="${v*55}" rx="3" class="tb"/><text x="${x+28}" y="${162-v*55}" class="tv" text-anchor="middle">${String(v).replace('.',',')}</text>`).join('')}
    <line x1="338" x2="338" y1="-98" y2="170" class="tg"/><text x="344" y="-86" class="tgl" text-anchor="start">Renovar aos 8 anos</text>
    <rect x="360" y="71" width="56" height="99" rx="3" class="tw on"/><text x="388" y="63" class="tv" text-anchor="middle">1,8</text><rect x="440" y="38" width="56" height="132" rx="3" class="tw"/><text x="468" y="30" class="tv" text-anchor="middle">2,4</text>
    <line x1="388" x2="388" y1="60" y2="-60" class="tlead"/><line x1="388" x2="232" y1="-60" y2="-60" class="tlead"/>${ax([[48,'0 a 2'],[128,'2 a 4'],[208,'4 a 6'],[288,'6 a 8'],[388,'8 a 10'],[468,'10 ou mais']])}</g></svg>${ttip(T,'at" style="left:24px;top:0')}</div>`;
  if(k==='yoy'){const xs=[20,95,170,245,320,395,470],a=[92.6,92.2,92.9,93.4,92.4,91.2,91.6],b=[93.0,92.8,93.1,93.6,92.9,92.0,92.3],y=v=>20+(94.5-v)*45,M=['Mai','Jun','Jul','Ago','Set','Out','Nov'];
    return `<div class="tpx yoyx"><svg viewBox="0 0 540 196" class="tpsvg"><line x1="0" x2="540" y1="${y(93)}" y2="${y(93)}" class="tg"/><text x="536" y="${y(93)-6}" class="tgl" text-anchor="end">Meta 93%</text><polyline points="${xs.map((x,i)=>x+','+y(b[i])).join(' ')}" class="tl2"/><polyline points="${xs.map((x,i)=>x+','+y(a[i])).join(' ')}" class="tl1"/><line x1="395" x2="395" y1="8" y2="170" class="tx"/><circle cx="395" cy="${y(91.2)}" r="5" class="tdot"/><circle cx="395" cy="${y(92.0)}" r="4" class="tdot2"/>${ax(M.map((m,i)=>[xs[i],m]))}</svg>${ttip(T,'at" style="right:170px;top:20px')}</div>`;}
  return '';};
const tipScreen=(dev)=>{const ph=dev==='phone';
  if(ph){const T=TIPS.gap;return `<div class="ph">${flTitle('Dicas dos gráficos',1)}<div class="isl p phc"><b class="ph3"><span>${T.t}</span></b>${tipChart('gap',1)}<p class="mut sm" style="margin-top:10px">Tocou na Oficina própria: a dica abre embaixo, no lugar da barra de menu, e fecha no x ou tocando fora.</p></div><div class="ovl bot tt-ovl">${ctipP(T)}</div></div>`;}
  return ws(`<div class="flhd">${flTitle('Dicas dos gráficos')}</div><div class="tpgrid">${['gap','up','zero','dot','bar','bridge','band','yoy'].map(k=>`<div class="isl p tpcard"><div class="ch"><div class="cht"><h3>${TIPS[k].t}</h3></div></div>${tipChart(k)}</div>`).join('')}</div>`);};
const SCREENS={resumo:resScreen,disp:(r,d,s)=>(d==='phone'?pageP:pageW)(dispO(r,d),r,s),conf:(r,d,s)=>(d==='phone'?pageP:pageW)(confOne(confO(r,d),d,s),r,s),idade:(r,d,s)=>(d==='phone'?pageP:pageW)(idadeO(r,d),r,s),tam:(r,d,s)=>(d==='phone'?pageP:pageW)(tamO(r,d),r,s),
  recorte:(r,d,s)=>recScreen(r,d,s)+(r.p.get('agir')?agirDlg(r.p.get('k')==='cav23'||r.p.get('k')==='aet'?r.p.get('k'):'rv',withP(r,{agir:null}),d):''),ficha:fichaScreen,paradas:parScreen,pecas:pecasScreen,andamento:andaScreen,sistema:sysScreen,metas:(r,d,s)=>metasScreen(r,d,s)};
const mkA=(k,p)=>`<i class="hubon" hidden data-k="${k}" data-p="${p}" data-e="Analytics" data-t="${PIL(k).n}"></i>`;
const MKS={resumo:()=>mkA('ativos','resumo'),disp:()=>mkA('ativos','disp'),conf:()=>mkA('ativos','quebra'),idade:()=>mkA('ativos','trocar'),tam:()=>mkA('ativos','tamanho'),recorte:()=>mkA('ativos','recorte'),ficha:r=>`<i class="hubon" hidden data-k="ativos" data-p="ficha" data-e="Ativos" data-t="${r.p.get('pl')||'SUZ4E21'}"></i>`,paradas:()=>'',pecas:()=>mkA('pecas','falta'),andamento:()=>mkA('ativos','resumo'),sistema:()=>mkA('ativos','sis'),metas:()=>mkx('metas','','Analytics')};
const screen=(raw,dev,st)=>{const r=typeof raw==='string'?R0(raw):raw;ANN_FORCE=r.p.get('ann');const fn=SCREENS[r.s]||SCREENS.resumo;return (MKS[r.s]||MKS.resumo)(r)+fn(r,dev,st);};
/* docs frames: a fixed route per state; the route chain gives the breadcrumb */
const CH_RV='recorte?t=Rota Verde&m=lona&from='+encodeURIComponent('disp');
const FR=(map)=>(s,dev)=>{const x=map[s]||map.ok;return screen(x[0],dev,x[1]||'ok')+(x[2]?x[2](dev):'');};
const FLR0={
  flres:(s,dev,el)=>{const h=FR({semres:['resumo?nores=1'],semresmenu:['resumo?tmenu=u'],semresx:['resumo?tmenu=all'],semres3:['resumo?nores=3'],semdia:['resumo?nores=dia'],ok:['resumo'],aberto:['resumo?open=1'],mes:['resumo?mes=10'],agir:['resumo?agir=rv'],feito:['resumo?acted=rv'],loading:['resumo',0,null]})(s,dev);if(s==='loading')return mk('ativos','resumo')+(dev==='phone'?phM(AV,'loading'):pageM('loading',AV));setTimeout(()=>el&&wireRes(el,R0('resumo')),0);return h;},
  fldir:FR({ok:['disp?by=o'],b:['disp?by=o'],tip:['disp?by=o&tip=Oficina própria'],bt:['disp'],bu:['disp?by=u'],menu:['disp?by=o&gm=1']}),
  flhow:(s,dev,el)=>{const v='';if(el)setTimeout(()=>fitFrame(el.closest('fx-app')),0);const M={mes:'disp?mes=10',melhor:'disp?mes=3',set:'disp?mes=8',rowmes:'disp?sel=Rota Verde&mes=10',peca:'disp?mes=10&cz=peca',vazio:'disp?sel=Rodo Norte&mes=6',few:'disp?sel=Rodo Norte&mes=10',ok:'disp'};const u=M[s]||M.ok;return FR({x:[u+(u.includes('?')?v:v.replace('&','?'))]})('x',dev);},
  fldisp:FR({hmes:['disp?mes=10'],hset:['disp?mes=8'],hrowmes:['disp?sel=Rota Verde&mes=10'],hcur:['disp?by=u&sel=Base Curitiba'],hcurmes:['disp?by=u&sel=Base Curitiba&mes=10'],hvazio:['disp?sel=Rodo Norte&mes=6'],hfew:['disp?sel=Rodo Norte&mes=10'],sel:['disp?sel=Rota Verde'],ct:['disp?sel=Trans Ribas&mt=6'],few:['disp?by=o&sel=Auto Center Selvíria'],nod:['disp?sel=Agregado João Batista'],ok:['disp'],menu:['disp?by=o&gm=1'],cg:['disp?cg=pontos'],cgf:['disp?cgf=1'],ofi:['disp?by=o'],u:['disp?by=u'],tipo:['disp?by=tipo'],loading:['disp','loading'],vazio:['disp','vazio'],perm:['disp','perm'],erro:['disp','erro'],primeiro:['disp','primeiro']}),
  flconf:FR({ok:['conf'],cg:['conf?cg=ponte'],cg2:['conf?cg=ponte&cgs=2'],cgf:['conf?cgf=1'],loading:['conf','loading'],vazio:['conf','vazio'],erro:['conf','erro'],primeiro:['conf','primeiro'],um:['conf','um']}),
  flidade:FR({ok:['idade'],rod:['idade?tp=Rodotrem'],bit:['idade?tp=Bitrem'],tipo:['idade?tipo=Rodotrem'],menu:['idade?open=1'],loading:['idade','loading'],vazio:['idade','vazio'],erro:['idade','erro'],primeiro:['idade','primeiro']}),
  fltam:FR({ok:['tam'],tele:['tam?tele=1'],tipo:['tam?by=tipo'],menu:['tam?gm=1'],loading:['tam','loading'],vazio:['tam','vazio'],erro:['tam','erro'],primeiro:['tam','primeiro']}),
  flpar:FR({ok:['paradas?by=t&mes=10&from=disp%3Fmes%3D10'],peca:['paradas?by=t&mes=10&cz=peca&from=disp%3Fmes%3D10%26cz%3Dpeca'],row:['paradas?by=t&sel=Rota Verde&mes=10&from=disp%3Fsel%3DRota%2520Verde%26mes%3D10'],ano:['paradas?by=t&from=disp'],loading:['paradas?by=t&mes=10&from=disp%3Fmes%3D10','loading'],vazio:['paradas?by=t&sel=Rodo Norte&mes=6&from=disp'],semres:['paradas?by=t&sel=Rodo Norte&mes=10&cz=ofi&from=disp'],erro:['paradas?by=t&mes=10&from=disp','erro'],perm:['paradas?by=t&mes=10&from=disp','perm']}),
  flrec:FR({ok:[CH_RV],peca:['recorte?m=peca'],ocio:['recorte?k=ocio&from=tam'],cav:['recorte?k=cav23&t=Rodo Norte&from=idade'],rv17:['recorte?k=rv17&from=conf'],aet:['recorte?k=aet'],voltou:[CH_RV,'voltou'],vazio:['recorte?t=TransLeste&m=lona&from=disp'],loading:[CH_RV,'loading'],erro:[CH_RV,'erro']}),
  flann:FR({ok:['ficha?pl=SUZ4E21&from='+encodeURIComponent(CH_RV)],hover:['ficha?pl=SUZ4E21&ann=open&from='+encodeURIComponent(CH_RV)],tap:['ficha?pl=SUZ4E21&ann=open&from='+encodeURIComponent(CH_RV)]}),
  flficha:(s,dev)=>{const v='';const F='ficha?pl=SUZ4E21'+v+'&from='+encodeURIComponent(CH_RV);return FR({ok:[F],run:[F+'&stt=run'],near:[F+'&ano=2015'],maint:[F+'&stt=maint'],perm:[F,'perm'],primeiro:['ficha?pl=TRK5A10'+v,'primeiro'],loading:[F,'loading'],sis:['sistema?pl=SUZ4E21&from='+encodeURIComponent(F)]})(s,dev);},
  flfm:(s,dev,el)=>{const b='ficha?pl=SUZ4E21&from='+encodeURIComponent(CH_RV)+(el&&el.dataset.v==='b'?'&vx=b':'');return FR({ok:[b],hov:[b+'&hv=2'],mes:[b+'&m=2'],fev:[b+'&m=1'],dez:[b+'&m=11'],limpo:[b+'&foc=2']})(s,dev);},
  flpecas:FR({ok:['pecas?t=Rota Verde&lona=1&from='+encodeURIComponent(CH_RV)],semlona:['pecas?t=Rota Verde&from='+encodeURIComponent(CH_RV)],tudo:['pecas?from='+encodeURIComponent(CH_RV)],voltou:[CH_RV,'voltou']}),
  flmetas:(s,dev)=>screen('metas?v='+s,dev,s),
  fltip:(s,dev)=>mkA('ativos','disp')+tipScreen(dev),
  flagir:FR({dlg:[CH_RV+'&agir=1'],feito:['resumo?acted=rv'],anda:['andamento?acted=rv&from='+encodeURIComponent('resumo?acted=rv')]}),
};
/* insight markers: place the pill on open; tap toggles on the phone, tap outside closes */
const annShow=g=>{annPlace(g);g.querySelector('.annk')?.setAttribute('aria-expanded','true');};
document.addEventListener('mouseover',e=>{const g=e.target.closest&&e.target.closest('.annm');if(g&&!g.contains(e.relatedTarget))annShow(g);});
document.addEventListener('mouseout',e=>{const g=e.target.closest&&e.target.closest('.annm');if(g&&!g.contains(e.relatedTarget))annHide(g);});
document.addEventListener('focusin',e=>{const g=e.target.closest&&e.target.closest('.annm');if(g)annShow(g);});
document.addEventListener('focusout',e=>{const g=e.target.closest&&e.target.closest('.annm');if(g)annHide(g);});
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.annk');document.querySelectorAll('.annm.open').forEach(g=>{if(!c||!g.contains(c)){g.classList.remove('open');annHide(g);}});
  if(!c)return;const g=c.closest('.annm');const on=g.classList.toggle('open');on?annShow(g):annHide(g);e.preventDefault();e.stopPropagation();},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const c=e.target.closest&&e.target.closest('.annk');if(c){e.preventDefault();const g=c.closest('.annm');g.classList.toggle('open')?annShow(g):annHide(g);}return;}
  if(e.key!=='Escape')return;document.querySelectorAll('.annm.open').forEach(g=>{g.classList.remove('open');annHide(g);});document.querySelectorAll('.annpop.on').forEach(p=>p.classList.remove('on'));});
/* a frame whose content changes height with the state (the stops card) takes the height of its content */
const FIT_PAD={web:32,phone:44};
const fitFrame=app=>{if(!app)return;const sc=app.querySelector('.fx-screen'),m=app.querySelector('.mlist');if(!sc||!m)return;let c=m;while(c.parentElement&&!/^(ws|ph)\b/.test(c.parentElement.className))c=c.parentElement;const w=c.parentElement;if(!w)return;
  const last=[...w.children].filter(k=>k.getBoundingClientRect().height>0).pop();if(!last)return;
  sc.style.height=Math.ceil(last.getBoundingClientRect().bottom-sc.getBoundingClientRect().top+FIT_PAD[app.getAttribute('device')==='phone'?'phone':'web'])+'px';};
/* docs frames: a click that changes the same screen (data-hash: a month, a row, a cause, a way back) redraws the frame in place;
   one that goes to another screen (data-nav) opens the prototype there */
document.addEventListener('click',e=>{if(document.documentElement.classList.contains('navm'))return;const g=e.target.closest('[data-nav],[data-hash]');if(!g||!g.closest('fx-app'))return;e.preventDefault();e.stopPropagation();
  const app=g.closest('fx-app'),phone=app.getAttribute('device')==='phone',host=g.closest('[data-render]');
  if(g.dataset.hash&&host){const r=R0(g.dataset.hash),focus=g.classList.contains('mhit')?[...g.parentNode.querySelectorAll('.mhit')].indexOf(g):-1;host.innerHTML=screen(r,phone?'phone':'web','ok');if(r.s==='resumo')wireRes(host,r);if(host.dataset.render==='flhow')fitFrame(app);
    if(focus>=0){const h=host.querySelectorAll('.mhit')[focus];if(h)h.focus({preventScroll:true});}return;}
  const t=g.dataset.hash||g.dataset.nav;window.open(`index.html?nav=1${phone?'&dev=phone':''}#${t}`,'_blank');},true);

/* how to read on the notebook: hover or focus the info to annotate the chart, click to pin */
(()=>{let t=null;const card=el=>el.closest('.isl'),hit=e=>e.target.closest&&e.target.closest('.cha .cgi');
  document.addEventListener('mouseover',e=>{const i=hit(e);if(!i)return;clearTimeout(t);t=setTimeout(()=>card(i).classList.add('cgon'),150);});
  document.addEventListener('mouseout',e=>{const i=hit(e);if(!i||i.contains(e.relatedTarget))return;clearTimeout(t);const c=card(i);if(!c.classList.contains('cgpin')&&document.activeElement!==i)c.classList.remove('cgon');});
  document.addEventListener('click',e=>{const i=hit(e);document.querySelectorAll('.isl.cgpin').forEach(c=>{if(!i||card(i)!==c)c.classList.remove('cgpin','cgon');});
    if(i){const c=card(i),pin=!c.classList.contains('cgpin');c.classList.toggle('cgpin',pin);c.classList.toggle('cgon',pin);if(!pin)i.blur();}},true);
  document.addEventListener('focusin',e=>{if(e.target.matches&&e.target.matches('.cha .cgi'))card(e.target).classList.add('cgon');});
  document.addEventListener('focusout',e=>{if(e.target.matches&&e.target.matches('.cha .cgi')){const c=card(e.target);if(!c.classList.contains('cgpin'))c.classList.remove('cgon');}});})();
/* chart tooltip: anchored above the hovered mark, in page coordinates */
(()=>{let tt=null;const hide=()=>{if(tt){tt.remove();tt=null;}};
  document.addEventListener('mouseover',e=>{const el=e.target.closest&&e.target.closest('.chart [data-tip],.flk [data-tip],.dv [data-tip]');if(!el){hide();return;}
    hide();tt=document.createElement('div');tt.className='flttp';tt.textContent=el.getAttribute('data-tip');document.body.appendChild(tt);
    const mk=el.querySelector('rect')||el,b=mk.getBoundingClientRect(),w=tt.offsetWidth,h=tt.offsetHeight;
    const row=el.matches('.flkr,.dvr');const cx=row?e.clientX:b.left+b.width/2;tt.style.left=Math.max(8,Math.min(innerWidth-w-8,cx-w/2))+scrollX+'px';tt.style.top=Math.max(8,b.top-h-6)+scrollY+'px';});
  document.addEventListener('mouseout',e=>{if(!e.relatedTarget)hide();});
  addEventListener('scroll',hide,true);})();

/* ---------- navegar: the prototype, full screen, the route in the hash ---------- */
const NAVQ=new URLSearchParams(location.search);
if(NAVQ.has('nav')){
  document.documentElement.classList.add('navm');
  const devOf=()=>NAVQ.get('dev')==='phone'||innerWidth<700?'phone':'web';
  let dev=devOf();
  const build=()=>{document.querySelector('.navw')?.remove();dev=devOf();
    const w=document.createElement('div');w.className='navw '+dev;
    const W=Math.max(1100,Math.min(1600,innerWidth)),H=innerHeight;
    w.innerHTML=`<fx-app search="Buscar ativo, peça, pneu ou parceiro" frame="nav" class="hub" data-hub="ativos:resumo" device="${dev}" section="none" console eyebrow="Analytics" title="Ativos" ${dev==='web'?`width="${W}" height="${H}"`:''}><div id="navbody"></div></fx-app><div class="navbar2"><span class="nvb ${dev==='web'?'on':''}" data-dev="web">Notebook</span><span class="nvb ${dev==='phone'?'on':''}" data-dev="phone">Celular</span><a class="nvb" href="index.html">${I('squares-four','s14')}Ver as telas</a></div>`;
    document.body.appendChild(w);
    requestAnimationFrame(()=>{const d=w.querySelector('.fx-device');if(d&&dev==='phone'){const z=Math.min(1,(innerHeight-24)/d.offsetHeight,(innerWidth-8)/d.offsetWidth);d.style.zoom=z.toFixed(3);}draw();});};
  const draw=()=>{const host=document.getElementById('navbody');if(!host)return;const r=parseR(location.hash);const ac=r.p.get('acted');if(ac)ACTED=ac;
    host.innerHTML=screen(r,dev,'ok');if(r.s==='resumo')wireRes(host,r);
    const body=host.closest('.fx-body');if(body&&!r.p.get('agir')&&!r.p.get('open'))body.scrollTop=0;};
  const go=(t,push)=>{const cur=parseR(location.hash);let target=t;
    if(push){const r=R0(t);if(!r.p.get('from')&&cur.raw!==r.raw&&cur.raw!=='resumo'){r.p.set('from',cur.raw);}target=rawOf(r.s,r.p);}
    location.hash='#'+target;};
  addEventListener('hashchange',draw);
  document.addEventListener('click',e=>{
    const d=e.target.closest('.nvb[data-dev]');if(d){NAVQ.set('dev',d.dataset.dev);history.replaceState(null,'',`index.html?${NAVQ}${location.hash}`);build();return;}
    const h=e.target.closest('[data-hash]');if(h){e.preventDefault();go(h.dataset.hash,false);return;}
    const n=e.target.closest('[data-nav]');if(n){e.preventDefault();go(n.dataset.nav,true);return;}
    const svg=e.target.closest('svg.flmon');if(svg&&!e.target.closest('foreignObject')){const b=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,x=(e.clientX-b.left)/b.width*vb.width;const i=Math.max(0,Math.min(11,Math.round((x-48)/((vb.width-60)/11))));const cur=parseR(location.hash);go(rawOf('resumo',new URLSearchParams({mes:String(i)})),false);}
  });
  addEventListener('DOMContentLoaded',build);
  let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(devOf()!==dev||dev==='web')build();},200);});
}

window.HUBFL={relW};
return FLR0;})();

const R={resK,resA,resB,resAC,resBC,dec,decT,decC:(s)=>cel(s),rel,relSave:(s)=>rel(s),relDet:(s)=>rel(s),relCopy:(s)=>rel(s),relC,ativos:ativosR,atv,custo:custoR,cst,ofi:ofiR,ofp,prev:prevR,pvp,pecas:pecasR,pcp,parc:parcR,pap,drill,ficha,ent,cfg,cel,celFix};
Object.assign(R,FLR);
[['atv','ativos'],['cst','custo'],['ofp','ofi'],['pvp','prev'],['pcp','pecas'],['pap','parc']].forEach(([f,k])=>R[f]=withMenu(k,R[f]));
Object.keys(R).forEach(k=>R[k]=mark(R[k]));
document.addEventListener('click',e=>{const g=e.target.closest('[data-goto]');if(!g)return;const t=document.getElementById(g.dataset.goto);if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const app=(e.target.closest&&e.target.closest('fx-app'))||(document.documentElement.classList.contains('navm')?document.querySelector('fx-app'):null);const c=app&&[...app.querySelectorAll('.mclr')].pop();if(c){e.preventDefault();c.dispatchEvent(new MouseEvent('click',{bubbles:true}));}return;}
  const h=e.target.closest&&e.target.closest('.mhit');if(!h)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();h.dispatchEvent(new MouseEvent('click',{bubbles:true}));return;}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const all=[...h.parentNode.querySelectorAll('.mhit')],k=all.indexOf(h)+(e.key==='ArrowRight'?1:-1);if(all[k]){e.preventDefault();all[k].focus();}}});
FX.bind(R);

/* ---------- shell: hub sidebar from the open page, viewer is the coordinating shipper, guide button ---------- */
function decorate(){
  document.querySelectorAll('fx-app[frame="decT"]').forEach(a=>{const oi=a.querySelector('.fx-orgi');if(oi&&oi.textContent!=='SZ'){oi.textContent='SZ';const on=a.querySelector('.fx-orgn');if(on)on.textContent='Suzano';}});
  document.querySelectorAll('fx-app.hub').forEach(a=>{
    const h=a.querySelector('.hubon');const k=h?h.dataset.k:(a.dataset.hub||'ativos:resumo').split(':')[0],p=h?h.dataset.p:(a.dataset.hub||'ativos:resumo').split(':')[1];
    const side=a.querySelector('.fx-side');if(side&&side.dataset.on!==`${k}:${p}`)side.outerHTML=hubSide(k,p);
    const r=a.querySelector('.fx-right');if(r&&!r.querySelector('.gbtn'))r.insertAdjacentHTML('afterbegin',`<span class="gbtn" title="Guia da tela">${I('question','s16')}</span><span class="fx-vdiv"></span>`);
    const oi=a.querySelector('.fx-orgi');if(oi&&oi.textContent!=='SZ'){oi.textContent='SZ';const on=a.querySelector('.fx-orgn');if(on)on.textContent='Suzano';}
    const bk=a.querySelector('.fx-body .phbk'),tb=a.querySelector('.fx-cons .phtb');
    if(bk&&!tb){const c=a.querySelector('.fx-cons');if(c)c.insertAdjacentHTML('afterbegin',`<span class="phtb" role="button" aria-label="Voltar para o resumo" data-hash="${bk.dataset.hash}">${I('caret-left','s20')}</span>`);}else if(!bk&&tb)tb.remove();
    if(h){const tt=a.querySelector('.fx-tt');if(tt&&tt.textContent!==h.dataset.t){tt.textContent=h.dataset.t;tt.title=h.dataset.t;}const eb=a.querySelector('.fx-eb');if(eb&&eb.textContent!==h.dataset.e)eb.textContent=h.dataset.e;}
  });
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
let busy=false;new MutationObserver(()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{decorate();document.querySelectorAll('.annm.open').forEach(annPlace);document.querySelectorAll('.annpop').forEach(p=>{if(!p.parentElement.querySelector(':scope>svg .annm'))p.remove();});busy=false;});}).observe(document.documentElement,{childList:true,subtree:true});
/* the same builders for the other pillars' sections (cu.js): reuse, never restyle */
window.HUBX={I,SP,sk,card,hbars,bridge,bench,line,annChart,niceY,mk,ws,page,pageM,phM,phChart,FB,AV_FB,M12,fbar,chipsOf,pctx,heroX,mcard,qcM,pmr,pqs,annMark,annFO,labelW};
})();

/* phone: the sticky month line shows only after the list title scrolls out of view */
const scrollTopOf=el=>{for(let a=el.parentElement;a;a=a.parentElement){const o=getComputedStyle(a).overflowY;if((o==='auto'||o==='scroll')&&a.scrollHeight>a.clientHeight)return Math.max(0,a.getBoundingClientRect().top);}return 0;};
const syncStickyLines=()=>document.querySelectorAll('.mlist .mstk').forEach(k=>{const t=k.closest('.mlist').querySelector('.ph3row');if(t)k.classList.toggle('show',t.getBoundingClientRect().bottom<scrollTopOf(k)+8);});
document.addEventListener('scroll',syncStickyLines,true);
