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
  pin:o.pin?{i:8,t:'Não planejado sobe desde setembro, com a chuva'}:null,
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
const EVIT=`<div class="cu-evit">${I('warning','s14')}<span><b>R$ 266 mil</b> do não planejado de dezembro era evitável</span><span class="lk">Ver o que era evitável${I('caret-right','s12')}</span></div>`;
const splitCard=(goal,s)=>card(T_MES,CAPL(goal)+LGD(goal)+split({h:300,goal,pin:1,sel:s==='mes'?10:null,tip:s==='tip'?10:null})+EVIT,{table:true});
const FBY=fbar([['1º de janeiro a 17 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:'tudo'}).replace(/<span class="cov"[^>]*>([\s\S]*?)baseado em 7 de 9 transportadoras<\/span>/,'<span class="cov" title="Logística Sul e Cargas MS não concedem o custo por ativo">$1Sem o custo de 2 transportadoras</span>');
const KPI={n:'Gasto com manutenção em 2026',v:'R$ 23,1',u:'mi',tr:['up','10% vs 2025','1º de janeiro a 17 de dezembro de 2025: R$ 21,0 mi','d'],def:'Peças, mão de obra, pneus, serviços externos e socorro. Dos parceiros entra o valor cobrado',alt:[]};
const MROW=[{n:'Custo de manutenção por km em 2026',v:'R$ 3,12',tr:['up','6% vs 2025','1º de janeiro a 17 de dezembro de 2025: R$ 2,94','d'],j:['m','7,4 milhões de km rodados'],lk:['Ver por que subiu','x'],def:'Gasto com manutenção dividido pelos km rodados',alt:[]},
  {n:'Ativos que custam mais que o grupo',v:'41',u:'de 668',j:['w','<span><b>R$ 1,8 mi</b> a mais que a média do grupo</span>'],lk:['Ver os 41 ativos','x'],def:'Custo por km 20% ou mais acima da média do mesmo tipo e idade',alt:[]}];
const O=goal=>({k:'custo',fb:FBY,kpi:{...KPI,s:goal?null:'Deve fechar o ano entre R$ 23,9 e 24,5 mi'},j:goal?['d','<span>Deve fechar o ano entre R$ 23,9 e 24,5 mi, <b>1% a 4%</b> acima do orçamento</span>']:null,
  side:goal?{n:'Orçamento de 2026',v:'R$ 23,6 mi',bar:[['',231,1],['',5,0]],ss:['Sobram <b>R$ 0,5 mi</b> para os últimos 14 dias','<span class="cu-bad">R$ 0,4 mi acima do previsto até hoje</span>']}:{n:'2025 no mesmo período',v:'R$ 21,0 mi',s:'2025 fechou o ano em R$ 21,9 mi'},
  mrow:MROW,qlist:[['garantia','O que era evitável','Corretiva depois de preventiva vencida somou R$ 142 mil em dezembro'],['mudou','Por que subiu','Uso explica R$ 0,16 dos R$ 0,34 a mais por km'],['onde','Quem custa mais do que deveria','12% dos ativos somam 31% do custo'],['sap','O preço que eu pago','A mesma lona de freio sai R$ 87 mais cara num fornecedor']],
  et:'O custo aparece quando as primeiras OS tiverem peças e horas',eh:'Peças, horas da equipe e o valor cobrado pelos parceiros',ea:'Cadastrar o orçamento do ano',ei:'currency-circle-dollar',pt:'O Custo mostra valores que você não pode ver'});
const web=(o,goal,s)=>ws(`${o.fb}<i class="ntm"></i><div class="mhero one">${heroX(o)}</div><div class="mrow2 two">${o.mrow.map(m=>mcard(m)).join('')}</div>${splitCard(goal,s)}${s==='mes'?mlist(0):''}${qcM(o)}`);
const phone=(o,goal,s)=>`<div class="ph">${pctx('custo','resumo').replace(/<\/div>$/,`<i class="pdiv"></i>${chipsOf(o.fb)}</div>`)}${heroX(o)}<div class="pml">${o.mrow.map(m=>pmr(m,1)).join('')}</div><div class="isl p phc"><b class="ph3">${T_MES}</b>${CAPL(goal,1)}${LGD(goal,1)}${split({w:340,h:220,goal,sel:s==='mes'?10:null})}<div class="annn">${SP}<span>Não planejado sobe desde setembro</span></div>${EVIT}</div>${s==='mes'?mlist(1):''}${pqs('custo',[],q=>q,o.qlist)}</div>`;
window.CUX={split};
FX.bind({cures:(st,dev)=>{const goal=/^orc/.test(st),s=st.replace(/^orc/,'')||'ok',o=O(goal);
  if(['loading','vazio','perm','erro'].includes(s))return mk('custo','resumo')+(dev==='phone'?(s==='loading'?`<div class="ph">${sk('100%',40,99)}${sk('100%',120,16)}${sk('100%',90,16)}${sk('100%',220,16)}</div>`:`<div class="ph">${page(s,null,o).replace(FB,'')}</div>`):pageM(s,o));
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
const v3=()=>`<div class="rtwf">${bridge({w:W,h:230,min:2.9,max:3.5,ticks:[2.9,3.1,3.3,3.5],fy:BRL2,from:3.08,fromL:'Dez 2025',fromV:'R$ 3,08',toL:'Dez 2026',toV:'R$ 3,42',steps:[['Preço',.14,'0,14'],['Volume',.16,'0,16'],['Frota e km',.04,'0,04']]})}</div>`;
const grp=(t,avg,rows)=>`<div class="rtg"><div class="rtgh"><b>${t}</b><span class="mut">média ${BRL2(avg)} por km</span></div>${hbars(rows.map(r=>[r[0],r[1],`${BRL2(r[1])} · ${r[2]}`,r[3]]),{max:4.6,goal:avg,click:true})}</div>`;
const v4=()=>grp('Rodotrem · 8 anos ou mais',3.52,[['RVD4A21 · Rota Verde',4.41,'25% acima',1],['RVD7C02 · Rota Verde',4.30,'22% acima',1],['SUZ4E21 · Frota própria',4.10,'16% acima']])+grp('Cavalo · 8 anos ou mais',3.36,[['RDN4A10 · Rodo Norte',4.22,'26% acima',1],['RNT1B77 · Rodo Norte',4.10,'22% acima',1]]);
const AGES=['1','2','3','4','5','6','7','8','9','10'];
const U_DEP=[2.10,1.55,1.22,1.00,0.85,0.74,0.66,0.60,0.55,0.51,0.48,0.45],U_MAN=[2.20,2.28,2.38,2.48,2.58,2.70,2.74,2.92,3.15,3.40,3.68,3.98],U_TOT=U_DEP.map((d,i)=>+(d+U_MAN[i]).toFixed(2));
const v5=()=>`<div class="lgd"><span><i class="lnk ac"></i>Custo total por km</span><span><i class="lnk n2"></i>Manutenção acumulada por km</span><span><i class="lnk n2"></i>Depreciação por km</span></div>`+line(['1','2','3','4','5','6','7','8','9','10','11','12'].map(a=>a+(a==='1'?' ano':' anos')),null,{w:W,h:230,min:0,max:4.8,ticks:[0,1.2,2.4,3.6,4.8],fy:BRL2,series:[{v:U_TOT,c:'ac'},{v:U_MAN,c:'n2'},{v:U_DEP,c:'n2 prev'}],mark:6,markTip:'<b>Melhor hora de trocar</b><span>7 anos, R$ 3,40 por km no total</span>'})+grp('Passaram do ponto · rodotrens',3.40,[['SUZ4E21 · 9 anos',3.70,'R$ 0,30 acima do mínimo',1],['RVD4A21 · 10 anos',3.91,'R$ 0,51 acima do mínimo',1]]);
const v6=()=>`<div class="lgd"><span><i class="bandk"></i>Faixa normal</span><span><i class="mdk"></i>Referência</span><span><i class="dotk hot"></i>O que pagamos</span></div><div class="rtgh"><b>Lona de freio Fras-le 4707, por fornecedor</b></div>`+bench([['Distribuidora Pantanal',30,60,45,74,'R$ 455 · 16% acima',0],['Freios MS',30,60,45,50,'R$ 412 · 5% acima',1],['Auto Peças Ribas',30,60,45,38,'R$ 368 · 6% abaixo',1]])+`<div class="rtgh"><b>Horas cobradas no mesmo serviço, por oficina</b></div>`+bench([['Oficina Ribas',30,60,45,79,'18% acima',0],['Vale das Carretas',30,60,45,47,'1% acima',1],['Diesel Center',30,60,45,42,'3% abaixo',1]]);
const v7=()=>hbars([['Esperando peça',4070,'4.070 h · lona de freio 2.390 h',1],['Esperando oficina de fora',1910,'1.910 h'],['Esperando aprovação',1320,'1.320 h'],['Esperando box',830,'830 h']],{click:true})+`<div class="rtinv">${I('currency-circle-dollar','s16')}<span>Com o custo do dia parado, as horas viram R$</span><span class="lk">Cadastrar em Metas e alertas${I('caret-right','s12')}</span></div>`;
const ROWS=[
  {n:'R',p:'Resumo',q:'Quanto gasto, está subindo, o ano fecha no orçamento?',a:'<b>R$ 23,1 mi</b> com manutenção até 17 de dezembro, <b>10%</b> acima de 2025, e deve fechar o ano entre R$ 23,9 e 24,5 mi, <b>1% a 4%</b> acima do orçamento. Em dezembro, <b>R$ 810 mil</b> foi não planejado, e <b>R$ 266 mil</b> dele era evitável.',v:v0,
    why:'O número grande é o gasto do ano, e a frase embaixo diz onde o ano deve fechar. Um gráfico só: o gasto de cada mês dividido em planejado e não planejado, com o mesmo mês de 2025 e, quando a empresa cadastrou, o orçamento do mês. Clicar num mês lista as OS não planejadas dele.',
    go:'"Ver o que era evitável" abre a página 1. O custo por km leva à página 2.',not:'Não abre as causas nem os ativos.'},
  {n:1,p:'O que era evitável',from:'Do não planejado, o que dava para evitar?',q:'Quanto do não planejado eu podia ter evitado?',a:'<b>R$ 266 mil</b> de 1 a 17 de dezembro: <b>R$ 142 mil</b> em corretiva depois de preventiva vencida e <b>R$ 96 mil</b> em retrabalho pago duas vezes.',v:v2,
    why:'Uma barra por causa, em R$ e com a contagem, da maior para a menor: as partes somam os R$ 266 mil. Fatos: preventiva vencida na abertura da OS (migration 0115), retrabalho e garantia dos itens com série. <b>Falta gravar:</b> o vínculo da pane na estrada com o sinal que já estava aberto (checklist ou preventiva). Até lá, a pane na estrada fica fora.',
    go:'Cada barra abre a lista das OS dela. Garantia leva a acionar a garantia do item.',not:'Não refaz o total nem a distância do ano. Os R$ 266 mil são o elo com o resumo.'},
  {n:2,p:'Para onde foi e por que subiu',from:'E o resto da alta?',q:'O custo por km subiu por preço, por uso ou pela frota?',a:'Dos <b>R$ 0,34</b> a mais por km, <b>R$ 0,16</b> é uso (mais trocas e horas por ativo), <b>R$ 0,14</b> é preço (peça e hora mais caras) e <b>R$ 0,04</b> é a frota mais velha rodando menos km.',v:v3,
    why:'Ponte de dezembro de 2025 a dezembro de 2026, separando preço, volume e frota: cada um pede uma ação diferente (negociar, cuidar do uso, renovar). Vermelho o que encareceu, verde o que barateou.',
    go:'Clicar num passo abre o que está por trás dele, por categoria (pneus, freio, socorro, mão de obra). A linha do custo por km mês a mês contra 2025 mora aqui.',not:'Não refaz a distância do ano até o orçamento. Os R$ 0,34 são o elo com o resumo.'},
  {n:3,p:'Quem custa mais do que deveria',from:'Em quem está?',q:'Quais ativos custam mais que os parecidos?',a:'<b>41</b> ativos custam 20% ou mais que o próprio grupo, <b>R$ 1,8 mi</b> a mais que a média, e 12% dos ativos somam 31% do custo.',v:v4,
    why:'Lista de barras dentro de grupos do mesmo tipo e idade, com a média do grupo marcada: o gestor age pela placa e pela transportadora. A concentração (Pareto) vai na frase, sem curva.',
    go:'Cada linha abre a Ficha do ativo. A transportadora leva a Parceiros.',not:'Não repete as causas das páginas 1 e 2.'},
  {n:4,p:'Reparar ou trocar',from:'E esses ativos, ainda compensam?',q:'Vale manter ou trocar?',a:'Um rodotrem custa menos por km aos <b>7 anos</b> (<b>R$ 3,40</b> somando manutenção e depreciação). O SUZ4E21, com 9 anos, já está <b>R$ 0,30</b> acima desse mínimo, e <b>23</b> ativos passaram do ponto.',v:v5,
    why:'Curva do custo total por km ao longo da vida: a manutenção acumulada sobe, a depreciação cai, e o fundo da curva é a hora certa de trocar pela política de renovação. Embaixo, os ativos que passaram do ponto.',
    go:'Leva à Ficha, com reparar, reformar ou substituir lado a lado, e a Idade e renovação em Ativos.',not:'Não refaz o ranking da página 3. Olha a vida do ativo.'},
  {n:5,p:'O preço que eu pago',from:'Pago caro pelo que compro?',q:'Pago mais que o normal pela mesma peça e pelo mesmo serviço?',a:'A mesma lona de freio sai <b>R$ 87</b> mais cara na Distribuidora Pantanal, e a Oficina Ribas cobra <b>18%</b> acima do tempo padrão do serviço.',v:v6,
    why:'Pontos sobre a faixa normal: o que pagamos contra a referência, por fornecedor e por oficina. A distância e a referência aparecem juntas, sem tabela.',
    go:'Fornecedor leva ao preço de contrato em Peças e estoque. Oficina abre a ficha em Parceiros, com as OS para contestar.',not:'Não fala de volume nem de ativos. É só preço.'},
  {n:6,p:'Quanto custa esperar',from:'E o que se perde parado?',q:'Quanto me custa esperar?',a:'Os ativos ficaram <b>8.130</b> horas esperando de 1 a 13 de dezembro, metade esperando peça e <b>2.390</b> horas só por lona de freio.',v:v7,
    why:'Lista de barras pelo motivo da espera, com as horas das Paradas de Ativos. Sem o custo do dia parado cadastrado, mostra só horas e convida a cadastrar. Com ele, a mesma lista em R$ (R$ 912 mil). <b>Falta:</b> a configuração do custo do dia parado em Metas e alertas.',
    go:'"Ver as 412 paradas esperando" abre as Paradas em Ativos. Lona leva ao mínimo de estoque em Peças.',not:'Não entra no custo de manutenção nem no custo por km.'}];
const row=r=>`<div class="isl p rtrow"><div class="rtl"><div class="rth"><span class="rtn">${r.n}</span><span class="mut">${r.p}</span>${r.from?`<span class="rtf">${I('arrow-right','s12')}${r.from}</span>`:''}</div><h3 class="rtq">${r.q}</h3><p class="rta">${r.a}</p><dl class="rtd"><dt>O visual</dt><dd>${r.why}</dd><dt>Leva a</dt><dd>${r.go}</dd><dt>Não repete</dt><dd>${r.not}</dd></dl></div><div class="rtv">${r.v()}</div></div>`;
FX.bind({curt:()=>mk('custo','resumo')+ws(`<div class="rtlead"><b>Custo · o roteiro</b><span class="mut">O dinheiro se divide em planejado e não planejado, e o não planejado é onde se age. Cada página responde a pergunta que a anterior deixa</span></div>${ROWS.map(row).join('')}`)});
})();

/* Custo · page 1, O que era evitável: the share of the not planned that had a sign before, by cause, and the OS of each cause */
(()=>{
const H=window.HUBX,{I,sk,card,mk,ws,fbar,mcard}=H,{relW}=window.HUBFL;
const MIL=v=>'R$ '+(v>=10?v.toFixed(1):v.toFixed(1)).replace('.',',')+' mil';
const CZ=[
  {k:'cor',n:'Corretiva depois de preventiva vencida',v:142,os:27,col:'Preventiva vencida',trend:[118,112,124,96,88,90,95,104,162,198,236],trendT:'Sobe desde setembro',
    go:['Ver as preventivas vencidas agora','prevencao'],
    rows:[['14/12','RVD4A21','Reparo de freio','Preventiva de freio vencida há 3.200 km',14.8,'Rota Verde'],['09/12','TLS2A80','Troca de embreagem','Preventiva de 50 mil km vencida há 18 dias',12.6,'TransLeste'],['05/12','SUZ4E21','Reparo de suspensão','Preventiva de suspensão vencida há 2.100 km',11.9,'Frota própria'],['11/12','TRC9D20','Troca de cuíca e lona de freio','Preventiva de freio vencida há 1.800 km',9.4,'TransCerrado'],['03/12','EXP1F47','Reparo de arrefecimento','Preventiva de 25 mil km vencida há 9 dias',8.2,'Expresso Pantanal'],['15/12','RDN4A10','Reparo de rolamento de roda','Lubrificação vencida há 4.000 km',7.1,'Rodo Norte'],['07/12','RVD7C02','Reparo de freio','Preventiva de freio vencida há 1.200 km',6.6,'Rota Verde'],['12/12','TLS4D31','Troca de mangueira de ar','Preventiva de 25 mil km vencida há 6 dias',6.0,'TransLeste']]},
  {k:'ret',n:'Retrabalho',v:96,os:18,col:'Primeiro conserto',
    go:['Ver o retrabalho por oficina','oficina'],
    rows:[['02/12','FPR9A14','Reparo de motor','O mesmo serviço na OS 47911, 14 dias antes',16.4,'Frota própria'],['08/12','TRB7D43','Regulagem de freio','O mesmo serviço na OS 47544, 21 dias antes',9.8,'Trans Ribas'],['12/12','VFL7G49','Reparo de chicote elétrico','O mesmo serviço na OS 47610, 12 dias antes',8.6,'Via Florestal'],['06/12','EXP7B95','Troca de lona de freio','O mesmo serviço na OS 47320, 26 dias antes',7.4,'Expresso Pantanal'],['10/12','TRC3A55','Reparo de suspensão','O mesmo serviço na OS 47702, 30 dias antes',6.8,'TransCerrado'],['04/12','RVD2B18','Reparo de alternador','O mesmo serviço na OS 47488, 19 dias antes',5.9,'Rota Verde'],['13/12','TLS8C40','Reparo de pneus e rodagem','O mesmo serviço na OS 47830, 9 dias antes',5.2,'TransLeste'],['16/12','FPR5K78','Regulagem de freio','O mesmo serviço na OS 48011, 11 dias antes',4.6,'Frota própria']]},
  {k:'gar',n:'Garantia não acionada',v:28,os:7,col:'Garantia',
    go:['Acionar a garantia','garantia'],
    rows:[['13/12','TRC4E45','Troca de turbina','Turbina na garantia até junho de 2027',8.4,'TransCerrado'],['10/12','TLS6B16','Troca de alternador','Alternador na garantia até março de 2027',6.9,'TransLeste'],['04/12','RTV8J76','Troca de mola de retorno','Mola na garantia até fevereiro de 2027',3.1,'Rota Verde'],['08/12','VFL2H74','Troca de bomba d’água','Bomba na garantia até abril de 2027',3.0,'Via Florestal'],['11/12','TRB3C18','Troca de compressor de ar','Compressor na garantia até maio de 2027',2.6,'Trans Ribas'],['05/12','RDN1F09','Troca de motor de partida','Motor de partida na garantia até janeiro de 2027',2.2,'Rodo Norte'],['15/12','SUZ7A33','Troca de sensor ABS','Sensor na garantia até março de 2027',1.8,'Frota própria']]}];
const TOT=CZ.reduce((a,c)=>a+c.v,0),OS=CZ.reduce((a,c)=>a+c.os,0),SUR=810;
const ALL=CZ.flatMap(c=>c.rows.map(r=>[...r,c.n])).sort((a,b)=>b[4]-a[4]).slice(0,12);
const MESAB=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov'];
const spark=v=>{const W=84,Hh=22,mn=Math.min(...v),mx=Math.max(...v),x=i=>2+i/(v.length-1)*(W-4),y=z=>Hh-3-(z-mn)/(mx-mn)*(Hh-6);
  return `<svg class="cu-spk" viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" aria-hidden="true"><path d="${v.map((z,i)=>`${i?'L':'M'}${x(i).toFixed(1)} ${y(z).toFixed(1)}`).join(' ')}"/><circle cx="${x(v.length-1).toFixed(1)}" cy="${y(v[v.length-1]).toFixed(1)}" r="2.4"/></svg>`;};
const trendTip=c=>`${c.n}, de janeiro a novembro: ${c.trend.map((t,i)=>`${MESAB[i]} R$ ${t} mil`).join(', ')}`;
/* one row per cause: name, bar, value with the count, the month trend only when it moves */
const causes=(sel,ph)=>`<div class="cu-cz ${ph?'ph':''}">${CZ.map(c=>`<div class="cu-czr ${sel===c.k?'on':''} ${c.trend?'':'cu-nt'}" role="button" aria-pressed="${sel===c.k}" title="Mostra as OS desta causa"><span class="cu-czn">${c.n}</span><span class="cu-czb"><i style="width:${(c.v/CZ[0].v*100).toFixed(1)}%"></i></span><span class="cu-czv"><b>${MIL(c.v).replace(',0 mil',' mil')}</b><span class="mut">${c.os} OS</span></span><span class="cu-czt">${c.trend?`<span title="${trendTip(c)}">${spark(c.trend)}</span><span class="mut">${c.trendT}</span>`:''}</span>${ph?'':I('caret-right','s14')}</div>`).join('')}</div><p class="cu-czx">${I('info','s14')}<span>Panes na estrada entram quando o socorro guardar o aviso que já estava aberto, do checklist ou da preventiva</span></p>`;
const FB1=ph=>fbar([['1 a 17 de dezembro',1],['Todas as unidades'],['Todos os tipos']],{scope:'tudo'}).replace(/<span class="cov"[^>]*>([\s\S]*?)baseado em 7 de 9 transportadoras<\/span>/,'<span class="cov" title="Logística Sul e Cargas MS não concedem o custo por ativo">$1Sem o custo de 2 transportadoras</span>');
const J1=['m','<span><b>33%</b> do não planejado</span>'];
const SIDE={n:'Não planejado',v:`R$ ${SUR} mil`,bar:[['evitável',266,1,'R$ 266 mil'],['sem aviso antes',SUR-266,0,`R$ ${SUR-266} mil`]]};
const KPI={n:'Evitável em dezembro, até o dia 17',v:'R$ 266',u:'mil',j:J1,def:'OS não planejadas que tinham um aviso antes: preventiva vencida, o mesmo serviço feito há até 30 dias ou a peça ainda na garantia',alt:[]};
const chips=(sel,ph)=>`<div class="dscs">${[['Todas',null,null],...CZ.map(c=>[c.n,c.k,MIL(c.v).replace(',0 mil',' mil')])].map(x=>`<span class="dsq ${sel===x[1]?'on':''}" role="button" aria-pressed="${sel===x[1]}">${x[0]}${x[2]?`<span class="dsh">${x[2]}</span>`:''}</span>`).join('')}</div>`;
const exp=`<span class="tbl-l">${I('download-simple','s14')}Exportar planilha</span>`;
const rowsOf=sel=>sel?CZ.find(c=>c.k===sel).rows:ALL;
const countOf=sel=>sel?CZ.find(c=>c.k===sel).os:OS;
const more=sel=>countOf(sel)>rowsOf(sel).length?`<div class="dsld" role="status"><span class="dots-ld"><i></i><i></i><i></i></span>Carregando mais OS</div>`:'';
const goOf=sel=>{const c=CZ.find(x=>x.k===sel);return c?(c.k==='gar'?`<span class="btn grey sm">${I('seal-check','s14')}${c.go[0]}</span>`:`<span class="lk">${c.go[0]}${I('caret-right','s12')}</span>`):'';};
const listW=sel=>{const R=rowsOf(sel),mx=R[0][4],c=CZ.find(x=>x.k===sel);
  return `<div class="isl p pdcard cu-osl"><div class="ch"><div class="cht"><h3>OS evitáveis</h3></div><div class="cha">${goOf(sel)}${exp}</div></div><div class="pdchips">${chips(sel)}</div><table class="tbl fltbl pdtbl"><thead><tr><th>Abertura</th><th>Ativo</th><th>Serviço</th><th>${c?c.col:'Aviso antes'}</th><th class="r srt on cu-cst" title="A mais cara primeiro">Custo${I('arrow-down','s12')}</th><th class="pdc">Transportadora</th><th class="r flcar"></th></tr></thead><tbody>${R.map(x=>`<tr class="clk" title="Abre a OS"><td class="mut">${x[0]}</td><td class="pdpl">${x[1]}</td><td>${x[2]}</td><td class="mut cu-why" title="${x[3]}">${x[3]}</td><td class="r"><span class="pddc"><span class="pdbar"><i style="width:${(x[4]/mx*100).toFixed(1)}%"></i></span><span class="pddur">${MIL(x[4])}</span></span></td><td class="mut pdc">${x[5]}</td><td class="r flcar">${I('caret-right','s14')}</td></tr>`).join('')}</tbody></table>${more(sel)}</div>`;};
const listP=sel=>{const R=rowsOf(sel).slice(0,6),mx=R[0][4],go=goOf(sel);
  return `<div class="isl p phc cu-osl"><b class="ph3">OS evitáveis</b><div class="pdchips">${chips(sel,1)}</div>${go?`<div class="cu-go">${go}</div>`:''}</div><div class="pdcds">${R.map(x=>`<div class="isl p pdcd" role="link" title="Abre a OS"><div class="pdct"><b>${x[1]}</b><span class="pddur">${MIL(x[4])}</span></div><span class="pdbar"><i style="width:${(x[4]/mx*100).toFixed(1)}%"></i></span><span class="pdcw">${x[2]}</span><span class="mut">${x[3]}</span><span class="mut">${x[0]} · ${x[5]}</span></div>`).join('')}</div>${more(sel)}`;};
const REL=[['prevencao','Prevenção','31 ativos com preventiva vencida agora','a causa que mais pesa no evitável','kef'],['oficina','Oficina','Oficina Ribas responde por 4 dos 18 retrabalhos','onde o retrabalho acontece','bars'],['mudou','Custo · Por que subiu','Uso explica R$ 0,16 dos R$ 0,34 a mais por km','o resto da alta do não planejado','fall']];
const head=()=>'';
const EMPTY={vazio:{icon:'check-circle',title:'Nada do não planejado era evitável no período',hint:'Nenhuma OS não planejada tinha preventiva vencida, o mesmo serviço há pouco ou peça na garantia'},
  perm:{icon:'lock-simple',title:'O Custo mostra valores que você não pode ver',hint:'Peça a permissão "Ver custos" a quem administra a empresa'},
  erro:{icon:'cloud-x',title:'Não deu para carregar os números agora',hint:'Tente de novo em instantes, com os mesmos filtros',action:'<span class="btn">Tentar de novo</span>'}};
const web=(s,sel)=>{const top=`${FB1()}${head(0)}`;
  if(s==='loading')return ws(`${top}<div class="isl p">${sk('40%',14)}<div style="height:12px"></div>${sk(220,44,8)}<div style="height:10px"></div>${sk('30%',14)}</div><div class="isl p">${sk(200,18)}<div style="height:18px"></div>${[0,1,2].map(()=>`<div style="padding:9px 0">${sk('100%',18)}</div>`).join('')}</div><div class="isl p">${sk(160,18)}<div style="height:14px"></div>${sk('60%',32,99)}${[0,1,2,3,4,5].map(()=>`<div style="padding:11px 0">${sk('100%',16)}</div>`).join('')}</div>`);
  if(EMPTY[s])return ws(`${top}<div class="isl tall">${FX.empty({...EMPTY[s],canvas:1})}</div>`);
  return ws(`${top}<div class="mhero one">${H.heroX({kpi:KPI,j:J1,side:SIDE})}</div>${card('Evitável por causa',causes(sel))}${listW(sel)}${relW(REL)}`);};
const phone=s=>{const sel=SEL[s]??null,top=`${head(1)}<div class="flfcs"><span class="flfc"><span>1 a 17 de dezembro</span></span></div>`;
  if(s==='loading')return `<div class="ph">${top}${sk('100%',110,16)}${sk('100%',200,16)}${sk('100%',58,14)}${sk('100%',58,14)}</div>`;
  if(EMPTY[s])return `<div class="ph">${top}${FX.empty(EMPTY[s])}</div>`;
  return `<div class="ph">${top}${H.heroX({kpi:KPI,j:J1,side:SIDE})}<div class="isl p phc"><b class="ph3">Evitável por causa</b>${causes(sel,1)}</div>${listP(sel)}</div>`;};
const SEL={ok:null,cor:'cor',ret:'ret',gar:'gar'};
const MARK=`<i class="hubon" hidden data-k="custo" data-p="resumo" data-e="Custo" data-t="O que era evitável"></i><i class="phbk" hidden data-hash="cures"></i>`;
FX.bind({cuev:(st,dev)=>MARK+(dev==='phone'?phone(st):web(st,SEL[st]??null))});
})();
