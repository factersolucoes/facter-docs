/* Custo on the phone: the same numbers as the notebook pages, in the "Analytics no celular" pattern (mobd.js) */
(()=>{
const {LG}=window.MOBD;
const PER='1º jan a 17 dez';
const ST={
  vazio:{steps:1,t:'Para o Custo aparecer',done:1,rows:[['Custo nas OS fechadas','0 de 412 OS fechadas têm custo','',0],['Custo das transportadoras','2 de 9 sem fonte de custo','',0],['Orçamento do ano cadastrado','','',1]],act:'Lançar custo nas OS'},
  perm:{icon:'lock-simple',tone:'',title:'O Custo aparece para quem tem a permissão Ver custos',line:'Roberto Lima administra a empresa',act:'Enviar pedido a Roberto Lima'},
  permenv:{icon:'check-circle',tone:'ok',title:'Pedido enviado a Roberto Lima',line:'Você recebe um aviso quando ele responder'},
  erro:{icon:'cloud-x',tone:'',title:'Não deu para carregar o Custo',line:'Tente de novo em instantes, com os mesmos filtros',act:'Tentar de novo'}};
const K_GASTO25={l:'Gasto no ano',ic:'currency-circle-dollar',v:'R$ 23,1',u:'mi',c:'+R$ 2,1 mi vs 2025',p:'+10%',tone:'bad',dir:'up'};
const K_KM={l:'Custo por km',ic:'road-horizon',v:'R$ 3,12',c:'+R$ 0,18 vs 2025',p:'+6%',tone:'bad',dir:'up'};
const K_EVIT={l:'Evitável',ic:'warning',v:'R$ 266',u:'mil',c:'33% do não planejado',p:'Dezembro',tone:'wn',pt:'m'};
const K_GRUPO={l:'Acima do grupo',ic:'truck',v:'41',u:'ativos',c:'R$ 1,8 mi a mais no ano',p:'6% da frota',tone:'wn'};
const MORE={t:'Para entender melhor',rows:[['Custo evitável','Corretiva depois de preventiva vencida somou R$ 142 mil em dezembro'],['Variação do custo por km','Preço explica R$ 0,08 dos R$ 0,18 a mais por km'],['Ativos acima do grupo','12% dos ativos somam 31% do custo']]};
const CH_25={t:'Gasto por mês',ctls:['6 meses','Gasto'],minis:[['Novembro','R$ 2,25 mi','bad','+17%'],['Dez até o dia 17','R$ 1,27 mi','bad','+21%']],
  line:{label:'Gasto por mês, 2026 e 2025',cats:['Jun','Jul','Ago','Set','Out','Nov'],a:[1.79,1.84,1.86,1.98,2.12,2.25],b:[1.72,1.76,1.79,1.81,1.88,1.92],min:1.6,max:2.4,ticks:[[1.6,'R$ 1,6'],[2.0,'R$ 2,0'],[2.4,'R$ 2,4']],fill:'between',tap:5,bubble:'R$ 2,25 mi · +17%',bw:118},lg:LG(['2026'],['2025','b'])};
const CH_ORC={t:'Gasto por mês',ctls:['6 meses','Gasto'],minis:[['Novembro','R$ 2,25 mi','bad','+8% vs orçamento'],['Previsão do ano','R$ 23,9 a 24,5 mi','bad','1% a 4% acima']],
  line:{label:'Gasto por mês contra o orçamento',cats:['Jun','Jul','Ago','Set','Out','Nov'],a:[1.79,1.84,1.86,1.98,2.12,2.25],b:[1.86,1.86,1.88,1.92,2.02,2.08],min:1.6,max:2.4,ticks:[[1.6,'R$ 1,6'],[2.0,'R$ 2,0'],[2.4,'R$ 2,4']],fill:'between',tap:5,bubble:'R$ 2,25 mi · +8%',bw:118},lg:LG(['2026'],['Orçamento','b'])};
const K_GASTOORC={l:'Gasto no ano',ic:'currency-circle-dollar',v:'R$ 23,1',u:'mi',c:'R$ 22,7 mi previstos',p:'+2% vs previsto',tone:'bad',dir:'up'};
const ORC={kpis:[K_GASTOORC,K_KM,K_EVIT,K_GRUPO],chart:CH_ORC};
const SEMEVIT={l:'Evitável',ic:'check-circle',v:'R$ 0',c:'nenhuma OS tinha sinal antes',p:'Dezembro',tone:'ok',pt:'m'};
const KMEST={...K_KM,v:'R$ 2,98',c:'+R$ 0,04 vs 2025',p:'+1%',tone:'m',dir:null};
const cures=()=>({pil:'Custo',t:'Custo',per:PER,states:ST,...ORC,more:MORE,
  alt:{ok:{kpis:[K_GASTO25,K_KM,K_EVIT,K_GRUPO],chart:CH_25},mes:{kpis:[K_GASTO25,K_KM,K_EVIT,K_GRUPO],chart:CH_25},tip:{kpis:[K_GASTO25,K_KM,K_EVIT,K_GRUPO],chart:CH_25},
    semevit:{kpis:[K_GASTO25,K_KM,SEMEVIT,K_GRUPO],chart:CH_25},estavel:{kpis:[K_GASTO25,KMEST,K_EVIT,K_GRUPO],chart:CH_25},
    orcsemevit:{kpis:[K_GASTOORC,K_KM,SEMEVIT,K_GRUPO]},orcestavel:{kpis:[K_GASTOORC,KMEST,K_EVIT,K_GRUPO]}}});
/* 1 · Custo evitável, 1 a 17 de dezembro */
const cuev=()=>({pil:'Custo',t:'Custo evitável',per:'1 a 17 dez',states:ST,
  kpis:[{l:'Evitável',ic:'warning',v:'R$ 266',u:'mil',c:'33% do não planejado',p:'+4 p.p. vs nov',tone:'bad',dir:'up'},
    {l:'Corretiva',ic:'calendar-check',v:'R$ 142',u:'mil',c:'com preventiva vencida',p:'53% do evitável',tone:'wn'},
    {l:'Retrabalho',ic:'arrows-clockwise',v:'R$ 96',u:'mil',c:'repetido em 18 OS',p:'36% do evitável',tone:'wn'},
    {l:'Garantia',ic:'shield-check',v:'R$ 28',u:'mil',c:'não acionada em 7 OS',p:'R$ 21 mil a cobrar',tone:'ok'}],
  chart:{t:'Parte evitável do não planejado',ctls:['6 meses'],minis:[['Dez até o dia 17','33%','bad','+4 p.p. vs nov'],['Não planejado','R$ 810 mil']],
    line:{label:'Parte evitável do não planejado por mês',cats:['Jul','Ago','Set','Out','Nov','Dez'],a:[26,27,28,29,29,33],min:20,max:36,ticks:[[20,'20%'],[28,'28%'],[36,'36%']],fill:'under',tap:5,bubble:'33%',bw:48}},
  list:{t:'OS evitáveis que mais pesaram',rows:[['FPR9A14','Reparo de motor','R$ 16,4 mil','Retrabalho'],['RVD4A21','Reparo de freio','R$ 14,8 mil','Preventiva vencida'],['TLS2A80','Troca de embreagem','R$ 12,6 mil','Preventiva vencida']],more:'Ver as 52 OS'}});
/* 2 · Variação do custo por km */
const STEPS={preco:['Preço por categoria',[['Peças','Lona e pastilha de freio 11% mais caras','+R$ 0,04'],['Mão de obra','Hora da equipe 7% mais cara desde abril','+R$ 0,02'],['Pneus','Pneu novo 6% mais caro','+R$ 0,02']]],
  uso:['Uso por categoria',[['Pneus','64 pneus a mais na chuva','+R$ 0,03'],['Peças','Mais trocas de lona por km','+R$ 0,02'],['Socorro','31 chamados a mais','+R$ 0,02']]],
  frota:['Frota e km por categoria',[['Peças','Ativos com 8 anos ou mais trocam mais peças','+R$ 0,03'],['Mão de obra','Mais horas nos ativos mais velhos','+R$ 0,01'],['Pneus','Mais recapagem nos rodotrens antigos','+R$ 0,01']]]};
const step=k=>({list:{t:STEPS[k][0],r:'por km',rows:STEPS[k][1],more:'Ver as 5 categorias'}});
const CH_KM={t:'Custo por km por mês',ctls:['6 meses'],minis:[['Novembro','R$ 3,45','bad','+13%'],['Dez até o dia 17','R$ 3,53','bad','+17%']],
  line:{label:'Custo por km por mês, 2026 e 2025',cats:['Jun','Jul','Ago','Set','Out','Nov'],a:[2.83,2.82,2.85,3.13,3.30,3.45],b:[2.81,2.79,2.84,2.96,3.02,3.04],min:2.6,max:3.6,ticks:[[2.6,'R$ 2,6'],[3.1,'R$ 3,1'],[3.6,'R$ 3,6']],fill:'between',tap:5,bubble:'R$ 3,45 · +13%',bw:104},lg:LG(['2026'],['2025','b'])};
const cupq=()=>({pil:'Custo',t:'Variação do custo por km',per:PER,states:ST,
  kpis:[K_KM,{l:'Preço',ic:'currency-circle-dollar',v:'+R$ 0,08',c:'pago mais caro',tone:'bad'},{l:'Uso',ic:'wrench',v:'+R$ 0,06',c:'mais peças por km',tone:'bad'},{l:'Frota e km',ic:'truck',v:'+R$ 0,04',c:'ativos mais velhos',tone:'bad'}],
  chart:CH_KM,...step('preco'),alt:{uso:step('uso'),frota:step('frota')}});
/* 3 · Ativos acima do grupo */
const cuqm=()=>({pil:'Custo',t:'Ativos acima do grupo',per:PER,states:ST,
  kpis:[{l:'Acima do grupo',ic:'truck',v:'41',u:'de 668',c:'custo por km 20% acima',p:'6% da frota',tone:'wn'},
    {l:'A mais no ano',ic:'currency-circle-dollar',v:'R$ 1,80',u:'mi',c:'sobre a média do grupo',tone:'bad'},
    {l:'Há 6 meses',ic:'calendar-blank',v:'27',u:'de 41',c:'acima do grupo todo mês',p:'66% dos 41',tone:'wn'},
    {l:'Parte do custo',ic:'chart-bar',v:'31%',c:'em 12% dos ativos',tone:'m'}],
  chart:{t:'A mais por tipo e idade',ctls:['Valor'],minis:[['Rodotrem de 8 anos ou mais','R$ 0,68 mi','bad','38% do total'],['Peças','R$ 0,74 mi']],
    hbar:{label:'Custo a mais que o grupo por tipo e idade',max:0.68,tap:0,bubble:'14 ativos',rows:[['Rodotrem de 8 anos ou mais',0.68,'R$ 0,68 mi','on'],['Cavalo de 8 anos ou mais',0.52,'R$ 0,52 mi','on'],['Bitrem de 5 a 7 anos',0.28,'R$ 0,28 mi','on'],['Cavalo de 5 a 7 anos',0.20,'R$ 0,20 mi','on'],['Carreta de 8 anos ou mais',0.12,'R$ 0,12 mi','on']]}},
  list:{t:'Ativos que mais custam a mais',r:'no ano',rows:[['RDN4A10','Cavalo de 8 anos ou mais','R$ 121 mil','R$ 4,22 por km'],['RVD4A21','Rodotrem de 8 anos ou mais','R$ 117 mil','R$ 4,41 por km'],['TLS2A80','Cavalo de 8 anos ou mais','R$ 111 mil','R$ 4,30 por km']],more:'Ver os 41 ativos'}});
/* 4 · Ponto de troca */
const VDK=on=>[{l:'Trocar',v:'15',s:'R$ 560 mil',tone:'dg',on:on==='t'},{l:'Rever',v:'8',s:'R$ 180 mil',tone:'wn',on:on==='r'},{l:'Manter',v:'645',s:'no menor custo',tone:'ok',on:on==='m'}];
const ECO0={t:'Economia estimada com a troca',minis:[['5 primeiros','R$ 289 mil','ok','52%'],['Todos os 15','R$ 560 mil']],
  line:{label:'Economia acumulada na ordem de troca',cats:['1','','','','5','','','','','10','','','','','15'],a:[75,143,210,251,289,324,358,389,419,448,477,503,525,544,560],min:0,max:600,ticks:[[0,'0'],[300,'300 mil'],[600,'600 mil']],fill:'under',tap:4,bubble:'R$ 289 mil · 52%',bw:116},lg:'<span class="mut">Ativos na ordem de troca</span>'};
const ECO={...ECO0,minis:[['Até o orçamento','R$ 324 mil','ok','58%'],['Todos os 15','R$ 560 mil']],line:{...ECO0.line,cats:['1','','','','','6','','','','10','','','','','15'],tap:5,bubble:'58% da economia',bw:130}};
const TG=(L,keep)=>({...L,rows:L.rows.map(r=>[r[0],r[1]+window.CUTR.t4(r[0],keep),...r.slice(2)])});
const LT={t:'Ativos para trocar',r:'a mais no ano',rows:[['EXP1F47','Rodotrem de 11 anos','R$ 75 mil'],['RDN4A10','Cavalo de 11 anos','R$ 68 mil'],['RVD4A21','Rodotrem de 10 anos','R$ 67 mil'],['TRB7D43','Carreta de 11 anos','R$ 41 mil'],['TLS2A80','Cavalo de 10 anos','R$ 38 mil']],more:'Ver os 15 ativos'};
const LR={t:'Rever antes de trocar',r:'a mais no ano',rows:[['RVD7C02','Troca da caixa de câmbio em junho','R$ 33 mil'],['TLS6F09','Retífica do motor em setembro','R$ 27 mil'],['SUZ7A33','Troca do diferencial em agosto','R$ 26 mil'],['TRC4K55','Retífica do motor em abril','R$ 26 mil'],['EXP5D18','Embreagem e volante em outubro','R$ 21 mil']],more:'Ver os 8 ativos'};
const LM={t:'Manter',r:'a mais no ano',rows:[['TRC8A55','Cavalo de 11 anos','R$ 5 mil','2% acima do menor custo'],['TRB4C08','Carreta de 11 anos','R$ 4 mil','3% acima do menor custo'],['RDN2F19','Cavalo de 11 anos','R$ 3 mil','1% acima do menor custo'],['SUZ1D90','Cavalo de 10 anos','R$ 2 mil','1% acima do menor custo'],['VFL6B37','Cavalo de 10 anos','R$ 0','no menor custo']],more:'Ver os 645 ativos'};
const BAND=`<div class="md-orc" role="img" aria-label="Os 6 primeiros de 15 na ordem de troca, até o orçamento de 2027"><span class="md-orcs">${Array.from({length:15},(_,i)=>`<i class="${i<6?'in':''}"></i>`).join('')}</span><span><span class="mut">6 primeiros</span> <b>R$ 3,55 mi</b> · <span class="mut">Economia</span> <b>R$ 324 mil</b></span></div>`;
const cuvd=()=>({pil:'Custo',t:'Ponto de troca',per:PER,states:ST,order:['k3','band','list','chart'],band:BAND,k3:VDK('t'),list:TG(LT,0),chart:ECO,
  alt:{rever:{k3:VDK('r'),list:TG(LR,0),band:null},manter:{k3:VDK('m'),list:TG(LM,1),band:null},semorc:{chart:ECO0,band:`<div class="md-note"><span class="iv"><b>Veja a ordem de troca contra o orçamento</b><span class="mut">Cadastre o orçamento de renovação do ano</span></span><span class="lk" role="link">Cadastrar em Metas e alertas</span></div>`}}});
/* tapped indicator: Custo por km */
const kmdet=()=>({pil:'Custo',t:'Custo por km',per:PER,back:'Custo',order:['kpi1','chart','list'],kpi1:K_KM,chart:CH_KM,
  list:{t:'O que explica os R$ 0,18',r:'por km',rows:[['Preço','O mesmo consumo, pago mais caro','+R$ 0,08'],['Uso','Mais peças e horas a cada km','+R$ 0,06'],['Frota e km','Ativos mais velhos, com mais km rodados','+R$ 0,04']],more:'Ver a variação do custo por km'}});
/* 5 · Preço acima da referência: built from the notebook data (window.CUPR), so every scenario shows the same numbers */
const cupr=()=>{const {MOD,TL,MIL,LONA}=window.CUPR,SH={out:'Comprar de outro',neg:'Negociar',cont:'Contestar'};
  const mk=st=>{const m=MOD(st);
    if(m.none)return {order:['kpi1','chart'],kpi1:{l:'Pago acima da referência',ic:'receipt',v:'R$ 0',c:'nenhuma compra ou serviço acima',tone:'ok'},
      chart:{t:'Preço pago pela lona Fras-le 4707',hbar:{label:'Preço pago pela lona de freio por fornecedor',max:412,rows:m.item.rows.map(r=>[r[0],r[1],'R$ '+r[1]])}}};
    const keys=m.keys||['out','neg','cont'],sel=m.sel||(st==='negociar'?'neg':st==='contestar'?'cont':'out'),cur=keys.includes(sel)?sel:keys[0],t=m.tiles[cur];
    const top=m.rank.length>6?[...m.rank.slice(0,5),['Outros '+(m.rank.length-6+Number((m.rank[m.rank.length-1][0].match(/\d+/)||[1])[0])),m.rank.slice(5).reduce((x,r)=>x+r[1],0),'o']]:m.rank;
    return {order:['kpi1','k3','list','chart'],note:m.nostd?['Veja quantas horas cada oficina cobra acima do tempo padrão','Cadastre o tempo padrão de cada serviço','Cadastrar o tempo padrão']:null,
      kpi1:{l:'Pago acima da referência',ic:'receipt',v:'R$ '+m.tot,u:'mil',c:'em '+m.strip,tone:'bad'},
      k3:keys.length>1?keys.map(k=>({l:SH[k],v:MIL(m.tiles[k].v),s:m.tiles[k].n+' '+TL[k].u,tone:'tp',on:k===cur})):null,
      list:{t:TL[cur].n,r:'pago acima',rows:t.rows.map(a=>[a[0],(cur==='cont'?(m.nostd&&a[4]?a[4]:a[2]):(a[1]||a[2]))+window.CUTR.t5(a[0]),MIL(a[3])]),more:cur==='cont'?`Ver as ${t.n} oficinas`:`Ver as ${t.n} peças`},
      chart:{t:m.rankT?'Acima da referência por peça':'Acima da referência por fornecedor',minis:m.pe&&m.sv?[['Peças',MIL(m.pe)],['Serviço de oficina',MIL(m.sv)]]:null,
        hbar:{label:m.rankT||'Pago acima da referência por fornecedor e oficina',rows:top.map(r=>[r[0],r[1],MIL(r[1]),r[2]==='p'?'on':r[2]==='s'?'ext':''])}}};};
  const alt={};['negociar','contestar','nenhum','sopecas','soserv','semtempo','propria','filtro'].forEach(s=>{alt[s]=mk(s);});
  return {pil:'Custo',t:'Preço acima da referência',per:PER,states:ST,...mk('ok'),alt};};
/* 6 · Custo da espera: built from the notebook data (window.CUES) */
const cues=()=>{const {MOD,TL,MIL,HR}=window.CUES,SH={pec:'Repor estoque',ofi:'Cobrar oficina',apr:'Aprovação'};
  const J=window.HUBX.I,TGP=k=>k==='up'?`<span class="cu-tg bad">${J('arrow-up','s12')}piorando</span>`:k==='dn'?`<span class="cu-tg good">${J('arrow-down','s12')}melhorando</span>`:'<span class="cu-tg">estável</span>';
  const mk=st=>{const m=MOD(st);
    if(m.none)return {order:['kpi1'],kpi1:{l:'Horas esperando',ic:'hourglass-medium',v:'0',u:'h',c:'nenhum ativo parado esperando',tone:'ok'}};
    const cur=st==='oficina'?'ofi':st==='aprovacao'?'apr':'pec',t=m.t[cur],f=x=>m.nov?HR(x[3]):MIL(x[4]);
    const ix=m.nov?2:3,top=[...m.why.slice(0,5),['Outros motivos','o',m.why.slice(5).reduce((a,r)=>a+r[2],0),m.why.slice(5).reduce((a,r)=>a+r[3],0)]];
    return {order:['kpi1','k3','list','chart'],note:m.nov?['Veja quanto a espera custa em reais','Defina o valor da hora parada de cada tipo','Definir em Metas e alertas']:null,
      kpi1:m.nov?{l:'Parados esperando',ic:'hourglass-medium',v:m.h.toLocaleString('pt-BR'),u:'h',c:`em ${m.n} paradas`,tone:'bad'}:{l:'Parados esperando',ic:'hourglass-medium',v:'R$ '+m.v,u:'mil',c:`em ${HR(m.h)} parados`,tone:'bad'},
      k3:['pec','ofi','apr'].map(k=>({l:SH[k],v:m.nov?HR(m.t[k].h):MIL(m.t[k].v),s:m.t[k].n+' '+TL[k].u,tone:'tp',on:k===cur})),
      list:{t:TL[cur].n,r:m.nov?'horas esperando':'custo da espera',rows:t.rows.map(x=>[x[0],(x[1]||x[2])+TGP(x[5]),f(x)]),more:t.more},
      chart:{t:m.nov?'Horas esperando por motivo':'Custo da espera por motivo',hbar:{label:m.nov?'Horas esperando por motivo':'Custo da espera por motivo',rows:top.map(r=>[r[0].replace(/^Esperando (.)/,(x,y)=>y.toUpperCase()),m.nov?r[2]:r[3],m.nov?HR(r[2]):MIL(r[3]),r[1]==='o'?'':'on'])}}};};
  const alt={};['oficina','aprovacao','semvalor','nenhum','propria','filtro'].forEach(s=>{alt[s]=mk(s);});
  return {pil:'Custo',t:'Custo da espera',per:'1 a 17 dez',states:ST,...mk('ok'),alt};};
window.MOBDC={cures,cuev,cupq,cuqm,cuvd,kmdet,cupr,cues};
['cures','cuev','cupq','cuqm','cuvd','cupr','cues'].forEach(k=>MOBD.spec(k,window.MOBDC[k]));
})();
