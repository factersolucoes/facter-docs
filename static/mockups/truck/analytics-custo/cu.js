/* Custo · full-page states, the same on every page: the message in the hero's slot and, under it, the page's own charts as quiet outlines
   (never data, never the loading pills); the last data under a banner when a refresh fails */
(()=>{
const {I}=window.HUBX;
const G={
  /* month line: three grid lines, the year and the year before */
  line:(w,h)=>{const y=f=>(h*f).toFixed(1),p=k=>`M0 ${y(.55+k)} C ${w*.12} ${y(.4+k)}, ${w*.22} ${y(.68+k)}, ${w*.36} ${y(.56+k)} S ${w*.6} ${y(.42+k)}, ${w*.74} ${y(.5+k)} S ${w*.9} ${y(.28+k)}, ${w} ${y(.3+k)}`;
    return `<svg class="cu-gs" viewBox="0 0 ${w} ${h}">${[.2,.5,.8].map(f=>`<line class="g" x1="0" x2="${w}" y1="${y(f)}" y2="${y(f)}"/>`).join('')}<path class="s2" d="${p(.12)}"/><path class="s1" d="${p(0)}"/></svg>`;},
  /* month columns, planned and not planned */
  bars:(w,h)=>{const n=12,cw=w/n,bw=Math.min(36,cw*.55);let g=`<line class="g" x1="0" x2="${w}" y1="${h-1}" y2="${h-1}"/>`;
    [.62,.6,.66,.55,.5,.52,.54,.55,.6,.68,.72,.4].forEach((f,i)=>{const x=i*cw+(cw-bw)/2,t=h*(1-f),m=h*(1-f*.45);g+=`<rect class="f2" x="${x}" y="${m}" width="${bw}" height="${h-m-1}" rx="3"/><rect class="f1" x="${x}" y="${t}" width="${bw}" height="${m-t}" rx="3"/>`;});
    return `<svg class="cu-gs" viewBox="0 0 ${w} ${h}">${g}</svg>`;},
  /* the split bar in three parts and the rest */
  stack:w=>`<svg class="cu-gs" viewBox="0 0 ${w} 30"><rect class="f1" x="0" y="0" width="${w*.3}" height="30" rx="6"/><rect class="f1b" x="${w*.3+3}" y="0" width="${w*.16}" height="30" rx="4"/><rect class="f1c" x="${w*.46+6}" y="0" width="${w*.06}" height="30" rx="4"/><rect class="f2" x="${w*.52+9}" y="0" width="${w*.48-9}" height="30" rx="6"/></svg>`,
  /* dot rows around the average */
  dots:(w,n)=>{const rh=30,h=n*rh+10,x0=w*.28,x1=w*.86,ax=x0+(x1-x0)*.55;let g=`<line class="avg" x1="${ax}" x2="${ax}" y1="0" y2="${h}"/>`;
    [.86,.7,.6,.5,.42,.3,.18].slice(0,n).forEach((f,i)=>{const cy=i*rh+rh/2+4,cx=x0+(x1-x0)*f;g+=`<line class="g" x1="${x0}" x2="${x1}" y1="${cy}" y2="${cy}"/><line class="s1" x1="${ax}" x2="${cx}" y1="${cy}" y2="${cy}"/><circle class="d" cx="${cx}" cy="${cy}" r="${5+5*(1-i/n)}"/>`;});
    return `<svg class="cu-gs" viewBox="0 0 ${w} ${h}">${g}</svg>`;},
  /* deadlines from today */
  time:w=>`<svg class="cu-gs" viewBox="0 0 ${w} 40"><line class="s1" x1="0" x2="${w}" y1="20" y2="20"/>${[0,.5,1].map(f=>`<line class="g" x1="${w*f}" x2="${w*f}" y1="12" y2="28"/>`).join('')}${[[.42,7],[.7,6],[.76,5],[.9,8]].map(c=>`<circle class="d" cx="${w*c[0]}" cy="20" r="${c[1]}"/>`).join('')}</svg>`,
  /* category bars from the left */
  hb:w=>{let g='';[.9,.5,.42,.32,.18].forEach((f,i)=>{g+=`<rect class="${i?'f1b':'f1'}" x="${w*.32}" y="${i*26+4}" width="${w*.5*f}" height="12" rx="3"/><line class="g" x1="0" x2="${w}" y1="${i*26+24}" y2="${i*26+24}"/>`;});return `<svg class="cu-gs" viewBox="0 0 ${w} 132">${g}</svg>`;},
  /* a type's cost over the asset's life: falling, then rising, with the bottom marked */
  curve:(w,h)=>{const y=f=>(h*f).toFixed(1);return `<svg class="cu-gs" viewBox="0 0 ${w} ${h}">${[.2,.5,.8].map(f=>`<line class="g" x1="0" x2="${w}" y1="${y(f)}" y2="${y(f)}"/>`).join('')}<path class="s2" d="M0 ${y(.75)} C ${w*.3} ${y(.6)}, ${w*.6} ${y(.45)}, ${w} ${y(.2)}"/><path class="s1" d="M0 ${y(.1)} C ${w*.25} ${y(.55)}, ${w*.45} ${y(.6)}, ${w*.55} ${y(.55)} S ${w*.85} ${y(.3)}, ${w} ${y(.05)}"/><line class="avg" x1="${w*.5}" x2="${w*.5}" y1="0" y2="${h}"/>${[.04,.1,.16,.22,.3,.36,.42,.5,.58,.64,.7,.78,.86,.92].map((f,i)=>`<circle class="d" cx="${(w*f).toFixed(1)}" cy="${(h*(.3+.25*Math.sin(f*3.1)+(i%3-1)*.05)).toFixed(1)}" r="4"/>`).join('')}</svg>`;},
  /* three choice tiles side by side */
  tiles:w=>{const n=3,g=12,tw=(w-g*(n-1))/n;return `<svg class="cu-gs" viewBox="0 0 ${w} 96">${[0,1,2].map(i=>`<rect class="f2" x="${i*(tw+g)}" y="0" width="${tw}" height="88" rx="12"/><circle class="d" cx="${i*(tw+g)+26}" cy="26" r="12"/><rect class="f1b" x="${i*(tw+g)+18}" y="52" width="${tw*.4}" height="14" rx="4"/>`).join('')}</svg>`;},
  /* the cumulative columns rising and flattening */
  cum:(w,h)=>{const n=15,cw=w/n,bw=Math.min(40,cw*.6);let acc=0,g=`<line class="g" x1="0" x2="${w}" y1="${h-1}" y2="${h-1}"/>`;[75,68,67,41,38,35,34,31,30,29,29,26,22,19,16].forEach((v,i)=>{acc+=v;const t=h*(1-acc/600);g+=`<rect class="${i<5?'f1':'f2'}" x="${i*cw+(cw-bw)/2}" y="${t}" width="${bw}" height="${h-t-1}" rx="3"/>`;});return `<svg class="cu-gs" viewBox="0 0 ${w} ${h}">${g}</svg>`;},
  /* the bridge from one year to the other in three steps */
  bridge:(w,h)=>{const cw=w/5,bw=Math.min(64,cw*.5),xs=i=>i*cw+(cw-bw)/2;
    return `<svg class="cu-gs" viewBox="0 0 ${w} ${h}"><line class="g" x1="0" x2="${w}" y1="${h-1}" y2="${h-1}"/><rect class="f2" x="${xs(0)}" y="${h*.45}" width="${bw}" height="${h*.55-1}" rx="3"/><rect class="f1" x="${xs(1)}" y="${h*.3}" width="${bw}" height="${h*.15}" rx="3"/><rect class="f1b" x="${xs(2)}" y="${h*.18}" width="${bw}" height="${h*.12}" rx="3"/><rect class="f1c" x="${xs(3)}" y="${h*.1}" width="${bw}" height="${h*.08}" rx="3"/><rect class="f2" x="${xs(4)}" y="${h*.1}" width="${bw}" height="${h*.9-1}" rx="3"/></svg>`;}};
const gc=(t,body)=>`<div class="isl p cu-gcard"><span class="cu-gt">${t}</span>${body}</div>`;
/* each page's own charts, in its order */
const PAGE={
  res:ph=>`<div class="cu-two w2">${gc('Custo de manutenção por km',G.line(ph?340:540,ph?80:110))}${gc('Ativos que custam mais que o grupo',G.dots(ph?340:540,3))}</div>`+gc('Gasto com manutenção por mês',G.bars(ph?340:1120,ph?150:220)),
  ev:ph=>gc('Parte evitável do não planejado',G.line(ph?340:1120,ph?90:130))+gc('Para onde foi o não planejado',G.stack(ph?340:1120))+`<div class="cu-two w2">${gc('Evitável por transportadora',G.dots(ph?340:640,ph?5:6))}${gc('Garantia para cobrar',G.time(ph?340:400))}</div>`,
  qm:ph=>gc('Custo por km acima do grupo',G.hb(ph?340:1120)+G.hb(ph?340:1120))+gc('Custo a mais por categoria',G.stack(ph?340:1120)),
  vd:ph=>`<div class="isl p cu-gcard">${G.tiles(ph?340:1120)}${G.hb(ph?340:1120)}</div>`+gc('Economia estimada com a troca',G.cum(ph?340:1120,ph?140:200)),
  pq:ph=>gc('Variação do custo por km',G.bridge(ph?340:1120,ph?150:200))+gc('Custo de manutenção por km',G.line(ph?340:1120,ph?90:150)),
  pr:ph=>`<div class="isl p cu-gcard">${G.tiles(ph?340:1120)}${G.hb(ph?340:1120)}</div>`+gc('Pago acima da referência por fornecedor e oficina',G.hb(ph?340:1120))+gc('Preço pago por fornecedor',G.dots(ph?340:1120,4)),
  es:ph=>`<div class="isl p cu-gcard">${G.tiles(ph?340:1120)}${G.hb(ph?340:1120)}</div>`+gc('Custo da espera por motivo',G.hb(ph?340:1120))};
const page=(card,ph,kind)=>`<div class="cu-gh ${ph?'cu-m':''}">${card}<div class="cu-ghb ${ph?'cu-m':''}" aria-hidden="true">${PAGE[kind||'ev'](ph)}</div></div>`;
/* new company: the steps that make the Custo appear; the first pending one is the action */
const STEPS=[['Custo nas OS fechadas','0 de 412 OS fechadas têm custo','Lançar custo nas OS',0],['Custo das transportadoras','2 de 9 sem fonte de custo','Configurar em Metas e alertas',0],['Orçamento do ano cadastrado','','',1]];
const setup=(ph,kind)=>{const done=STEPS.filter(s=>s[3]).length,first=STEPS.findIndex(s=>!s[3]);
  return page(`<div class="isl p cu-msg ${ph?'cu-m':''}"><div class="cu-msgh"><b>Para o Custo aparecer</b><span class="cu-prg"><span class="cu-prgb"><i style="width:${(done/STEPS.length*100).toFixed(0)}%"></i></span><span class="mut">${done} de ${STEPS.length} feito</span></span></div><div class="cu-stp">${STEPS.map((s,i)=>`<div class="cu-st ${s[3]?'ok':''} ${i===first?'main':''}"><span class="cu-stn">${s[3]?I('check','s14'):i+1}</span><span class="cu-stt"><b>${s[0]}</b>${s[1]?`<span class="mut">${s[1]}</span>`:''}</span>${s[3]?'':i===first?`<span class="btn">${s[2]}</span>`:`<span class="lk sm" role="link">${s[2]}${I('caret-right','s12')}</span>`}</div>`).join('')}</div></div>`,ph,kind);};
/* no cost permission: the request goes to the person who administers */
const msg=(ph,icon,tone,title,line,act)=>`<div class="isl p cu-msg cu-msg1 ${ph?'cu-m':''}"><span class="cu-ghi ${tone}">${I(icon,'s20')}</span><span class="cu-msgt"><b>${title}</b><span class="mut">${line}</span></span>${act||''}</div>`;
const perm=(ph,sent,kind)=>page(sent?msg(ph,'check-circle','ok','Pedido enviado a Roberto Lima','Você recebe um aviso quando ele responder')
  :msg(ph,'lock-simple','','O Custo aparece para quem tem a permissão Ver custos','Roberto Lima administra a empresa','<span class="btn">Enviar pedido a Roberto Lima</span>'),ph,kind);
/* first load failed: nothing to show, the retry in the same slot */
const fail=(ph,kind)=>page(msg(ph,'cloud-x','','Não deu para carregar o Custo','Tente de novo em instantes, com os mesmos filtros','<span class="btn">Tentar de novo</span>'),ph,kind);
/* failed refresh with data on screen: keep the data, say since when */
const banner=ph=>`<div class="cu-errb ${ph?'cu-m':''}">${I('warning','s16')}<span>Não deu para atualizar agora. Mostrando os dados das 14:32</span><span class="lk sm" role="button">Tentar de novo</span></div>`;
const withBanner=(html,ph)=>ph?html.replace('<div class="ph">','<div class="ph">'+banner(1)):html.replace('<div class="fbar">',banner()+'<div class="fbar">');
window.CUST={setup,perm,fail,withBanner};
})();

/* Custo · resumo: Ativos quality (components, spacing, type, colors, states), its own structure.
   The money question first: spent in the year against the budget, the month split between planned and not planned, against 2025 and the budget */
