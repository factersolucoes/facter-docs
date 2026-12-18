/* Ativos on the phone: the same numbers as the notebook pages, in the "Analytics no celular" pattern (mobd.js) */
(()=>{
const {LG}=window.MOBD;
const PER='1 a 13 dez';
const K_DISP={l:'Disponibilidade',ic:'gauge',v:'91,4',u:'%',c:'era 92,2% em 2025',p:'−0,8 p.p.',tone:'bad',dir:'down'};
const CH_DISP={t:'Disponibilidade por mês',ctls:['6 meses'],minis:[['Dezembro','91,4%','bad','−1,6 p.p. da meta'],['Meta','93%']],
  line:{label:'Disponibilidade por mês contra a meta de 93%',cats:['Jul','Ago','Set','Out','Nov','Dez'],a:[94.1,93.8,93.5,92.6,91.9,91.4],b:[93.9,93.6,93.4,92.9,92.3,92.2],min:90,max:96,ticks:[[90,'90%'],[93,'93%'],[96,'96%']],ref:93,fill:'under',ftone:'soft',tap:5,bubble:'91,4%',bw:56},lg:LG(['2026'],['2025','b'],['Meta 93%','ref'])};
const flres=()=>({pil:'Ativos',t:'Ativos',per:PER,
  kpis:[K_DISP,{l:'Km por ativo',ic:'road-horizon',v:'8.900',u:'km',c:'−280 km vs 2025',p:'−3%',tone:'bad',dir:'down'},{l:'Km entre falhas',ic:'wrench',v:'18.400',u:'km',c:'+1.100 km vs 2025',p:'+6%',tone:'ok',dir:'up'},{l:'Idade média',ic:'calendar-blank',v:'6,1',u:'anos',c:'era 5,8 anos em 2025',p:'+5%',tone:'bad',dir:'up'}],
  chart:CH_DISP,more:{t:'Para entender melhor',rows:[['Disponibilidade por transportadora','Rota Verde em 88,2%, a mais baixa entre as transportadoras'],['Idade e renovação','Cavalos de 2016 e 2017 param o dobro dos mais novos'],['Confiabilidade','Freio dos rodotrens 2017 lidera as panes']]}});
const dispdet=()=>({pil:'Ativos',t:'Disponibilidade',per:PER,back:'Ativos',order:['kpi1','chart','list'],kpi1:K_DISP,chart:CH_DISP,
  list:{t:'O que explica os 1,6 p.p. abaixo da meta',rows:[['Rota Verde parada por lona','7 rodotrens esperando lona em Água Clara','−0,9 p.p.'],['Cavalos acima da idade','23 cavalos de 2016 e 2017 param o dobro','−0,7 p.p.'],['Chuva','Estradas internas fechadas em 6 dias','−0,3 p.p.']],more:'Ver a variação da disponibilidade'}});
window.MOBDA={flres,dispdet};
})();
