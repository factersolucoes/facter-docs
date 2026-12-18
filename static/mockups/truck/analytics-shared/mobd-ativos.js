/* Ativos on the phone: the same numbers as the notebook pages, in the "Analytics no celular" pattern (mobd.js) */
(()=>{
const {LG}=window.MOBD;
const PER='Este mês';
const ERRO={icon:'cloud-x',title:'Não deu para carregar os números agora',line:'Tente de novo em instantes, com os mesmos filtros',act:'Tentar de novo'};
const PERM={icon:'lock-simple',title:'Esta página mostra valores que você não pode ver',line:'Peça a permissão "Ver custos" a quem administra a empresa'};
const PERMI={icon:'lock-simple',title:'Você não vê os indicadores de Ativos',line:'Peça a permissão Ver indicadores a quem administra a empresa'};
const K_DISP={l:'Disponibilidade',ic:'gauge',v:'91,4',u:'%',c:'era 92,2% em 2025',p:'−0,8 p.p.',tone:'bad',dir:'down'};
const K_KEF={l:'Km entre falhas',ic:'wrench',v:'18.400',u:'km',c:'+1.100 km vs 2025',p:'+6%',tone:'ok',dir:'up'};
const K_IDADE={l:'Idade média',ic:'calendar-blank',v:'6,1',u:'anos',c:'era 5,8 anos em 2025',p:'+5%',tone:'bad',dir:'up'};
const CH_DISP={t:'Disponibilidade por mês',ctls:['6 meses'],minis:[['Dezembro até o dia 13','91,4%','bad','−1,6 p.p. da meta'],['Meta','93%']],
  line:{label:'Disponibilidade por mês contra a meta de 93%',cats:['Jul','Ago','Set','Out','Nov','Dez'],a:[94.1,93.8,93.5,92.6,91.9,91.4],b:[93.9,93.6,93.4,92.9,92.3,92.2],min:90,max:96,ticks:[[90,'90%'],[93,'93%'],[96,'96%']],ref:93,fill:'under',ftone:'soft',tap:5,bubble:'91,4%',bw:56},lg:LG(['2026'],['2025','b'],['Meta 93%','ref'])};
const flres=()=>({pil:'Ativos',t:'Ativos',per:PER,
  kpis:[K_DISP,{l:'Utilização',ic:'road-horizon',v:'78',u:'%',c:'era 81% em 2025',p:'−3 p.p.',tone:'bad',dir:'down'},K_KEF,K_IDADE],
  chart:CH_DISP,more:{t:'Para entender melhor',rows:[['Disponibilidade por transportadora','Rota Verde em 88,2%, a mais baixa entre as transportadoras'],['Idade e renovação','Cavalos de 2016 e 2017 param o dobro dos mais novos'],['Confiabilidade','Freio dos rodotrens 2017 lidera as panes']]}});
const dispdet=()=>({pil:'Ativos',t:'Disponibilidade',per:PER,back:'Ativos',order:['kpi1','chart','list'],kpi1:K_DISP,chart:CH_DISP,
  list:{t:'O que explica os 1,6 p.p. abaixo da meta',rows:[['Rota Verde parada por lona','7 rodotrens esperando lona em Água Clara','−0,9 p.p.'],['Cavalos acima da idade','23 cavalos de 2016 e 2017 param o dobro','−0,7 p.p.'],['Chuva','Estradas internas fechadas em 6 dias','−0,3 p.p.']],more:'Ver a variação da disponibilidade'}});
/* 1 · Disponibilidade */
const fldisp=()=>({pil:'Ativos',t:'Disponibilidade',per:PER,
  states:{vazio:{icon:'truck',tone:'tp',title:'A disponibilidade aparece quando houver ativos cadastrados',line:'Cadastre os veículos ou importe a carteira',act:'Cadastrar ativos'},perm:PERM,erro:ERRO},
  kpis:[K_DISP,{l:'Abaixo do contrato',ic:'users-three',v:'4',u:'de 7',c:'transportadoras',tone:'bad'},{l:'Parados agora',ic:'truck',v:'38',u:'de 668',c:'14 esperando peça',tone:'m'},{l:'Rota Verde',ic:'warning',v:'1,0',u:'p.p.',c:'dos 1,6 abaixo da meta',tone:'bad'}],
  chart:{t:'Distância do contrato',ctls:['Transportadora'],minis:[['Rota Verde','88,2%','bad','contrato de 94%'],['Abaixo do contrato','4 de 7']],
    hbar:{label:'Disponibilidade de cada transportadora contra o contrato',max:5.8,tap:0,bubble:'88,2% · contrato 94%',rows:[['Rota Verde',5.8,'−5,8 p.p.','bad'],['TransLeste',0.8,'−0,8 p.p.','bad'],['Via Florestal',0.4,'−0,4 p.p.','bad'],['Trans Ribas',0.1,'−0,1 p.p.','bad'],['Expresso Pantanal',0.1,'+0,1 p.p.','ok'],['Outras 3',null,'+0,4 a +1,8 p.p.']]}},
  list:{t:'Paradas mais longas em 12 meses',rows:[['TLS4D31','Reparo de pneus e rodagem','20 dias'],['EXP7B95','Esperando lona de freio','19 dias'],['RTV7H75','Esperando mecânico','8 dias']],more:'Ver as 5.102 paradas'}});
/* 1d · Paradas */
const flpar=()=>({pil:'Ativos',t:'Paradas',per:'Novembro',
  states:{vazio:{icon:'calendar-check',title:'Nenhuma parada no período',line:'As paradas vêm das OS e dos períodos em que o ativo ficou fora de operação'},semres:{icon:'magnifying-glass',title:'Nenhuma parada esperando a oficina neste recorte',line:'As 8 paradas do recorte foram por outras causas',act:'Ver todas as causas'},erro:ERRO,perm:PERMI},
  kpis:[{l:'Horas paradas',ic:'timer',v:'38.455',u:'h',c:'7.510 a mais que a média',tone:'bad'},{l:'Paradas',ic:'truck',v:'540',c:'em novembro',tone:'m'},{l:'Reparo',ic:'wrench',v:'16.151',u:'h',c:'42% das horas',tone:'m'},{l:'Esperando peça',ic:'package',v:'15.767',u:'h',c:'41% das horas',tone:'wn'}],
  chart:{t:'Horas paradas por motivo',hbar:{label:'Horas paradas por motivo em novembro',tap:1,bubble:'15.767 h · 41%',rows:[['Reparo',16151,'16.151 h','on'],['Esperando peça',15767,'15.767 h','on'],['Esperando a oficina',3038,'3.038 h','on'],['Socorro',1807,'1.807 h','on'],['Outros',1692,'1.692 h']]}},
  list:{t:'Paradas mais longas',rows:[['TLS2A80','Reparo de motor','20 dias'],['TRC9D20','Esperando cuíca','19 dias'],['EXP1F47','Reparo de motor','10 dias e 13 horas']],more:'Ver as 540 paradas'}});
/* 2 · Confiabilidade */
const flconf=()=>({pil:'Ativos',t:'Confiabilidade',per:PER,
  states:{vazio:{icon:'wrench',title:'O km entre falhas aparece com 90 dias de km lido ou 20 falhas',line:'Enquanto isso, a disponibilidade já vale'},erro:ERRO,um:{icon:'info',tone:'tp',title:'Só 1 falha até agora',line:'A comparação por grupo aparece a partir de 20 falhas. Hoje é 1.'}},
  kpis:[K_KEF,{l:'Falhas',ic:'warning',v:'142',c:'eram 136 em 2025',p:'+4%',tone:'bad',dir:'up'},{l:'Falhas de freio',ic:'warning',v:'44',c:'eram 35 em 2025',p:'+26%',tone:'bad',dir:'up'},{l:'Rodotrem 2017',ic:'truck',v:'9.800',u:'km',c:'entre uma falha e outra',tone:'bad'}],
  chart:{t:'Km entre falhas por mês',ctls:['6 meses'],minis:[['Dezembro até o dia 13','18.400 km','bad','8% abaixo da meta'],['Meta','20 mil km']],
    line:{label:'Km entre falhas por mês contra a meta de 20 mil km',cats:['Jul','Ago','Set','Out','Nov','Dez'],a:[20.8,20.4,20.1,19.2,18.7,18.4],b:[19.6,19.2,18.8,17.9,17.5,17.3],min:16,max:22,ticks:[[16,'16 mil'],[19,'19 mil'],[22,'22 mil']],ref:20,fill:'between',tap:5,bubble:'18.400 km',bw:76},lg:LG(['2026'],['2025','b'],['Meta 20 mil km','ref'])},
  list:{t:'Falhas por sistema',rows:[['Freio','Lona, tambor, cuíca e válvula','44 falhas','eram 35','bad'],['Pneu e rodagem','','30 falhas'],['Suspensão','','22 falhas']],more:'Ver os 31 ativos com falha'}});
/* 3 · Idade e renovação */
const flidade=()=>({pil:'Ativos',t:'Idade e renovação',per:PER,
  states:{vazio:{icon:'calendar-blank',tone:'tp',title:'A renovação aparece com a data de compra de cada ativo',line:'Importe a carteira com o ano e a data de compra',act:'Importar carteira'},erro:ERRO},
  kpis:[K_IDADE,{l:'Acima da idade',ic:'truck',v:'29',u:'de 668',c:'23 cavalos e 6 rodotrens',tone:'wn'},{l:'Custo a mais',ic:'currency-circle-dollar',v:'R$ 68',u:'mil/mês',c:'contra o mesmo tipo',tone:'bad'},{l:'Disponibilidade',ic:'gauge',v:'−0,7',u:'p.p.',c:'nos ativos acima da idade',tone:'bad'}],
  chart:{t:'Paradas corretivas por cavalo',ctls:['Cavalo'],minis:[['8 anos ou mais','8,0 a 9,0','bad','paradas por cavalo'],['Renovar','aos 8 anos']],
    hbar:{label:'Paradas corretivas por cavalo, por idade',max:9,tap:4,bubble:'70% mais que os outros cavalos',rows:[['Até 5 anos',4.43,'4,4'],['5 a 6 anos',5.6,'5,6'],['6 a 7 anos',6.4,'6,4'],['7 a 8 anos',7.1,'7,1'],['8 a 9 anos',8.0,'8,0','bad'],['9 anos ou mais',9.0,'9,0','bad']]}},
  list:{t:'Acima da idade por transportadora',r:'a mais por mês',rows:[['Rodo Norte','14 cavalos de 2016 a 2017','R$ 37 mil'],['Rota Verde','9 cavalos de 2016 a 2018','R$ 24 mil'],['Trans Ribas','4 rodotrens de 2012 a 2014','R$ 5 mil']],more:'Ver os 29 ativos acima da idade'}});
/* 4 · Utilização e tamanho da frota */
const fltam=()=>({pil:'Ativos',t:'Utilização e tamanho',per:PER,
  states:{vazio:{icon:'road-horizon',title:'O km por ativo aparece com 30 dias de km lido',line:'A reserva sai da reserva planejada de cada unidade'},erro:ERRO},
  kpis:[{l:'Km por ativo',ic:'road-horizon',v:'8.900',u:'km',c:'−280 km vs 2025',p:'−3%',tone:'bad',dir:'down'},{l:'Reserva',ic:'truck',v:'12',u:'de 18',c:'Ribas do Rio Pardo sem reserva',tone:'bad'},{l:'Três Lagoas',ic:'warning',v:'7.600',u:'km',c:'por ativo',p:'15% abaixo da média',tone:'bad'},{l:'Abaixo da média',ic:'gauge',v:'2',u:'de 5',c:'Três Lagoas e Selvíria',tone:'wn'}],
  chart:{t:'Km por ativo por unidade',minis:[['Média','8.900 km'],['Três Lagoas','7.600 km','bad','−15%']],
    hbar:{label:'Km por ativo por unidade',max:10400,tap:4,bubble:'era 7.900 km em 2025',rows:[['Ribas do Rio Pardo',10400,'10.400 km','on'],['Água Clara',9600,'9.600 km','on'],['Inocência',9100,'9.100 km','on'],['Selvíria',8700,'8.700 km','on'],['Três Lagoas',7600,'7.600 km','bad']]}},
  list:{t:'Reserva por unidade',rows:[['Ribas do Rio Pardo','0 de 4 planejados','falta 4','','bad'],['Água Clara','3 de 4 planejados','falta 1'],['Inocência','2 de 3 planejados','falta 1']],more:'Ver as 5 unidades'}});
/* 5 · Recorte: parados por lona */
const flrec=()=>({pil:'Ativos',t:'Parados por lona',per:'Agora',back:'Disponibilidade',
  states:{vazio:{icon:'magnifying-glass',title:'Nenhum ativo da TransLeste parado por lona agora',line:'Tire um filtro para ver os outros parados'},erro:ERRO},
  kpis:[{l:'Parados',ic:'truck',v:'7',u:'rodotrens',c:'da Rota Verde',tone:'bad'},{l:'Custo da espera',ic:'currency-circle-dollar',v:'R$ 58',u:'mil',c:'até agora',tone:'bad'},{l:'Sem pedido de lona',ic:'package',v:'4',u:'de 7',c:'pedir no Truck',tone:'wn'},{l:'Lona chega',ic:'calendar-blank',v:'18/12',c:'para 3 rodotrens',tone:'m'}],
  chart:{t:'Custo da espera por ativo',hbar:{label:'Custo da espera por ativo',max:12.8,tap:3,bubble:'Sem pedido de lona',rows:[['SUZ4E21 · 9 dias',12.8,'R$ 12,8 mil','on'],['RVD4A21 · 8 dias',11.3,'R$ 11,3 mil','on'],['RVD7C02 · 7 dias',9.9,'R$ 9,9 mil','on'],['RVD1B09 · 6 dias',8.5,'R$ 8,5 mil','wn'],['RVD2F44 · 5 dias',7.1,'R$ 7,1 mil','wn'],['Outros 2',null,'R$ 8,4 mil']]}},
  list:{t:'Pedidos de lona',rows:[['Freios Sul','Chega em 18/12','3 rodotrens'],['Sem pedido','Pedir lona no Truck','4 rodotrens','','wn']],more:'Ver os 7 rodotrens'}});
/* 6 · Ficha do ativo */
const K_FCUSTO={l:'Manutenção por km',ic:'currency-circle-dollar',v:'R$ 4,10',c:'média de R$ 3,13',p:'+31%',tone:'bad',dir:'up'};
const fichaK=c=>[{l:'Disponibilidade',ic:'gauge',v:'92,0',u:'%',c:'média de 93,2%',p:'−1,2 p.p.',tone:'bad',dir:'down'},{l:'Paradas',ic:'truck',v:'17',c:'média de 9',p:'+8',tone:'bad',dir:'up'},c,{l:'Parado agora',ic:'warning',v:'9',u:'dias',c:'esperando lona de freio',tone:'bad'}];
const flficha=()=>({pil:'Ativos',t:'SUZ4E21',per:'12 meses',back:'Ativos',
  states:{primeiro:{icon:'info',tone:'tp',title:'TRK5A10 está na frota há 3 semanas',line:'Disponibilidade e paradas aparecem desde o primeiro dia, custo por km com 30 dias'}},
  kpis:fichaK(K_FCUSTO),alt:{perm:{kpis:fichaK({l:'Manutenção por km',ic:'lock-simple',v:'Sem acesso',c:'valor só com a permissão Ver custos',tone:'m'})}},
  chart:{t:'Disponibilidade do SUZ4E21',ctls:['6 meses'],minis:[['Outubro','85,2%','bad','2 paradas por lona'],['Contrato','94%']],
    line:{label:'Disponibilidade do SUZ4E21 contra a média de todos os ativos',cats:['Jun','Jul','Ago','Set','Out','Nov'],a:[90,97.3,95.4,93.3,85.2,90],b:[94.4,94.1,93.8,93.5,92.6,91.9],min:80,max:100,ticks:[[80,'80%'],[90,'90%'],[100,'100%']],ref:94,fill:'under',ftone:'soft',tap:4,bubble:'85,2%',bw:56},lg:LG(['SUZ4E21'],['Média de todos os ativos','b'],['Contrato 94%','ref'])},
  list:{t:'Paradas em 12 meses',rows:[['04/12','Esperando lona de freio','9 dias','parado agora','bad'],['17/11','Reparo de alternador','1 dia'],['05/11','Reparo de pneus e rodagem','2 dias']],more:'Ver as 17 paradas'}});
/* 7 · Peças e estoque, vindo de Ativos */
const flpecas=()=>({pil:'Peças',t:'Faltas',per:PER,back:'Parados por lona',
  kpis:[{l:'Faltas que pararam ativo',ic:'package',v:'6',c:'todas em Água Clara',tone:'bad'},{l:'Dias de ativo parado',ic:'truck',v:'41',c:'7 ativos esperando',tone:'m'},{l:'Custo da espera',ic:'currency-circle-dollar',v:'R$ 58',u:'mil',c:'pela hora parada',tone:'bad'},{l:'Lona em estoque',ic:'package',v:'4',c:'mínimo de 12',tone:'bad'}],
  chart:{t:'Estoque de lona de freio',ctls:['Água Clara'],minis:[['Hoje','4 lonas','bad','abaixo do mínimo'],['Mínimo','12 lonas']],
    line:{label:'Estoque de lona de freio em Água Clara por semana',cats:['02/11','09/11','16/11','23/11','30/11','07/12'],a:[14,9,6,3,0,4],b:[25,22,23,21,24,22],min:0,max:30,ticks:[[0,'0'],[15,'15'],[30,'30']],ref:12,fill:'under',ftone:'soft',tap:1,bubble:'Faltas desde 09/11',bw:112},lg:LG(['2026'],['2025','b'],['Mínimo 12','ref'])},
  list:{t:'Faltas no período',rows:[['06/12','2 ativos parados','17 dias'],['04/12','1 ativo parado','7 dias'],['03/12','1 ativo parado','6 dias']],more:'Ver as 6 faltas'}});
/* 10 · Por quê? and 11 · Decisão e efeito: the small fleet of the investigation demo (22 assets, goal of 94%) */
const K_D22={l:'Disponibilidade',ic:'gauge',v:'92,6',u:'%',c:'meta geral de 94%',p:'−0,4 p.p. vs 2025',tone:'bad',dir:'down'};
const K_P22={l:'Parados agora',ic:'truck',v:'3',u:'de 22',c:'2 esperando peça',tone:'m'};
const pqa=()=>({pil:'Ativos',t:'Ativos',per:'Últimos 30 dias',
  states:{erro:{icon:'cloud-x',title:'Não deu para responder agora',line:'As respostas de cima continuam valendo',act:'Tentar de novo'},semos:{icon:'info',tone:'tp',title:'A parada de 06/12 não tem OS no Truck',line:'O motorista registrou a parada pelo checklist e ninguém abriu OS',act:'Abrir o JBA1C23 no Truck'}},
  kpis:[K_D22,K_P22,{l:'João Batista',ic:'users-three',v:'50',u:'%',c:'contrato de 90%',p:'−1,8 p.p.',tone:'bad',dir:'down'},{l:'Espera da turbina',ic:'currency-circle-dollar',v:'R$ 24',u:'mil',c:'Rota Sul em 30 dias',tone:'bad'}],
  order:['kpis','list'],list:{t:'Precisa de atenção',r:'em 30 dias',rows:[['Agregado João Batista','Em 50%, abaixo do contrato de 90%','−1,8 p.p.','há 9 dias'],['Transportadora Rota Sul','Cavalo esperando turbina há 7 dias','−0,3 p.p.','há 8 dias'],['4 cavalos acima da idade','Idade de renovação de 8 anos','−0,2 p.p.','há 2 meses']],more:'Ver por quê'}});
const efb=()=>({pil:'Ativos',t:'Ativos',per:'Últimos 30 dias',
  states:{vazio:{icon:'check-circle',title:'Nenhuma ação em andamento',line:'Quem marca Vamos agir num cartão de Precisa de atenção acompanha o efeito aqui'},erro:{icon:'cloud-x',title:'Não deu para carregar as ações agora',line:'Tente de novo em instantes',act:'Tentar de novo'}},
  kpis:[K_D22,K_P22,{l:'Rota Sul',ic:'users-three',v:'94,0',u:'%',c:'era 91,2% antes da ação',p:'+2,6 p.p. vs 2025',tone:'ok',dir:'up'},{l:'Custo da espera',ic:'currency-circle-dollar',v:'R$ 2',u:'mil',c:'eram R$ 24 mil',tone:'ok'}],
  chart:{t:'Disponibilidade da Rota Sul',minis:[['30 dias antes','91,2%'],['30 dias depois','94,0%','ok','+2,6 p.p. vs 2025']],
    line:{label:'Disponibilidade da Rota Sul antes e depois da ação',cats:['Ago','Set','Out','Nov','Dez','Jan'],a:[93.8,93.5,93.1,92.4,91.0,94.0],b:[93.4,93.2,92.9,92.6,92.8,93.0],min:90,max:96,ticks:[[90,'90%'],[93,'93%'],[96,'96%']],ref:93,fill:'between',tap:5,bubble:'94,0% · +2,6 p.p.',bw:104},lg:LG(['2026'],['2025','b'],['Contrato 93%','ref'])},
  list:{t:'Precisa de atenção',r:'em 30 dias',rows:[['Agregado João Batista','Em 50%, abaixo do contrato de 90%','−1,8 p.p.'],['4 cavalos acima da idade','Idade de renovação de 8 anos','−0,2 p.p.']],more:'Ver por quê'}});
/* 13 · Ativos com falha, vindo de Confiabilidade */
const FDV={icon:'wrench',title:'Nenhuma falha de freio registrada no período',line:'As falhas vêm das OS corretivas com o sistema Freio'},FDS={icon:'magnifying-glass',title:'Nenhuma falha de freio em Selvíria neste período',line:'As 8 falhas de freio do período foram nas outras unidades',act:'Ver todas as unidades'},FDE={icon:'cloud-x',title:'Não deu para carregar as falhas agora',line:'Tente de novo em instantes, com os mesmos filtros',act:'Tentar de novo'};
const fd=()=>({pil:'Ativos',t:'Ativos com falha',per:'Este mês',back:'Confiabilidade',
  states:{'a-load':'loading','b-load':'loading','a-vazio':FDV,'b-vazio':FDV,'a-semres':FDS,'b-semres':FDS,'a-erro':FDE,'b-erro':FDE,'a-perm':PERMI,'b-perm':PERMI},
  kpis:[{l:'Falhas de freio',ic:'warning',v:'8',c:'3 no mesmo período de 2025',p:'+5',tone:'bad',dir:'up'},{l:'Ativos com falha',ic:'truck',v:'6',u:'de 22',c:'2 com mais de uma',tone:'m'},{l:'Voltaram',ic:'arrows-clockwise',v:'2',u:'de 8',c:'em menos de 30 dias',tone:'bad'},{l:'Preventiva vencida',ic:'calendar-check',v:'3',u:'de 8',c:'quebraram com ela vencida',tone:'wn'}],
  chart:{t:'Falhas de freio por componente',minis:[['Lona de freio','5 de 8'],['Duração das lonas','21 mil km']],hbar:{label:'Falhas de freio por componente',tap:0,bubble:'5 das 8 falhas',rows:[['Lona de freio',5,'5','on'],['Tambor',2,'2','on'],['Sem componente na OS',1,'1']]}},
  list:{t:'Os 6 ativos com falha de freio',rows:[['RKE7C31','Parado, esperando lona','2 falhas','','bad'],['RTS2B40','Rodando','2 falhas'],['JBA1C23','Rodando','1 falha']],more:'Ver os 6 ativos'}});
window.MOBDA={flres,dispdet};
const P={flres,fldisp,flpar,flconf,flidade,fltam,flrec,flficha,flpecas,pqa,efb,fd};
Object.keys(P).forEach(k=>MOBD.spec(k,P[k]));
})();