(()=>{
const H=window.HUBX,{I,SP,sk,card,mk,ws,pageM,page,FB,fbar,chipsOf,pctx,heroX,mcard,qcM,pmr,pqs}=H;
const MI=v=>'R$ '+v.toFixed(1).replace('.',',')+' mi',MI2=v=>'R$ '+v.toFixed(2).replace('.',',')+' mi';
const MES=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'],MESN=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
/* demo money, in R$ mi; December runs to the 17th. The months sum to the R$ 23,1 mi of the year */
const P26=[0.77,0.76,0.78,0.76,0.75,0.76,0.77,0.76,0.75,0.77,0.78,0.46],S26=[1.37,1.32,1.36,1.10,1.02,1.03,1.07,1.10,1.23,1.35,1.47,0.81];
const T26=P26.map((p,i)=>+(p+S26[i]).toFixed(2));
const T25=[1.87,1.89,1.85,1.77,1.74,1.72,1.76,1.79,1.81,1.88,1.92,1.91],T25D17=1.05;
const BUDGET=23.6;
/* the budget of each month, higher in the rainy months; the twelve sum R$ 23,6 mi, December counts up to the 17th */
const BMES=[2.06,2.04,2.02,1.92,1.88,1.86,1.86,1.88,1.92,2.02,2.08,2.06];
const MREF=BMES.map((v,i)=>+(i===11?v*17/31:v).toFixed(3));
const CAP=i=>MESN[i][0].toUpperCase()+MESN[i].slice(1);
/* the one chart: each month split in planned and not planned, the same month of 2025 as a tick, the monthly budget as steps */
const PCT=d=>{const n=Math.round(d*100);return (n>0?'+':n<0?'−':'')+Math.abs(n)+'%';};
const JUDGE=goal=>goal?MREF:[...T25.slice(0,11),T25D17];
const OVER=(goal,i)=>T26[i]-JUDGE(goal)[i];
const DIFF=d=>(Math.abs(d)>=0.1?MI(Math.abs(d)):MI2(Math.abs(d)));
/* the month tooltip: the verdict first, then the reference rows, then the two parts */
const TIP=(goal,i)=>{const r=JUDGE(goal)[i],d=T26[i]/r-1,n=Math.abs(Math.round(d*100)),tone=Math.abs(d)<=.02?'n':d>0?'d':'s';
  const row=(sw,l,v)=>`<div class="tt-row">${sw?`<i class="tt-sw ${sw}"></i>`:'<i></i>'}<span>${l}</span><b>${v}</b></div>`;
  return `<div class="tt cu-tt" role="tooltip"><div class="tt-h"><span>${i===11?'1 a 17 de dezembro':CAP(i)}</span></div><div class="cu-verd ${tone}">${n}% ${d<0?'abaixo':'acima'} ${goal?'do orçamento do mês':'do mesmo mês de 2025'} · ${DIFF(OVER(goal,i))}</div><div class="tt-rows">${row('','Total',MI2(T26[i]))}${goal?row('','Orçamento do mês',MI2(MREF[i])):''}${row('','2025',MI2(i===11?T25D17:T25[i]))}</div><div class="tt-rows">${row('ac','Não planejado',MI2(S26[i]))}${row('n3','Planejado',MI2(P26[i]))}</div></div>`;};
const split=(o={})=>H.stackCols({w:o.w,h:o.h,sel:o.sel,judge:JUDGE(o.goal),base:P26,top:T26,prev:o.goal?MREF:T25,prevOpen:o.goal?MREF[11]:T25D17,open:11,openNote:'até o dia 17',fmtV:(v,r)=>PCT(v/r-1),max:2.5,ticks:[0,0.5,1,1.5,2,2.5],names:MESN,
  pin:o.pin?{i:8,t:'Não planejado sobe com a chuva desde setembro'}:null,
  fmt:(t,ph)=>ph?t.toFixed(1).replace('.',','):t?'R$ '+t.toFixed(1).replace('.',',')+' mi':'R$ 0',
  prevTitle:(i,v)=>o.goal?`Orçamento de ${i===11?'1 a 17 de dezembro':MESN[i]}: ${MI2(v)}`:`${i===11?'1 a 17 de dezembro de 2025':MESN[i]+' de 2025'}: ${MI2(v)}`,
  tip:o.tip!=null?{i:o.tip,html:TIP(o.goal,o.tip)}:null});
const LGD=(goal,ph)=>`<div class="lgd"><span><i class="cu-surk"></i>Não planejado</span><span><i class="cu-plank"></i>Planejado</span>${goal?'<span class="lgref"><i class="cu-lyk"></i>Orçamento do mês</span>':'<span class="lgref"><i class="cu-lyk"></i>2025 no mesmo mês</span>'}${ph?'':`<span class="lgi">${SP}O que explica a variação</span>`}</div>`;
const T_MES='Gasto com manutenção por mês';
const CAPL=(goal,ph)=>{const n=MES.slice(0,11).filter((m,i)=>OVER(goal,i)>0).length,y=T26.reduce((a,v,i)=>a+OVER(goal,i),0);return `<p class="cu-cap"><b class="cu-bad">${n} de 11 meses</b> acima ${goal?'do orçamento':'de 2025'}${ph?'':` · <b class="cu-bad">${MI(y)}</b> acima no ano`}</p>`;};
const NOV={sur:1.47,os:463,cz:[['Corretiva','R$ 1,04 mi'],['Socorro','R$ 0,26 mi'],['Retrabalho','R$ 0,17 mi']],
  rows:[['TLS2A80','Reparo de motor','OS 47702 · 10/11 · TransLeste',48.6],['EXP1F47','Reparo de motor','OS 47590 · 04/11 · Expresso Pantanal',41.3],['FPR9A14','Reparo de motor','OS 47911 · 18/11 · Frota própria',36.8],['RVD4A21','Socorro e guincho','OS 47688 · 09/11 · Rota Verde',24.9],['TRC9D20','Troca de cuíca e lona de freio','OS 47544 · 08/11 · TransCerrado',22.1]]};
const mlist=(ph)=>{const mx=NOV.rows[0][3],clr=`<span class="mclrs"><span class="lk mclr" role="button" title="Esc">Ver o ano todo</span></span>`;
  return `<div class="isl p mlist on ${ph?'phc ph':'mB'}" style="--mx:${((10.5)/12).toFixed(4)}">${ph?'':'<i class="mcon"></i>'}<div class="ch"><div class="cht mlt"><h3>Não planejado em novembro</h3>${clr}</div></div><div class="dsbig"><div class="dsn"><b>${MI2(NOV.sur)}</b><span>em ${NOV.os} OS</span></div><p class="dssub"><span class="tnd">16% acima de novembro de 2025</span></p></div><div class="dshead"><div class="dscs"><span class="dsq on" role="button" aria-pressed="true">Todas</span>${NOV.cz.map(z=>`<span class="dsq" role="button" aria-pressed="false">${z[0]}<span class="dsh">${z[1]}</span></span>`).join('')}</div></div><div class="dsrks">${NOV.rows.map(r=>`<div class="dsrk" role="link" title="Abre a OS"><div class="dsrt"><b><span class="dspl">${r[0]}</span><span class="dsw">${r[1]}</span></b><span class="mut">${r[2]}</span></div><div class="dsrb"><span class="dsbt"><i style="width:${(r[3]/mx*100).toFixed(1)}%"></i></span><span class="dsbv">R$ ${r[3].toFixed(1).replace('.',',')} mil</span></div>${I('caret-right','s14')}</div>`).join('')}</div><div class="dsall"><span class="lk">Ver as ${NOV.os} OS não planejadas em novembro${I('caret-right','s12')}</span></div></div>`;};
const EVIT=`<div class="cu-evit">${I('warning','s14')}<span><b>R$ 266 mil</b> do não planejado de dezembro era evitável</span><span class="lk">Ver o custo evitável${I('caret-right','s12')}</span></div>`;
const EVIT0=`<div class="cu-evit cu-evit0">${I('check-circle','s14')}<span>Nenhuma OS não planejada de dezembro tinha sinal antes</span></div>`,evit=s=>s==='semevit'?EVIT0:EVIT;
const splitCard=(goal,s)=>card(T_MES,CAPL(goal)+LGD(goal)+split({h:300,goal,pin:1,sel:s==='mes'?10:null,tip:s==='tip'?10:null})+evit(s),{table:true});
const FBY=fbar([['1º de janeiro a 17 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:'tudo'}).replace(/<span class="cov"[^>]*>([\s\S]*?)baseado em 7 de 9 transportadoras<\/span>/,'<span class="cov" title="Logística Sul e Cargas MS não concedem o custo por ativo">$1Sem o custo de 2 transportadoras</span>');
const KPI={n:'Gasto com manutenção em 2026',v:'R$ 23,1',u:'mi',tr:['up','10% vs 2025','1º de janeiro a 17 de dezembro de 2025: R$ 21,0 mi','d'],def:'Peças, mão de obra, pneus, serviços externos e socorro. Dos parceiros entra o valor cobrado',alt:[]};
const MROW=[{n:'Custo de manutenção por km em 2026',v:'R$ 3,12',tr:['up','6% vs 2025','1º de janeiro a 17 de dezembro de 2025: R$ 2,94','d'],j:['m','7,4 milhões de km rodados'],lk:['Ver a variação do custo por km','x'],def:'Gasto com manutenção dividido pelos km rodados',alt:[]},
  {n:'Ativos que custam mais que o grupo',v:'41',u:'de 668',j:['w','<span><b>R$ 1,8 mi</b> a mais que a média do grupo</span>'],lk:['Ver os 41 ativos','x'],def:'Custo por km 20% ou mais acima da média do mesmo tipo e faixa de idade',alt:[]}];
const O=goal=>({k:'custo',fb:FBY,kpi:{...KPI,s:goal?null:'Deve fechar o ano entre R$ 23,9 e 24,5 mi'},j:goal?['d','<span>Deve fechar o ano entre R$ 23,9 e 24,5 mi, <b>1% a 4%</b> acima do orçamento</span>']:null,
  side:goal?{n:'Orçamento de 2026',v:'R$ 23,6 mi',bar:[['',231,1],['',5,0]],ss:['Sobram <b>R$ 0,5 mi</b> para os últimos 14 dias','<span class="cu-bad">R$ 0,4 mi acima do previsto até hoje</span>']}:{n:'2025 no mesmo período',v:'R$ 21,0 mi',s:'2025 fechou o ano em R$ 21,9 mi'},
  mrow:MROW,qlist:[['garantia','Custo evitável','Corretiva depois de preventiva vencida somou R$ 142 mil em dezembro'],['mudou','Variação do custo por km','Preço explica R$ 0,08 dos R$ 0,18 a mais por km'],['onde','Ativos acima do grupo','12% dos ativos somam 31% do custo'],['reparar','Ponto de troca','15 ativos para trocar somam R$ 560 mil a mais que no menor custo'],['preco','Preço acima da referência','A mesma lona de freio sai R$ 87 mais cara num fornecedor'],['espera','Custo da espera','R$ 912 mil com ativos parados esperando, R$ 268 mil só por lona de freio']],
  et:'O custo aparece quando as primeiras OS tiverem peças e horas',eh:'Peças, horas da equipe e o valor cobrado pelos parceiros',ea:'Cadastrar o orçamento do ano',ei:'currency-circle-dollar',pt:'O Custo mostra valores que você não pode ver'});
const web=(o,goal,s)=>ws(`${o.fb}<i class="ntm"></i><div class="mhero one">${heroX(o)}</div><div class="mrow2 two">${o.mrow.map(m=>mcard(m)).join('')}</div>${splitCard(goal,s)}${s==='mes'?mlist(0):''}${qcM(o)}`);
const phone=(o,goal,s)=>`<div class="ph">${pctx('custo','resumo').replace(/<\/div>$/,`<i class="pdiv"></i>${chipsOf(o.fb)}</div>`)}${heroX(o)}<div class="pml">${o.mrow.map(m=>pmr(m,1)).join('')}</div><div class="isl p phc"><b class="ph3">${T_MES}</b>${CAPL(goal,1)}${LGD(goal,1)}${split({w:340,h:220,goal,sel:s==='mes'?10:null})}<div class="annn">${SP}<span>Não planejado sobe desde setembro</span></div>${evit(s)}</div>${s==='mes'?mlist(1):''}${pqs('custo',[],q=>q,o.qlist)}</div>`;
window.CUX={split};
FX.bind({cures:(st,dev)=>{const goal=/^orc/.test(st),s=st.replace(/^orc/,'')||'ok',o0=O(goal),o=s==='semevit'?{...o0,qlist:o0.qlist.filter(q=>q[0]!=='garantia')}:s==='estavel'?{...o0,mrow:[{...MROW[0],v:'R$ 2,98',tr:['eq','1% vs 2025','1º de janeiro a 17 de dezembro de 2025: R$ 2,94','m'],j:['m','7,8 milhões de km rodados'],lk:null},MROW[1]],qlist:o0.qlist.filter(q=>q[0]!=='mudou')}:o0;
  const C=window.CUST,ph=dev==='phone',K='res';
  if(s==='vazio')return mk('custo','resumo')+(ph?`<div class="ph">${C.setup(1,K)}</div>`:ws(C.setup(0,K)));
  if(s==='perm'||s==='permenv')return mk('custo','resumo')+(ph?`<div class="ph">${C.perm(1,s==='permenv',K)}</div>`:ws(C.perm(0,s==='permenv',K)));
  if(s==='erro')return mk('custo','resumo')+(ph?C.withBanner(phone(o,goal,'ok'),1):C.withBanner(web(o,goal,'ok')));
  if(s==='errosem')return mk('custo','resumo')+(ph?`<div class="ph">${C.fail(1,K)}</div>`:ws(o.fb+C.fail(0,K)));
  if(s==='loading')return mk('custo','resumo')+(dev==='phone'?(s==='loading'?`<div class="ph">${sk('100%',40,99)}${sk('100%',120,16)}${sk('100%',90,16)}${sk('100%',220,16)}</div>`:`<div class="ph">${page(s,null,o).replace(FB,'')}</div>`):pageM(s,o));
  return mk('custo','resumo')+(dev==='phone'?phone(o,goal,s):web(o,goal,s));}});
})();

/* Custo · roteiro: one row per page, question, answer, the visual drawn small, where it leads, what it leaves to other pages */
(()=>{
const {I,SP,hbars,bridge,bench,line,annChart,niceY,mk,ws}=window.HUBX;
const BRL2=v=>'R$ '+v.toFixed(2).replace('.',',');
const S26=[3.10,3.14,3.08,2.98,2.95,2.94,3.01,3.04,3.16,3.32,3.38,3.42],S25=[3.02,3.05,2.98,2.86,2.81,2.78,2.84,2.88,2.92,3.04,3.10,3.08];
const W=640;
const v1=()=>{const Y={min:2.7,max:3.5,ticks:[2.8,3.0,3.2,3.4]};return `<div class="lgd"><span><i class="lnk ac"></i>2026</span><span><i class="lnk n2"></i>2025</span><span class="lgi">${SP}O que explica a variação</span></div>`+annChart({endFmt:BRL2,...Y,fy:BRL2,s26:S26,s25:S25,lower:true,noRef:1,w:W,h:230,spanY:Y.min+0.03,pins:[{at:10,w:210,t:'<b>64</b> pneus a mais na chuva',ly:30}]});};
const v0=()=>`<div class="rtgh"><b>Gasto com manutenção por mês</b></div>`+window.CUX.split({w:W,h:230,goal:1})+`<p class="cap">${I('warning','s14')}R$ 266 mil do não planejado de dezembro era evitável</p>`;
const v2=()=>hbars([['Corretiva depois de preventiva vencida',142,'R$ 142 mil · 27 OS',1],['Retrabalho, pago duas vezes',96,'R$ 96 mil · 18 OS',1],['Peça na garantia sem acionar',28,'R$ 28 mil · 7 itens',1]],{max:142,click:true});
const v3=()=>`<div class="rtwf">${bridge({w:W,h:230,min:2.8,max:3.2,ticks:[2.8,3.0,3.2],fy:BRL2,from:2.94,fromL:'2025',fromV:'R$ 2,94',toL:'2026',toV:'R$ 3,12',steps:[['Preço',.08,'0,08'],['Uso',.06,'0,06'],['Frota e km',.04,'0,04']]})}</div>`;
const grp=(t,avg,rows)=>`<div class="rtg"><div class="rtgh"><b>${t}</b><span class="mut">média ${BRL2(avg)} por km</span></div>${hbars(rows.map(r=>[r[0],r[1],`${BRL2(r[1])} · ${r[2]}`,r[3]]),{max:4.6,goal:avg,click:true})}</div>`;
const v4=()=>grp('Rodotrem · 9 anos ou mais',3.52,[['RVD4A21 · Rota Verde',4.41,'25% acima',1],['RVD7C02 · Rota Verde',4.30,'22% acima',1],['SUZ4E21 · Frota própria',4.10,'16% acima']])+grp('Cavalo · 9 anos ou mais',3.36,[['RDN4A10 · Rodo Norte',4.22,'26% acima',1],['RNT1B77 · Rodo Norte',4.10,'22% acima',1]]);
const AGES=['1','2','3','4','5','6','7','8','9','10'];
const U_DEP=[2.10,1.55,1.22,1.00,0.85,0.74,0.66,0.60,0.55,0.51,0.48,0.45],U_MAN=[2.20,2.28,2.38,2.48,2.58,2.70,2.74,2.92,3.15,3.40,3.68,3.98],U_TOT=U_DEP.map((d,i)=>+(d+U_MAN[i]).toFixed(2));
const v5=()=>{const v=[75,68,67,41,38,35,34,31,30,29,29,26,22,19,16],Wd=W,Hh=170,pl=60,cw=(Wd-pl)/15;let acc=0,g=[0,200,400,600].map(t=>`<line class="gr${t?'':' b0'}" x1="${pl}" x2="${Wd}" y1="${12+(Hh-38)*(1-t/600)}" y2="${12+(Hh-38)*(1-t/600)}"/><text class="ax tk" x="0" y="${16+(Hh-38)*(1-t/600)}">R$ ${t} mil</text>`).join('');v.forEach((n,i)=>{acc+=n;const y=12+(Hh-38)*(1-acc/600);g+=`<rect class="${i<5?'b1':'b0'}" x="${pl+i*cw+cw*.2}" y="${y}" width="${cw*.6}" height="${12+(Hh-38)-y}" rx="2"/>`;});return `<div class="rtgh"><b>15 para trocar · 8 rever antes · 645 manter</b><span class="mut">economia estimada na ordem de troca</span></div><svg class="chart vd-cum" viewBox="0 0 ${Wd} ${Hh}">${g}<line class="goal" x1="${pl+5*cw}" x2="${pl+5*cw}" y1="4" y2="${Hh-26}"/><text class="cu-cvl" x="${pl+5*cw+6}" y="14">Os 5 primeiros somam R$ 289 mil (52%)</text></svg>`;};
const v6=()=>`<div class="lgd"><span><i class="bandk"></i>Faixa normal</span><span><i class="mdk"></i>Referência</span><span><i class="dotk hot"></i>O que pagamos</span></div><div class="rtgh"><b>Preço da lona de freio Fras-le 4707</b></div>`+bench([['Distribuidora Pantanal',30,60,45,74,'R$ 455 · 16% acima',0],['Freios MS',30,60,45,50,'R$ 412 · 5% acima',1],['Auto Peças Ribas',30,60,45,38,'R$ 368 · 6% abaixo',1]])+`<div class="rtgh"><b>Horas cobradas no mesmo serviço</b></div>`+bench([['Oficina Bandeirantes',30,60,45,79,'18% acima',0],['Vale das Carretas',30,60,45,47,'1% acima',1],['Diesel Center',30,60,45,42,'3% abaixo',1]]);
const v7=()=>hbars([['Esperando peça',4070,'4.070 h · lona de freio 2.390 h',1],['Esperando oficina de fora',1910,'1.910 h'],['Esperando aprovação',1320,'1.320 h'],['Esperando box',830,'830 h']],{click:true})+`<div class="rtinv">${I('currency-circle-dollar','s16')}<span>Com o custo do dia parado, as horas viram R$</span><span class="lk">Cadastrar em Metas e alertas${I('caret-right','s12')}</span></div>`;
const ROWS=[
  {n:'R',p:'Resumo',q:'Quanto gasto, está subindo, o ano fecha no orçamento?',a:'<b>R$ 23,1 mi</b> com manutenção até 17 de dezembro, <b>10%</b> acima de 2025, e deve fechar o ano entre R$ 23,9 e 24,5 mi, <b>1% a 4%</b> acima do orçamento. Em dezembro, <b>R$ 810 mil</b> foi não planejado, e <b>R$ 266 mil</b> dele era evitável.',v:v0,
    why:'O número grande é o gasto do ano, e a frase embaixo diz onde o ano deve fechar. Um gráfico só: o gasto de cada mês dividido em planejado e não planejado, com o mesmo mês de 2025 e, quando a empresa cadastrou, o orçamento do mês. Clicar num mês lista as OS não planejadas dele.',
    go:'"Ver o custo evitável" abre a página 1. O custo por km leva à página 2.',not:'Não abre as causas nem os ativos.'},
  {n:1,p:'Custo evitável',from:'Do não planejado, o que dava para evitar?',q:'Quanto do não planejado eu podia ter evitado?',a:'<b>R$ 266 mil</b> de 1 a 17 de dezembro: <b>R$ 142 mil</b> em corretiva depois de preventiva vencida e <b>R$ 96 mil</b> em retrabalho pago duas vezes.',v:v2,
    why:'Uma barra por causa, em R$ e com a contagem, da maior para a menor: as partes somam os R$ 266 mil. Fatos: preventiva vencida na abertura da OS (migration 0115), retrabalho e garantia dos itens com série. <b>Falta gravar:</b> o vínculo da pane na estrada com o sinal que já estava aberto (checklist ou preventiva). Até lá, a pane na estrada fica fora.',
    go:'Cada barra abre a lista das OS dela. Garantia leva a acionar a garantia do item.',not:'Não refaz o total nem a distância do ano. Os R$ 266 mil são o elo com o resumo.'},
  {n:2,p:'Variação do custo por km',from:'E o resto da alta?',q:'O custo por km subiu por preço, por uso ou pela frota?',a:'Dos <b>R$ 0,18</b> a mais por km em 2026, <b>R$ 0,08</b> é preço (peça e hora mais caras), <b>R$ 0,06</b> é uso (mais peças e horas por km) e <b>R$ 0,04</b> é a frota mais velha, com mais km segurando parte.',v:v3,
    why:'Ponte de 2025 a 2026, separando preço, uso e frota: cada um pede uma ação diferente (negociar, cuidar do uso, renovar). Vermelho o que encareceu, verde o que barateou.',
    go:'Clicar num passo abre o que está por trás dele, por categoria (pneus, freio, socorro, mão de obra). A linha do custo por km mês a mês contra 2025 mora aqui.',not:'Não refaz a distância do ano até o orçamento. Os R$ 3,12 por km são o elo com o resumo.'},
  {n:3,p:'Ativos acima do grupo',from:'Em quem está?',q:'Quais ativos custam mais que os parecidos?',a:'<b>41</b> ativos custam 20% ou mais que o próprio grupo, <b>R$ 1,8 mi</b> a mais que a média, e 12% dos ativos somam 31% do custo.',v:v4,
    why:'Lista de barras dentro de grupos do mesmo tipo e idade, com a média do grupo marcada: o gestor age pela placa e pela transportadora. A concentração (Pareto) vai na frase, sem curva. <b>Regras decididas:</b> o grupo é o mesmo tipo na mesma faixa de idade (até 2 anos, 3 a 5 anos, 6 a 8 anos, 9 anos ou mais) e precisa de 2 ativos ou mais. O ativo sozinho no tipo e na faixa fica fora da comparação, contado numa linha com o link para vê-los.',
    go:'Cada linha abre a Ficha do ativo. A transportadora leva a Parceiros.',not:'Não repete as causas das páginas 1 e 2.'},
  {n:4,p:'Ponto de troca',from:'E esses ativos, ainda compensam?',q:'Vale manter ou trocar?',a:'<b>15</b> ativos para trocar, com <b>R$ 560 mil</b> a mais que no menor custo do tipo. Os 5 primeiros somam <b>R$ 289 mil</b>, 52% disso.',v:v5,
    why:'Três escolhas lado a lado: Trocar, Rever antes de trocar e Manter, cada uma com quantos e quanto. A escolhida mostra só os 5 que mais pesam, com o motivo em palavras. Embaixo, a economia estimada com a troca, somando na ordem de troca (do mais caro ao mais barato), com o ponto em que a soma passa da metade: é o "quantos trocar" do orçamento de renovação. A conta supõe que o ativo trocado volta ao menor custo por km do tipo. A curva de custo por idade, que define o ponto, fica atrás de um link. <b>Regras decididas:</b> Trocar quando o ativo fica acima do mínimo do tipo em 9 ou mais dos últimos 12 meses. Rever antes de trocar quando uma OS é 40% ou mais do custo a mais. Se as duas valem, Rever vem primeiro. Passou do ponto é passar da idade de menor custo e custar 5% ou mais acima desse mínimo. A curva só aparece com 30 ou mais ativos do tipo em 5 ou mais idades. Os quadros usam os tons de perigo (Trocar), atenção (Rever) e sucesso (Manter). O corte do orçamento: o preço do ativo novo de cada tipo, somado na ordem de troca, até o orçamento de renovação do ano. A linha fica depois do último ativo antes do orçamento, e as barras depois dela ficam cinza. A página mostra o orçamento como referência ao lado da ordem de troca, sem dizer quantos trocar. <b>Falta gravar:</b> o valor de compra de cada ativo, o valor de venda por idade, o preço do ativo novo por tipo (política do tipo) e o orçamento de renovação do ano (Metas e alertas). Sem os dois primeiros, a economia estimada conta só a manutenção, contra a idade de renovação. Sem os dois últimos, não há corte do orçamento. Tendência em cada linha: o custo mensal acima do mínimo nos últimos 3 meses contra os 3 anteriores (em Rever, sem a OS do reparo grande), piorando em vermelho, melhorando em verde e estável dentro de 2%. Em Manter só aparece quando piora, como aviso antes.',
    go:'Cada ativo abre a Ficha, com reparar, reformar ou trocar lado a lado. A curva leva a Idade e renovação, em Ativos, para mudar a política de cada tipo.',not:'Não refaz o ranking da página 3. Olha a vida do ativo.'},
  {n:5,p:'Preço acima da referência',from:'Pago caro pelo que compro?',q:'Pago mais que o normal pela mesma peça e pelo mesmo serviço?',a:'A mesma lona de freio sai <b>R$ 87</b> mais cara na Distribuidora Pantanal, e a Oficina Bandeirantes cobra <b>18%</b> acima do tempo padrão do serviço.',v:v6,
    why:'Decisão primeiro: o que se pagou acima da referência no período, dividido pelas três ações do gestor (comprar de outro, negociar com o fornecedor, contestar a oficina), cada uma com o valor e as 5 que mais pesam. Embaixo, o valor acima da referência por fornecedor e oficina em barras, nas cores das categorias, e o preço de um item como pontos sobre a faixa da referência, um ponto por fornecedor. <b>Regras decididas:</b> a referência é o preço de contrato quando existe e, sem contrato, a mediana que a empresa pagou pela mesma peça ou pelo mesmo serviço nos últimos 12 meses. Conta a diferença das compras mais de 5% acima da referência. A tendência de cada linha compara o preço médio de julho a dezembro com o de janeiro a junho (o texto diz "desde junho"), subiu em vermelho, caiu em verde e estável dentro de 2%. O valor pago acima fica neutro. <b>Gravado:</b> o preço de cada compra na nota de entrada, com o fornecedor e a peça do catálogo, e o valor cobrado por serviço de fora em cada OS. <b>Falta gravar:</b> o tempo padrão de cada tipo de serviço, as horas que a oficina cobra em cada OS e o preço de contrato por fornecedor e peça (4.2.15). Sem os dois primeiros, contestar a oficina compara só o valor por serviço com a mediana.',
    go:'Fornecedor leva ao preço de contrato em Peças e estoque. Oficina abre a ficha em Parceiros, com as OS para contestar.',not:'Não fala de volume nem de ativos. É só preço.'},
  {n:6,p:'Custo da espera',from:'E o que se perde parado?',q:'Quanto me custa esperar?',a:'Os ativos ficaram <b>8.130</b> horas parados esperando de 1 a 17 de dezembro, <b>R$ 912 mil</b> pela hora parada de cada tipo. Metade esperando peça, <b>2.390</b> horas só por lona de freio.',v:v7,
    why:'Decisão primeiro: as horas paradas esperando divididas pelas três ações do gestor (repor estoque, cobrar a oficina de fora, acelerar a aprovação), cada uma com as 5 que mais pesam, e uma linha com o resto (box, mecânico e o primeiro serviço), que é da Oficina. Embaixo, as horas ou o custo por motivo em barras, que somam o total, e a faixa fechada das paradas. <b>Regras decididas:</b> custo da espera = horas paradas esperando × valor da hora parada do tipo de ativo. Sem esse valor, a página mostra horas e uma linha convida a definir. A tendência de cada linha compara os dias do período com os mesmos dias do mês anterior, estável dentro de 2%. <b>Gravado:</b> a pausa da OS com o motivo (esperando peça, serviço de fora, box, mecânico), os itens esperados de cada pausa e os minutos por dia (asset_day_part_waits), as causas de cada minuto parado (asset_day_downtime_causes), as transições do pedido de peça com a hora e o valor da hora parada na política do tipo (asset_type_policies, opcional). <b>Falta gravar:</b> o prazo combinado com a oficina de fora (data prometida de devolução), para cobrar o atraso e não só as horas, e a oficina de fora na pausa quando a OS tem mais de um serviço externo. O tempo esperando aprovação sai das transições do pedido, sem motivo de pausa próprio.',
    go:'"Ver as 412 paradas esperando" abre as Paradas em Ativos. Peça leva ao mínimo de estoque em Peças. Oficina abre a ficha em Parceiros, com as OS. Aprovação leva aos pedidos de peça.',not:'Não entra no custo de manutenção nem no custo por km.'}];
const row=r=>`<div class="isl p rtrow"><div class="rtl"><div class="rth"><span class="rtn">${r.n}</span><span class="mut">${r.p}</span>${r.from?`<span class="rtf">${I('arrow-right','s12')}${r.from}</span>`:''}</div><h3 class="rtq">${r.q}</h3><p class="rta">${r.a}</p><dl class="rtd"><dt>O visual</dt><dd>${r.why}</dd><dt>Leva a</dt><dd>${r.go}</dd><dt>Não repete</dt><dd>${r.not}</dd></dl></div><div class="rtv">${r.v()}</div></div>`;
FX.bind({curt:()=>mk('custo','resumo')+ws(`<div class="rtlead"><b>Custo · o roteiro</b><span class="mut">O dinheiro se divide em planejado e não planejado, e o não planejado é onde se age. Cada página responde a pergunta que a anterior deixa</span></div>${ROWS.map(row).join('')}`)});
})();

/* Custo · page 1, Custo evitável: the share of the not planned that had a sign before, where to act, by cause and by carrier, and the OS behind each */
(()=>{
const H=window.HUBX,{I,sk,card,mk,ws,fbar,mcard}=H,{relW}=window.HUBFL;
const MIL=v=>'R$ '+v.toFixed(1).replace('.',',')+' mil',MIL0=v=>MIL(v).replace(',0 mil',' mil');
const W1='Oficina Bandeirantes',W2='Vale das Carretas',W3='Diesel Center';
/* demo, R$ mil, 1 to 17 December: the causes and the carriers each sum R$ 266 mil, 33% of the R$ 810 mil not planned */
const CZ=[
  {k:'cor',n:'Corretiva depois de preventiva vencida',v:142,os:27,col:'Preventiva vencida',trend:[98,92,104,86,80,84,83,102,149,197,231],trendT:'Sobe desde setembro',
    rows:[['14/12','RVD4A21','Reparo de freio','Preventiva de freio vencida há 3.200 km',14.8,'Rota Verde'],['09/12','TLS2A80','Troca de embreagem','Preventiva de 50 mil km vencida há 18 dias',12.6,'TransLeste'],['05/12','SUZ4E21','Reparo de suspensão','Preventiva de suspensão vencida há 2.100 km',11.9,'Frota própria'],['11/12','TRC9D20','Troca de cuíca e lona de freio','Preventiva de freio vencida há 1.800 km',9.4,'TransCerrado'],['03/12','EXP1F47','Reparo de arrefecimento','Preventiva de 25 mil km vencida há 9 dias',8.2,'Expresso Pantanal'],['15/12','RDN4A10','Reparo de rolamento de roda','Lubrificação vencida há 4.000 km',7.1,'Rodo Norte'],['07/12','RVD7C02','Reparo de freio','Preventiva de freio vencida há 1.200 km',6.6,'Rota Verde'],['12/12','TLS4D31','Troca de mangueira de ar','Preventiva de 25 mil km vencida há 6 dias',6.0,'TransLeste']]},
  {k:'ret',n:'Retrabalho',v:96,os:18,col:'Primeiro conserto',
    rows:[['02/12','FPR9A14','Reparo de motor',`O mesmo serviço na OS 47911 (${W1}), 14 dias antes`,16.4,'Frota própria'],['08/12','TRB7D43','Regulagem de freio',`O mesmo serviço na OS 47544 (${W2}), 21 dias antes`,9.8,'Trans Ribas'],['12/12','VFL7G49','Reparo de chicote elétrico',`O mesmo serviço na OS 47610 (${W1}), 12 dias antes`,8.6,'Via Florestal'],['06/12','EXP7B95','Troca de lona de freio',`O mesmo serviço na OS 47320 (${W3}), 26 dias antes`,7.4,'Expresso Pantanal'],['10/12','TRC3A55','Reparo de suspensão',`O mesmo serviço na OS 47702 (${W1}), 30 dias antes`,6.8,'TransCerrado'],['04/12','RVD2B18','Reparo de alternador',`O mesmo serviço na OS 47488 (${W2}), 19 dias antes`,5.9,'Rota Verde'],['13/12','TLS8C40','Reparo de pneus e rodagem','O mesmo serviço na OS 47830 (oficina própria), 9 dias antes',5.2,'TransLeste'],['16/12','FPR5K78','Regulagem de freio',`O mesmo serviço na OS 48011 (${W3}), 11 dias antes`,4.6,'Frota própria']]},
  {k:'gar',n:'Garantia não acionada',v:28,os:7,col:'Prazo para cobrar',rec:21,
    rows:[['13/12','TRC4E45','Troca de turbina','Cobrar até 12/01/2027',8.4,'TransCerrado'],['10/12','TLS6B16','Troca de alternador','Cobrar até 09/01/2027',6.9,'TransLeste'],['04/12','RTV8J76','Troca de mola de retorno','Cobrar até 03/01/2027',3.1,'Rota Verde'],['11/12','TRB3C18','Troca de compressor de ar','Cobrar até 10/01/2027',2.6,'Trans Ribas'],['08/12','VFL2H74','Troca de bomba d’água','Prazo vencido em 15/12',3.0,'Via Florestal',1],['05/12','RDN1F09','Troca de motor de partida','Prazo vencido em 12/12',2.2,'Rodo Norte',1],['15/12','SUZ7A33','Troca de sensor ABS','Prazo vencido em 16/12',1.8,'Frota própria',1]]}];
const TR=[['Rota Verde',64,41,13],['TransLeste',52,35,10],['TransCerrado',38,33,8],['Expresso Pantanal',26,30,5],['Frota própria',46,28,9],['Via Florestal',18,27,3],['Trans Ribas',12,24,2],['Rodo Norte',10,22,2]];
const OS=CZ.reduce((a,c)=>a+c.os,0),SUR=810;
/* the "e se não der" states swap the causes of the period; everything that reads the causes reads them here */
let SC=null;const czs=()=>SC?SC.cz:CZ,allr=()=>czs().flatMap(c=>c.rows.map(r=>({r,c}))),noTr=t=>t||(SC&&SC.one);
const EXTRA_RV=[['10/12','RVD9E04','Troca de lona de freio','Preventiva de freio vencida há 900 km',5.4,'Rota Verde','Corretiva depois de preventiva vencida'],['06/12','RVD3F12','Reparo de suspensão',`O mesmo serviço na OS 47460 (${W2}), 22 dias antes`,4.9,'Rota Verde','Retrabalho']];
const ALLR=CZ.flatMap(c=>c.rows.map(r=>({r,c})));
const FB1=fbar([['1 a 17 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:'tudo'}).replace(/<span class="cov"[^>]*>([\s\S]*?)baseado em 7 de 9 transportadoras<\/span>/,'<span class="cov" title="Logística Sul e Cargas MS não concedem o custo por ativo">$1Sem o custo de 2 transportadoras</span>');
const HOW=open=>`<span class="cu-how ${open?'open':''}" tabindex="0" aria-label="Como contamos">${I('info','s14')}<span class="cu-howp" role="tooltip"><b>Como contamos</b><span><b>Corretiva depois de preventiva vencida:</b> conserto no mesmo sistema (freio, suspensão, motor) com a preventiva dele vencida no dia em que a OS abriu</span><span><b>Retrabalho:</b> o mesmo serviço no mesmo ativo em até 30 dias</span><span><b>Garantia não acionada:</b> peça trocada ainda na garantia, sem pedido ao fornecedor</span></span></span>`;
const chips=(sel,t)=>`<div class="dscs">${t?`<span class="flfc cu-tf"><span>${t}</span><span class="cx" title="Tirar este filtro">${I('x','s12')}</span></span><i class="flsep"></i>`:''}${[['Todas',null,null],...czs().filter(c=>c.v>0).map(c=>[c.n,c.k,MIL0(c.v)])].map(x=>`<span class="dsq ${sel===x[1]?'on':''}" role="button" aria-pressed="${sel===x[1]}">${x[0]}${x[2]&&!t?`<span class="dsh">${x[2]}</span>`:''}</span>`).join('')}</div>`;
const exp=`<span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span>`;
const rowsOf=(sel,t)=>{if(t){const own=allr().filter(x=>x.r[5]===t).map(x=>[...x.r]);return own.concat(EXTRA_RV.filter(x=>x[5]===t)).sort((a,b)=>b[4]-a[4]);}
  return sel?czs().find(c=>c.k===sel).rows:allr().map(x=>x.r).sort((a,b)=>b[4]-a[4]).slice(0,12);};
const countOf=(sel,t)=>t?TR.find(x=>x[0]===t)[3]:sel?czs().find(c=>c.k===sel).os:czs().reduce((a,c)=>a+c.os,0);
const more=(sel,t)=>countOf(sel,t)>rowsOf(sel,t).length?`<div class="dsld" role="status"><span class="dots-ld"><i></i><i></i><i></i></span>Carregando mais OS</div>`:'';
const ev=x=>x[6]===1?`<span class="mut">${x[3]}</span>`:`<span class="lk cu-ev" title="${x[3]} · abre ${/^O mesmo/.test(x[3])?'a primeira OS':/^Cobrar/.test(x[3])?'a garantia da peça':'a preventiva vencida'}">${x[3]}</span>`;
/* the OS strip: a summary that opens in place; the whole strip toggles the table */
const sumOf=(sel,t)=>t?TR.find(x=>x[0]===t)[1]:sel?czs().find(c=>c.k===sel).v:czs().reduce((a,c)=>a+c.v,0);
const osHead=(sel,t,open,ph)=>{const n=countOf(sel,t);return `<div class="cu-osh ${open?'open':''} ${ph?'ph':''}" role="button" aria-expanded="${open?'true':'false'}" tabindex="0"><span class="cu-ost"><b class="${ph?'ph3':''}">${t?`OS evitáveis da ${t}`:'OS evitáveis'}</b><span class="mut">${n} OS · R$ ${sumOf(sel,t)} mil</span></span><span class="cu-osa">${exp}<span class="cu-osd">${open?'Fechar a lista':`Ver as ${n} OS`}${I('caret-down','s14')}</span></span></div>`;};
const listW=(sel,t)=>{const R=rowsOf(sel,t),mx=R[0][4],c=czs().find(x=>x.k===sel);
  return `<div class="isl p pdcard cu-osl">${osHead(sel,t,1)}<div class="pdchips">${chips(sel,t)}</div><table class="tbl fltbl pdtbl"><thead><tr><th>Abertura</th><th>Ativo</th><th>Serviço</th><th>${c?c.col:'Sinal antes'}</th><th class="r srt on cu-cst" title="A mais cara primeiro">Custo${I('arrow-down','s12')}</th>${noTr(t)?'':'<th class="pdc">Transportadora</th>'}<th class="r flcar"></th></tr></thead><tbody>${R.map(x=>`<tr class="clk" title="Abre a OS"><td class="mut">${x[0]}</td><td class="pdpl">${x[1]}</td><td>${x[2]}</td><td class="cu-why">${ev(x)}</td><td class="r"><span class="pddc"><span class="pdbar"><i style="width:${(x[4]/mx*100).toFixed(1)}%"></i></span><span class="pddur">${MIL(x[4])}</span></span></td>${noTr(t)?'':`<td class="mut pdc">${x[5]}</td>`}<td class="r flcar">${I('caret-right','s14')}</td></tr>`).join('')}</tbody></table>${more(sel,t)}</div>`;};
const listP=(sel,t)=>{const R=rowsOf(sel,t).slice(0,6),mx=R[0][4];
  return `<div class="isl p phc cu-osl">${osHead(sel,t,1,1)}<div class="pdchips cu-fade">${chips(sel,t)}</div></div><div class="pdcds">${R.map(x=>`<div class="isl p pdcd" role="link" title="Abre a OS"><div class="pdct"><b>${x[1]}</b><span class="pddur">${MIL(x[4])}</span></div><span class="pdbar"><i style="width:${(x[4]/mx*100).toFixed(1)}%"></i></span><span class="pdcw">${x[2]}</span>${ev(x)}<span class="mut">${noTr(t)?x[0]:`${x[0]} · ${x[5]}`}</span></div>`).join('')}</div>${more(sel,t)}`;};
const REL=[['mudou','Custo · Variação do custo por km','Preço explica R$ 0,08 dos R$ 0,18 a mais por km','o resto da alta do custo por km','fall'],['onde','Custo · Ativos acima do grupo','41 ativos custam 20% ou mais que o próprio grupo','onde o evitável se repete','dotplot'],['preco','Custo · Preço acima da referência','A mesma lona de freio sai R$ 87 mais cara num fornecedor','o que a garantia cobriria','kef']];
const head=ph=>ph?`<div class="flb">${I('caret-left','s16')}<span>Custo</span></div><h1 class="flh1 ph">Custo evitável</h1>`:`<div class="flhd"><div class="qcr pathcr"><span class="cb">Custo</span></div><h1 class="flh1">Custo evitável</h1></div>`;
/* the story in visuals: the model of the whole period and of one carrier (a carrier click filters every block) */
const M=t=>t==='Rota Verde'?{n:64,sur:156,pct:41,who:' da Rota Verde',sh:[33,32,34,31,30,31,32,33,35,37,38,41],os:13,
    parts:[['cor',38,7],['ret',23,5],['gar',3,1]],rest:92,restOS:118,prev:9,rec:3.1,recT:'R$ 3,1 mil',late:0,
    db:[['RVD4A21','Reparo de freio',21,'21 dias · 3.200 km',14.8,1],['RVD7C02','Reparo de freio',8,'8 dias · 1.200 km',6.6,1],['RVD2B18','Reparo de alternador',19,'19 dias',5.9,2],['RVD9E04','Troca de lona de freio',6,'6 dias · 900 km',5.4,1],['RVD3F12','Reparo de suspensão',22,'22 dias',4.9,2]],
    dl:[{d:17,l:'RTV8J76 · 03/01',v:3.1,s:'Mola de retorno'}]}
  :{n:266,sur:SUR,pct:33,who:'',sh:[29,28,29,27,26,26,26,27,28,29,29,33],os:OS,parts:[['cor',142,27],['ret',96,18],['gar',28,7]],rest:544,restOS:411,prev:31,rec:21,recT:'R$ 21 mil',late:7,
    db:[['FPR9A14','Reparo de motor',14,'14 dias',16.4,2],['RVD4A21','Reparo de freio',21,'21 dias · 3.200 km',14.8,1],['TLS2A80','Troca de embreagem',18,'18 dias',12.6,1],['SUZ4E21','Reparo de suspensão',12,'12 dias · 2.100 km',11.9,1],['TRB7D43','Regulagem de freio',21,'21 dias',9.8,2],['TRC9D20','Troca de cuíca e lona',10,'10 dias · 1.800 km',9.4,1],['VFL7G49','Reparo de chicote elétrico',12,'12 dias',8.6,2],['EXP1F47','Reparo de arrefecimento',9,'9 dias',8.2,1],['EXP7B95','Troca de lona de freio',26,'26 dias',7.4,2],['RDN4A10','Reparo de rolamento',24,'24 dias · 4.000 km',7.1,1]],
    dl:[{d:17,l:'RTV8J76 · 03/01',v:3.1,s:'Mola de retorno'},{d:23,l:'TLS6B16',v:6.9,s:'Alternador'},{d:24,l:'TRB3C18',v:2.6,s:'Compressor de ar'},{d:26,l:'TRC4E45',v:8.4,s:'Turbina'}]};
const DUE=['03/01','09/01','10/01','12/01'];
const CZN={cor:'Corretiva depois de preventiva vencida',ret:'Retrabalho',gar:'Garantia não acionada'};
/* ---------- "e se não der": each state is the same page with other facts in the period ---------- */
const NOTPLAN=463,sum=a=>a.reduce((x,y)=>x+y,0),r1=v=>Math.round(v*10)/10;
const GAR=CZ[2].rows,GOPEN=GAR.filter(r=>!r[6]),GLATE=GAR.filter(r=>r[6]);
/* the carriers after taking some OS out: same not planned of each one, less evitável */
const trLess=rows=>TR.map(([n,v,p,os])=>{const out=rows.filter(r=>r[5]===n),nv=r1(v-sum(out.map(r=>r[4])));return [n,nv,Math.round(nv/(v/(p/100))*100),os-out.length];}).sort((a,b)=>b[2]-a[2]||b[1]-a[1]);
const top6=rows=>{const rest=rows.slice(6),v=r1(sum(rest.map(r=>r[1]))),np=sum(rest.map(r=>r[1]/(r[2]/100||1)));return rest.length>1?[...rows.slice(0,6),[`Outras ${rest.length}`,v,Math.round(v/np*100),sum(rest.map(r=>r[3]))]]:rows;};
/* only rework: the carriers by hand, R$ 96 mil over the same not planned of each one */
const TR_RET=[['Via Florestal',10,15,2],['Trans Ribas',7,14,2],['Frota própria',22,13,4],['Expresso Pantanal',11,13,2],['Rota Verde',16,10,3],['TransCerrado',12,10,2],['TransLeste',14,9,2],['Rodo Norte',4,9,1]];
/* a company with its own fleet only: the same R$ 266 mil by type of asset */
const TY=[['Cavalo',118,38,24],['Rodotrem',74,34,13],['Bitrem',32,30,6],['Carreta',24,27,5],['Dolly',18,22,4]];
const daysOf=r=>+((r[3].match(/(\d+) dias antes/)||[])[1]||0);
const DB_RET=CZ[1].rows.map(r=>[r[1],r[2],daysOf(r),daysOf(r)+' dias',r[4],2]).sort((a,b)=>b[4]-a[4]);
const zero=c=>({...c,v:0,os:0,rows:[]});
const scaleSh=(sh,to)=>sh.map((v,i)=>i===sh.length-1?to:Math.round(v*to/33));
/* the model of a state: the base model with the causes, the carriers, the warranty and the signals of that state */
const MS=s=>{const b=M(null),base={...b,tr:top6(TR),trAll:TR,avg:33,pin:1,cz:CZ};
  const mk2=(cz,o)=>{const n=sum(cz.map(c=>c.v)),os=sum(cz.map(c=>c.os)),pct=Math.round(n/SUR*100);
    return {...base,cz,n,os,pct,sh:scaleSh(b.sh,pct),parts:cz.filter(c=>c.v>0).map(c=>[c.k,c.v,c.os]),rest:SUR-n,restOS:NOTPLAN-os,...o};};
  if(s==='semgar')return mk2([CZ[0],CZ[1],zero(CZ[2])],{tr:top6(trLess(GAR)),trAll:trLess(GAR),rec:0,late:0,dl:[]});
  if(s==='garvenc'){const g={...CZ[2],v:r1(sum(GLATE.map(r=>r[4]))),os:GLATE.length,rows:GLATE};return mk2([CZ[0],CZ[1],g],{tr:top6(trLess(GOPEN)),trAll:trLess(GOPEN),rec:0,late:g.v,dl:[]});}
  if(s==='soret')return mk2([zero(CZ[0]),CZ[1],zero(CZ[2])],{tr:top6(TR_RET),trAll:TR_RET,rec:0,late:0,dl:[],pin:0,db:DB_RET});
  if(s==='sogar'){return mk2([zero(CZ[0]),zero(CZ[1]),CZ[2]],{pin:0,db:[]});}
  if(s==='nada')return mk2([zero(CZ[0]),zero(CZ[1]),zero(CZ[2])],{rec:0,late:0,dl:[],pin:0,db:[],tr:[],sh:[...b.sh.slice(0,11),0]});
  if(s==='umatr')return {...base,one:1,tr:TY,trAll:TY};
  if(s==='semtr')return {...base,cov:1};
  return null;};
/* sogar: the carriers keep only their warranty money; the others are taken out above */
const fixSogar=m=>{if(!m||m.cz[0].v||m.cz[1].v||!m.cz[2].v)return m;const tr=TR.map(([n,v,p,os])=>{const g=GAR.filter(r=>r[5]===n),nv=r1(sum(g.map(r=>r[4])));return [n,nv,Math.round(nv/(v/(p/100))*100),g.length];}).filter(r=>r[1]>0).sort((a,b)=>b[2]-a[2]||b[1]-a[1]);return {...m,tr:top6(tr),trAll:tr};};
const axis=v=>{const st=Math.max(...v)-Math.min(...v)>16?10:5,lo=Math.max(0,Math.floor((Math.min(...v)-2)/st)*st),hi=Math.ceil((Math.max(...v)+2)/st)*st,t=[];for(let x=lo;x<=hi;x+=st)t.push(x);return {min:lo,max:hi,ticks:t};};

const heroV=(m,ph)=>{const base=!m.cz,ax=base?{min:m.pct>36?28:22,max:m.pct>36?44:36,ticks:m.pct>36?[30,35,40]:[25,30,35]}:axis(m.sh);
  const pin=(base||m.pin)?{i:8,t:'Corretiva depois de preventiva vencida sobe desde setembro'}:null;
  const nada=m.cz&&!m.n;
  const big=nada?mcard({n:'Evitável de 1º a 17 de dezembro',v:'R$ 0',u:'',j:['m',`<span><b>0%</b> do não planejado</span>`],def:'OS não planejadas que tinham um sinal antes: preventiva vencida, o mesmo serviço feito há até 30 dias ou a peça ainda na garantia',alt:[]},1)
    :mcard({n:`Evitável${m.who} em dezembro, até o dia 17`,v:'R$ '+m.n,u:'mil',j:['m',`<span><b>${m.pct}%</b> do não planejado${m.who}</span>`],def:'OS não planejadas que tinham um sinal antes: preventiva vencida, o mesmo serviço feito há até 30 dias ou a peça ainda na garantia',alt:[]},1);
  return `<div class="isl p cu-hero ${ph?'ph':''}"><div class="cu-hl">${big}</div><div class="cu-hr"><span class="mcn">Parte evitável do não planejado</span>${H.shareLine({v:m.sh,open:10,min:ax.min,max:ax.max,ticks:ax.ticks,fy:t=>t+'%',end:v=>v+'%',w:ph?340:560,h:ph?150:150,pin})}</div></div>`;};
const ACTS=(m,ph)=>`<div class="cu-acts ${ph?'ph':''}">${[['shield-check',`${m.prev} ativos${m.who} com preventiva vencida agora`,'Prevenção'],['wrench','Retrabalho por oficina','Oficina'],m.rec?['seal-check',`${m.recT} ainda dá para cobrar da garantia`,'Garantia não acionada']:['seal-check','Prazo de garantia por fornecedor','Peças e estoque']].map(a=>`<span class="cu-act" role="link">${I(a[0],'s16')}<span><b>${a[1]}</b><span class="mut">${a[2]}</span></span>${I('caret-right','s14')}</span>`).join('')}</div>`;
const splitV=(m,sel,ph)=>`${H.stackBar({ph,sel,fmt:v=>'R$ '+v+' mil',bracket:m.n?`Evitável R$ ${m.n} mil · ${m.pct}%`:null,parts:[...m.parts.map(p=>({k:p[0],n:CZN[p[0]],v:p[1],sub:`${p[2]} OS`,tone:['cor','ret','gar'].indexOf(p[0])+1})),{k:'resto',n:'Sem sinal antes',v:m.rest,sub:`${m.restOS} OS`,tone:0}]})}<p class="cu-czx">${I('info','s14')}<span>Panes na estrada ainda não entram: falta o socorro registrar o aviso que já estava aberto</span></p>`;
const LGD_DB=`<div class="lgd"><span><i class="cu-dk o"></i>Sinal aberto</span><span><i class="cu-dk"></i>Quebra ou OS (o tamanho é o custo)</span><span><i class="t1 cu-sq"></i>Preventiva vencida</span><span><i class="t2 cu-sq"></i>Retrabalho</span></div>`;
const LGD_RET=`<div class="lgd"><span><i class="cu-dk o"></i>Primeiro conserto</span><span><i class="cu-dk"></i>O mesmo serviço de novo (o tamanho é o custo)</span></div>`;
const dumbV=(m,ph)=>H.dumbbell({ph,w:ph?340:1120,max:30,ticks:ph?[30,15,0]:[30,20,10,0],fv:v=>MIL(v),rows:m.db.slice(0,ph?6:10).map(r=>({l:r[0],s:r[1],d:r[2],gap:r[3],v:r[4],tone:r[5]}))});
const avgDays=m=>Math.round(m.db.reduce((a,r)=>a+r[2],0)/m.db.length);
const onlyRet=m=>m.cz&&!m.cz[0].v&&m.cz[1].v;
const dbSub=(m,t,ph)=>onlyRet(m)?`Os ${Math.min(ph?6:10,m.db.length)} retrabalhos mais caros, ${avgDays(m)} dias em média entre o primeiro conserto e o de novo`:ph?`Os ${Math.min(6,m.db.length)} casos mais caros, ${avgDays(m)} dias em média entre o sinal e a quebra`:`${t?`Os ${m.db.length} casos mais caros da Rota Verde`:'Os 10 casos mais caros'}, ${avgDays(m)} dias em média entre o sinal e a quebra`;
const dumbCard=(m,t,ph)=>!m.db.length?''
  :ph?`<div class="isl p phc"><b class="ph3">${onlyRet(m)?'Quanto tempo até o mesmo serviço de novo':'Quanto tempo o sinal ficou aberto'}</b><span class="mut cu-psub">${dbSub(m,t,1)}</span>${dumbV(m,1)}</div>`
  :card(onlyRet(m)?'Quanto tempo até o mesmo serviço de novo':'Quanto tempo o sinal ficou aberto',(onlyRet(m)?LGD_RET:LGD_DB)+dumbV(m),{sub:dbSub(m,t)});
/* the notebook shows the six biggest and the rest as one row, so the card ends with the warranty card beside it; the parts still sum to the evitável */
const TR6=top6(TR);
const dotsV=(t,ph,m,wide)=>{const rows=m&&m.tr?(ph?m.trAll||m.tr:m.tr):(ph?TR:TR6),avg=m&&m.cz?m.pct:33,ax=m&&m.cz?axis(rows.map(r=>r[2]).concat(avg)):{min:15,max:45,ticks:[15,25,35,45]};
  return H.dotRows({ph,w:ph?340:wide?1120:640,rows:rows.map(x=>[x[0],x[2],MIL0(x[1]),x[1]]),avg,min:ax.min,max:ph&&m&&m.cz&&Math.max(...rows.map(r=>r[2]))>ax.max-4?ax.max+5:ax.max,ticks:ax.ticks,sel:t});};
const dotsTitle=m=>m&&m.one?'Evitável por tipo de ativo':'Evitável por transportadora';
const dotsSub=(m,ph)=>`Parte do não planejado de cada ${m&&m.one?'tipo':'uma'}${ph?`, média ${m&&m.cz?m.pct:33}%`:''}`;
const tyNote=m=>m&&m.one?`<div class="cu-covn">${I('truck','s14')}<span>Cavalo e rodotrem somam R$ 192 mil, 72% do evitável</span><span class="lk sm">Ver por ativo em Ativos${I('caret-right','s12')}</span></div>`:'';
const covNote=m=>m&&m.cov?`<div class="cu-covn">${I('handshake','s14')}<span>Logística Sul e Cargas MS ficam de fora: o custo delas não vem para o Truck</span><span class="lk sm">Mudar em Metas e alertas${I('caret-right','s12')}</span></div>`:'';
/* the warranty card: the deadlines while something is open; the lost money when only the expired are left; one calm line when there is nothing */
const garV=(m,ph)=>{
  if(!m.rec&&m.late){const SUP={VFL2H74:'Rodopeças',RDN1F09:'Sul Diesel',SUZ7A33:'Rodopeças'};return `<div class="cu-gar"><div class="cu-garn"><b class="cu-garz">R$ 0</b><span class="mut">para cobrar agora</span></div><div class="cu-garlost">${I('clock','s14')}<span><b>R$ ${String(m.late).replace('.',',')} mil passaram do prazo</b> em dezembro, sem pedido ao fornecedor</span></div><div class="cu-garl2"><div class="vd-cap mut">Passou do prazo</div>${GLATE.map(r=>`<div class="vd-r r2" role="link" title="Abre a OS"><span class="vd-p"><b>${r[1]}</b><span class="mut">${r[2].replace(/^Troca de /,'').replace(/^./,c=>c.toUpperCase())} · ${SUP[r[1]]}</span></span><span class="vd-w mut">${r[3].replace('Prazo vencido em','venceu em')}</span><span class="vd-m">${MIL(r[4])}</span></div>`).join('')}</div><span class="lk sm cu-garft" role="link">Prazo de garantia por fornecedor${I('caret-right','s12')}</span></div>`;}
  if(!m.rec)return `<div class="cu-gar cu-garok"><span class="cu-oki">${I('seal-check','s20')}</span><b>Nenhuma peça na garantia ficou sem pedido em dezembro</b><span class="mut">Troca com garantia aparece aqui com o prazo para cobrar</span></div>`;
  return `<div class="cu-gar"><div class="cu-garn"><b>${m.recT}</b><span class="mut">ainda dá para cobrar${m.late?` · R$ ${m.late} mil já passaram do prazo`:''}</span></div>${H.deadlines({w:ph?300:m.garWide?1120:380,to:30,ticks:[[0,'Hoje'],[15,'01/01'],[30,'16/01']],items:m.dl})}<div class="cu-garl"><div class="vd-cap mut">Para cobrar</div>${m.dl.map((d,i)=>`<div class="vd-r r2" role="link" title="Abre a OS"><span class="vd-p"><b>${d.l.split(' ·')[0]}</b><span class="mut">${d.s}</span></span><span class="vd-w mut">até ${DUE[i]}</span><span class="vd-m">${MIL(d.v)}</span></div>`).join('')}</div></div>`;};
const osBar=(m,t,ph)=>`<div class="isl p cu-osc ${ph?'phc':''}">${osHead(null,t,0,ph)}</div>`;
const COVTIP=`<div class="tt cu-covtip" role="tooltip"><div class="tt-h"><span>Sem o custo de 2 transportadoras</span></div><div class="tt-rows"><div class="tt-row"><i></i><span>Logística Sul</span><b>desde 01/01/2026</b></div><div class="tt-row"><i></i><span>Cargas MS</span><b>desde 01/04/2026</b></div></div><div class="tt-ref">Os ativos delas ficam fora do gasto e dos km do Custo</div></div>`;
const fbT=(t,m)=>{if(m&&m.one)return fbar([['1 a 17 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:false});
  let f=t?FB1.replace('</div><div class="fr">',`<i class="flsep"></i><span class="flfc"><span>${t}</span><span class="cx" title="Tirar este filtro">${I('x','s12')}</span></span></div><div class="fr">`):FB1;
  return m&&m.cov?f.replace(/(<span class="cov"[^>]*>[\s\S]*?Sem o custo de 2 transportadoras)<\/span>/,'$1'+COVTIP+'</span>').replace('<span class="cov"','<span class="cov cu-covon"'):f;};
/* nothing to claim: the carriers take the row and the warranty is one calm line under it, never a near-empty card */
const GAROK=ph=>`<div class="isl p cu-garline ${ph?'phc':''}">${I('seal-check','s16')}<span><b>Nenhuma peça na garantia ficou sem pedido em dezembro</b></span></div>`;
const garEmpty=m=>!m.rec&&!m.late;
const onlyGar=m=>m.cz&&!m.cz[0].v&&!m.cz[1].v&&m.cz[2].v;
const row2=(m,t)=>{if(onlyGar(m))return card('Garantia para cobrar',garV({...m,garWide:1}),{cls:'cu-garw'});const wide=garEmpty(m),left=card(dotsTitle(m),`<div class="lgd"><span><i class="cu-avg"></i>Média ${m.cz?m.pct:33}%</span><span><i class="cu-dk"></i>Do tamanho do valor evitável</span></div>`+dotsV(t,0,m,wide)+covNote(m)+tyNote(m),{sub:dotsSub(m)});
  if(wide)return left+GAROK();
  return `<div class="cu-two w2">${left}${card('Garantia para cobrar',garV(m))}</div>`;};
const FBTL=fbar([['1 a 17 de dezembro',1],['Três Lagoas'],['Todos os tipos']],{scope:'tudo'}).replace(/<span class="cov"[^>]*>([\s\S]*?)baseado em 7 de 9 transportadoras<\/span>/,'<span class="cov">$1Sem o custo de 2 transportadoras</span>');
/* a filter left nothing avoidable: the same hero with the unit's own months, then the unit against the others; the units sum the company's R$ 266 mil of R$ 810 mil */
const TL_SH=[7,9,5,4,0,3,6,2,0,0,0,0],TL_OS=38;
const UNITS=[['Ribas do Rio Pardo',37,'R$ 118 mil',118],['Mucuri',36,'R$ 94 mil',94],['Curitiba',31,'R$ 54 mil',54],['Três Lagoas',0,'R$ 0',0.1]];
const NADA=ph=>{const m={cz:CZ.map(zero),n:0,pct:0,sh:TL_SH,who:'',pin:0};
  const dots=H.dotRows({ph,w:ph?340:1120,rows:UNITS,avg:33,min:0,max:ph?45:40,ticks:[0,10,20,30,40],sel:'Três Lagoas'});
  const foot=`<p class="cu-unf mut">${TL_OS} OS não planejadas em Três Lagoas, nenhuma com sinal antes</p>`;
  const lgd=`<div class="lgd"><span><i class="cu-avg"></i>Média da empresa 33%</span><span><i class="cu-dk"></i>Do tamanho do valor evitável</span></div>`;
  return heroV(m,ph)+(ph?`<div class="isl p phc cu-unit"><b class="ph3">Parte evitável por unidade</b>${lgd}${dots}${foot}</div>`:card('Parte evitável por unidade',lgd+dots+foot,{cls:'cu-unit',right:`<span class="mut cu-hint">${I('cursor-click','s14')}Clique numa unidade para trocar o filtro</span>`}));};
const web=(s,sel,t)=>{const m0=MS(s),m=fixSogar(m0)||M(t);SC=m0?m:null;const C=window.CUST,K='ev',bare=['perm','permenv','vazio'].includes(s),top=bare?head(0):`${s==='nada'?FBTL:fbT(t,m0)}${head(0)}`;
  if(s==='nada')return ws(`${top}${NADA()}`);
  if(s==='vazio')return ws(top+C.setup(0,K));
  if(bare)return ws(top+C.perm(0,s==='permenv',K));
  if(s==='erro')return C.withBanner(web('ok',null,null));
  if(s==='errosem')return ws(top+C.fail(0,K));
  if(s==='loading')return ws(`${top}<div class="isl p">${sk('40%',14)}<div style="height:12px"></div>${sk(220,44,8)}<div style="height:10px"></div>${sk('30%',14)}</div><div class="cu-acts">${[0,1,2].map(()=>sk('100%',58,14)).join('')}</div><div class="isl p">${sk(240,18)}<div style="height:16px"></div>${sk('100%',34,8)}<div style="height:14px"></div>${sk('70%',30)}</div><div class="isl p">${sk(280,18)}<div style="height:16px"></div>${[0,1,2,3,4,5].map(()=>`<div style="padding:9px 0">${sk('100%',16)}</div>`).join('')}</div>`);
  const tbl=sel||s==='tabela'?listW(sel,t):osBar(m,t);
  const hist=card(`Para onde foi o não planejado${HOW(s==='como')}`,splitV(m,sel));
  return ws(`${top}${heroV(m)}${ACTS(m)}${hist}${dumbCard(m,t)}${row2(m,t)}${tbl}${relW(REL)}`);};
const phone=s=>{const sel=SEL[s]??null,t=TSEL[s]??null,m0=MS(s),m=fixSogar(m0)||M(t);SC=m0?m:null;
  const C=window.CUST,K='ev',bare=['perm','permenv','vazio'].includes(s),top=bare?head(1):`${head(1)}<div class="flfcs"><span class="flfc"><span>1 a 17 de dezembro</span></span>${s==='nada'?'<span class="flfc"><span>Três Lagoas</span></span>':''}${t?`<span class="flfc"><span>${t}</span><span class="cx">${I('x','s12')}</span></span>`:''}</div>`;
  if(s==='loading')return `<div class="ph">${top}${sk('100%',200,16)}${sk('100%',150,16)}${sk('100%',200,16)}${sk('100%',58,14)}</div>`;
  if(s==='nada')return `<div class="ph">${top}${NADA(1)}</div>`;
  if(s==='vazio')return `<div class="ph">${top}${C.setup(1,K)}</div>`;
  if(bare)return `<div class="ph">${top}${C.perm(1,s==='permenv',K)}</div>`;
  if(s==='erro')return C.withBanner(phone('ok'),1);
  if(s==='errosem')return `<div class="ph">${top}${C.fail(1,K)}</div>`;
  const tbl=sel||s==='tabela'?listP(sel,t):osBar(m,t,1);
  return `<div class="ph">${top}${heroV(m,1)}${ACTS(m,1)}<div class="isl p phc"><b class="ph3">Para onde foi o não planejado${HOW(s==='como')}</b>${splitV(m,sel,1)}</div>${dumbCard(m,t,1)}${onlyGar(m)?'':`<div class="isl p phc"><b class="ph3">${dotsTitle(m)}</b><span class="mut cu-psub">${dotsSub(m,1)}</span>${dotsV(t,1,m)}${covNote(m)}${tyNote(m)}</div>`}${garEmpty(m)?GAROK(1):`<div class="isl p phc"><b class="ph3">Garantia para cobrar</b>${garV(m,1)}</div>`}${tbl}</div>`;};
const SEL={ok:null,cor:'cor',ret:'ret',gar:'gar',como:null,tra:null,tabela:null},TSEL={tra:'Rota Verde'};
FX.bind({cuev:(st,dev)=>mk('custo','resumo')+(dev==='phone'?phone(st):web(st,SEL[st]??null,TSEL[st]??null))});
})();

/* Custo · page 2, Variação do custo por km: the cost per km from 2025 to 2026 split in price, use and fleet, each step by category, then the month line */
(()=>{
const H=window.HUBX,{I,SP,sk,card,mk,ws,fbar,mcard,bridge,annChart}=H,{relW}=window.HUBFL;
const BRL2=v=>'R$ '+v.toFixed(2).replace('.',',');
const SG=v=>(v>0?'+':v<0?'−':'')+'R$\u00a0'+Math.abs(v).toFixed(2).replace('.',',');
const r2=v=>Math.round(v*100)/100;
/* demo, R$ per km, 1 January to 17 December: 2,94 in 2025, 3,12 in 2026; the steps sum the R$ 0,18 */
const ST=[
  {k:'preco',n:'Preço',t:'Preço por categoria',d:0.08,lead:'O mesmo consumo, pago mais caro',
    rows:[['Peças',0.04,'Lona e pastilha de freio 11% mais caras'],['Mão de obra',0.02,'Hora da equipe 7% mais cara desde abril'],['Pneus',0.02,'Pneu novo 6% mais caro'],['Serviços externos',0.01,'Oficinas de fora 4% mais caras'],['Socorro',-0.01,'Novo contrato de guincho com preço fixo']]},
  {k:'uso',n:'Uso',t:'Uso por categoria',d:0.06,lead:'Mais peças e horas a cada km',
    rows:[['Pneus',0.03,'64 pneus a mais na chuva'],['Peças',0.02,'Mais trocas de lona por km'],['Socorro',0.02,'31 chamados a mais'],['Mão de obra',0.01,'Mais horas por OS'],['Serviços externos',-0.02,'Menos serviço mandado para fora']]},
  {k:'frota',n:'Frota e km',t:'Frota e km por categoria',d:0.04,lead:'Ativos mais velhos, com mais km rodados segurando parte',
    rows:[['Peças',0.03,'Ativos com 9 anos ou mais trocam mais peças'],['Mão de obra',0.01,'Mais horas nos ativos mais velhos'],['Pneus',0.01,'Mais recapagem nos rodotrens antigos'],['Socorro',0.01,'Mais panes nos ativos mais velhos'],['Serviços externos',-0.02,'Menos km por ativo fora da garantia']]}];
const S26=[3.33,3.45,3.23,2.98,2.75,2.83,2.82,2.85,3.13,3.30,3.45,3.53],S25=[3.01,3.24,2.89,2.94,2.80,2.81,2.79,2.84,2.96,3.02,3.04,3.01];
const COV=f=>f.replace(/<span class="cov"[^>]*>([\s\S]*?)baseado em 7 de 9 transportadoras<\/span>/,'<span class="cov" title="Logística Sul e Cargas MS não concedem o custo por ativo">$1Sem o custo de 2 transportadoras</span>');
const FB2=COV(fbar([['1º de janeiro a 17 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:'tudo'}));
const PER='1º de janeiro a 17 de dezembro de 2025: ';
const BASE={title:'Variação do custo por km',fb:FB2,
  kpi:{n:'Custo de manutenção por km em 2026',v:'R$ 3,12',tr:['up','6% vs 2025',PER+'R$ 2,94','d'],def:'Gasto com manutenção dividido pelos km rodados',alt:[]},
  j:'R$ 23,1 mi em 7,4 milhões de km',side:{n:'2025 no mesmo período',v:'R$ 2,94 por km',s:'R$ 21,0 mi em 7,1 milhões de km'},
  from:2.94,to:3.12,steps:ST,sel:0,bmin:2.8,bmax:3.2,btk:[2.8,2.9,3.0,3.1,3.2],btkP:[2.8,3.0,3.2],
  fact:'Os km rodados subiram 4% sobre 2025 e seguraram R$ 0,03 do custo por km',
  s26:S26,s25:S25,lmin:2.6,lmax:3.6,ltk:[2.6,2.8,3.0,3.2,3.4,3.6],pin:{at:10,w:220,t:'<b>64</b> pneus a mais na chuva',ly:95},ann:'64 pneus a mais na chuva de novembro',
  os:['11.240','R$ 23,1 mi']};
const scl=(a,k)=>a.map(v=>r2(v*k));
/* the "e se não der" states: the same page with other facts in the period */
const SC={
  caiu:{title:'Variação do custo por km',
    kpi:{...BASE.kpi,v:'R$ 2,86',tr:['down','3% vs 2025',PER+'R$ 2,94','s']},j:'R$ 21,2 mi em 7,4 milhões de km',to:2.86,sel:2,bmin:2.8,bmax:3.0,btk:[2.8,2.9,3.0],btkP:[2.8,2.9,3.0],
    steps:[{k:'preco',n:'Preço',t:'Preço por categoria',d:0.03,lead:'O mesmo consumo, pago mais caro',rows:[['Peças',0.02,'Lona e pastilha de freio 6% mais caras'],['Mão de obra',0.01,'Hora da equipe 4% mais cara desde abril'],['Pneus',0.01,'Pneu novo 3% mais caro'],['Socorro',-0.01,'Novo contrato de guincho com preço fixo']]},
      {k:'uso',n:'Uso',t:'Uso por categoria',d:-0.03,lead:'Menos peças e horas a cada km',rows:[['Pneus',-0.02,'38 pneus a menos na chuva'],['Peças',-0.01,'Menos trocas de lona por km'],['Socorro',-0.01,'22 chamados a menos'],['Serviços externos',0.01,'Mais serviço mandado para fora']]},
      {k:'frota',n:'Frota e km',t:'Frota e km por categoria',d:-0.08,lead:'Frota renovada, com mais km rodados',rows:[['Peças',-0.04,'Os 42 cavalos novos trocam menos peças'],['Pneus',-0.02,'Pneus de fábrica nos cavalos novos'],['Socorro',-0.02,'Menos panes nos cavalos novos'],['Mão de obra',-0.01,'Menos horas por OS nos ativos novos'],['Serviços externos',0.01,'Revisões na concessionária, pela garantia de fábrica']]}],
    fact:'Os 42 cavalos novos entraram em março e seguem na garantia de fábrica',
    s26:scl(S26,2.86/3.12),s25:S25,lmin:2.4,lmax:3.4,ltk:[2.4,2.6,2.8,3.0,3.2,3.4],pin:null,ann:null,os:['11.180','R$ 21,2 mi']},
  sopreco:{steps:[{...ST[0],d:0.18,rows:[['Peças',0.08,'Lona e pastilha de freio 11% mais caras'],['Mão de obra',0.04,'Hora da equipe 7% mais cara desde abril'],['Pneus',0.04,'Pneu novo 6% mais caro'],['Serviços externos',0.03,'Oficinas de fora 4% mais caras'],['Socorro',-0.01,'Novo contrato de guincho com preço fixo']]},{...ST[1],d:0,rows:[]},{...ST[2],d:0,rows:[]}],
    fact:null},
  sem2025:{title:'Variação do custo por km',kpi:{...BASE.kpi,tr:null},side:{n:'Comparação com o ano anterior',v:'A partir de 2027',s:'2026 é o primeiro ano com OS e km no Truck'},nocmp:1,pin:null,ann:null},
  semtr:{cov:1},
  propria:{fb:fbar([['1º de janeiro a 17 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:'propria'}),
    kpi:{...BASE.kpi,n:'Custo de manutenção por km da frota própria em 2026',v:'R$ 3,02',tr:['up','4% vs 2025',PER+'R$ 2,90','d']},j:'R$ 6,2 mi em 2,05 milhões de km',side:{n:'2025 no mesmo período',v:'R$ 2,90 por km',s:'R$ 5,5 mi em 1,9 milhão de km'},
    from:2.90,to:3.02,
    steps:[{...ST[0],d:0.07,rows:[['Peças',0.04,'Lona e pastilha de freio 11% mais caras'],['Mão de obra',0.02,'Hora da equipe 7% mais cara desde abril'],['Pneus',0.01,'Pneu novo 6% mais caro'],['Serviços externos',0.01,'Oficinas de fora 4% mais caras'],['Socorro',-0.01,'Novo contrato de guincho com preço fixo']]},
      {...ST[1],d:0.02,rows:[['Pneus',0.02,'18 pneus a mais na chuva'],['Peças',0.01,'Mais trocas de lona por km'],['Socorro',-0.01,'9 chamados a menos']]},
      {...ST[2],d:0.03,rows:[['Peças',0.02,'Cavalos com 9 anos ou mais trocam mais peças'],['Mão de obra',0.01,'Mais horas nos ativos mais velhos']]}],
    fact:'Os km rodados da frota própria subiram 8% sobre 2025 e seguraram R$ 0,05 do custo por km',
    s26:scl(S26,3.02/3.12),s25:scl(S25,2.90/2.94),pin:{at:10,w:220,t:'<b>18</b> pneus a mais na chuva',ly:95},ann:'18 pneus a mais na chuva de novembro',os:['3.020','R$ 6,2 mi']}};
const MOD=st=>({...BASE,...(SC[st]||{}),sel:SC[st]&&SC[st].sel!=null?SC[st].sel:st==='uso'?1:st==='frota'?2:0});
const brg=(m,w,h,ph)=>bridge({brk:1,w,h,min:m.bmin,max:m.bmax,ticks:ph?m.btkP:m.btk,fy:ph?(t=>t.toFixed(2).replace('.',',')):BRL2,from:m.from,fromL:'2025',fromV:BRL2(m.from),toL:'2026',toV:BRL2(m.to),sel:m.sel,steps:m.steps.map(s=>[ph&&s.k==='frota'?'Frota':s.n,s.d,Math.abs(s.d).toFixed(2).replace('.',',')])});
const FACT=m=>m.fact?`<p class="cu-czx">${I('info','s14')}<span>${m.fact}</span></p>`:'';
const covNote=m=>m.cov?`<div class="cu-covn">${I('handshake','s14')}<span>Logística Sul e Cargas MS ficam de fora: o custo e os km delas não entram no custo por km</span><span class="lk sm">Mudar em Metas e alertas${I('caret-right','s12')}</span></div>`:'';
const COVTIP=`<div class="tt cu-covtip" role="tooltip"><div class="tt-h"><span>Sem o custo de 2 transportadoras</span></div><div class="tt-rows"><div class="tt-row"><i></i><span>Logística Sul</span><b>desde 01/01/2026</b></div><div class="tt-row"><i></i><span>Cargas MS</span><b>desde 01/04/2026</b></div></div><div class="tt-ref">Os ativos delas ficam fora do gasto e dos km do Custo</div></div>`;
const fbOf=m=>m.cov?m.fb.replace(/(<span class="cov"[^>]*>[\s\S]*?Sem o custo de 2 transportadoras)<\/span>/,'$1'+COVTIP+'</span>').replace('<span class="cov"','<span class="cov cu-covon"'):m.fb;
/* each category's share of the chosen step, a bar from the middle: up costs more (danger), down costs less (success) */
const dv=(s,ph)=>{const mx=Math.max(...s.rows.map(r=>Math.abs(r[1])));return `<div class="cu-dv ${ph?'ph':''}">${s.rows.map(r=>`<div class="cu-dvr"><span class="cu-dvn"><b>${r[0]}</b><span class="mut" title="${r[2]}">${r[2]}</span></span><span class="cu-dvt"><i class="${r[1]>0?'up':'dn'}" style="width:${(Math.abs(r[1])/mx*50).toFixed(1)}%"></i></span><b class="cu-dvv ${r[1]>0?'cu-bad':'cu-good'}">${SG(r[1])}</b></div>`).join('')}</div>`;};
const stepHead=s=>`${s.lead} · <b class="${s.d>0?'cu-bad':'cu-good'}">${SG(s.d)}</b> por km`;
const brCard=(m,ph)=>{const s=m.steps[m.sel],hint=ph?'':`<span class="mut cu-hint">${I('cursor-click','s14')}Clique num passo para detalhar</span>`;
  return ph?`<div class="isl p phc"><b class="ph3">Variação do custo por km</b>${brg(m,340,220,1)}${FACT(m)}${covNote(m)}</div><div class="isl p phc"><b class="ph3">${s.t}</b><p class="cu-lead">${stepHead(s)}</p>${dv(s,1)}</div>`
   :card('Variação do custo por km',brg(m,1120,260)+FACT(m)+covNote(m)+`<div class="cu-step"><div class="cu-steph"><b>${s.t}</b><span class="mut">${stepHead(s)}</span></div>${dv(s)}</div>`,{right:hint});};
/* first year in the Truck: where each real per km went, by category; the sum is the R$ 3,12 */
const CAT=[['Peças',1.28,41],['Mão de obra',0.74,24],['Pneus',0.58,18],['Serviços externos',0.31,10],['Socorro',0.21,7]];
const catCard=ph=>{const b=H.hbars(CAT.map((c,i)=>[c[0],c[1],`${BRL2(c[1])} · ${c[2]}%`,i===0]),{click:false});
  return ph?`<div class="isl p phc cu-catp"><b class="ph3">Custo por km por categoria</b>${b}</div>`:card('Custo por km por categoria',b);};
const LG=(m,ph)=>`<div class="lgd"><span><i class="lnk ac"></i>2026</span>${m.nocmp?'':'<span><i class="lnk n2"></i>2025</span>'}${ph||!m.pin?'':`<span class="lgi">${SP}O que explica a variação</span>`}</div>`;
/* the month line shows only the end value; each month opens the Ativos tooltip on hover or focus (tap on the phone) */
const MN=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const TT=(m,i)=>{const d=m.s26[i]/m.s25[i]-1,n=Math.abs(Math.round(d*100)),tone=Math.abs(d)<=.02?'n':d>0?'d':'s',name=i===11?'1 a 17 de dezembro':MN[i];
  const row=(sw,l,v)=>`<div class="tt-row"><i class="tt-sw ${sw}"></i><span>${l}</span><b>${v}</b></div>`;
  return `<div class="tt cu-tt" role="tooltip"><div class="tt-h"><span>${name}</span></div><div class="cu-verd ${tone}">${n}% ${d<0?'abaixo':'acima'} de ${i===11?'1 a 17 de dezembro':MN[i].toLowerCase()} de 2025</div><div class="tt-rows">${row('ac','2026',BRL2(m.s26[i]))}${row('n3','2025',BRL2(m.s25[i]))}</div></div>`;};
const lineC0=(m,w,h,ph)=>{const g=annChart({endFmt:BRL2,min:m.lmin,max:m.lmax,ticks:m.ltk,fy:BRL2,s26:m.s26,s25:m.s25,lower:true,noRef:1,w,h,pins:ph||!m.pin?[]:[m.pin]});
  return m.nocmp?g.replace(/<path class="ln n2[^"]*"[^>]*\/>/g,'').replace(/<circle class="[^"]*n2[^"]*"[^>]*(\/>|>[\s\S]*?<\/circle>)/g,''):g;};
const lineC=(m,w,h,ph,open)=>{const svg=lineC0(m,w,h,ph).replace(/<text class="pv[^"]*"[^>]*>[^<]*<\/text>/g,(t)=>/R\$/.test(t)&&!(m.nocmp&&/n2/.test(t))?t:'');
  if(m.nocmp)return svg;
  const xs=[];svg.replace(/<text class="ax[^"]*" x="([\d.]+)"[^>]*>(Jan|Fev|Mar|Abr|Mai|Jun|Jul|Ago|Set|Out|Nov|Dez|J|F|M|A|S|O|N|D)<\/text>/g,(t,x)=>{xs.push(+x);return t;});
  if(xs.length!==12)return svg;
  const st=xs[1]-xs[0],pt=12,pb=26,y=v=>pt+(h-pt-pb)*(1-(v-m.lmin)/(m.lmax-m.lmin));
  const zones=xs.map((x,i)=>`<div class="cu-mz ${x>w*.62?'r':''} ${open===i?'open':''}" tabindex="0" role="button" aria-label="${MN[i]}: ${BRL2(m.s26[i])} por km" style="left:${((x-st/2)/w*100).toFixed(2)}%;width:${(st/w*100).toFixed(2)}%"><i class="cu-pd" style="top:${(y(m.s26[i])/h*100).toFixed(2)}%"></i>${TT(m,i)}</div>`).join('');
  return `<div class="cu-lw">${svg}${zones}</div>`;};
const REL=[['garantia','Custo · Custo evitável','R$ 266 mil do não planejado de dezembro era evitável','o uso que dava para evitar','bars'],['onde','Custo · Ativos acima do grupo','41 ativos custam 20% ou mais que o próprio grupo','onde a frota mais velha pesa','dotplot'],['preco','Custo · Preço acima da referência','A mesma lona de freio sai R$ 87 mais cara num fornecedor','o preço que mais subiu','kef']];
const head=(m,ph)=>ph?`<div class="flb">${I('caret-left','s16')}<span>Custo</span></div><h1 class="flh1 ph">${m.title}</h1>`:`<div class="flhd"><div class="qcr pathcr"><span class="cb">Custo</span></div><h1 class="flh1">${m.title}</h1></div>`;
const hero=m=>H.heroX({kpi:{...m.kpi},j:['m',`<span>${m.j}</span>`],side:m.side});
/* the OS behind the number, closed under the charts: the same strip as page 1 */
const osBar=(m,ph)=>`<div class="isl p cu-osc ${ph?'phc':''}"><div class="cu-osh ${ph?'ph':''}" role="button" aria-expanded="false" tabindex="0"><span class="cu-ost"><b class="${ph?'ph3':''}">OS do período</b><span class="mut">${m.os[0]} OS · ${m.os[1]}</span></span><span class="cu-osa"><span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span><span class="cu-osd">Ver as ${m.os[0]} OS${I('caret-down','s14')}</span></span></div></div>`;
const lineCard=(m,st)=>card('Custo de manutenção por km',LG(m)+lineC(m,1120,280,0,st==='tip'?10:null),{table:true});
const web=st=>{const C=window.CUST,K='pq',bare=['perm','permenv','vazio'].includes(st),m=MOD(st),top=bare?head(m,0):`${fbOf(m)}${head(m,0)}`;
  if(st==='loading')return ws(`${top}<div class="isl p">${sk('35%',14)}<div style="height:12px"></div>${sk(200,44,8)}<div style="height:10px"></div>${sk('30%',14)}</div><div class="isl p">${sk(220,18)}<div style="height:16px"></div>${sk('100%',240,12)}</div><div class="isl p">${sk(260,18)}<div style="height:16px"></div>${sk('100%',220,12)}</div>`);
  if(st==='vazio')return ws(top+C.setup(0,K));
  if(bare)return ws(top+C.perm(0,st==='permenv',K));
  if(st==='erro')return C.withBanner(web('ok'));
  if(st==='errosem')return ws(top+C.fail(0,K));
  return ws(`${top}<div class="mhero one">${hero(m)}</div>${m.nocmp?catCard():brCard(m)}${lineCard(m,st)}${osBar(m)}${relW(REL)}`);};
const phone=st=>{const C=window.CUST,K='pq',bare=['perm','permenv','vazio'].includes(st),m=MOD(st),top=bare?head(m,1):`${head(m,1)}<div class="flfcs"><span class="flfc"><span>1º de janeiro a 17 de dezembro</span></span>${st==='propria'?'<span class="flfc"><span>Própria</span></span>':''}</div>`;
  if(st==='loading')return `<div class="ph">${top}${sk('100%',120,16)}${sk('100%',240,16)}${sk('100%',200,16)}</div>`;
  if(st==='vazio')return `<div class="ph">${top}${C.setup(1,K)}</div>`;
  if(bare)return `<div class="ph">${top}${C.perm(1,st==='permenv',K)}</div>`;
  if(st==='erro')return C.withBanner(phone('ok'),1);
  if(st==='errosem')return `<div class="ph">${top}${C.fail(1,K)}</div>`;
  return `<div class="ph">${top}${hero(m)}${m.nocmp?catCard(1):brCard(m,1)}<div class="isl p phc"><b class="ph3">Custo de manutenção por km</b>${LG(m,1)}${lineC(m,340,220,1)}${m.ann?`<div class="annn">${SP}<span>${m.ann}</span></div>`:''}</div>${osBar(m,1)}</div>`;};
FX.bind({cupq:(st,dev)=>mk('custo','resumo')+(dev==='phone'?phone(st):web(st))});
})();

/* Custo · page 3, Ativos acima do grupo: each asset against the average of its own group (same type and age band), R$ per km,
   1 January to 17 December; the 41 at 20% or more above, by group against the group size, the ranking inside each group with how many months
   the asset stayed above, and where the extra money goes by category */
(()=>{
const H=window.HUBX,{I,sk,card,mk,ws,fbar,mcard}=H,{relW}=window.HUBFL;
const BRL2=v=>'R$ '+v.toFixed(2).replace('.',',');
const MI=v=>'R$ '+v.toFixed(2).replace('.',',')+' mi';
const COV=f=>f.replace(/<span class="cov"[^>]*>([\s\S]*?)baseado em 7 de 9 transportadoras<\/span>/,'<span class="cov" title="Logística Sul e Cargas MS não concedem o custo por ativo">$1Sem o custo de 2 transportadoras</span>');
const FB3=COV(fbar([['1º de janeiro a 17 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:'tudo'}));
/* groups: [name, assets above, R$ mi above, assets in the group, group average R$/km]; 41 of 668 above, R$ 1,80 mi */
const GR=[['Rodotrem · 9 anos ou mais',14,0.68,38,3.52],['Cavalo · 9 anos ou mais',11,0.52,52,3.36],['Bitrem · 6 a 8 anos',7,0.28,44,3.10],['Cavalo · 6 a 8 anos',5,0.20,61,2.98],['Carreta · 9 anos ou mais',4,0.12,29,1.62]];
/* assets: [plate, carrier, group, R$/km, km in the period (thousand), months above 20% from January to December]; money above = (cost - average) × km */
const AS=[['RVD4A21','Rota Verde','Rodotrem · 9 anos ou mais',4.41,132,'000111111111'],['RVD7C02','Rota Verde','Rodotrem · 9 anos ou mais',4.30,128,'001100111101'],['EXP1F47','Expresso Pantanal','Rodotrem · 9 anos ou mais',4.45,104,'001111111111'],
  ['RDN4A10','Rodo Norte','Cavalo · 9 anos ou mais',4.22,141,'011111111111'],['TLS2A80','TransLeste','Cavalo · 9 anos ou mais',4.30,118,'000000000111'],['RNT1B77','Rodo Norte','Cavalo · 9 anos ou mais',4.10,136,'000011111111'],
  ['TRC9D20','TransCerrado','Bitrem · 6 a 8 anos',3.97,96,'111111111111'],['VFL7G49','Via Florestal','Bitrem · 6 a 8 anos',3.80,102,'000000111111'],
  ['FPR9A14','Frota própria','Cavalo · 6 a 8 anos',3.72,110,'000000000011'],['TRB7D43','Trans Ribas','Carreta · 9 anos ou mais',2.02,140,'000101010101']];
/* where the R$ 1,80 mi goes, by category, in the product's category colors; the parts sum the whole */
const CAT=[['pecas','Peças',0.74,'Embreagem, freio e suspensão nos ativos com 9 anos ou mais'],['pneus','Pneus',0.38,'Mais recapagem e troca fora do rodízio'],['socorro','Socorro',0.31,'Panes na estrada, 2 em cada 3 com cavalo de 9 anos ou mais'],['mo','Mão de obra',0.24,'Mais horas por OS nos mesmos serviços'],['ext','Serviços externos',0.13,'Retífica de motor mandada para fora']];
/* one asset, R$ per km above its group average, by category; the parts sum 4,22 − 3,36 */
const CAT1=[['pecas','Peças',0.38,'Duas trocas de embreagem no ano'],['socorro','Socorro',0.22,'5 panes na estrada'],['pneus','Pneus',0.18,'Recapagem a cada 38 mil km'],['mo','Mão de obra',0.06,'Mais horas por OS'],['ext','Serviços externos',0.02,'Revisão do turbo fora']];
/* own fleet only */
const GR_P=[['Cavalo · 9 anos ou mais',4,0.14,18,3.36],['Cavalo · 6 a 8 anos',3,0.10,21,2.98],['Rodotrem · 9 anos ou mais',2,0.07,12,3.52]];
const AS_P=[['SUZ7A33','Frota própria','Cavalo · 9 anos ou mais',4.18,64,'000011111111'],['SUZ4E90','Frota própria','Cavalo · 9 anos ou mais',4.09,47,'000000011111'],['FPR9A14','Frota própria','Cavalo · 6 a 8 anos',3.72,110,'000000000011'],['FPR6D12','Frota própria','Cavalo · 6 a 8 anos',3.61,40,'000000111111'],['FPR2C51','Frota própria','Rodotrem · 9 anos ou mais',4.30,52,'011111111111']];
const CAT_P=[['pecas','Peças',0.13,'Embreagem e freio nos cavalos com 9 anos ou mais'],['pneus','Pneus',0.07,'Mais recapagem'],['socorro','Socorro',0.06,'Panes na estrada'],['mo','Mão de obra',0.04,'Mais horas por OS'],['ext','Serviços externos',0.01,'Retífica fora']];
/* nobody at 20% now: the most expensive of each group, under the line */
const AS_N=[['SUZ4E21','Frota própria','Rodotrem · 9 anos ou mais',4.10,98,'000000001100'],['RVD4A21','Rota Verde','Rodotrem · 9 anos ou mais',3.90,132,'000001100000'],['RDN4A10','Rodo Norte','Cavalo · 9 anos ou mais',3.88,141,'000000000100'],['TLS2A80','TransLeste','Cavalo · 9 anos ou mais',3.85,118,'000000000000'],['TRC9D20','TransCerrado','Bitrem · 6 a 8 anos',3.48,96,'001000000000'],['FPR6D12','Frota própria','Cavalo · 6 a 8 anos',3.25,40,'000000000000'],['TRB7D43','Trans Ribas','Carreta · 9 anos ou mais',1.73,140,'000000000000']];
const BASE={n:41,of:'668',mi:1.80,gr:GR,as:AS,cat:CAT,fb:FB3,pareto:'12% dos ativos somam 31% do custo',chronic:'27 dos 41 estão acima do grupo há 6 meses ou mais'};
const SC={propria:{n:9,of:'142',mi:0.31,gr:GR_P,as:AS_P,cat:CAT_P,one:1,fb:fbar([['1º de janeiro a 17 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:'propria'}),pareto:'15% dos ativos da frota própria somam 30% do custo dela',chronic:'6 dos 9 estão acima do grupo há 6 meses ou mais'},
  nenhum:{n:0,mi:0,gr:GR.map(g=>[g[0],0,0,g[3],g[4]]),as:AS_N,cat:[],near:1},semtr:{cov:1},pequeno:{small:1,of:'656'},ativo:{sel:'RDN4A10'}};
const MOD=st=>({...BASE,...(SC[st]||{})});
const avgOf=(m,a)=>m.gr.find(g=>g[0]===a[2])[4],pctOf=(m,a)=>Math.round((a[3]/avgOf(m,a)-1)*100),moneyOf=(m,a)=>Math.round((a[3]-avgOf(m,a))*a[4]),monthsOf=a=>[...a[5]].filter(c=>c==='1').length;
const MX=4.8;
/* one block per group, in the order of the top card: each asset's bar from zero, the group's average dashed, the part above it highlighted,
   and the twelve months, filled where the asset was 20% or more above its group */
const strip=a=>`<span class="qp-m" title="${monthsOf(a)} de 12 meses">${[...a[5]].map(c=>`<i class="${c==='1'?'on':''}"></i>`).join('')}</span>`;
const rowH=(m,a,ph)=>{const av=avgOf(m,a),p=pctOf(m,a),on=m.sel===a[0];
  const tip=`Custo por km ${BRL2(a[3])} · média do grupo ${BRL2(av)}${m.near||a[3]<=av?'':` · R$ ${moneyOf(m,a)} mil a mais`}`;
  const bar=`<span class="qp-b" title="${tip}"><i class="qp-base" style="width:${(Math.min(a[3],av)/MX*100).toFixed(2)}%"></i>${a[3]>av?`<i class="qp-up ${p>=20?'hi':''}" style="left:${(av/MX*100).toFixed(2)}%;width:${((a[3]-av)/MX*100).toFixed(2)}%"></i>`:''}<em style="left:${(av/MX*100).toFixed(2)}%"></em></span>`;
  const val=`<span class="qp-v"><b>${BRL2(a[3])}</b> · <b class="${p>=20?'cu-bad':''}">${p>0?'+':''}${p}%</b>${m.near?'':` · R$ ${moneyOf(m,a)} mil`}</span>`;
  const lab=`<span class="qp-l"><b>${a[0]}</b>${m.one?'':`<span class="mut">${a[1]}</span>`}</span>`;
  const mo=`<span class="qp-mo">${strip(a)}<span class="mut">${monthsOf(a)} de 12</span></span>`;
  return `<div class="qp-r ${on?'on':''} ${m.sel&&!on?'dim':''} ${ph?'cu-m':''}" role="link">${lab}${bar}${val}${mo}</div>`;};
const rank=(m,ph)=>{const take=ph?6:10,rows=m.as.slice(0,take);
  const cap=`<div class="qp-r qp-cap ${ph?'cu-m':''}" aria-hidden="true"><span class="qp-l"></span><span class="qp-b"></span><span class="qp-v">Custo por km · acima da média${m.near?'':' · a mais'}</span><span class="qp-mo">Meses acima</span></div>`;
  return `<div class="qp ${ph?'cu-m':''}">${cap}${m.gr.filter(g=>rows.some(a=>a[2]===g[0])).map(g=>`<div class="qp-g"><div class="qp-gh"><b>${g[0]}</b><span class="mut">média ${BRL2(g[4])} por km${m.near?'':` · ${g[1]} de ${g[3]} acima`}</span></div>${rows.filter(a=>a[2]===g[0]).map(a=>rowH(m,a,ph)).join('')}</div>`).join('')}</div>`;};
const LGD=m=>`<div class="lgd"><span><i class="qp-k0"></i>Custo por km</span><span><i class="qp-k1"></i>Acima da média do grupo</span><span><i class="qp-ka"></i>Média do grupo</span><span><i class="qp-km"></i>Mês 20% ou mais acima do grupo</span></div>`;
const rankCard=(m,ph)=>{const t='Custo por km acima do grupo',fact=m.chronic&&!m.near&&m.as.some(a=>monthsOf(a)>=6)?`<p class="cu-unf mut">${m.chronic}</p>`:'',hint=ph||m.near?'':`<span class="mut cu-hint">${I('cursor-click','s14')}Clique num ativo para ver o custo a mais dele</span>`;
  return ph?`<div class="isl p phc"><b class="ph3">${t}</b>${LGD(m)}${rank(m,1)}${fact}${covNote(m)}</div>`:card(t,LGD(m)+rank(m)+fact+covNote(m),{right:hint});};
/* part of the whole: the group size in gray, the assets above highlighted, one scale for all groups */
const groupsV=m=>{const mx=Math.max(...m.gr.map(g=>g[3]));return `<div class="qg">${m.gr.map(g=>`<div class="qg-r"><span class="qg-l">${g[0]}</span><span class="qg-b"><i class="qg-all" style="width:${(g[3]/mx*100).toFixed(1)}%"></i><i class="qg-on" style="width:${(g[1]/mx*100).toFixed(1)}%"></i></span><span class="qg-v"><b>${g[1]} de ${g[3]}</b> · ${MI(g[2])}</span></div>`).join('')}</div>`;};
const hero=(m,ph)=>{const big=mcard({n:m.one?'Ativos da frota própria que custam 20% ou mais que o próprio grupo':'Ativos que custam 20% ou mais que o próprio grupo',v:String(m.n),u:'de '+m.of,j:m.n?['w',`<span><b>${MI(m.mi)}</b> a mais que a média do grupo</span>`]:['m','<span>Nenhum passou de 20% acima do próprio grupo</span>'],def:'Custo por km 20% ou mais acima da média do mesmo tipo e faixa de idade, de 1º de janeiro a 17 de dezembro',alt:[]},1);
  const right=m.n?`<span class="mcn">Ativos acima do grupo</span>${groupsV(m)}`
    :`<span class="mcn">Maior distância da média do grupo</span>${H.hbars([['Rodotrem · 9 anos ou mais',16,'16% · SUZ4E21',1],['Cavalo · 9 anos ou mais',15,'15% · RDN4A10'],['Bitrem · 6 a 8 anos',12,'12% · TRC9D20'],['Cavalo · 6 a 8 anos',9,'9% · FPR6D12'],['Carreta · 9 anos ou mais',7,'7% · TRB7D43']],{click:false,max:20})}`;
  return `<div class="isl p cu-hero cu-qh ${ph?'ph cu-catp':''}"><div class="cu-hl">${big}${m.n?`<p class="cu-par mut">${m.pareto}</p>`:''}</div><div class="cu-hr">${right}</div></div>`;};
/* the extra by category: one bar of the whole in the category colors, then one row per category with the why */
const catBar=(rows,tot,fmt,ph)=>`<div class="qc ${ph?'cu-m':''}"><div class="qc-b">${rows.map(r=>`<i class="cat-${r[0]}" style="width:${(r[2]/tot*100).toFixed(2)}%"></i>`).join('')}</div><div class="qc-l">${rows.map(r=>`<div class="qc-r"><i class="cat-${r[0]}"></i><b>${r[1]}</b><span class="mut">${r[3]}</span><b class="qc-v">${fmt(r[2])}</b></div>`).join('')}</div></div>`;
const catCard=(m,ph)=>{const one=m.sel&&m.as.find(a=>a[0]===m.sel),t='Custo a mais por categoria';
  const lead=one?`<p class="cu-lead">${one[0]} · ${one[1]} · ${one[2]} · <b class="cu-bad">+R$ ${(one[3]-avgOf(m,one)).toFixed(2).replace('.',',')}</b> por km acima da média, ${monthsOf(one)} de 12 meses acima</p>`:'';
  const body=one?catBar(CAT1,one[3]-avgOf(m,one),v=>'+R$ '+v.toFixed(2).replace('.',',')+' por km',ph)+`<div class="cu-covn">${I('truck','s14')}<span>Cavalo de 2016 com 1,1 milhão de km</span><span class="lk sm" role="link">Abrir a Ficha do ${one[0]}${I('caret-right','s12')}</span></div>`
    :catBar(m.cat,m.mi,v=>MI(v)+' · '+Math.round(v/m.mi*100)+'%',ph);
  return ph?`<div class="isl p phc"><b class="ph3">${t}</b>${lead}${body}</div>`:card(t,lead+body);};
const smallNote=m=>m.small?`<div class="isl p cu-garline">${I('info','s16')}<span><b>12 ativos ficam fora da comparação:</b> cada um é o único do tipo na faixa de idade dele</span><span class="lk sm" role="link">Ver os 12 ativos${I('caret-right','s12')}</span></div>`:'';
const covNote=m=>m.cov?`<div class="cu-covn">${I('handshake','s14')}<span>Logística Sul e Cargas MS ficam de fora: o custo delas não vem para o Truck</span><span class="lk sm">Mudar em Metas e alertas${I('caret-right','s12')}</span></div>`:'';
const COVTIP=`<div class="tt cu-covtip" role="tooltip"><div class="tt-h"><span>Sem o custo de 2 transportadoras</span></div><div class="tt-rows"><div class="tt-row"><i></i><span>Logística Sul</span><b>desde 01/01/2026</b></div><div class="tt-row"><i></i><span>Cargas MS</span><b>desde 01/04/2026</b></div></div><div class="tt-ref">Os ativos delas ficam fora do gasto e dos km do Custo</div></div>`;
const fbOf=m=>m.cov?m.fb.replace(/(<span class="cov"[^>]*>[\s\S]*?Sem o custo de 2 transportadoras)<\/span>/,'$1'+COVTIP+'</span>').replace('<span class="cov"','<span class="cov cu-covon"'):m.fb;
/* the assets behind the number, closed: the same strip as pages 1 and 2 */
const strip2=(m,ph,open)=>`<div class="isl p cu-osc ${ph?'phc':''}"><div class="cu-osh ${open?'open':''} ${ph?'ph':''}" role="button" aria-expanded="${open?'true':'false'}" tabindex="0"><span class="cu-ost"><b class="${ph?'ph3':''}">Ativos acima do grupo</b><span class="mut">${m.n} ativos · ${MI(m.mi)} a mais</span></span><span class="cu-osa"><span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span><span class="cu-osd">${open?'Fechar a lista':`Ver os ${m.n} ativos`}${I('caret-down','s14')}</span></span></div>${open?table(m):''}</div>`;
const table=m=>`<table class="tbl fltbl pdtbl cu-qt"><thead><tr><th>Ativo</th><th>Grupo</th>${m.one?'':'<th>Transportadora</th>'}<th class="num">Custo por km</th><th class="num">Média do grupo</th><th class="num">Acima</th><th class="num">Meses acima</th><th class="num">A mais</th></tr></thead><tbody>${[...m.as].sort((a,b)=>moneyOf(m,b)-moneyOf(m,a)).map(a=>`<tr role="link"><td><b>${a[0]}</b></td><td class="mut">${a[2]}</td>${m.one?'':`<td class="mut">${a[1]}</td>`}<td class="num">${BRL2(a[3])}</td><td class="num mut">${BRL2(avgOf(m,a))}</td><td class="num"><b class="cu-bad">${pctOf(m,a)}%</b></td><td class="num">${monthsOf(a)} de 12</td><td class="num">R$ ${moneyOf(m,a)} mil</td></tr>`).join('')}</tbody></table><span class="lk sm cu-qmore" role="button">Mostrar os outros ${m.n-m.as.length} ativos${I('caret-down','s12')}</span>`;
const REL=[['garantia','Custo · Custo evitável','R$ 266 mil do não planejado de dezembro era evitável','o que dava para evitar nesses ativos','bars'],['reparar','Custo · Ponto de troca','15 ativos para trocar somam R$ 560 mil a mais','o custo desses ativos ao longo da vida','age'],['preco','Custo · Preço acima da referência','A mesma lona de freio sai R$ 87 mais cara num fornecedor','o preço das peças que mais pesam','kef']];
const head=ph=>ph?`<div class="flb">${I('caret-left','s16')}<span>Custo</span></div><h1 class="flh1 ph">Ativos acima do grupo</h1>`:`<div class="flhd"><div class="qcr pathcr"><span class="cb">Custo</span></div><h1 class="flh1">Ativos acima do grupo</h1></div>`;
const K='qm';
const web=st=>{const C=window.CUST,m=MOD(st),bare=['perm','permenv','vazio'].includes(st),top=bare?head(0):`${fbOf(m)}${head(0)}`;
  if(st==='loading')return ws(`${top}<div class="isl p">${sk('35%',14)}<div style="height:12px"></div>${sk(200,44,8)}<div style="height:10px"></div>${sk('30%',14)}</div><div class="isl p">${sk(260,18)}<div style="height:16px"></div>${sk('100%',300,12)}</div><div class="isl p">${sk(240,18)}<div style="height:16px"></div>${sk('100%',160,12)}</div>`);
  if(st==='vazio')return ws(top+C.setup(0,K));
  if(bare)return ws(top+C.perm(0,st==='permenv',K));
  if(st==='erro')return C.withBanner(web('ok'));
  if(st==='errosem')return ws(top+C.fail(0,K));
  if(m.near)return ws(`${top}${hero(m)}${rankCard(m)}${relW(REL)}`);
  return ws(`${top}${hero(m)}${smallNote(m)}${rankCard(m)}${catCard(m)}${strip2(m,0,st==='tabela')}${relW(REL)}`);};
const phone=st=>{const C=window.CUST,m=MOD(st),bare=['perm','permenv','vazio'].includes(st),top=bare?head(1):`${head(1)}<div class="flfcs"><span class="flfc"><span>1º de janeiro a 17 de dezembro</span></span>${m.one?'<span class="flfc"><span>Própria</span></span>':''}</div>`;
  if(st==='loading')return `<div class="ph">${top}${sk('100%',160,16)}${sk('100%',300,16)}${sk('100%',200,16)}</div>`;
  if(st==='vazio')return `<div class="ph">${top}${C.setup(1,K)}</div>`;
  if(bare)return `<div class="ph">${top}${C.perm(1,st==='permenv',K)}</div>`;
  if(st==='erro')return C.withBanner(phone('ok'),1);
  if(st==='errosem')return `<div class="ph">${top}${C.fail(1,K)}</div>`;
  if(m.near)return `<div class="ph">${top}${hero(m,1)}${rankCard(m,1)}</div>`;
  return `<div class="ph">${top}${hero(m,1)}${smallNote(m)}${rankCard(m,1)}${catCard(m,1)}${strip2(m,1)}</div>`;};
FX.bind({cuqm:(st,dev)=>mk('custo','resumo')+(dev==='phone'?phone(st):web(st))});
})();

/* Custo · trend tag of a decision row: only the tag carries tone, the money stays neutral.
   Page 4: the asset's monthly cost above the minimum, last 3 months against the 3 before (Rever without the big repair OS).
   Page 5: the price paid now against the first half of the period, stable within 2% */
(()=>{const I=window.HUBX.I;
const T4={EXP1F47:'up',RDN4A10:'up',TRB7D43:'up',RNT1B77:'up',VFL3K72:'up',RVD2E40:'up',TRC2H64:'up',TLS2A80:'dn',VFL1A93:'dn',
  RVD7C02:'up',TRC4K55:'up',TRB9P71:'up',SUZ7A33:'dn',TRB2M30:'dn',TRB4C08:'up'};
const T5={'Lona de freio Fras-le 4707':12,'Filtro de ar Mann C27':4,'Tambor de freio Master 3600':0,'Cuíca de freio 30/30':7,'Óleo de motor 15W40':-5,'Pneu 295/80 R22,5 Bridgestone':9,'Embreagem Sachs 430':1,'Bateria 150 Ah Moura':6,'Kit de reparo do compressor':3,'Amortecedor dianteiro Monroe':-3,
  'Oficina Bandeirantes':8,'Diesel Center':0,'Vale das Carretas':-4,'Retífica Três Lagoas':2,'Auto Elétrica MS':5,'Mangueira de ar 1/2':0,'Lâmpada H7 24V':-1,'Válvula relé':6,'Lona de freio Fras-le 4515':3,'Graxa de rolamento':0,'Junta do cabeçote':10,'Retentor de roda':-2};
const tg=(cls,ic,txt)=>`<span class="cu-tg ${cls}">${ic?I(ic,'s12'):''}${txt}</span>`;
const t4=(plate,keepOnly)=>{const k=T4[plate]||'st';if(keepOnly&&k!=='up')return '';return k==='up'?tg('bad','arrow-up','piorando'):k==='dn'?tg('good','arrow-down','melhorando'):tg('','','estável');};
const t5=item=>{const p=T5[item]||0;return Math.abs(p)<=2?tg('','','estável'):p>0?tg('bad','arrow-up',`subiu ${p}% desde junho`):tg('good','arrow-down',`caiu ${-p}% desde junho`);};
const txt4=(plate,keepOnly)=>{const k=T4[plate]||'st';return keepOnly&&k!=='up'?'':k==='up'?'piorando':k==='dn'?'melhorando':'estável';};
const txt5=item=>{const p=T5[item]||0;return Math.abs(p)<=2?'estável':p>0?`subiu ${p}% desde junho`:`caiu ${-p}% desde junho`;};
window.CUTR={t4,t5,txt4,txt5};})();
/* Custo · page 4, Ponto de troca: the cost per km of a type over the asset's life with its real assets on it, and the assets past
   the age of least cost grouped by what they call for: replace (above the minimum almost every month) or review first (one big repair weighs) */
(()=>{
const H=window.HUBX,{I,sk,card,mk,ws,fbar,mcard}=H,{relW}=window.HUBFL;
const BRL2=v=>'R$ '+v.toFixed(2).replace('.',',');
const MONEY=v=>v>=1000?'R$ '+(v/1000).toFixed(2).replace('.',',')+' mi':'R$ '+v+' mil';
const YRS=n=>n===1?'1 ano':n+' anos';
const COV=f=>f.replace(/<span class="cov"[^>]*>([\s\S]*?)baseado em 7 de 9 transportadoras<\/span>/,'<span class="cov" title="Logística Sul e Cargas MS não concedem o custo por ativo">$1Sem o custo de 2 transportadoras</span>');
const FB=COV(fbar([['1º de janeiro a 17 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:'tudo'}));
const NEAR=0.05;
/* each type: assets by age (1 to 12 years), renewal age from the policy, depreciation and total cost per km by age (null where the type has no asset) */
const T={
  Cavalo:{n:280,renew:8,ages:[30,32,35,34,33,32,31,30,10,9,4,0],dep:[1.80,1.33,1.05,0.86,0.73,0.64,0.57,0.52,0.47,0.44,0.41,0.39],tot:[3.90,3.50,3.28,3.12,3.02,2.96,2.93,2.91,2.90,3.11,3.16,null],tk:[0,1,2,3,4]},
  Rodotrem:{n:96,renew:8,ages:[8,9,10,9,8,8,13,25,4,1,1,0],dep:[2.10,1.55,1.22,1.00,0.85,0.74,0.66,0.60,0.55,0.51,0.48,0.45],tot:[4.30,3.86,3.65,3.53,3.46,3.42,3.40,3.47,3.67,3.91,4.12,null],tk:[0,1,2,3,4,5]},
  Bitrem:{n:132,renew:8,ages:[14,15,16,15,14,14,24,20,0,0,0,0],dep:[1.90,1.40,1.10,0.90,0.77,0.67,0.60,0.54,0.50,0.46,0.43,0.41],tot:[3.95,3.48,3.25,3.12,3.07,3.05,3.13,3.27,null,null,null,null],tk:[0,1,2,3,4,5]},
  Carreta:{n:160,renew:12,ages:[16,17,18,17,16,16,15,20,12,8,5,0],dep:[0.90,0.68,0.55,0.46,0.40,0.36,0.33,0.31,0.29,0.28,0.27,0.26],tot:[2.20,1.93,1.78,1.68,1.61,1.58,1.56,1.55,1.58,1.62,1.66,null],tk:[0,0.5,1,1.5,2,2.5]}};
Object.values(T).forEach(t=>{const v=t.tot.filter(x=>x!=null);t.man=t.tot.map((x,i)=>x==null?null:+(x-t.dep[i]).toFixed(2));t.min=Math.min(...v);t.minI=t.tot.indexOf(t.min);t.minAge=t.minI+1;});
/* the 23 past the point: [plate, carrier, type, age, R$/km above the type's least cost, R$ thousand above in the period, decision, months above the minimum | big repair] */
const AS=[
  ['EXP1F47','Expresso Pantanal','Rodotrem',11,0.72,75,'t','111111111111'],['RDN4A10','Rodo Norte','Cavalo',11,0.48,68,'t','011111111111'],['RVD4A21','Rota Verde','Rodotrem',10,0.51,67,'t','011111111111'],
  ['TRB7D43','Trans Ribas','Carreta',11,0.29,41,'t','101111111111'],['TLS2A80','TransLeste','Cavalo',10,0.32,38,'t','000111111111'],['TRC9D20','TransCerrado','Bitrem',8,0.36,35,'t','111111111111'],
  ['RNT1B77','Rodo Norte','Cavalo',10,0.25,34,'t','001111111111'],['RDN8C31','Rodo Norte','Cavalo',10,0.27,31,'t','011101111111'],['VFL1A93','Via Florestal','Bitrem',7,0.31,30,'t','000111111111'],
  ['SUZ4E21','Frota própria','Rodotrem',9,0.30,29,'t','001111111110'],['VFL7G49','Via Florestal','Bitrem',8,0.28,29,'t','000011111111'],['VFL3K72','Via Florestal','Cavalo',10,0.24,26,'t','010111110111'],
  ['RVD2E40','Rota Verde','Rodotrem',9,0.19,22,'t','000111111101'],['TRC2H64','TransCerrado','Cavalo',10,0.16,19,'t','000101111111'],['EXP9B26','Expresso Pantanal','Rodotrem',8,0.18,16,'t','000011111111'],
  ['RVD7C02','Rota Verde','Rodotrem',9,0.26,33,'r',['Troca da caixa de câmbio em junho',16]],['TLS6F09','TransLeste','Cavalo',11,0.36,27,'r',['Retífica do motor em setembro',14]],
  ['SUZ7A33','Frota própria','Cavalo',10,0.40,26,'r',['Troca do diferencial em agosto',12]],['TRC4K55','TransCerrado','Bitrem',8,0.29,26,'r',['Retífica do motor em abril',12]],
  ['EXP5D18','Expresso Pantanal','Cavalo',10,0.19,21,'r',['Embreagem e volante em outubro',9]],['FPR2C51','Frota própria','Rodotrem',9,0.34,18,'r',['Reforma do chassi em maio',8]],
  ['TRB2M30','Trans Ribas','Carreta',10,0.14,17,'r',['Eixo e cubos em março',8]],['TRB9P71','Trans Ribas','Carreta',9,0.10,12,'r',['Troca do assoalho em maio',5]]];
const BY=[['Cavalo',9,290],['Rodotrem',7,260],['Bitrem',4,120],['Carreta',3,70]];
const SEC={t:['Trocar','custo acima do mínimo quase todo mês'],r:['Rever antes de trocar','um reparo grande pesa no custo']},SECV={t:['Trocar','manutenção acima da idade de renovação quase todo mês'],r:SEC.r};
const BASE={n:23,of:'668',k:740,by:BY,as:AS,pick:'Rodotrem',fb:FB,show:{t:8,r:8},
  par:'Pela idade de renovação da política, são 29',def:'Passou da idade de menor custo do tipo e custa 5% ou mais acima desse mínimo por km, somando manutenção e depreciação, de 1º de janeiro a 17 de dezembro'};
const OWN=AS.filter(a=>a[1]==='Frota própria'),ROD=AS.filter(a=>a[2]==='Rodotrem');
/* without the purchase value: past the renewal age, maintenance per km above the type's maintenance at that age */
const SV=AS.filter(a=>a[3]>T[a[2]].renew).map(a=>{const t=T[a[2]],cost=t.min+a[4],km=a[5]/a[4],ex=+((cost-t.dep[a[3]-1])-t.man[t.renew-1]).toFixed(2);return [a[0],a[1],a[2],a[3],ex,Math.round(ex*km),a[6],a[7]];});
const SC={
  cavalo:{pick:'Cavalo'},menu:{open:1},
  propria:{n:3,of:'142',k:73,by:[['Rodotrem',2,47,30],['Cavalo',1,26,64]],as:OWN,one:1,byT:[['Rodotrem',1,29,30]],fb:fbar([['1º de janeiro a 17 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:'propria'}),
    note:'A curva usa todos os rodotrens da empresa, da própria e dos parceiros',par:'Pela idade de renovação da política, são 5'},
  filtro:{n:7,of:'96',k:260,fixed:'Rodotrem',byT:[['Expresso Pantanal',2,91,12],['Rota Verde',2,89,18],['Frota própria',1,29,30]],by:[['Rota Verde',3,122,18],['Expresso Pantanal',2,91,12],['Frota própria',2,47,30]],byCarrier:1,as:ROD,
    fb:COV(fbar([['1º de janeiro a 17 de dezembro',1],['Todas as unidades'],['Rodotrem']],{scope:'tudo'})),par:'Pela idade de renovação da política, são 6'},
  nenhum:{n:0,k:0,as:[],next:[['Cavalo',31,280],['Rodotrem',12,96],['Bitrem',9,132],['Carreta',6,160]]},
  pouco:{pick:'Dolly'},
  semvalor:{nov:1,n:29,k:764,by:[['Cavalo',23,520],['Rodotrem',6,244],['Bitrem',0,0],['Carreta',0,0]],as:SV,tot:{t:[20,574],r:[9,190]},
    def:'Idade de renovação de cada tipo, definida em Metas e alertas, com a manutenção de 1º de janeiro a 17 de dezembro'},
  semtr:{cov:1},semorc:{noorc:1},todos:{all:1}};
const MOD=st=>({...BASE,...(SC[st]||{})});
/* every asset of the type as a dot: the ones past the point from the list, the rest near the curve (past the point, near the minimum) */
const CARR=['Rota Verde','Rodo Norte','TransLeste','TransCerrado','Via Florestal','Expresso Pantanal','Trans Ribas','Frota própria'];
const rnd=seed=>()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
const dotsOf=(tp,m)=>{const t=T[tp],r=rnd(tp.length*7919+13),hot=m.as.filter(a=>a[2]===tp),out=[];
  t.ages.forEach((n,i)=>{const age=i+1,h=hot.filter(a=>a[3]===age);
    h.forEach(a=>out.push({p:a[0],c:a[1],age,v:m.nov?t.man[t.renew-1]+a[4]:t.min+a[4],hot:1}));
    for(let k=h.length;k<n;k++){const late=m.nov?age>t.renew:age>t.minAge,base=m.nov?t.man[i]:t.tot[i];
      const v=late&&!m.nov?t.min*(1-0.03+r()*(NEAR+0.025)):late?t.man[t.renew-1]*(1-0.03+r()*(NEAR+0.025)):base*(0.93+r()*0.14);
      out.push({p:String.fromCharCode(65+Math.floor(r()*26),65+Math.floor(r()*26),65+Math.floor(r()*26))+Math.floor(r()*10)+String.fromCharCode(65+Math.floor(r()*26))+Math.floor(10+r()*89),c:CARR[Math.floor(r()*CARR.length)],age,v,hot:0});}});
  return out;};
const PLR={Cavalo:'cavalos',Rodotrem:'rodotrens',Bitrem:'bitrens',Carreta:'carretas'};
/* the curve of one type: the total in dark, maintenance and depreciation thin and muted, the least cost marked, the policy's renewal age dashed */
const curve=(tp,m,ph)=>{const t=T[tp],nov=m.nov,W=ph?340:1120,Hh=ph?256:300,pl=ph?50:62,pr=ph?10:24,pt=ph?46:30,pb=26,tk=t.tk,max=tk[tk.length-1];
  const x=i=>pl+(W-pl-pr)*i/11,y=v=>pt+(Hh-pt-pb)*(1-v/max),fy=v=>Number.isInteger(v)?'R$ '+v:BRL2(v);
  let g=tk.map(v=>`<line class="gr${v===0?' b0':''}" x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}"/><text class="ax tk" x="0" y="${y(v)+4}">${fy(v)}</text>`).join('');
  t.ages.forEach((_,i)=>{if(!ph||i%2===0)g+=`<text class="ax tk" x="${x(i)}" y="${Hh-8}" text-anchor="middle">${YRS(i+1)}</text>`;});
  const path=(v,c)=>`<path class="ln ${c}" d="${v.map((n,i)=>n==null?'':`${i&&v[i-1]!=null?'L':'M'}${x(i).toFixed(1)} ${y(n).toFixed(1)}`).join(' ')}"/>`;
  const cw=(W-pl-pr)/11;t.tot.forEach((v,i)=>{if(v==null)return;const tip=nov?`${YRS(i+1)} · manutenção ${BRL2(t.man[i])} por km`:`${YRS(i+1)} · total ${BRL2(v)} · manutenção ${BRL2(t.man[i])} · depreciação ${BRL2(t.dep[i])} por km`;
    g+=`<rect class="cu-hit" data-tip="${tip}" x="${(x(i)-cw/2).toFixed(1)}" y="${pt}" width="${cw.toFixed(1)}" height="${Hh-pt-pb}"/>`;});
  g+=nov?path(t.man,'cu-tot'):path(t.dep.map((v,i)=>t.tot[i]==null?null:v),'cu-thin d')+path(t.man,'cu-thin')+path(t.tot,'cu-tot');
  const rx=x(t.renew-1),polL=!nov&&t.minI>t.renew-1||rx+150>W;g+=`<line class="goal" x1="${rx}" x2="${rx}" y1="${pt-14}" y2="${Hh-pb}"/><text class="gl" x="${polL?rx-6:rx+6}" y="${pt-4}" text-anchor="${polL?'end':'start'}">Renovar aos ${t.renew} anos</text>`;
  const js=rnd(tp.length*31+7),dw=Math.min(cw*0.62,ph?16:46);
  if(!m.nodots)dotsOf(tp,m).sort((a,b)=>a.hot-b.hot).forEach(d=>{const dx=x(d.age-1)+(js()-0.5)*dw;g+=`<circle class="cu-dot ${d.hot?'hot':''}" cx="${dx.toFixed(1)}" cy="${y(d.v).toFixed(1)}" r="${d.hot?(ph?4:5):(ph?2.6:3.4)}" data-tip="${d.p} · ${d.c} · ${YRS(d.age)} · ${BRL2(d.v)} por km${nov?' de manutenção':''}"${d.hot?' role="link"':''}/>`;});
  if(!nov){const mx=x(t.minI),my=y(t.min);g+=`<line class="xh" x1="${mx}" x2="${mx}" y1="${ph?pt-20:pt-14}" y2="${Hh-pb}"/><text class="cu-cvl" x="${ph?(mx>W/2?mx+6:mx-6):t.minI<t.renew-1?mx-6:mx+6}" y="${ph?pt-24:pt-4}" text-anchor="${ph?(mx>W/2?'end':'start'):t.minI<t.renew-1?'end':'start'}">${ph?`Menor custo ${BRL2(t.min)} aos ${t.minAge} anos`:`Menor custo ${BRL2(t.min)} por km aos ${t.minAge} anos`}</text>`;}
  return `<svg class="chart cu-cv" viewBox="0 0 ${W} ${Hh}">${g}</svg>`;};
const LGC=nov=>`<div class="lgd"><span><i class="cu-lk"></i>${nov?'Manutenção por km do tipo':'Custo total por km do tipo'}</span><span><i class="cu-dk"></i>Ativo</span><span><i class="cu-dk hot"></i>${nov?'Acima da idade de renovação':'Passou do ponto'}</span></div>`;
const PICK=[['Cavalo','9 passaram'],['Rodotrem','7 passaram'],['Bitrem','4 passaram'],['Carreta','3 passaram'],['Dolly','sem curva']];
const pick=m=>m.fixed?'':`<span class="flpka"><span class="fc flselc">${m.pick}${I('caret-down','s12')}</span>${m.open?`<div class="flmenu">${PICK.map(p=>`<div class="flmi ${p[0]===m.pick?'on':''}"><span>${p[0]}</span><span class="mut">${p[1]}</span>${p[0]===m.pick?I('check','s14'):'<i></i>'}</div>`).join('')}</div>`:''}</span>`;
/* the fact the dots can't say at a glance: how many of the old ones still cost close to the minimum */
const fact=(tp,m)=>{if(m.nov||m.one)return '';const t=T[tp],old=t.ages.slice(t.minAge).reduce((s,n)=>s+n,0),hot=m.as.filter(a=>a[2]===tp).length,pl=PLR[tp];
  return `<p class="cu-unf mut">${hot?`Dos ${old} ${pl} com ${t.minAge+1} anos ou mais, ${old-hot} ainda custam perto do mínimo`:`Os ${old} ${pl} com ${t.minAge+1} anos ou mais ainda custam perto do mínimo`}</p>`;};
const curveCard=(m,ph)=>{const tp=m.fixed||m.pick,t=m.nov?'Manutenção por km ao longo da vida':'Custo por km ao longo da vida';
  if(tp==='Dolly')return `<div class="isl p cu-garline cu-cvfew">${I('info','s16')}<span><b>Dolly não tem curva:</b> são 14 ativos, e a curva pede 30 ou mais do tipo, em 5 idades ou mais</span>${pick(m)}</div>`;
  const note=m.note?`<p class="cu-unf mut">${m.note}</p>`:'';
  const body=LGC(m.nov)+curve(tp,m,ph)+fact(tp,m)+note;
  return ph?`<div class="isl p phc"><span class="flphh"><b class="ph3">${t}</b>${pick(m)}</span>${body}</div>`:card(t,body,{right:pick(m)});};
const partsV=m=>{const rows=m.by.map(b=>[b[0],b[1],b[2],b[3]||T[b[0]].n]),mx=Math.max(...rows.map(r=>r[3]));
  return `<div class="qg">${rows.map(r=>`<div class="qg-r"><span class="qg-l">${r[0]}</span><span class="qg-b"><i class="qg-all" style="width:${(r[3]/mx*100).toFixed(1)}%"></i><i class="qg-on" style="width:${(r[1]/mx*100).toFixed(1)}%"></i></span><span class="qg-v"><b>${r[1]} de ${r[3]}</b>${r[2]?` · ${MONEY(r[2])}`:''}</span></div>`).join('')}</div>`;};
const nextV=m=>{const mx=Math.max(...m.next.map(r=>r[2]));return `<div class="qg">${m.next.map(r=>`<div class="qg-r"><span class="qg-l">${r[0]}</span><span class="qg-b"><i class="qg-all" style="width:${(r[2]/mx*100).toFixed(1)}%"></i><i class="qg-on cu-soft" style="width:${(r[1]/mx*100).toFixed(1)}%"></i></span><span class="qg-v"><b>${r[1]} de ${r[2]}</b></span></div>`).join('')}</div>`;};
const hero=(m,ph)=>{const n=m.nov?'Ativos acima da idade de renovação':m.one?'Ativos da frota própria que passaram da idade de menor custo':m.fixed?'Rodotrens que passaram da idade de menor custo':'Ativos que passaram da idade de menor custo';
  const j=m.n?['w',`<span><b>${MONEY(m.k)}</b> ${m.nov?'de manutenção a mais que na idade de renovação':'a mais que no menor custo do tipo'}</span>`]:['m','<span>Nenhum ativo passou da idade de menor custo do tipo</span>'];
  const big=mcard({n,v:String(m.n),u:'de '+(m.of||'668'),j,def:m.def,alt:[]},1);
  const right=m.n?`<span class="mcn">${m.nov?'Acima da idade de renovação':'Passaram da idade de menor custo'}</span>${partsV(m)}`
    :`<span class="mcn">Chegam à idade de menor custo em 2027</span>${nextV(m)}`;
  return `<div class="isl p cu-hero cu-qh ${ph?'ph cu-catp':''}"><div class="cu-hl">${big}${m.par&&!m.nov&&m.n?`<p class="cu-par mut">${m.par}</p>`:''}</div><div class="cu-hr">${right}</div></div>`;};
const noValue=m=>m.nov?`<div class="isl p cu-garline">${I('info','s16')}<span class="iv"><b>Veja a idade de menor custo e a ordem de troca contra o orçamento</b><span class="mut">Cadastre o valor de compra e o preço do ativo novo de cada tipo</span></span><span class="lk sm" role="link">Cadastrar na política do tipo${I('caret-right','s12')}</span></div>`:'';
/* the renewal budget: the new asset price of each type (type policy) spent in the replacement order; shown on the whole fleet only */
const ORC={v:3600,y:2027,price:{Cavalo:720,Rodotrem:640,Bitrem:520,Carreta:310}};
const hasOrc=m=>!m.nov&&!m.noorc&&!m.one&&!m.fixed;
const orcBand=d=>{const fit=fitOf(d.t),cum=d.t.slice(0,fit).reduce((x,a)=>x+a[5],0),pc=Math.round(cum/d.tk*100),by={},buy=d.t.slice(0,fit).reduce((x,a)=>x+(ORC.price[a[2]]||0),0);d.t.slice(0,fit).forEach(a=>{by[a[2]]=(by[a[2]]||0)+1;});
  const tip=Object.entries(by).sort((x,y)=>y[1]-x[1]).map(x=>`${x[0]} ${x[1]}`).join(' · '),MI=v=>'R$ '+(v/1000).toLocaleString('pt-BR',{maximumFractionDigits:2})+' mi';
  return `<div class="vd-orc vd-orc4"><span class="vd-orcl"><span class="mut">Orçamento de renovação ${ORC.y}</span><b>${MI(ORC.v)}</b></span><span class="vd-orcs" data-tip="Os ${fit} primeiros: ${tip}" role="img" aria-label="Os ${fit} primeiros de ${d.t.length} na ordem de troca">${d.t.map((a,i)=>`<i class="${i<fit?'in':''}"></i>`).join('')}</span><span class="vd-orcm"><span class="mut">${fit} primeiros</span><b>${MI(buy)}</b></span><span class="vd-orcm"><span class="mut">Economia estimada</span><b>${MONEY(cum)} · ${pc}%</b></span></div>`;};
const fitOf=rows=>{let c=0,k=0;for(const a of rows){c+=ORC.price[a[2]]||0;if(c>ORC.v)break;k++;}return k;};
/* the assets past the point by the decision they call for; the bar is the money above, one scale for both sections */
const strip=s=>`<span class="qp-mo"><span class="qp-m">${[...s].map(c=>`<i class="${c==='1'?'on':''}"></i>`).join('')}</span><span class="mut">${[...s].filter(c=>c==='1').length} de 12 meses</span></span>`;
const pct=(m,a)=>Math.round(a[4]/(m.nov?T[a[2]].man[T[a[2]].renew-1]:T[a[2]].min)*100);
const rowH=(m,a,ph,mx)=>{const rep=a[6]==='r'?a[7]:null,w=a[5]/mx*100,rw=rep?Math.min(rep[1],a[5])/mx*100:0;
  const bar=`<span class="qp-b">${rep?`<i class="qv-rep" style="left:0;width:${rw.toFixed(2)}%"></i>`:''}<i class="qp-up hi" style="left:${rw.toFixed(2)}%;width:${(w-rw).toFixed(2)}%"></i></span>`;
  const det=rep?`<span class="qv-d"><span>${rep[0]}</span> · <b>${MONEY(rep[1])}</b></span>`:`<span class="qv-d">${strip(a[7])}</span>`;
  return `<div class="qp-r qd-r ${ph?'cu-m':''}" role="link" title="Abrir a Ficha do ${a[0]}"><span class="qp-l"><b>${a[0]}</b>${m.one?'':`<span class="mut">${a[1]}</span>`}</span><span class="qd-t mut">${m.fixed?YRS(a[3]):`${a[2]} · ${YRS(a[3])}`}</span>${bar}<span class="qp-v"><b>${MONEY(a[5])} a mais</b> · +${BRL2(a[4])} por km (${pct(m,a)}% acima)</span>${det}</div>`;};
const restH=(n,k,ph)=>n>0?`<div class="qp-r qd-r qv-rest ${ph?'cu-m':''}" role="button"><span class="qp-l">${n===1?'Outro ativo':`Outros ${n} ativos`}${I('caret-down','s12')}</span><span class="qd-t"></span><span class="qp-b"></span><span class="qp-v">${MONEY(k)}</span><span class="qv-d"></span></div>`:'';
const listCard=(m,ph)=>{const t=m.nov?'Manutenção a mais depois da idade de renovação':'Custo a mais depois da idade de menor custo';
  const secs=['t','r'].map(k=>{const rows=m.as.filter(a=>a[6]===k).sort((p,q)=>q[5]-p[5]),cnt=m.tot?m.tot[k][0]:rows.length,sum=m.tot?m.tot[k][1]:rows.reduce((s,a)=>s+a[5],0);
    return {k,rows:rows.slice(0,ph?4:m.show?m.show[k]||8:8),cnt,sum};}).filter(s=>s.cnt);
  const mx=Math.max(...secs.flatMap(s=>s.rows.map(a=>a[5])));
  const lg=`<div class="lgd"><span><i class="qp-k1"></i>${m.nov?'Manutenção a mais que na idade de renovação':'Custo a mais que no menor custo do tipo'}</span><span><i class="qv-kr"></i>Parte do reparo grande</span><span><i class="qp-km"></i>Mês acima do mínimo do tipo</span></div>`;
  const body=lg+`<div class="qp ${ph?'cu-m':''}">${secs.map(s=>{const shown=s.rows.reduce((x,a)=>x+a[5],0);
    return `<div class="qp-g"><div class="qp-gh qd-${s.k}"><b>${(m.nov?SECV:SEC)[s.k][0]}</b><span class="mut">${(m.nov?SECV:SEC)[s.k][1]} · ${s.cnt} ${s.cnt===1?'ativo':'ativos'} · ${MONEY(s.sum)}</span></div>${s.rows.map(a=>rowH(m,a,ph,mx)).join('')}${restH(s.cnt-s.rows.length,s.sum-shown,ph)}</div>`;}).join('')}</div>`;
  const hint=ph?'':`<span class="mut cu-hint">${I('cursor-click','s14')}Clique num ativo para abrir a Ficha dele</span>`;
  return ph?`<div class="isl p phc"><b class="ph3">${t}</b>${body}</div>`:card(t,body,{right:hint});};
const strip2=(m,ph,open)=>{const t='Ativos para trocar ou rever';
  return `<div class="isl p cu-osc ${ph?'phc':''}"><div class="cu-osh ${open?'open':''} ${ph?'ph':''}" role="button" aria-expanded="${open?'true':'false'}" tabindex="0"><span class="cu-ost"><b class="${ph?'ph3':''}">${t}</b><span class="mut">${m.n} ativos · ${MONEY(m.k)} a mais</span></span><span class="cu-osa"><span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span><span class="cu-osd">${open?'Fechar a lista':`Ver os ${m.n} ativos`}${I('caret-down','s14')}</span></span></div>${open?table(m):''}</div>`;};
const table=m=>{const rows=[...m.as].sort((p,q)=>q[5]-p[5]);
  return `<table class="tbl fltbl pdtbl cu-qt"><thead><tr><th>Ativo</th><th>Tipo</th>${m.one?'':'<th>Transportadora</th>'}<th class="num">Idade</th><th>Sugestão</th><th class="num">Acima do mínimo por km</th><th>Tendência</th><th class="num">A mais</th></tr></thead><tbody>${rows.map(a=>`<tr role="link"><td><b>${a[0]}</b></td><td class="mut">${a[2]}</td>${m.one?'':`<td class="mut">${a[1]}</td>`}<td class="num">${YRS(a[3])}</td><td>${a[6]==='t'?'Trocar':'Rever antes de trocar'}</td><td class="num"><b>+${BRL2(a[4])}</b></td><td>${window.CUTR.t4(a[0])}</td><td class="num">${MONEY(a[5])}</td></tr>`).join('')}</tbody></table>${m.n>rows.length?`<span class="lk sm cu-qmore" role="button">Mostrar os outros ${m.n-rows.length} ativos${I('caret-down','s12')}</span>`:''}`;};
const covNote=m=>m.cov?`<div class="cu-covn">${I('handshake','s14')}<span>Logística Sul e Cargas MS ficam de fora da curva e da lista: o custo delas não vem para o Truck</span><span class="lk sm">Mudar em Metas e alertas${I('caret-right','s12')}</span></div>`:'';
const REL=[['idade','Ativos · Idade e renovação','29 ativos passaram da idade de renovação','a política de renovação de cada tipo','age'],['onde','Custo · Ativos acima do grupo','41 ativos custam 20% ou mais que o próprio grupo','os que custam mais que o grupo','dotplot'],['garantia','Custo · Custo evitável','R$ 266 mil do não planejado de dezembro era evitável','o que dava para evitar nesses ativos','bars']];
const head=ph=>ph?`<div class="flb">${I('caret-left','s16')}<span>Custo</span></div><h1 class="flh1 ph">Ponto de troca</h1>`:`<div class="flhd"><div class="qcr pathcr"><span class="cb">Custo</span></div><h1 class="flh1">Ponto de troca</h1></div>`;
/* the decision first: how many to replace, which ones, and what replacing them solves; the curve that defines the point is on demand */
const CAV=[['RDN5G12','Rodo Norte'],['TLS3H45','TransLeste'],['TRC7J28','TransCerrado'],['VFL2K81','Via Florestal'],['EXP4L63','Expresso Pantanal'],['RDN9M07','Rodo Norte'],['TLS1N52','TransLeste'],['TRC6P34','TransCerrado'],['VFL8Q19','Via Florestal'],['EXP2R76','Expresso Pantanal']];
const SV_HIDDEN=[16,14,13,12,11,10,9,8,7,5].map((v,i)=>[CAV[i][0],CAV[i][1],'Cavalo',i%2?10:11,0,v,'t','000111111111']);
/* the ones kept: the oldest still near the type's least cost, as reassurance */
const KEEP=[['TRC8A55','TransCerrado','Cavalo',11,2,5],['TRB4C08','Trans Ribas','Carreta',11,3,4],['RDN2F19','Rodo Norte','Cavalo',11,1,3],['SUZ1D90','Frota própria','Cavalo',10,1,2],['VFL6B37','Via Florestal','Cavalo',10,0,0]];
const DEC={t:{k:'t',n:'Trocar',ic:'arrows-clockwise',tone:'dg',d:'acima do mínimo quase todo mês',dv:'acima da manutenção da idade de renovação quase todo mês'},
  r:{k:'r',n:'Rever antes de trocar',ic:'wrench',tone:'wn',d:'um reparo grande pesa',dv:'um reparo grande pesa'},
  m:{k:'m',n:'Manter',ic:'check-circle',tone:'ok',d:'perto do menor custo do tipo',dv:'dentro da idade de renovação'}};
const D2=m=>{const all=m.nov?[...m.as,...SV_HIDDEN]:m.as,t=all.filter(a=>a[6]==='t').sort((p,q)=>q[5]-p[5]),r=all.filter(a=>a[6]==='r').sort((p,q)=>q[5]-p[5]);
  const tn=m.tot?m.tot.t[0]:t.length,tk=m.tot?m.tot.t[1]:t.reduce((s,a)=>s+a[5],0),rn=m.tot?m.tot.r[0]:r.length,rk=m.tot?m.tot.r[1]:r.reduce((s,a)=>s+a[5],0);
  return {t,r,tn,tk,rn,rk,mn:Number(m.of||668)-m.n};};
const since=s=>{let n=0;for(let i=s.length-1;i>=0&&s[i]==='1';i--)n++;return n;};
const why=(m,a)=>a[6]==='r'?`${a[7][0].charAt(0).toLowerCase()+a[7][0].slice(1)} · ${MONEY(a[7][1])}`:`acima do ${m.nov?'nível da idade de renovação':'mínimo'} em ${[...a[7]].filter(c=>c==='1').length} dos últimos 12 meses`;
const TBY=m=>m.nov?[['Cavalo',16,377],['Rodotrem',4,197],['Bitrem',0,0],['Carreta',0,0]]:m.byT||[['Cavalo',6,216],['Rodotrem',5,209],['Bitrem',3,94],['Carreta',1,41]];
const hero2=(m,ph,d)=>{const n=m.one?'Ativos da frota própria para trocar':m.fixed?'Rodotrens para trocar':'Ativos para trocar';
  const j=d.tn?['w',`<span><b>${MONEY(d.tk)}</b> ${m.nov?'de manutenção a mais que na idade de renovação':'a mais que no menor custo'}, de 1º de janeiro a 17 de dezembro</span>`]:['m','<span>Nenhum ativo passou da idade de menor custo do tipo</span>'];
  const big=mcard({n,v:String(d.tn),u:'de '+(m.of||'668'),j,def:m.def,alt:[]},1);
  const by={...m,by:TBY(m).filter(b=>!m.one||b[1])};
  const right=d.tn?`<span class="mcn">${m.byCarrier?'Por transportadora':'Por tipo de ativo'}</span>${partsV(by)}`:`<span class="mcn">Chegam à idade de menor custo em 2027</span>${nextV(m)}`;
  return `<div class="isl p cu-hero cu-qh ${ph?'ph cu-catp':''}"><div class="cu-hl">${big}${m.par&&!m.nov&&d.tn?`<p class="cu-par mut">${m.par}</p>`:''}</div><div class="cu-hr">${right}</div></div>`;};
const tile=(m,k,v,s,on,ph)=>{const x=DEC[k];return `<div class="vd-tile ${on?'on':''} ${ph?'cu-m':''}" role="button" aria-pressed="${on?'true':'false'}"><span class="vd-ic ${x.tone}">${I(x.ic,ph?'s16':'s18')}</span><span class="vd-tn">${x.n}</span><span class="vd-tv"><b>${v}</b>${s?`<span>${s}</span>`:''}</span><span class="vd-td mut">${m.nov?x.dv:x.d}</span></div>`;};
const ctx=(m,a)=>`${a[2]} · ${YRS(a[3])}${m.one?'':` · ${a[1]}`}`;
const tilesCard=(m,ph,sel,d)=>{const keys=d.tn||d.rn?['t','r','m']:['m'],cur=keys.includes(sel)?sel:keys[0];
  const tv={t:[d.tn,MONEY(d.tk)],r:[d.rn,MONEY(d.rk)],m:[d.mn,'']};
  const rows=cur==='m'?KEEP.filter(a=>!m.fixed||a[2]===m.fixed).slice(0,5).map(a=>`<div class="vd-r r2 ${ph?'cu-m':''}" role="link"><span class="vd-p"><b>${a[0]}</b><span class="mut">${ctx(m,a)}</span></span><span class="vd-w mut">${a[4]?`${a[4]}% acima do menor custo`:'no menor custo'}${window.CUTR.t4(a[0],1)}</span><span class="vd-m">${a[5]?MONEY(a[5]):'R$ 0'}</span></div>`)
    :(cur==='t'?d.t:d.r).slice(0,cur==='t'&&m.all?d.t.length:5).map((a,i)=>`${cur==='t'&&m.all&&hasOrc(m)&&i===fitOf(d.t)?`<div class="vd-cut"><span>Depois do orçamento de ${ORC.y}</span></div>`:''}<div class="vd-r r2 ${ph?'cu-m':''}" role="link"><span class="vd-p"><b>${a[0]}</b><span class="mut">${ctx(m,a)}</span></span><span class="vd-w mut">${why(m,a)}${window.CUTR.t4(a[0])}</span><span class="vd-m">${MONEY(a[5])}</span></div>`);
  const split=splitOf(m,cur,d),foot=m.par&&!m.nov&&d.tn?`<p class="cu-par mut vd-foot">${m.par}</p>`:'';
  const cnt=cur==='t'?d.tn:cur==='r'?d.rn:d.mn,more=cur==='m'?`Ver os ${cnt} ativos em Ativos`:cnt===1?'Ver o ativo na lista':cur==='t'&&m.all?'Mostrar só os 5 primeiros':`Ver os ${cnt} ativos`;
  return `<div class="isl p vd-card ${ph?'phc':''}"><div class="vd-tiles ${ph?'cu-m':''}">${keys.map(k=>tile(m,k,tv[k][0],tv[k][1],k===cur,ph)).join('')}</div>${cur==='t'&&hasOrc(m)&&d.t.length>=3?orcBand(d):cur==='t'&&m.noorc?`<div class="vd-orc vd-orcn">${I('info','s16')}<span class="iv"><b>Veja a ordem de troca contra o orçamento de renovação</b><span class="mut">Cadastre o orçamento de renovação do ano</span></span><span class="lk sm" role="link">Cadastrar em Metas e alertas${I('caret-right','s12')}</span></div>`:split?`<p class="vd-split mut">${split}</p>`:''}<div class="vd-rows"><div class="vd-cap mut">Custo a mais</div>${rows.join('')}</div><span class="lk sm vd-more" role="button">${more}${I('caret-right','s12')}</span>${foot}</div>`;};
/* the selected tile split by type (by carrier when the page is filtered to one type); shown only when the parts sum the tile */
const splitOf=(m,cur,d)=>{const by=m.byCarrier?1:2,sum=a=>a.reduce((x,y)=>x+y[1],0),line=a=>a.filter(b=>b[1]).map(b=>`${b[0]} ${b[1]}`).join(' · ');
  const grp=rows=>{const o={};rows.forEach(a=>{o[a[by]]=(o[a[by]]||0)+1;});return Object.entries(o).sort((x,y)=>y[1]-x[1]);};
  if(cur==='t'){const t=TBY(m).map(b=>[b[0],b[1]]);return sum(t)===d.tn?line(t):'';}
  if(cur==='r'){const r=grp(d.r);return sum(r)===d.rn?line(r):'';}
  if(m.one||m.byCarrier||m.fixed)return '';
  const t=TBY(m),r=grp(d.r),mm=Object.keys(T).map(k=>[k,T[k].n-((t.find(b=>b[0]===k)||[0,0])[1])-((r.find(b=>b[0]===k)||[0,0])[1])]).sort((x,y)=>y[1]-x[1]);
  return sum(mm)===d.mn?line(mm):'';};
/* what replacing solves: the money above the minimum avoided, adding one asset at a time from the most expensive;
   assumes a replaced asset goes back to the type's least cost per km */
const cumCard=(m,ph,d)=>{const rows=d.t;if(rows.length<3)return '';
  const W=ph?340:1120,Hh=ph?220:260,pl=ph?56:76,pr=ph?8:16,pt=34,pb=ph?26:40,tot=d.tk,step=tot>400?100:50,max=Math.ceil(tot/step)*step,tk=[];for(let v=0;v<=max;v+=step)tk.push(v);
  const n=rows.length,cw=(W-pl-pr)/n,bw=Math.min(cw*0.62,ph?14:44),y=v=>pt+(Hh-pt-pb)*(1-v/max);
  let acc=0,half=-1;const cum=rows.map((a,i)=>{acc+=a[5];if(half<0&&acc>=tot*0.5)half=i;return acc;});const orc=hasOrc(m),fit=orc?fitOf(rows):0;if(orc)half=fit-1;
  let g=tk.map(v=>`<line class="gr${v===0?' b0':''}" x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}"/><text class="ax tk" x="0" y="${y(v)+4}">${v?MONEY(v):'R$ 0'}</text>`).join('');
  rows.forEach((a,i)=>{const cx=pl+cw*i+cw/2,top=y(cum[i]),prev=y(i?cum[i-1]:0);
    g+=`<g class="vd-cb ${i<=half?"on":""} ${orc&&i>half?"out":""}" role="link" data-tip="${i+1}º ${a[0]} · ${a[2]} · ${MONEY(a[5])} a mais · ${MONEY(cum[i])} somando os ${i+1} primeiros${orc&&i===half?' até o orçamento':''}"><rect class="vd-cb0" x="${(cx-bw/2).toFixed(1)}" y="${prev.toFixed(1)}" width="${bw.toFixed(1)}" height="${(y(0)-prev).toFixed(1)}" rx="2"/><rect class="vd-cb1" x="${(cx-bw/2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${(prev-top).toFixed(1)}" rx="2"/></g>`;
    if(!ph&&(n<=16||i%2===0))g+=`<text class="ax tk" x="${cx}" y="${Hh-pb+16}" text-anchor="middle">${a[0]}</text>`;else if(i%2===0||i===n-1)g+=`<text class="ax tk" x="${cx}" y="${Hh-8}" text-anchor="middle">${i+1}</text>`;});
  const kx=pl+cw*(half+1),pc=Math.round(cum[half]/tot*100);
  g+=orc?`<line class="goal" x1="${kx}" x2="${kx}" y1="${pt-24}" y2="${Hh-pb}"/><text class="cu-cvl" style="fill:hsl(var(--muted-foreground));font-weight:400" x="${kx+8}" y="${pt-14}">${ph?`Orçamento ${ORC.y}`:`Orçamento ${ORC.y} · R$ ${String(ORC.v/1000).replace('.',',')} mi`}</text>${ph?'':`<text class="cu-cvl" x="${kx+8}" y="${pt+4}">Até o orçamento: ${pc}% da economia</text>`}`:`<line class="goal" x1="${kx}" x2="${kx}" y1="${pt-24}" y2="${Hh-pb}"/><text class="cu-cvl" x="${kx+8}" y="${pt-12}">${ph?`Os ${half+1} primeiros: ${MONEY(cum[half])} (${pc}%)`:`Os ${half+1} primeiros somam ${MONEY(cum[half])} (${pc}%)`}</text>`;
  if(!ph)g+=`<text class="ax" x="${pl}" y="${Hh-4}">Ativos na ordem de troca</text>`;
  const svg=`<svg class="chart vd-cum" viewBox="0 0 ${W} ${Hh}">${g}</svg>${ph?'<div class="flaxl"><span>ativos trocados</span></div>':''}`;
  const lg=`<div class="lgd"><span><i class="vd-k1"></i>Economia do ativo</span><span><i class="vd-k0"></i>Economia dos anteriores</span></div>`;
  const t='Economia estimada com a troca';
  return ph?`<div class="isl p phc"><b class="ph3">${t}</b>${lg}${svg}</div>`:card(t,lg+svg,{right:`<span class="mut cu-hint">${I('cursor-click','s14')}Clique numa barra para ver o ativo</span>`});};
/* the curve, on demand: no dots, the type chip, the least cost and the policy */
const curveLink=(m,ph,open)=>{if(!open)return `<div class="isl p vd-cl ${ph?'phc':''}" role="button" aria-expanded="false">${I('chart-line-up','s16')}<span class="lk sm">Ver o custo por km ao longo da vida${I('caret-down','s12')}</span></div>`;
  const tp=m.fixed||m.pick,t=m.nov?'Manutenção por km ao longo da vida':'Custo por km ao longo da vida',close=`<span class="lk sm vd-cx" role="button">Fechar a curva${I('caret-up','s12')}</span>`;
  if(tp==='Dolly')return `<div class="isl p cu-garline cu-cvfew">${I('info','s16')}<span><b>Dolly não tem curva:</b> são 14 ativos, e a curva pede 30 ou mais do tipo, em 5 idades ou mais</span>${pick(m)}${close}</div>`;
  const lg=`<div class="lgd"><span><i class="cu-lk"></i>${m.nov?'Manutenção por km do tipo':'Custo total por km do tipo'}</span>${m.nov?'':'<span><i class="cu-lk m"></i>Manutenção por km</span><span><i class="cu-lk m d"></i>Depreciação por km</span>'}</div>`;
  const body=lg+curve(tp,{...m,nodots:1},ph)+(m.note?`<p class="cu-unf mut">${m.note}</p>`:'');
  return ph?`<div class="isl p phc"><span class="flphh"><b class="ph3">${t}</b>${pick(m)}</span>${body}${close}</div>`:card(t,body,{right:pick(m)+close});};
const strip3=(m,ph,open)=>m.n?strip2(m,ph,open):'';
const body2=(m,st,ph)=>{const d=D2(m),sel=st==='rever'?'r':st==='manter'?'m':'t',open=st==='curva'||st==='pouco'||st==='menu'||st==='cavalo';
  return `${d.tn||d.rn?'':hero2(m,ph,d)}${noValue(m)}${covNote(m)}${tilesCard(m,ph,sel,d)}${cumCard(m,ph,d)}${curveLink(m,ph,open)}${strip3(m,ph,st==='tabela')}`;};
const K='vd';
const body=(m,st,ph)=>`${hero(m,ph)}${noValue(m)}${curveCard(m,ph)}${covNote(m)}${m.n?listCard(m,ph)+strip2(m,ph,st==='tabela'):''}`;
const web=st=>{const C=window.CUST,m=MOD(st),bare=['perm','permenv','vazio'].includes(st),top=bare?head(0):`${m.fb}${head(0)}`;
  if(st==='loading')return ws(`${top}<div class="isl p">${sk('35%',14)}<div style="height:12px"></div>${sk(200,44,8)}<div style="height:10px"></div>${sk('30%',14)}</div><div class="isl p">${sk(260,18)}<div style="height:16px"></div>${sk('100%',260,12)}</div><div class="isl p">${sk(240,18)}<div style="height:16px"></div>${sk('100%',200,12)}</div>`);
  if(st==='vazio')return ws(top+C.setup(0,K));
  if(bare)return ws(top+C.perm(0,st==='permenv',K));
  if(st==='erro')return C.withBanner(web('ok'));
  if(st==='errosem')return ws(top+C.fail(0,K));
  return ws(`${top}${st==='v1'?body(m,'ok',0):body2(m,st,0)}${relW(REL)}`);};
const phone=st=>{const C=window.CUST,m=MOD(st),bare=['perm','permenv','vazio'].includes(st),top=bare?head(1):`${head(1)}<div class="flfcs"><span class="flfc"><span>1º de janeiro a 17 de dezembro</span></span>${m.one?'<span class="flfc"><span>Própria</span></span>':''}${m.fixed?`<span class="flfc"><span>${m.fixed}</span></span>`:''}</div>`;
  if(st==='loading')return `<div class="ph">${top}${sk('100%',160,16)}${sk('100%',280,16)}${sk('100%',220,16)}</div>`;
  if(st==='vazio')return `<div class="ph">${top}${C.setup(1,K)}</div>`;
  if(bare)return `<div class="ph">${top}${C.perm(1,st==='permenv',K)}</div>`;
  if(st==='erro')return C.withBanner(phone('ok'),1);
  if(st==='errosem')return `<div class="ph">${top}${C.fail(1,K)}</div>`;
  return `<div class="ph">${top}${st==='v1'?body(m,'ok',1):body2(m,st,1)}</div>`;};
FX.bind({cuvd:(st,dev)=>mk('custo','resumo')+(dev==='phone'?phone(st):web(st))});
})();
/* Custo · page 5, Preço acima da referência: what was paid above the reference for the same part or service, split by the
   manager's three actions. Reference: the median the company paid in the last 12 months; a purchase counts when it is more
   than 5% above it, by the difference to the median. Parts sum the whole in every scenario */
(()=>{
const H=window.HUBX,{I,sk,mk,ws,fbar}=H,{relW}=window.HUBFL;
const MIL=v=>'R$ '+(Math.round(v*10)/10).toFixed(1).replace('.',',').replace(',0','')+' mil';
const COV=f=>f.replace(/<span class="cov"[^>]*>([\s\S]*?)baseado em 7 de 9 transportadoras<\/span>/,'<span class="cov" title="Logística Sul e Cargas MS não concedem o custo por ativo">$1Sem o custo de 2 transportadoras</span>');
const FBX=x=>COV(fbar([['1º de janeiro a 17 de dezembro',1],['Todas as unidades'],x||['Todos os fornecedores e oficinas']],{scope:'tudo'}));
const DEF='Referência: a mediana paga pela mesma peça ou serviço nos últimos 12 meses';
/* tiles: k, name, icon, what it means; rows [item, supplier, reason, R$ mil] */
const TL={out:{n:'Comprar de outro',ic:'arrows-left-right',d:'outro fornecedor vende mais barato',u:'peças'},neg:{n:'Negociar com o fornecedor',ic:'handshake',d:'o fornecedor de sempre subiu o preço',u:'peças'},cont:{n:'Contestar a oficina',ic:'scales',d:'horas acima do tempo padrão',dv:'valor acima da mediana por serviço',u:'oficinas'}};
const LONA={t:'Preço pago por fornecedor',pick:'Lona de freio Fras-le 4707',min:280,max:440,ref:325,band:341,fmt:v=>'R$ '+v,refL:'Referência R$ 325',
  rows:[['Rodopeças',318,'148 un.'],['Freios Sul',322,'96 un.'],['Distribuidora Campo Grande',329,'60 un.'],['Distribuidora Pantanal',412,'312 un.']]};
const PNEU={t:'Preço pago por mês',pick:'Pneu 295/80 R22,5 Bridgestone',min:2100,max:2500,ref:2250,band:2362,fmt:v=>'R$ '+v.toLocaleString('pt-BR'),refL:'Referência R$ 2.250',
  rows:[['Julho',2240,'Rodapneus'],['Agosto',2250,'Rodapneus'],['Setembro',2260,'Rodapneus'],['Outubro',2380,'Rodapneus'],['Novembro',2395,'Rodapneus'],['Dezembro',2410,'Rodapneus']]};
const EMBH={t:'Horas cobradas por oficina',pick:'Troca de embreagem',min:5,max:8,ref:6,band:6.3,fmt:v=>String(v).replace('.',',')+' h',refL:'Tempo padrão 6 h',
  rows:[['Oficina Bandeirantes',7.1,'14 OS'],['Diesel Center',6.7,'9 OS'],['Vale das Carretas',6.5,'6 OS'],['Mecânica Rio Pardo',6.0,'5 OS']]};
const EMBR={t:'Valor cobrado por oficina',pick:'Troca de embreagem',min:2400,max:3400,ref:2750,band:2888,fmt:v=>'R$ '+v.toLocaleString('pt-BR'),refL:'Referência R$ 2.750',
  rows:[['Oficina Bandeirantes',3250,'14 OS'],['Diesel Center',2980,'9 OS'],['Vale das Carretas',2900,'6 OS'],['Mecânica Rio Pardo',2680,'5 OS']]};
const BASE={tot:412,pe:248,sv:164,fb:FBX(),
  tiles:{out:{v:117,n:28,rows:[['Lona de freio Fras-le 4707','Distribuidora Pantanal','R$ 87 acima por unidade · 312 compradas',27.1],['Filtro de ar Mann C27','Rodopeças','R$ 46 acima por unidade · 400 compradas',18.4],['Tambor de freio Master 3600','Sul Diesel','R$ 182 acima por unidade · 80 compradas',14.6],['Cuíca de freio 30/30','Distribuidora Pantanal','R$ 64 acima por unidade · 175 compradas',11.2],['Óleo de motor 15W40','Lubrimax','R$ 2,10 acima por litro · 4.520 litros',9.5]]},
    neg:{v:131,n:36,rows:[['Pneu 295/80 R22,5 Bridgestone','Rodapneus','R$ 140 acima por unidade · 210 compradas',29.4],['Embreagem Sachs 430','Sul Diesel','R$ 610 acima por unidade · 38 compradas',23.2],['Bateria 150 Ah Moura','Rodopeças','R$ 118 acima por unidade · 160 compradas',18.9],['Kit de reparo do compressor','Distribuidora Pantanal','R$ 95 acima por unidade · 140 compradas',13.3],['Amortecedor dianteiro Monroe','Sul Diesel','R$ 74 acima por unidade · 150 compradas',11.1]]},
    cont:{v:164,n:9,rows:[['Oficina Bandeirantes','41 OS','18% acima do tempo · 41 OS',58.4,'R$ 1.420 acima da mediana por OS · 41 OS'],['Diesel Center','33 OS','12% acima do tempo · 33 OS',37.2,'R$ 1.130 acima da mediana por OS · 33 OS'],['Vale das Carretas','27 OS','9% acima do tempo · 27 OS',26.5,'R$ 980 acima da mediana por OS · 27 OS'],['Retífica Três Lagoas','6 OS','R$ 1.900 acima da mediana · 6 OS',11.4,'R$ 1.900 acima da mediana por OS · 6 OS'],['Auto Elétrica MS','19 OS','14% acima do tempo · 19 OS',9.8,'R$ 520 acima da mediana por OS · 19 OS']]}},
  rank:[['Distribuidora Pantanal',71,'p'],['Oficina Bandeirantes',58.4,'s'],['Sul Diesel',58,'p'],['Rodopeças',47,'p'],['Rodapneus',38,'p'],['Diesel Center',37.2,'s'],['Vale das Carretas',26.5,'s'],['Outros 11 fornecedores e oficinas',75.9,'o']],
  strip:'64 peças e 9 oficinas'};
const SC={
  nenhum:{tot:0,pe:0,sv:0,none:1,item:{...LONA,rows:[['Rodopeças',318,'148 un.'],['Freios Sul',322,'96 un.'],['Distribuidora Campo Grande',329,'60 un.'],['Distribuidora Pantanal',331,'312 un.']]}},
  sopecas:{tot:248,pe:248,sv:0,keys:['out','neg'],rank:[['Distribuidora Pantanal',71,'p'],['Sul Diesel',58,'p'],['Rodopeças',47,'p'],['Rodapneus',38,'p'],['Lubrimax',14,'p'],['Outros 4 fornecedores',20,'p']],strip:'64 peças'},
  soserv:{tot:164,pe:0,sv:164,keys:['cont'],sel:'cont',rank:[['Oficina Bandeirantes',58.4,'s'],['Diesel Center',37.2,'s'],['Vale das Carretas',26.5,'s'],['Retífica Três Lagoas',11.4,'s'],['Auto Elétrica MS',9.8,'s'],['Outras 4 oficinas',20.7,'s']],strip:'9 oficinas'},
  semtempo:{sel:'cont',nostd:1},
  propria:{tot:96,pe:61,sv:35,one:1,fb:fbar([['1º de janeiro a 17 de dezembro',1],['Todas as unidades'],['Todos os fornecedores e oficinas']],{scope:'propria'}),
    tiles:{out:{v:27,n:14,rows:[['Lona de freio Fras-le 4707','Distribuidora Pantanal','R$ 87 acima por unidade · 96 compradas',8.4],['Filtro de ar Mann C27','Rodopeças','R$ 46 acima por unidade · 110 compradas',5.1],['Tambor de freio Master 3600','Sul Diesel','R$ 182 acima por unidade · 20 compradas',3.6],['Cuíca de freio 30/30','Distribuidora Pantanal','R$ 64 acima por unidade · 45 compradas',2.9],['Óleo de motor 15W40','Lubrimax','R$ 2,10 acima por litro · 1.200 litros',2.5]]},
      neg:{v:34,n:19,rows:[['Embreagem Sachs 430','Sul Diesel','R$ 610 acima por unidade · 12 compradas',7.3],['Pneu 295/80 R22,5 Bridgestone','Rodapneus','R$ 140 acima por unidade · 48 compradas',6.7],['Bateria 150 Ah Moura','Rodopeças','R$ 118 acima por unidade · 40 compradas',4.7],['Amortecedor dianteiro Monroe','Sul Diesel','R$ 74 acima por unidade · 44 compradas',3.3],['Kit de reparo do compressor','Distribuidora Pantanal','R$ 95 acima por unidade · 30 compradas',2.9]]},
      cont:{v:35,n:5,rows:[['Oficina Bandeirantes','10 OS','18% acima do tempo · 10 OS',14.2],['Diesel Center','9 OS','12% acima do tempo · 9 OS',9.8],['Vale das Carretas','7 OS','9% acima do tempo · 7 OS',6.1],['Auto Elétrica MS','6 OS','14% acima do tempo · 6 OS',2.9],['Retífica Três Lagoas','1 OS','R$ 2.000 acima da mediana · 1 OS',2.0]]}},
    rank:[['Sul Diesel',16,'p'],['Distribuidora Pantanal',14.9,'p'],['Oficina Bandeirantes',14.2,'s'],['Rodopeças',12.1,'p'],['Diesel Center',9.8,'s'],['Rodapneus',8.9,'p'],['Outros 7 fornecedores e oficinas',20.1,'o']],strip:'33 peças e 5 oficinas',
    item:{...LONA,rows:[['Rodopeças',318,'52 un.'],['Freios Sul',322,'30 un.'],['Distribuidora Campo Grande',329,'18 un.'],['Distribuidora Pantanal',412,'96 un.']]}},
  filtro:{tot:71,pe:71,sv:0,who:'Distribuidora Pantanal',keys:['out','neg'],fb:FBX(['Distribuidora Pantanal',1]),
    tiles:{out:{v:45,n:5,rows:[['Lona de freio Fras-le 4707','','R$ 87 acima por unidade · 312 compradas',27.1],['Cuíca de freio 30/30','','R$ 64 acima por unidade · 175 compradas',11.2],['Mangueira de ar 1/2','','R$ 21 acima por unidade · 120 compradas',2.5],['Lâmpada H7 24V','','R$ 9 acima por unidade · 260 compradas',2.3],['Válvula relé','','R$ 38 acima por unidade · 50 compradas',1.9]]},
      neg:{v:26,n:5,rows:[['Kit de reparo do compressor','','R$ 95 acima por unidade · 140 compradas',13.3],['Lona de freio Fras-le 4515','','R$ 31 acima por unidade · 180 compradas',5.6],['Graxa de rolamento','','R$ 4,40 acima por kg · 650 kg',2.9],['Junta do cabeçote','','R$ 112 acima por unidade · 20 compradas',2.2],['Retentor de roda','','R$ 16 acima por unidade · 125 compradas',2.0]]}},
    rankT:'Pago acima da referência por peça',rank:[['Lona de freio Fras-le 4707',27.1,'p'],['Kit de reparo do compressor',13.3,'p'],['Cuíca de freio 30/30',11.2,'p'],['Lona de freio Fras-le 4515',5.6,'p'],['Graxa de rolamento',2.9,'p'],['Outras 5 peças',10.9,'p']],strip:'10 peças'}};
const MOD=st=>({...BASE,...(SC[st]||{})});
const head=()=>`<div class="flhd"><div class="qcr pathcr"><span class="cb">Custo</span></div><h1 class="flh1">Preço acima da referência</h1></div>`;
const lead=m=>`<p class="pr-lead"><b>${MIL(m.tot)}</b> pagos acima da referência<span class="cu-how" tabindex="0" aria-label="Como contamos">${I('info','s14')}<span class="cu-howp" role="tooltip">${DEF}</span></span></p>`;
const row=(m,k,a)=>{const why=k==='cont'&&m.nostd&&a[4]?a[4]:a[2];return `<div class="vd-r r2" role="link"><span class="vd-p"><b>${a[0]}</b>${a[1]&&k!=='cont'?`<span class="mut">${a[1]}</span>`:''}</span><span class="vd-w mut">${why}${window.CUTR.t5(a[0])}</span><span class="vd-m">${MIL(a[3])}</span></div>`;};
const tile=(m,k,on)=>{const x=TL[k],t=m.tiles[k];return `<div class="vd-tile ${on?'on':''}" role="button" aria-pressed="${on}"><span class="vd-ic tp">${I(x.ic,'s18')}</span><span class="vd-tn">${x.n}</span><span class="vd-tv"><b>${MIL(t.v)}</b><span>em ${t.n} ${x.u}</span></span><span class="vd-td mut">${k==='cont'&&m.nostd?x.dv:x.d}</span></div>`;};
const decide=(m,sel)=>{const keys=m.keys||['out','neg','cont'],cur=keys.includes(sel)?sel:keys[0],t=m.tiles[cur],more=cur==='cont'?`Ver as ${t.n} oficinas`:`Ver as ${t.n} peças`;
  const tiles=keys.length>1?`<div class="vd-tiles">${keys.map(k=>tile(m,k,k===cur)).join('')}</div>`:`<p class="vd-split mut">${TL[cur].n}: ${m.nostd?TL.cont.dv:TL[cur].d}</p>`;
  return `<div class="isl p vd-card">${lead(m)}${tiles}<div class="vd-rows"><div class="vd-cap mut">Pago acima</div>${t.rows.map(a=>row(m,cur,a)).join('')}</div><span class="lk sm vd-more" role="button">${more}${I('caret-right','s12')}</span></div>`;};
const none=()=>`<div class="isl p pr-none">${I('check-circle','s18')}<span><b>Nenhuma compra ou serviço acima da referência</b><span class="mut">${DEF}</span></span></div>`;
const noStd=m=>m.nostd?`<div class="isl p cu-garline">${I('info','s16')}<span class="iv"><b>Veja quantas horas cada oficina cobra acima do tempo padrão</b><span class="mut">Cadastre o tempo padrão de cada serviço</span></span><span class="lk sm" role="link">Cadastrar o tempo padrão${I('caret-right','s12')}</span></div>`:'';
/* ranked bars in R$, the category color on each bar: parts in the parts color, workshop service in the external service color */
const rankCard=m=>{const mx=Math.max(...m.rank.map(r=>r[1])),hasP=m.rank.some(r=>r[2]==='p'),hasS=m.rank.some(r=>r[2]==='s');
  const lg=hasP&&hasS?`<div class="lgd"><span><i class="pr-k cat-pecas"></i>Peças</span><span><i class="pr-k cat-ext"></i>Serviço de oficina</span><span><i class="pr-k pr-ko"></i>Outros</span></div>`:'';
  return H.card(m.rankT||'Pago acima da referência por fornecedor e oficina',`${lg}<div class="pr-rank chart">${m.rank.map(r=>`<div class="pr-rr" data-tip="${r[0]} · ${MIL(r[1])} acima da referência · ${Math.round(r[1]/m.tot*100)}% do total"><span class="pr-rn">${r[0]}</span><span class="pr-rb"><i class="${r[2]==='p'?'cat-pecas':r[2]==='s'?'cat-ext':'pr-ko'}" style="width:${(r[1]/mx*100).toFixed(1)}%"></i></span><b class="pr-rv">${MIL(r[1])}</b></div>`).join('')}</div><p class="pr-sum mut">Somam ${MIL(m.tot)}</p>`);};
/* one item: each supplier (or month, or workshop) as a dot on the price scale, the reference band behind */
const dotCard=o=>{const x=v=>((v-o.min)/(o.max-o.min)*100).toFixed(2);
  const pick=`<span class="flpka"><span class="fc flselc">${o.pick}${I('caret-down','s12')}</span></span>`;
  return H.card(o.t,`<div class="pr-dots chart"><div class="pr-band" style="left:${x(o.ref)}%;width:${(x(o.band)-x(o.ref))}%"></div><div class="pr-ref" style="left:${x(o.ref)}%"><span>${o.refL}</span></div>${o.rows.map(r=>{const hi=r[1]>o.band;return `<div class="pr-dr"><span class="pr-dn">${r[0]}<span class="mut">${r[2]}</span></span><span class="pr-dt"><i class="pr-dl" style="left:${x(o.min)}%;width:${x(r[1])}%"></i><i class="pr-dd ${hi?"up":""}" style="left:${x(r[1])}%" data-tip="${r[0]} · ${o.fmt(r[1])} · ${hi?Math.round((r[1]/o.ref-1)*100)+'% acima da referência':'dentro da faixa da referência'}"></i><b class="pr-dv ${hi?"up":""}" style="left:${x(r[1])}%">${o.fmt(r[1])}</b></span></div>`;}).join('')}</div><p class="pr-sum mut">Faixa da referência até 5% acima</p>`,{right:pick});};
const strip=(m,open)=>`<div class="isl p cu-osc"><div class="cu-osh ${open?'open':''}" role="button" aria-expanded="${open}" tabindex="0"><span class="cu-ost"><b>Compras e serviços acima da referência</b><span class="mut">${m.strip} · ${MIL(m.tot)} acima</span></span><span class="cu-osa"><span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span><span class="cu-osd">${open?'Fechar a lista':'Ver a lista'}${I('caret-down','s14')}</span></span></div>${open?table(m):''}</div>`;
const table=m=>{const keys=m.keys||['out','neg','cont'],rs=keys.flatMap(k=>m.tiles[k].rows.map(a=>[TL[k].n,a])).sort((x,y)=>y[1][3]-x[1][3]);return `<table class="tbl fltbl pdtbl cu-qt"><thead><tr><th>Peça ou oficina</th><th>Fornecedor ou OS</th><th>Ação</th><th>Acima da referência</th><th>Tendência</th><th class="num">Valor acima</th></tr></thead><tbody>${rs.map(([n,a])=>`<tr role="link"><td><b>${a[0]}</b></td><td class="mut">${a[1]||m.who||''}</td><td>${n}</td><td class="mut">${a[2]}</td><td>${window.CUTR.t5(a[0])}</td><td class="num">${MIL(a[3])}</td></tr>`).join('')}</tbody></table><span class="lk sm cu-qmore" role="button">Mostrar todas${I('caret-down','s12')}</span>`;};
const itemOf=(m,cur)=>m.item||(cur==='cont'?(m.nostd?EMBR:EMBH):cur==='neg'?PNEU:LONA);
const body=(m,st)=>{const sel=m.sel||(st==='negociar'?'neg':st==='contestar'?'cont':'out'),keys=m.keys||['out','neg','cont'],cur=keys.includes(sel)?sel:keys[0];
  if(m.none)return `${none()}${dotCard(m.item)}`;
  return `${noStd(m)}${decide(m,sel)}${rankCard(m)}${dotCard(itemOf(m,cur))}${strip(m,st==='tabela')}`;};
const REL=[['mudou','Custo · Variação do custo por km','Preço explica R$ 0,08 dos R$ 0,18 a mais por km','o preço dentro da alta do custo por km','fall'],['garantia','Custo · Custo evitável','R$ 266 mil do não planejado de dezembro era evitável','o retrabalho das mesmas oficinas','bars'],['espera','Custo · Custo da espera','R$ 268 mil parados esperando lona de freio','a peça cara que também falta','bars']];
const K='pr';
const web=st=>{const C=window.CUST,m=MOD(st),bare=['perm','permenv','vazio'].includes(st),top=bare?head():`${m.fb}${head()}`;
  if(st==='loading')return ws(`${top}<div class="isl p">${sk('55%',16)}<div style="height:14px"></div>${sk('100%',96,12)}<div style="height:14px"></div>${sk('100%',160,8)}</div><div class="isl p">${sk(300,18)}<div style="height:16px"></div>${sk('100%',240,12)}</div>`);
  if(st==='vazio')return ws(top+C.setup(0,K));
  if(bare)return ws(top+C.perm(0,st==='permenv',K));
  if(st==='erro')return C.withBanner(web('ok'));
  if(st==='errosem')return ws(top+C.fail(0,K));
  return ws(`${top}${body(m,st)}${relW(REL)}`);};
window.CUPR={MOD,TL,MIL,LONA};
FX.bind({cupr:(st,dev)=>mk('custo','resumo')+web(st)});
})();

/* Custo · page 6, Custo da espera: hours the assets stood waiting, split by the manager's three actions (restock the part,
   charge the outside workshop, speed up the approval) plus what waited for bay, mechanic or first work. Without the
   hourly downtime value of the asset type the page shows hours; with it, the same hours in R$. Parts sum the whole */
(()=>{
const H=window.HUBX,{I,sk,mk,ws,fbar}=H,{relW}=window.HUBFL;
const MIL=v=>'R$ '+v+' mil',HR=v=>v.toLocaleString('pt-BR')+' h';
const FB=(u,o)=>fbar([['1 a 17 de dezembro',1],u?[u,1]:['Todas as unidades'],['Todos os tipos']],{scope:'tudo',cov:false,...(o||{})});
const DEF='Horas paradas esperando, vezes o valor da hora parada de cada tipo de ativo';
const tg=k=>k==='up'?`<span class="cu-tg bad">${I('arrow-up','s12')}piorando</span>`:k==='dn'?`<span class="cu-tg good">${I('arrow-down','s12')}melhorando</span>`:`<span class="cu-tg">estável</span>`;
const TL={pec:{n:'Repor estoque',ic:'package',d:'a peça faltou no estoque',u:'peças',cap:'mínimo de estoque em Peças'},ofi:{n:'Cobrar a oficina de fora',ic:'garage',d:'o ativo esperou o serviço de fora',u:'oficinas'},apr:{n:'Acelerar a aprovação',ic:'seal-check',d:'o pedido de peça esperou aprovação',u:'pedidos'}};
/* rows: name, second line, where (count), hours, R$ mil, trend */
const BASE={h:8130,v:912,n:412,fb:FB(),
  t:{pec:{h:3460,v:388,n:23,more:'Ver as 23 peças',rows:[['Lona de freio Fras-le 4707','mínimo 40, hoje 6','em 31 ativos',2390,268,'up'],['Cuíca de freio 30/30','mínimo 12, hoje 0','em 9 ativos',410,46,'up'],['Filtro de ar Mann C27','mínimo 30, hoje 14','em 7 ativos',260,29,'st'],['Tambor de freio Master 3600','mínimo 8, hoje 2','em 4 ativos',190,21,'dn'],['Bateria 150 Ah Moura','mínimo 10, hoje 3','em 3 ativos',120,13,'st']]},
     ofi:{h:1890,v:214,n:5,more:'Ver as OS em Parceiros',rows:[['Retífica Três Lagoas','retífica de motor · 51 h por OS','em 14 OS',720,82,'up'],['Oficina Bandeirantes','mecânica · 44 h por OS','em 11 OS',480,54,'st'],['Auto Elétrica MS','elétrica · 34 h por OS','em 9 OS',310,35,'dn'],['Diesel Center','injeção diesel · 37 h por OS','em 6 OS',220,25,'st'],['Vale das Carretas','carroceria · 40 h por OS','em 4 OS',160,18,'st']]},
     apr:{h:610,v:68,n:38,more:'Ver os 38 pedidos',rows:[['Base Três Lagoas','aprova Roberto Lima · 19 h por pedido','em 14 pedidos',260,29,'up'],['Base Ribas do Rio Pardo','aprova Ana Souza · 16 h por pedido','em 11 pedidos',180,20,'st'],['Base Campo Grande','aprova Marcos Dias · 14 h por pedido','em 8 pedidos',110,12,'dn'],['Base Aparecida','aprova Paula Reis · 12 h por pedido','em 5 pedidos',60,7,'st']]}},
  rest:{h:2170,v:242},
  why:[['Esperando peça no estoque','pec',3460,388],['Esperando oficina de fora','ofi',1890,214],['Esperando box ou mecânico','',1420,158],['Esperando aprovação do pedido','apr',610,68],['Antes do primeiro serviço','',520,58],['Outros motivos','o',230,26]]};
const SC={
  semvalor:{nov:1},
  nenhum:{none:1},
  propria:{h:2460,v:274,n:131,fb:FB(0,{scope:'propria'}),
    t:{pec:{h:1050,v:118,n:11,more:'Ver as 11 peças',rows:[['Lona de freio Fras-le 4707','mínimo 40, hoje 6','em 9 ativos',720,81,'up'],['Cuíca de freio 30/30','mínimo 12, hoje 0','em 3 ativos',130,15,'up'],['Filtro de ar Mann C27','mínimo 30, hoje 14','em 2 ativos',90,10,'st'],['Tambor de freio Master 3600','mínimo 8, hoje 2','em 1 ativo',60,7,'dn'],['Bateria 150 Ah Moura','mínimo 10, hoje 3','em 1 ativo',30,3,'st']]},
       ofi:{h:560,v:63,n:5,more:'Ver as OS em Parceiros',rows:[['Retífica Três Lagoas','retífica de motor · 46 h por OS','em 5 OS',230,26,'up'],['Oficina Bandeirantes','mecânica · 38 h por OS','em 4 OS',150,17,'st'],['Auto Elétrica MS','elétrica · 30 h por OS','em 3 OS',90,10,'dn'],['Diesel Center','injeção diesel · 25 h por OS','em 2 OS',50,6,'st'],['Vale das Carretas','carroceria','em 1 OS',40,4,'st']]},
       apr:{h:190,v:21,n:12,more:'Ver os 12 pedidos',rows:[['Base Três Lagoas','aprova Roberto Lima · 18 h por pedido','em 5 pedidos',90,10,'up'],['Base Ribas do Rio Pardo','aprova Ana Souza · 17 h por pedido','em 3 pedidos',50,6,'st'],['Base Campo Grande','aprova Marcos Dias · 15 h por pedido','em 2 pedidos',30,3,'dn'],['Base Aparecida','aprova Paula Reis · 10 h por pedido','em 2 pedidos',20,2,'st']]}},
    rest:{h:660,v:72},why:[['Esperando peça no estoque','pec',1050,118],['Esperando oficina de fora','ofi',560,63],['Esperando box ou mecânico','',430,48],['Esperando aprovação do pedido','apr',190,21],['Antes do primeiro serviço','',150,17],['Outros motivos','o',80,7]]},
  filtro:{h:2080,v:233,n:104,unit:'Base Três Lagoas',fb:FB('Base Três Lagoas'),
    t:{pec:{h:940,v:105,n:9,more:'Ver as 9 peças',rows:[['Lona de freio Fras-le 4707','mínimo 15, hoje 2','em 11 ativos',650,73,'up'],['Cuíca de freio 30/30','mínimo 4, hoje 0','em 3 ativos',120,13,'up'],['Filtro de ar Mann C27','mínimo 10, hoje 5','em 2 ativos',80,9,'st'],['Tambor de freio Master 3600','mínimo 3, hoje 1','em 1 ativo',50,6,'dn'],['Outras 5 peças','','em 2 ativos',40,4,'st']]},
       ofi:{h:520,v:59,n:3,more:'Ver as OS em Parceiros',rows:[['Retífica Três Lagoas','retífica de motor · 48 h por OS','em 8 OS',380,43,'up'],['Oficina Bandeirantes','mecânica · 45 h por OS','em 2 OS',90,10,'st'],['Auto Elétrica MS','elétrica · 25 h por OS','em 2 OS',50,6,'dn']]},
       apr:{h:260,v:29,n:14,more:'Ver os 14 pedidos',rows:[['Roberto Lima','gerente da base · 19 h por pedido','em 9 pedidos',170,19,'up'],['Ana Souza','coordenadora de manutenção · 18 h por pedido','em 5 pedidos',90,10,'st']]}},
    rest:{h:360,v:40},why:[['Esperando peça no estoque','pec',940,105],['Esperando oficina de fora','ofi',520,59],['Esperando aprovação do pedido','apr',260,29],['Esperando box ou mecânico','',250,28],['Antes do primeiro serviço','',80,9],['Outros motivos','o',30,3]]}};
const MOD=st=>({...BASE,...(SC[st]||{})});
const head=()=>`<div class="flhd"><div class="qcr pathcr"><span class="cb">Custo</span></div><h1 class="flh1">Custo da espera</h1></div>`;
const val=(m,x)=>m.nov?HR(x[3]):MIL(x[4]);
const lead=m=>`<p class="pr-lead"><b>${m.nov?HR(m.h):MIL(m.v)}</b> ${m.nov?'de ativos parados esperando':'com ativos parados esperando'}${m.nov?'':`<span class="cu-how" tabindex="0" aria-label="Como contamos">${I('info','s14')}<span class="cu-howp" role="tooltip">${DEF}</span></span>`}</p>`;
const tile=(m,k,on)=>{const x=TL[k],t=m.t[k];return `<div class="vd-tile ${on?'on':''}" role="button" aria-pressed="${on}"><span class="vd-ic tp">${I(x.ic,'s18')}</span><span class="vd-tn">${x.n}</span><span class="vd-tv"><b>${m.nov?HR(t.h):MIL(t.v)}</b><span>em ${t.n} ${x.u}</span></span><span class="vd-td mut">${x.d}</span></div>`;};
const row=(m,x)=>`<div class="vd-r r2" role="link"><span class="vd-p"><b>${x[0]}</b>${x[1]?`<span class="mut">${x[1]}</span>`:''}</span><span class="vd-w mut">${m.nov?x[2]:`${HR(x[3])} ${x[2]}`}${tg(x[5])}</span><span class="vd-m">${val(m,x)}</span></div>`;
const decide=(m,st)=>{const cur=st==='oficina'?'ofi':st==='aprovacao'?'apr':'pec',t=m.t[cur];
  return `<div class="isl p vd-card">${lead(m)}<div class="vd-tiles">${['pec','ofi','apr'].map(k=>tile(m,k,k===cur)).join('')}</div><div class="vd-rows"><div class="vd-cap mut">${m.nov?'Horas esperando':'Custo da espera'}</div>${t.rows.map(x=>row(m,x)).join('')}</div><span class="lk sm vd-more" role="button">${t.more}${I('caret-right','s12')}</span><p class="cu-par mut vd-foot">Os outros ${m.nov?HR(m.rest.h):MIL(m.rest.v)} esperaram box, mecânico ou o primeiro serviço <span class="lk sm" role="link">Ver em Oficina${I('caret-right','s12')}</span></p></div>`;};
const reasons=m=>{const ix=m.nov?2:3,mx=Math.max(...m.why.map(r=>r[ix])),tot=m.nov?m.h:m.v,f=m.nov?HR:MIL;
  return H.card(m.nov?'Horas esperando por motivo':'Custo da espera por motivo',`<div class="pr-rank chart">${m.why.map(r=>`<div class="pr-rr" data-tip="${r[0]} · ${f(r[ix])} · ${Math.round(r[ix]/tot*100)}% do total"><span class="pr-rn">${r[0]}</span><span class="pr-rb"><i class="${r[1]==='o'?'pr-ko':'cat-pecas'}" style="width:${(r[ix]/mx*100).toFixed(1)}%"></i></span><b class="pr-rv">${f(r[ix])}</b></div>`).join('')}</div><p class="pr-sum mut">Somam ${f(tot)}</p>`);};
const noValue=m=>m.nov?`<div class="isl p cu-garline">${I('info','s16')}<span class="iv"><b>Veja quanto a espera custa em reais</b><span class="mut">Defina o valor da hora parada de cada tipo de ativo</span></span><span class="lk sm" role="link">Definir em Metas e alertas${I('caret-right','s12')}</span></div>`:'';
const strip=m=>`<div class="isl p cu-osc"><div class="cu-osh" role="button" tabindex="0"><span class="cu-ost"><b>Paradas esperando</b><span class="mut">${m.n} paradas · ${HR(m.h)}</span></span><span class="cu-osa"><span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span><span class="cu-osd">Ver as ${m.n} paradas esperando${I('caret-right','s14')}</span></span></div></div>`;
const none=()=>`<div class="isl p pr-none">${I('check-circle','s18')}<span><b>Nenhum ativo ficou parado esperando</b><span class="mut">Espera por peça, oficina de fora, aprovação, box ou mecânico aparece aqui</span></span></div>`;
const body=(m,st)=>m.none?none():`${noValue(m)}${decide(m,st)}${reasons(m)}${strip(m)}`;
const REL=[['preco','Custo · Preço acima da referência','A mesma lona de freio sai R$ 87 mais cara num fornecedor','a peça que mais segura também sai cara','dotplot'],['garantia','Custo · Custo evitável','R$ 266 mil do não planejado de dezembro era evitável','o que parou e dava para evitar','bars'],['reparar','Custo · Ponto de troca','15 ativos para trocar somam R$ 560 mil a mais','os ativos que mais param','bars']];
const K='es';
const web=st=>{const C=window.CUST,m=MOD(st),bare=['perm','permenv','vazio'].includes(st),top=bare?head():`${m.fb}${head()}`;
  if(st==='loading')return ws(`${top}<div class="isl p">${sk('45%',16)}<div style="height:14px"></div>${sk('100%',96,12)}<div style="height:14px"></div>${sk('100%',160,8)}</div><div class="isl p">${sk(260,18)}<div style="height:16px"></div>${sk('100%',200,12)}</div>`);
  if(st==='vazio')return ws(top+C.setup(0,K));
  if(bare)return ws(top+C.perm(0,st==='permenv',K));
  if(st==='erro')return C.withBanner(web('ok'));
  if(st==='errosem')return ws(top+C.fail(0,K));
  return ws(`${top}${body(m,st)}${relW(REL)}`);};
window.CUES={MOD,TL,MIL,HR};
FX.bind({cues:(st,dev)=>mk('custo','resumo')+web(st)});
})();

/* the phone pattern, in one place to compare: the three screens the user approved and the screen a tapped indicator opens */
FX.bind({mobD:st=>{const C=window.MOBDC,A=window.MOBDA,R=window.MOBD.render;return st==='vd'?R(C.cuvd(),'ok'):st==='at'?R(A.flres(),'ok'):st==='kmdet'?R(C.kmdet(),'ok'):st==='dispdet'?R(A.dispdet(),'ok'):R(C.cures(),'ok');}});
