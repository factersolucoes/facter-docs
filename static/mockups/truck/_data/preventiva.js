/* One data source for the preventive mockups (preventiva-agenda and preventiva-planos).
   Base Curitiba, today qui 26/11/2026. Every count on screen is derived from here:
   hero, filter chips, columns, list tabs, plan coverage, save dialog and cards.
   "Vencida" means overdue only; "vence hoje" counts as esta semana. */
(function(){
const TODAY={iso:'2026-11-26',short:'qui 26/11',day:'qui',label:'Hoje, qui 26/11'};
const BASE='Base Curitiba';

/* the words used on every screen */
const WORDS={schedule:'Marcar dia',reschedule:'Remarcar',include:'Incluir na OS',oil:'Troca de óleo e filtros',reading:'leitura do painel',join:'Juntar na mesma parada',joinAct:'Adiantar e juntar'};

/* shop capacity per day: free hours (0 = cheio, -1 = fechado) */
const SHOP={'2026-11-26':0,'2026-11-27':0,'2026-11-28':6,'2026-11-29':-1,'2026-11-30':18,'2026-12-01':22,'2026-12-02':28,'2026-12-03':3,'2026-12-04':32,'2026-12-05':8};
const shopText=d=>{const f=SHOP[d];return f===undefined?undefined:f===-1?'fechado':f===0?'cheio':`${f} h`;};
const shopDayInfo=()=>Object.fromEntries(Object.keys(SHOP).map(d=>[d,{text:shopText(d),off:SHOP[d]<=0}]));
/* the first day from today with at least `hours` free */
const firstFree=hours=>Object.keys(SHOP).sort().find(d=>SHOP[d]>=hours);
const WD=['dom','seg','ter','qua','qui','sex','sáb'];
const dayLabel=iso=>`${WD[new Date(iso+'T12:00:00Z').getUTCDay()]} ${iso.slice(8,10)}/${iso.slice(5,7)}`;

/* plans: what each one covers; vehicles total 118 in the base */
const FLEET=118;
const PLANS=[
  {id:'bit',g:'Modelos de conjunto',name:'Bitrem florestal',sub:'Cavalo 6×4 e 2 carretas de 3 eixos',to:'14 conjuntos',vehicles:42,n:7,upd:'hoje',isNew:1},
  {id:'rod',g:'Modelos de conjunto',name:'Rodotrem florestal',sub:'Cavalo 6×4, 2 carretas e dolly',to:'4 conjuntos',vehicles:16,n:8,upd:'02/11'},
  {id:'c64',g:'Tipos de veículo',name:'Cavalo 6×4 rodoviário',sub:'Cavalos fora dos conjuntos florestais',to:'22 cavalos',vehicles:22,n:4,upd:'15/08'},
  {id:'gra',g:'Tipos de veículo',name:'Carreta graneleira 3 eixos',sub:'Graneleiras e basculantes',to:'18 carretas',vehicles:18,n:3,upd:'20/10'},
  {id:'mk',g:'Modelos',name:'Volvo FMX 500 com munck',sub:'Caminhão com guindaste',to:'3 caminhões',vehicles:3,n:2,upd:'03/09'},
  {id:'sca',g:'Modelos',name:'Scania R 450',sub:'Cavalos da operação Suzano',to:'14 cavalos',vehicles:14,n:4,upd:'há 12 min',sap:1,sapPlan:'31207'}];
const NO_PLAN=[{name:'3 cavalos novos',sub:'QRT7A10, QRT7A11 e QRT7A12',vehicles:3,plates:[['QRT7A10','frota 851'],['QRT7A11','frota 852'],['QRT7A12','frota 853']],kind:'cavalos 6×4',match:'c64',why:'mesmo tipo, mesmos eixos'}];
const SAP_ORDER='4000131';

/* the agenda: one card per vehicle or set. parts = [plate, kind] in coupling order;
   prev = its preventives [vehicle label, preventive, state, due text, plan];
   state: over (overdue), week (due this week, including today), next, nokm */
const CARDS=[
  {id:'c320',name:'C-320',full:'Conjunto C-320',sub:'Cavalo QRT4B22 e 3 carretas',parts:[['QRT4B22','cav'],['RTF6K38','car'],['RTE1J77','car'],['SRK9H46','car']],
    where:'yard',os:'1042',since:'ontem às 14h',kmDay:640,plan:'bit',dur:'leva 5 h 10',
    prev:[['RTE1J77','Preventiva carreta 40 mil','over','Venceu há 1.850 km','1.850 km'],['RTE1J77','Lubrificação carreta 15 dias','week','Vence hoje'],['QRT4B22','Preventiva 20 mil','week','Vence em 1.200 km']],
    missing:'1 jogo de rebites, chega quinta'},
  {id:'dly',name:'DLY1J07',full:'Cavalo DLY1J07',sub:'Frota 812, transportadora JSL',parts:[['DLY1J07','cav']],where:'road',kmDay:640,plan:'c64',dur:'leva 4 h',
    prev:[['DLY1J07','Revisão 60 mil','over','Venceu há 4.300 km','4.300 km']],missing:'filtro de ar, sem estoque'},
  {id:'c207',name:'C-207',full:'Conjunto C-207',sub:'Cavalo QRT9D14 e 2 carretas',parts:[['QRT9D14','cav'],['RTC3B19','car'],['RTC3B20','car']],where:'yard',os:'1051',since:'hoje às 7h',plan:'bit',dur:'leva 2 h',
    prev:[['RTC3B19','Fueiros e barrotes','over','Venceu há 3 dias','3 dias'],['RTC3B19','Preventiva carreta 40 mil','over','Venceu há 900 km','900 km']]},
  {id:'c118',name:'C-118',parts:[['QRT7C10','cav'],['RTB2A41','car'],['RTB2A42','car']],where:'road',kmDay:650,plan:'rod',dur:'leva 1 h 30',
    prev:[['QRT7C10','Inspeção semanal do conjunto','week','sáb 28/11']],sched:{day:'2026-11-27',h:8}},
  {id:'q1a',name:'QRT1A09',parts:[['QRT1A09','cav']],where:'road',kmDay:710,plan:'c64',dur:'leva 1 h 10',prev:[['QRT1A09','Preventiva 20 mil','week','dom 29/11']]},
  {id:'rta',name:'RTA4A44',parts:[['RTA4A44','car']],where:'base',plan:'gra',dur:'leva 50 min',prev:[['RTA4A44','Lubrificação carreta 15 dias','week','dom 29/11']]},
  {id:'c072',name:'C-072',parts:[['QRT5F80','cav'],['RTG1H22','car']],where:'road',kmDay:580,plan:'mk',dur:'leva 50 min',prev:[['QRT5F80','Munck 250 h','next','seg 07/12']]},
  {id:'q9b',name:'QRT9B71',parts:[['QRT9B71','cav']],where:'road',kmDay:600,plan:'c64',dur:'leva 1 h 10',prev:[['QRT9B71','Preventiva 20 mil','next','qua 09/12']]},
  {id:'c044',name:'C-044',parts:[['QRT2E55','cav'],['RTD8F12','car'],['RTD8F13','car']],where:'road',kmDay:610,plan:'bit',dur:'leva 2 h 40',prev:[['QRT2E55','Revisão 60 mil','next','qui 10/12']]},
  {id:'q8c',name:'QRT8C12',parts:[['QRT8C12','cav']],where:'road',kmDay:560,plan:'c64',dur:'leva 1 h 10',prev:[['QRT8C12','Preventiva 20 mil','next','sáb 12/12']]},
  {id:'rtf',name:'RTF2D10',parts:[['RTF2D10','car']],where:'road',plan:'gra',dur:'leva 50 min',prev:[['RTF2D10','Lubrificação carreta 15 dias','next','sex 18/12']],sched:{day:'2026-12-14',h:7}},
  {id:'q6h',name:'QRT6H33',parts:[['QRT6H33','cav']],where:'road',kmDay:520,plan:'sca',dur:'leva 40 min',prev:[['QRT6H33','Cronotacógrafo','next','ter 15/12']],reg:1},
  {id:'rtb',name:'RTB5D30',parts:[['RTB5D30','car']],where:'road',plan:'gra',dur:'leva 40 min',prev:[['RTB5D30','Fueiros e barrotes','next','qua 16/12']]},
  {id:'c260',name:'C-260',parts:[['QRT6A21','cav'],['RTH4C10','car'],['RTH4C11','car']],where:'road',kmDay:630,plan:'bit',dur:'leva 3 h 10',prev:[['RTH4C10','Preventiva carreta 40 mil','next','qui 17/12']]},
  {id:'q2f',name:'QRT2F44',parts:[['QRT2F44','cav']],where:'road',kmDay:590,plan:'c64',dur:'leva 1 h',prev:[['QRT2F44','Ar-condicionado','next','ter 22/12']]},
  {id:'srt',name:'SRT2C55',parts:[['SRT2C55','car']],where:'road',plan:'gra',prev:[['SRT2C55','Sem leitura de km','nokm','desde 12/10']],nokm:{kind:'none',since:'12/10',waiting:3}},
  {id:'rtc',name:'RTC9K21',parts:[['RTC9K21','car']],where:'road',plan:'gra',prev:[['RTC9K21','Km a conferir','nokm','desde ontem']],nokm:{kind:'jump',reading:'412.900 km',jump:'9.800 km em um dia',who:'Motorista',when:'ontem às 18h',last:'403.100 km em ter 24/11'}},
];
const DONE=[
  {id:'d1',name:'C-512',parts:[['QRT6M30','cav'],['RTN2B11','car']],svc:'Preventiva carreta 40 mil',when:'feita ter 24/11',os:'1031',dur:'levou 2 h 50',partial:{done:['Rolamentos de cubo','Lonas de freio, eixos 1 a 3','Torque das rodas'],missing:'Buchas da suspensão',km:'412.300 km'}},
  {id:'d2',name:'QRT3K18',parts:[['QRT3K18','cav']],svc:'Lubrificação carreta 15 dias',when:'feita seg 23/11',os:'1027',dur:'levou 40 min'}];

const RANK={over:0,week:1,next:2,nokm:3};
const worst=c=>c.prev.reduce((a,p)=>RANK[p[2]]<RANK[a[2]]?p:a,c.prev[0]);
const groupOf=c=>worst(c)[2];
const byGroup=g=>CARDS.filter(c=>groupOf(c)===g);
const overduePrev=()=>CARDS.reduce((a,c)=>a+c.prev.filter(p=>p[2]==='over').length,0);
const counts=()=>{const over=byGroup('over'),week=byGroup('week'),next=byGroup('next'),nokm=byGroup('nokm');
  const sched=CARDS.filter(c=>c.sched&&groupOf(c)!=='nokm'),shop=CARDS.filter(c=>c.where==='yard');
  return {overPrev:overduePrev(),over:over.length,overYard:over.filter(c=>c.where==='yard').length,week:week.length,next:next.length,nokm:nokm.length,
    all:over.length+week.length+next.length+nokm.length,todo:over.length+week.length+next.length-sched.length-shop.length,sched:sched.length,shop:shop.length,done:DONE.length};};
/* stages of the board */
const stage=c=>c.where==='yard'?'shop':c.sched?'sched':'todo';
const stageIds=k=>k==='done'?DONE.map(d=>d.id):CARDS.filter(c=>groupOf(c)!=='nokm'&&stage(c)===k).map(c=>c.id);
/* plan stats */
const planState=id=>{const o=CARDS.reduce((a,c)=>a+(c.plan===id?c.prev.filter(p=>p[2]==='over').length:0),0);
  const w=CARDS.reduce((a,c)=>a+(c.plan===id?c.prev.filter(p=>p[2]==='week').length:0),0);
  return o?['d',`${o} ${o>1?'vencidas':'vencida'}`]:w?['w',`${w} ${w>1?'vencem':'vence'} esta semana`]:['','Em dia'];};
const covered=(withBit=true)=>PLANS.filter(p=>withBit||p.id!=='bit').reduce((a,p)=>a+p.vehicles,0);
const noKmByPlan=id=>CARDS.filter(c=>c.plan===id&&c.nokm).length;
const plansWithOverdue=(withBit=true)=>PLANS.filter(p=>(withBit||p.id!=='bit')&&planState(p.id)[0]==='d').length;

window.FX_DATA={TODAY,BASE,WORDS,SHOP,shopText,shopDayInfo,firstFree,dayLabel,FLEET,PLANS,NO_PLAN,SAP_ORDER,CARDS,DONE,worst,groupOf,byGroup,counts,stage,stageIds,planState,covered,noKmByPlan,plansWithOverdue,
  card:id=>CARDS.find(c=>c.id===id)||DONE.find(c=>c.id===id)};
})();
