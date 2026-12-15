/* Truck records that own a dated value: the same value Metas e alertas lists and edits */
(()=>{
const IB=new URL('../_kit/icons/',location.href).href;
const ic=(n,c='s16')=>`<span class="ic ${c}" style="--i:url(${IB}${n}.svg)"></span>`;
const B=(l,o={})=>`<span class="fx-btn ${o.v||'default'} ${o.sm?'sm':''} ${o.dis?'dis':''}">${o.spin?'<span class="fx-spin"></span>':''}${o.i?ic(o.i):''}${l}</span>`;
const TODAY='15/12/2026';
const META='../analytics-ativos-fluxos/index.html?nav=1#metas';
/* a dated value: value, since, history; editing turns it into fields in place */
const hist=rows=>`<div class="vdh">${rows.map(h=>`<div><b>${h[0]}</b><span>${h[1]}</span><span class="mu">${h[2]}</span></div>`).join('')}</div>`;
const vrow=o=>{const ph=o.ph;
  if(o.ed){const e=o.ed;return `<div class="vdr ed ${ph?'ph':''}">${o.l?`<div class="vdl">${o.l}</div>`:''}<div class="vdf">${e.fields}<div class="vdb">${B('Cancelar',{v:'outline',sm:!ph})}${B(e.save||'Salvar',{sm:!ph,dis:e.dis,spin:e.spin})}</div></div>${e.note?`<div class="vdn">${e.note}</div>`:''}</div>`;}
  return `<div class="vdr ${ph?'ph':''}">${o.l?`<div class="vdl">${o.l}${o.help?`<em>${o.help}</em>`:''}</div>`:''}<div class="vdv">${o.vh||`<span class="vdval ${o.ro?'ro':''} ${o.big?'big':''}">${o.v}${o.ro?'':ic('pencil-simple','s14 pen')}</span>`}</div><div class="vds">${o.s}${ph&&o.hist?`<span class="vdhk">${ic('clock-counter-clockwise','s12')}Histórico</span>`:''}</div>${!ph?`<span class="vdhb">${o.hist?`${ic('clock-counter-clockwise','s14')}${o.hist.length}`:''}</span>`:''}${o.open&&o.hist?hist(o.hist):''}</div>`;};
const fld=(label,val,o={})=>`<div class="vdfl ${o.w||''}">${FX.input({label,value:val,state:o.err?'error':o.focus?'focus':'',icon:o.icon,select:o.select,help:o.err})}</div>`;
const island=(t,body,o={})=>`<section class="fx-card app isl2 ${o.cls||''}">${t?`<div class="ih"><h3>${t}</h3>${o.right||''}</div>`:''}${o.sub?`<p class="isub">${o.sub}</p>`:''}${body}</section>`;
const head=(ini,name,sub,badge,right)=>`<section class="fx-card app hd2"><span class="av2">${ini}</span><div class="hdt"><div class="hdn"><b>${name}</b>${badge||''}</div><span>${sub}</span></div>${right||''}</section>`;
const permNote=`<div class="vdperm">${ic('lock-simple','s14')}<span>Ana Souza e Carlos Lima podem alterar o contrato</span></div>`;
const toast=(t,ph)=>`<div class="tst ${ph?'ph':''}">${ic('check','s14')}${t}</div>`;
const metaLink=`<a class="lk2" href="${META}" target="_blank">${ic('arrow-square-out','s14')}Ver em Metas e alertas</a>`;

/* (1) carrier record */
const contractBox=(s,ph,o)=>{const ro=s==='perm';
  let row;
  if(s==='edit'||s==='saving')row=vrow({ph,ed:{fields:fld('Contrato','95%',{focus:1,w:'n'})+fld('Vale a partir de',TODAY,{icon:'calendar-blank',w:'d'}),note:`${o.v} fica no histórico até 14/12/2026`,spin:s==='saving',save:s==='saving'?'Salvando':'Salvar',dis:s==='saving'}});
  else if(s==='err')row=vrow({ph,ed:{fields:fld('Contrato','95%',{focus:1,w:'n'})+fld('Vale a partir de','01/05/2026',{icon:'calendar-blank',w:'d',err:`Use uma data depois de ${o.since}, quando o contrato de ${o.v} começou`}),dis:1}});
  else if(s==='sem')row=vrow({ph,vh:`<span class="vdval none">Usa a meta geral, 93%</span>`,s:`<span class="lk2">${ic('plus','s14')}Adicionar contrato</span>`});
  else row=vrow({ph,v:s==='saved'?'95%':o.v,big:1,ro,s:s==='saved'?`Vale desde ${TODAY} · alterado por você`:`Vale desde ${o.since} · alterado por ${o.by}`,hist:s==='saved'?[[o.v,`${o.since} a 14/12/2026`,o.by]].concat(o.hist||[]):o.hist,open:s==='hist'});
  return island('Contrato de disponibilidade',row+(ro?permNote:'')+`<div class="vdfoot"><span>${o.cmp}</span>${metaLink}</div>`,{cls:s==='saved'?'just':''});};
const tr=(s,dev)=>{const ph=dev==='phone';
  const o={v:'94%',since:'01/07/2026',by:'Ana Souza',hist:[['93%','01/01/2026 a 30/06/2026','Carlos Lima']],cmp:'A disponibilidade dela é comparada com este contrato'};
  const h=head('RV','Rota Verde','CNPJ 21.408.337/0001-52 · Água Clara, MS','<span class="pill2 ok">Ativa</span>',ph?'':B('Editar dados',{v:'outline',sm:1,i:'pencil-simple'}));
  const contato=island('Contato',`<div class="kv"><span>Responsável</span><b>Marcos Reis</b></div><div class="kv"><span>Telefone</span><b>(67) 99812-4410</b></div>`);
  const frota=island('Veículos',`<div class="bn"><b>86</b><span>rodam com ela hoje</span></div><span class="lk2">Ver os 86 veículos${ic('caret-right','s12')}</span>`);
  const body=`<div class="${ph?'col2':'g2c'}"><div class="col2">${contractBox(s,ph,o)}${contato}</div>${frota}</div>`;
  return `<div class="wrap2 ${ph?'ph':''}">${h}${body}</div>${s==='saved'?toast('Contrato de 95% vale a partir de hoje',ph):''}`;};

/* (2) partner workshop record: a new, minimal entity */
const of=(s,dev,el)=>{const ph=dev==='phone';if(el)setTimeout(()=>{const a=el.closest('fx-app');const t=a&&a.querySelector('.fx-tt');const e=a&&a.querySelector('.fx-eb');if(t){const l=s==='lista'||s==='nova';t.textContent=l?'Oficinas parceiras':'Vale das Carretas';if(e)e.textContent=l?'':'Oficinas parceiras';}},0);
  if(s==='nova'){const bd=fld('Nome','Vale das Carretas',{focus:1,w:'f'})+`<div class="g2f">${fld('CNPJ','',{w:'f'})}${fld('Cidade','Três Lagoas, MS',{w:'f'})}</div>`+fld('Telefone','(67) 3521-8840',{w:'f'});
    const under=`<div class="wrap2 ${ph?'ph':''}">${listOf(ph)}</div>`;
    return under+(ph?FX.sheet({title:'Cadastrar oficina parceira',body:`<div class="dlgf">${bd}</div>`,action:'Cadastrar oficina'}):FX.dialog({title:'Cadastrar oficina parceira',body:`<div class="dlgf">${bd}</div>`,action:'Cadastrar oficina',consequence:'O contrato e os ativos entram na ficha dela'}));}
  if(s==='lista')return `<div class="wrap2 ${ph?'ph':''}">${listOf(ph)}</div>`;
  const o={v:'93%',since:'01/01/2026',by:'Carlos Lima',hist:null,cmp:'A disponibilidade dos ativos que ela mantém é comparada com este contrato'};
  const h=head('VC','Vale das Carretas','Oficina parceira · Três Lagoas, MS','<span class="pill2 ok">Ativa</span>',ph?'':B('Editar dados',{v:'outline',sm:1,i:'pencil-simple'}));
  const keeps=island('Ativos que ela mantém',`<div class="bn"><b>148</b><span>ativos com ela como oficina responsável</span></div><span class="lk2">Ver os 148 ativos${ic('caret-right','s12')}</span><p class="isub top">A oficina responsável é escolhida na ficha de cada ativo</p>`);
  const contato=island('Contato',`<div class="kv"><span>Telefone</span><b>(67) 3521-8840</b></div><div class="kv"><span>CNPJ</span><b class="mu">Sem CNPJ</b></div>`);
  return `<div class="wrap2 ${ph?'ph':''}">${h}<div class="${ph?'col2':'g2c'}"><div class="col2">${contractBox(s,ph,o)}${contato}</div>${keeps}</div></div>${s==='saved'?toast('Contrato de 95% vale a partir de hoje',ph):''}`;};
const OFS=[['Diesel Center','Campo Grande, MS','92%',34],['Vale das Carretas','Três Lagoas, MS','93%',148],['Oficina Ribas','Ribas do Rio Pardo, MS','92%',74]];
const listOf=ph=>ph?`<div class="col2">${OFS.map(x=>`<div class="fx-card app lc"><div><b>${x[0]}</b><span>${x[1]}</span></div><div class="lcr"><b>${x[2]}</b><span>${x[3]} ativos</span></div></div>`).join('')}</div>`
  :`<section class="fx-card app tbl2"><div class="tb2h"><span>${FX.search('Buscar oficina',{width:280})}</span>${B('Cadastrar oficina parceira',{sm:1,i:'plus'})}</div><div class="tr2 th"><span>Oficina</span><span>Cidade</span><span>Contrato</span><span>Ativos que mantém</span></div>${OFS.map(x=>`<div class="tr2"><b>${x[0]}</b><span>${x[1]}</span><span>${x[2]}</span><span>${x[3]}</span></div>`).join('')}</section>`;

/* (3) Configurações › Tipos de ativo */
const TY=[['Cavalo','8 anos','R$ 75','R$ 7.200'],['Rodotrem','12 anos','R$ 59','R$ 5.800'],['Bitrem','12 anos','R$ 52','R$ 4.400'],['Dolly','12 anos',null,'R$ 1.600'],['Carreta','12 anos',null,null]];
const tp=(s,dev)=>{const ph=dev==='phone';
  if(s==='vazio')return `<div class="wrap2 ${ph?'ph':''}">${island('',FX.empty({icon:'truck',title:'Nenhum tipo de ativo ainda',hint:'Os tipos aparecem aqui quando o primeiro ativo é cadastrado',action:B('Cadastrar veículo',{v:'outline',sm:1})}))}</div>`;
  const v=(t,ed)=>t==null?`<span class="vdval none">Sem valor</span>`:`<span class="vdval">${t}${ic('pencil-simple','s14 pen')}</span>`;
  const edit=s==='edit',open=s==='hist';
  const rows=TY.map((t,i)=>{const isR=i===1;
    if(ph)return `<div class="tyc"><b>${t[0]}</b>${[['Renovar aos',t[1]],['Hora parada',t[2]],['Para manter por mês',t[3]]].map(c=>`<div class="tyk"><span>${c[0]}</span>${v(c[1])}</div>`).join('')}<div class="vds">Vale desde 01/03/2026 · Ana Souza<span class="vdhk">${ic('clock-counter-clockwise','s12')}Histórico</span></div></div>`;
    if(edit&&isR)return `<div class="tyr ed"><span class="tyn">${t[0]}</span><div class="vdf">${fld('Hora parada','R$ 65',{focus:1,w:'n'})+fld('Vale a partir de',TODAY,{icon:'calendar-blank',w:'d'})}<div class="vdb">${B('Cancelar',{v:'outline',sm:1})}${B('Salvar',{sm:1})}</div></div><div class="vdn">R$ 59 fica no histórico até 14/12/2026</div></div>`;
    return `<div class="tyr"><span class="tyn">${t[0]}</span>${v(t[1])}${v(t[2])}${v(t[3])}<span class="vds">01/03/2026 · Ana Souza</span><span class="vdhb">${ic('clock-counter-clockwise','s14')}${isR?2:1}</span>${open&&isR?hist([['R$ 52','01/01/2025 a 28/02/2026','Carlos Lima']]):''}</div>`;}).join('');
  const tbl=ph?rows:`<div class="tyr th"><span>Tipo de ativo</span><span>Renovar aos</span><span>Hora parada</span><span>Para manter por mês</span><span>Vale desde</span><span></span></div>${rows}`;
  return `<div class="wrap2 ${ph?'ph':''}">${island('',tbl+`<div class="vdfoot"><span>Sem valor, o custo daquele tipo não aparece no Analytics</span>${metaLink}</div>`)}</div>`;};

/* (4) Bases e boxes: reserva planejada */
const BS=[['Três Lagoas','Três Lagoas, MS',6,42,4],['Água Clara','Água Clara, MS',4,28,4],['Inocência','Inocência, MS',3,17,3],['Selvíria','Selvíria, MS',3,15,3],['Ribas do Rio Pardo','Ribas do Rio Pardo, MS',5,31,4]];
const bs=(s,dev)=>{const ph=dev==='phone';
  const resv=(x,i)=>{if(s==='edit'&&i===0)return null;return `<span class="vdval">${x[4]} ativos${ic('pencil-simple','s14 pen')}</span>`;};
  if(ph)return `<div class="wrap2 ph"><div class="col2">${BS.map((x,i)=>`<div class="fx-card app bsc"><div class="bsh2"><b>${x[0]}</b><span>${x[2]} boxes · ${x[3]} pessoas</span></div>${s==='edit'&&i===0?vrow({ph:1,l:'Reserva planejada',ed:{fields:fld('Reserva planejada','5 ativos',{focus:1})+fld('Vale a partir de',TODAY,{icon:'calendar-blank'}),note:'4 ativos fica no histórico até 14/12/2026'}}):vrow({ph:1,l:'Reserva planejada',v:`${x[4]} ativos`,s:'Vale desde 01/09/2026 · Ana Souza',hist:[1]})}</div>`).join('')}</div></div>`;
  const rows=BS.map((x,i)=>{if(s==='edit'&&i===0)return `<div class="bsr ed"><b>${x[0]}</b><span>${x[1]}</span><span>${x[2]}</span><span>${x[3]}</span><div class="bsre"><div class="vdf">${fld('Reserva planejada','5 ativos',{focus:1,w:'n2'})+fld('Vale a partir de',TODAY,{icon:'calendar-blank',w:'d'})}<div class="vdb">${B('Cancelar',{v:'outline',sm:1})}${B('Salvar',{sm:1})}</div></div><div class="vdn">4 ativos fica no histórico até 14/12/2026</div></div></div>`;
    return `<div class="bsr"><b>${x[0]}</b><span>${x[1]}</span><span>${x[2]}</span><span>${x[3]}</span><span class="bsv">${resv(x,i)}<em>desde 01/09/2026</em></span><span class="vdhb">${ic('clock-counter-clockwise','s14')}${i===0?2:1}</span>${ic('dots-three-vertical-bold','s16 mu')}${s==='hist'&&i===0?hist([['3 ativos','01/01/2026 a 31/08/2026','Carlos Lima']]):''}</div>`;}).join('');
  return `<div class="wrap2"><section class="fx-card app tbl2"><div class="tb2h"><span>${FX.search('Buscar base',{width:280})}</span>${B('Cadastrar base',{sm:1,i:'plus'})}</div><div class="bsr th"><span>Base</span><span>Cidade</span><span>Boxes</span><span>Pessoas</span><span>Reserva planejada</span><span></span><span></span></div>${rows}<div class="vdfoot pad"><span>Quem está na reserva é marcado na ficha de cada ativo</span>${metaLink}</div></section></div>`;};

/* (5) asset record: reserve of the base and the responsible workshop, each dated */
const at=(s,dev)=>{const ph=dev==='phone';
  const h=`<section class="fx-card app hd2"><span class="plt2">SUZ1P11</span><div class="hdt"><div class="hdn"><b>Bitrem 2019</b><span class="pill2 mu">Disponível</span></div><span>Três Lagoas · sem rodar há 29 dias</span></div>${ph?'':B('Abrir OS',{sm:1,i:'plus'})}</section>`;
  const tabs=ph?'':`<div class="tabs2">${['Resumo','OS','Conjunto e engates','Eixos e pneus','Leituras de km','Preventiva','Custos','Histórico'].map((t,i)=>`<span class="${i===0?'on':''}">${t}</span>`).join('')}</div>`;
  const resvOff=s==='reserva';
  const resv=resvOff?vrow({ph,l:'Reserva da base',ed:{fields:`<div class="vdsw"><span class="fx-switch2"></span><span>Fora da reserva</span></div>`+fld('A partir de',TODAY,{icon:'calendar-blank',w:'d',focus:1}),note:'Três Lagoas fica com 3 ativos na reserva, para 4 planejados'}})
    :vrow({ph,l:'Reserva da base',vh:`<span class="vdsw"><span class="fx-switch2 on"></span><span>Na reserva de Três Lagoas</span></span>`,s:'Vale desde 01/09/2026 · alterado por Ana Souza',hist:[['Fora da reserva','até 31/08/2026','']],open:s==='hist'});
  const ofi=s==='edit'?vrow({ph,l:'Oficina responsável',ed:{fields:fld('Oficina responsável','Diesel Center',{focus:1,select:1,w:'w'})+fld('Vale a partir de',TODAY,{icon:'calendar-blank',w:'d'}),note:'Vale das Carretas fica no histórico até 14/12/2026'}})
    :vrow({ph,l:'Oficina responsável',v:'Vale das Carretas',s:'Vale desde 01/03/2026 · alterado por Carlos Lima',hist:[['Oficina própria','01/01/2025 a 28/02/2026','Carlos Lima']],open:s==='hist'});
  const op=island('Na operação',resv+ofi+`<div class="vdfoot"><span>A disponibilidade dele entra no contrato da oficina responsável</span></div>`);
  const nums=island('',`<div class="nst">${[['Disponibilidade','97,1%','em 90 dias'],['Em aberto','0','sem OS aberta'],['Km','212.480 km','612 km por dia']].map(n=>`<div><span>${n[0]}</span><b>${n[1]}</b><em>${n[2]}</em></div>`).join('')}</div>`,{cls:'nopad'});
  return `<div class="wrap2 ${ph?'ph':''}">${h}${tabs}${nums}${op}</div>`;};

FX.bind({tr,of,tp,bs,at});
document.querySelectorAll('.themebar').forEach(t=>t.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{t.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));t.closest('section').querySelectorAll('.fx-device').forEach(d=>d.classList.toggle('dark',b.dataset.t==='dark'));})));
})();
