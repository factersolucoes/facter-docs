/* The Truck screens as they are today (Transportadoras, Configurações, Bases e boxes, ficha do veículo),
   with only the new dated values added, in the same dialog and period-history pattern the product already uses
   for "Definir transportadora". Metas e alertas lists and edits these same values. */
(()=>{
const IB=new URL('../_kit/icons/',location.href).href;
const ic=(n,c='s16')=>`<span class="ic ${c}" style="--i:url(${IB}${n}.svg)"></span>`;
const btn=(l,o={})=>`<span class="rb ${o.v||'pri'} ${o.dis?'dis':''} ${o.sm?'sm':''}">${o.spin?'<span class="fx-spin"></span>':''}${o.i?ic(o.i):''}${l}</span>`;
const META='../analytics-ativos-fluxos/index.html?nav=1#metas';
const NEW='<span class="newtag">novo</span>';

/* ---------- pieces of the design system as the product renders them ---------- */
const pageHead=(t,d,actions,ph)=>ph
  ?`<div class="rph ph">${t.back?`<span class="rback">${ic('caret-left','s14')}${t.back}</span>`:''}<div class="rphr"><div><h1>${t.t}</h1><p>${d}</p></div>${actions}</div></div>`
  :`<div class="rph"><div><h1>${t.t}</h1><p>${d}</p></div><div class="rpha">${actions}</div></div>`;
const tabs=(items)=>`<div class="rtabs">${items.map((x,i)=>`<span class="${i===0?'on':''}">${x[0]}${x[1]!=null?`<b>${x[1]}</b>`:''}</span>`).join('')}</div>`;
const search=(p)=>`<span class="rsearch">${ic('magnifying-glass','s14')}<span>${p}</span></span>`;
const toolbar=(t,s)=>`<div class="rtool">${tabs(t)}${search(s)}</div>`;
const badge=(t,tone='ok')=>`<span class="rbadge ${tone}">${t}</span>`;
const kebab=(on)=>`<span class="rkeb ${on?'on':''}">${ic('dots-three-vertical-bold','s16')}</span>`;
const table=(cols,rows)=>`<div class="rtbl"><div class="rtr th" style="--c:${cols.map(c=>c[1]).join(' ')}">${cols.map(c=>`<span class="${c[2]||''}">${c[0]}</span>`).join('')}</div>${rows.map(r=>`<div class="rtr ${r.cls||''}" style="--c:${cols.map(c=>c[1]).join(' ')}">${r.cells.map((x,i)=>`<span class="${cols[i][2]||''}">${x}</span>`).join('')}${r.after||''}</div>`).join('')}</div>`;
const pager=`<div class="rpager"><span>Página 1 de 1</span><span class="rpg"><b>Linhas por página</b><span class="rsel">25${ic('caret-down','s12')}</span><span class="rpgb">${ic('caret-left','s12')}</span><b>1 / 1</b><span class="rpgb">${ic('caret-right','s12')}</span></span></div>`;
const menu=(items)=>`<div class="rmenu">${items.map(x=>`<div class="${x.danger?'dg':''} ${x.hl?'hl':''}">${ic(x.i,'s16')}<span><b>${x.t}</b><em>${x.d}</em></span></div>`).join('')}</div>`;
const chip=(icon,primary,parts)=>`<span class="rctx"><span class="rctxi">${ic(icon,'s16')}</span><span class="rchip"><b>${primary}</b>${parts.map(p=>`<i></i>${p}`).join('')}</span></span>`;
const field=(label,value,o={})=>`<div class="rf ${o.cls||''}"><div class="rfi ${o.focus?'focus':''} ${o.err?'err':''} ${value?'':'empty'}"><label>${label}${o.req?'<i>*</i>':''}</label>${o.icon?ic(o.icon,'s14'):''}<span>${value||o.ph||''}</span>${o.suffix?`<em>${o.suffix}</em>`:''}${o.select?ic('caret-down','s14 rcar'):''}</div>${o.hint?`<p class="rhint">${o.hint}</p>`:''}${o.err?`<p class="rerr">${ic('warning','s14')}${o.err}</p>`:''}</div>`;
const stepper=(label,value,unit)=>`<div class="rstep"><label>${label}</label><div><span class="rsb">${ic('minus-bold','s14')}</span><b>${value}</b><span class="rsb">${ic('plus','s14')}</span></div><em>${unit}</em></div>`;
const secLabel=(icon,t,extra='')=>`<div class="rsec">${ic(icon,'s14')}<span>${t}</span>${extra}</div>`;
const quickPick=(on='today',other)=>`<div class="rqp">${[['today','Hoje','15/12'],['yesterday','Ontem','14/12'],['other','Outra',other||'escolher']].map(x=>`<span class="${x[0]===on?'on':''} ${x[0]==='other'&&on==='other'?'bad':''}">${x[0]==='other'?ic('calendar-blank','s14'):''}<b>${x[1]}</b><em>${x[2]}</em></span>`).join('')}</div>`;
/* the product's PeriodPreview: dot per period, novo / fecha tags, the closing day in warning ink */
const periods=(list)=>`<ol class="rper">${list.map((p,i)=>`<li class="${p.c||''}">${i<list.length-1?'<i class="ln"></i>':''}<span class="dot"></span><span><b>${p.n}${p.c==='new'?'<span class="pt new">novo</span>':p.c==='closes'?'<span class="pt cl">fecha</span>':''}</b><em>${p.to?`${p.from} a <u>${p.to}</u>`:`a partir de ${p.from}`}${p.by?` · ${p.by}`:''}</em></span></li>`).join('')}</ol>`;
const yearStrip=(segs)=>`<div class="ryear"><div>${segs.map(s=>`<span class="${s[2]||''}" style="left:${s[0]}%;width:${s[1]}%"></span>`).join('')}</div><p><span>jan 2026</span><span>abr</span><span>jul</span><span>out</span><span>dez</span></p></div>`;
const dialog=(o,ph)=>{
  const head=`<div class="rdh">${o.ctx||''}<span class="rx">${ic('x','s16')}</span><h3>${o.title}</h3>${o.desc?`<p>${o.desc}</p>`:''}</div>`;
  const body=o.aside&&!ph?`<div class="rdb split"><div class="rdm">${o.body}</div><div class="rda">${o.aside}</div></div>`:`<div class="rdb">${o.body}${o.aside&&ph?o.aside:''}</div>`;
  const foot=`<div class="rdf"><span class="rcons">${o.cons||''}</span>${btn(o.cancel||'Fechar',{v:'out'})}${btn(o.action,{dis:o.dis,spin:o.spin})}</div>`;
  return ph?`<div class="rov ph"><div class="rsheet"><i class="grab"></i>${head}${body}${foot}</div></div>`
    :`<div class="rov"><div class="rdlg ${o.size||''}">${head}${body}${foot}</div></div>`;};
const toast=(t,ph)=>`<div class="rtoast ${ph?'ph':''}">${ic('check-circle','s16')}<span>${t}</span></div>`;
const shell=(inner,ph,cls='')=>`<div class="rp ${ph?'ph':''} ${cls}">${inner}</div>`;
const metaLink=`<a class="rlk" href="${META}" target="_blank">${ic('arrow-square-out','s14')}Ver em Metas e alertas</a>`;

/* ---------- settings frame: the Configurações sub-navigation ---------- */
const SET=[['users-three','Pessoas'],['map-pin','Bases e boxes'],['shield-check','Papéis'],['device-tablet','Tablets'],['stack','Catálogos'],['wrench','Tipos de manutenção'],['truck','Tipos de ativo',1],['tire','Pneus']];
const settings=(on,inner)=>`<div class="rset"><nav><b>Configurações</b>${SET.map(s=>`<span class="${s[1]===on?'on':''}">${ic(s[0],'s16')}${s[1]}${s[2]?NEW:''}</span>`).join('')}</nav><div class="rsetb">${inner}</div></div>`;

/* ================= (1) Transportadoras: the edit dialog gains the contract ================= */
const TR=[['Rota Verde','21.408.337/0001-52','Marcos Reis','(67) 99812-4410',86],['Rodo Norte','09.311.540/0001-08','Sílvia Prado','(67) 3509-1180',41],['TransCerrado','15.882.004/0001-73','Jorge Matos','(67) 99640-2215',52],['Expresso Pantanal','27.140.966/0001-30','Luciana Reis','(67) 3291-0042',38],['Via Florestal','30.775.118/0001-91','Paulo Nunes','(67) 99318-7760',44],['TransLeste','11.640.229/0001-05','Rita Campos','(67) 3524-9931',29],['Trans Ribas','18.093.457/0001-64','Ênio Duarte','(67) 99151-3302',33]];
const carriersList=(ph,menuOpen)=>{
  const head=pageHead({t:'Transportadoras'},'Quem roda com os veículos da frota',ph?btn('',{i:'plus'}):btn('Exportar',{v:'soft',i:'download-simple'})+btn('Cadastrar transportadora',{i:'plus'}),ph);
  if(ph)return head+`<div class="rtool ph">${tabs([['Ativas',7],['Inativas',0],['Todas',7]])}${search('Buscar por nome ou CNPJ')}</div><ul class="rfeed">${TR.slice(0,4).map(x=>`<li><div><b>${x[0]}</b><span>${x[1]}</span><span>${x[2]} · ${x[3]}</span><span>${x[4]} veículos</span></div><div>${badge('Ativa')}${kebab()}</div></li>`).join('')}</ul>`;
  return head+`<div class="rcard">${toolbar([['Ativas',7],['Inativas',0],['Todas',7]],'Buscar por nome ou CNPJ')}${table([['Transportadora','1.5fr'],['Gerente','1fr'],['Telefone','1fr'],['Veículos','.6fr'],['Situação','.7fr'],['','40px']],TR.map((x,i)=>({cells:[`<span class="r2"><b>${x[0]}</b><em>${x[1]}</em></span>`,x[2],x[3],x[4],badge('Ativa'),kebab(menuOpen&&i===0)],after:menuOpen&&i===0?menu([{i:'pencil-simple',t:'Editar',d:'Dados, contato e contrato'},{i:'x-circle',t:'Desativar',d:'86 veículos ainda rodam com ela',danger:1}]):''})))}</div>${pager}`;};
const contractSection=(s,o)=>{
  const editing=['edit','err','saving'].includes(s);
  const ro=s==='perm';
  if(s==='sem')return secLabel('target','Contrato de disponibilidade',NEW)+field('Contrato','',{ph:'Usa a meta geral, 93%',suffix:'%',hint:'Em branco, ela é comparada com a meta geral'});
  const top=secLabel('target','Contrato de disponibilidade',NEW)+`<div class="rg2">${field('Contrato',editing?'95':o.v,{suffix:'%',focus:editing&&s!=='err',ro})}<div></div></div>`;
  if(ro)return top+`<p class="rhint lock">${ic('lock-simple','s14')}Ana Souza e Carlos Lima podem alterar o contrato</p>`+periods(o.hist);
  if(!editing)return top+`<p class="rsub">Como o contrato mudou</p>`+periods(o.hist);
  return top+`<p class="rsub">Vale a partir de</p>${quickPick(s==='err'?'other':'today',s==='err'?'01/05/2026':null)}${s==='err'?`<p class="rerr">${ic('warning','s14')}Use uma data depois de ${o.since}, quando o contrato de ${o.v} começou</p>`:''}<p class="rsub">Como fica o histórico</p>`+periods([{n:'95%',from:'15/12/2026',c:'new'}].concat(s==='err'?o.hist:[{...o.hist[0],to:'14/12/2026',c:'closes'}],o.hist.slice(1)));};
const carrierDialog=(s,ph)=>{
  const o={v:'94',since:'01/07/2026',hist:[{n:'94%',from:'01/07/2026',by:'Ana Souza'},{n:'93%',from:'01/01/2026',to:'30/06/2026',by:'Carlos Lima'}]};
  const ro=s==='perm',editing=['edit','err','saving'].includes(s);
  const body=secLabel('house','Empresa')+field('Nome','Rota Verde',{req:1})+field('CNPJ','21.408.337/0001-52',{hint:'Deixe em branco para agregado pessoa física'})
    +secLabel('users-three','Contato')+`<div class="rg2">${field('Gerente','Marcos Reis')}${field('Telefone do gerente','(67) 99812-4410')}</div>`
    +contractSection(s,o);
  return dialog({ctx:chip('truck','Rota Verde',['86 veículos','ativa']),title:'Editar Rota Verde',desc:'As mudanças valem para os 86 veículos e para o histórico dela',body,
    cons:editing&&s!=='err'?`${ic('pencil-simple','s14')}<span><b>1 alteração:</b> contrato · <u>Desfazer</u></span>`:'',action:s==='saving'?'Salvando…':'Salvar',spin:s==='saving',dis:!editing||s==='err'||ro,size:'scroll'},ph);};
const tr=(s,dev)=>{const ph=dev==='phone';
  if(s==='lista')return shell(carriersList(ph),ph);
  if(s==='menu')return shell(carriersList(ph,1),ph);
  if(s==='saved')return shell(carriersList(ph),ph)+toast('<b>Rota Verde</b> salva. Contrato de 95% a partir de hoje',ph);
  return shell(carriersList(ph),ph)+carrierDialog(s==='ok'?'view':s,ph);};

/* ================= (2) Oficinas parceiras: new, built exactly like Transportadoras ================= */
const OF=[['Diesel Center','33.120.448/0001-17','Campo Grande · MS','92%',34],['Vale das Carretas','','Três Lagoas · MS','93%',148],['Oficina Ribas','24.556.731/0001-80','Ribas do Rio Pardo · MS','92%',74]];
const ofList=(ph)=>{
  const head=pageHead({t:'Oficinas parceiras'},'Quem mantém os ativos fora da oficina própria',ph?btn('',{i:'plus'}):btn('Cadastrar oficina parceira',{i:'plus'}),ph);
  if(ph)return head+`<div class="rtool ph">${tabs([['Ativas',3],['Inativas',0],['Todas',3]])}${search('Buscar por nome ou CNPJ')}</div><ul class="rfeed">${OF.map(x=>`<li><div><b>${x[0]}</b><span>${x[2]}</span><span>Contrato ${x[3]} · <a class="rlk in">${x[4]} ativos</a></span></div><div>${badge('Ativa')}${kebab()}</div></li>`).join('')}</ul>`;
  return head+`<div class="rcard">${toolbar([['Ativas',3],['Inativas',0],['Todas',3]],'Buscar por nome ou CNPJ')}${table([['Oficina','1.5fr'],['Cidade','1fr'],['Contrato','.7fr'],['Ativos que mantém','.9fr'],['Situação','.7fr'],['','40px']],OF.map(x=>({cells:[`<span class="r2"><b>${x[0]}</b><em>${x[1]||'Sem CNPJ'}</em></span>`,x[2],x[3],`<a class="rlk in">${x[4]}</a>`,badge('Ativa'),kebab()]})))}</div>${pager}`;};
const of=(s,dev)=>{const ph=dev==='phone';
  const list=shell(ofList(ph),ph);
  if(s==='lista')return list;
  if(s==='nova'){const body=secLabel('house','Empresa')+field('Nome','Vale das Carretas',{req:1,focus:1})+field('CNPJ','',{ph:'00.000.000/0000-00',hint:'Deixe em branco se não tiver'})+field('Cidade','Três Lagoas · MS')
      +secLabel('users-three','Contato')+`<div class="rg2">${field('Responsável','',{ph:'Nome de quem atende'})}${field('Telefone','(67) 3521-8840')}</div>`
      +secLabel('target','Contrato de disponibilidade')+field('Contrato','',{ph:'Usa a meta geral, 93%',suffix:'%',hint:'Em branco, ela é comparada com a meta geral'});
    return list+dialog({title:'Cadastrar oficina parceira',desc:'Apenas o nome é obrigatório. Os ativos que ela mantém são escolhidos no cadastro de cada ativo',body,cons:`${ic('info','s14')}<span>Depois de cadastrar, ela já aparece para escolher no ativo</span>`,cancel:'Cancelar',action:'Cadastrar',size:'scroll'},ph);}
  const o={v:'93',since:'01/01/2026',hist:[{n:'93%',from:'01/01/2026',by:'Carlos Lima'}]};
  const editing=s==='edit';
  const body=secLabel('house','Empresa')+field('Nome','Vale das Carretas',{req:1})+field('CNPJ','',{ph:'00.000.000/0000-00',hint:'Deixe em branco se não tiver'})+field('Cidade','Três Lagoas · MS')
    +secLabel('users-three','Contato')+`<div class="rg2">${field('Responsável','Hélio Teixeira')}${field('Telefone','(67) 3521-8840')}</div>`
    +contractSection(editing?'edit':'view',o)
    +secLabel('truck','Ativos que ela mantém')+`<p class="rkeep"><b>148 ativos</b> com ela como oficina responsável. <a class="rlk in">Ver os 148 ativos</a></p>`;
  if(s==='saved')return list+toast('<b>Vale das Carretas</b> salva. Contrato de 95% a partir de hoje',ph);
  return list+dialog({ctx:chip('wrench','Vale das Carretas',['148 ativos','ativa']),title:'Editar Vale das Carretas',desc:'As mudanças valem para os 148 ativos que ela mantém',body,cons:editing?`${ic('pencil-simple','s14')}<span><b>1 alteração:</b> contrato · <u>Desfazer</u></span>`:'',action:'Salvar',dis:!editing,size:'scroll'},ph);};

/* ================= (3) Configurações › Tipos de ativo: a section like Tipos de manutenção ================= */
const TY=[['Cavalo',38,'8 anos','R$ 75','R$ 7.200'],['Rodotrem',61,'12 anos','R$ 59','R$ 5.800'],['Bitrem',44,'12 anos','R$ 52','R$ 4.400'],['Dolly',29,'12 anos',null,'R$ 1.600'],['Carreta',96,'12 anos',null,null]];
const none='<span class="mu">Sem valor</span>';
const tyList=(ph)=>{
  const head=pageHead({t:'Tipos de ativo',back:'Configurações'},'Quando renovar e quanto custa cada tipo. Os tipos vêm dos ativos cadastrados',ph?'':'',ph);
  if(ph)return head+`<div class="rtool ph solo">${search('Buscar tipo')}</div><ul class="rfeed">${TY.map(x=>`<li><div><b>${x[0]}</b><span>${x[1]} ativos · renovar aos ${x[2]}</span><span>Hora parada ${x[3]||'sem valor'} · por mês ${x[4]||'sem valor'}</span></div><div>${kebab()}</div></li>`).join('')}</ul>`;
  return head+`<div class="rcard"><div class="rtool solo">${search('Buscar tipo')}</div>${table([['Tipo','1.2fr'],['Renovar aos','.8fr'],['Hora parada','.8fr'],['Para manter por mês','1fr'],['','40px']],TY.map(x=>({cells:[`<span class="r2"><b>${x[0]}</b><em>${x[1]} ativos</em></span>`,x[2],x[3]||none,x[4]||none,kebab()]})))}</div>`;};
const tp=(s,dev)=>{const ph=dev==='phone';
  if(s==='vazio'){const head=pageHead({t:'Tipos de ativo',back:'Configurações'},'Quando renovar e quanto custa cada tipo. Os tipos vêm dos ativos cadastrados','',ph);
    const e=`<div class="rempty"><span class="halo">${ic('truck','s24')}</span><b>Nenhum tipo de ativo ainda</b><p>Os tipos aparecem aqui quando o primeiro veículo é cadastrado</p>${btn('Cadastrar veículo',{v:'out'})}</div>`;
    return shell(ph?head+e:settings('Tipos de ativo',head+`<div class="rcard">${e}</div>`),ph);}
  const list=ph?shell(tyList(1),1):shell(settings('Tipos de ativo',tyList(0)),0);
  if(s==='ok')return list;
  const editing=s==='edit';
  const body=`<div class="rg3">${field('Renovar aos','12',{suffix:'anos'})}${field('Hora parada',editing?'65':'59',{icon:null,suffix:'R$',focus:editing,cls:'money'})}${field('Para manter por mês','5.800',{suffix:'R$',cls:'money'})}</div>`
    +(editing?`<p class="rsub">Vale a partir de</p>${quickPick('today')}<p class="rsub">Como fica o histórico da hora parada</p>${periods([{n:'R$ 65',from:'15/12/2026',c:'new'},{n:'R$ 59',from:'01/03/2026',to:'14/12/2026',c:'closes',by:'Ana Souza'},{n:'R$ 52',from:'01/01/2025',to:'28/02/2026',by:'Carlos Lima'}])}`
      :`<p class="rsub">Como os valores mudaram</p>${periods([{n:'12 anos · R$ 59 · R$ 5.800',from:'01/03/2026',by:'Ana Souza'},{n:'12 anos · R$ 52 · R$ 5.800',from:'01/01/2025',to:'28/02/2026',by:'Carlos Lima'}])}`)
    +`<p class="rhint">Sem valor, o custo deste tipo não aparece no Analytics. ${metaLink}</p>`;
  return list+dialog({ctx:chip('truck','Rodotrem',['61 ativos']),title:'Editar Rodotrem',desc:'Os valores valem para os 61 rodotrens',body,cons:editing?`${ic('pencil-simple','s14')}<span><b>1 alteração:</b> hora parada · <u>Desfazer</u></span>`:'',action:'Salvar',dis:!editing,size:'scroll'},ph);};

/* ================= (4) Bases e boxes: the screen unchanged; the edit dialog gains the planned reserve ================= */
const BS=[['Três Lagoas','Oficina e pátio','Três Lagoas · MS',6,null,42,4],['Água Clara','Oficina e pátio','Água Clara · MS',4,null,28,4],['Inocência','Oficina e pátio','Inocência · MS',3,1,17,3],['Selvíria','Oficina e pátio','Selvíria · MS',3,null,15,3],['Ribas do Rio Pardo','Oficina e pátio','Ribas do Rio Pardo · MS',5,null,31,4]];
const basesList=(ph,menuOpen)=>{
  const head=pageHead({t:'Bases e boxes',back:'Configurações'},'Onde a frota fica e a oficina trabalha',btn('Cadastrar base',{i:'plus'}),ph);
  if(ph)return head+`<div class="rtool ph">${tabs([['Ativas',5],['Inativas',0]])}${search('Buscar por nome ou cidade')}</div><ul class="rfeed">${BS.map(x=>`<li><div><b>${x[0]}</b><span>${x[2]} · ${x[1]}</span><span>${x[3]} boxes ativos · ${x[5]} pessoas</span></div><div>${badge('Ativa')}${kebab()}</div></li>`).join('')}</ul>`;
  return head+`<div class="rcard">${toolbar([['Ativas',5],['Inativas',0]],'Buscar por nome ou cidade')}</div>${table([['Base','1.6fr'],['Cidade','1.6fr'],['Boxes','.8fr','r'],['Pessoas','.8fr','r'],['Situação','1fr'],['','40px']],BS.map((x,i)=>({cells:[`<span class="r2"><b>${x[0]}</b><em>${x[1]}</em></span>`,x[2],`<span class="r2 r">${x[3]}${x[4]?`<em>${x[4]} inativo</em>`:''}</span>`,x[5],badge('Ativa'),kebab(menuOpen&&i===0)],after:menuOpen&&i===0?menu([{i:'garage',t:'Boxes',d:'6 boxes ativos'},{i:'pencil-simple',t:'Editar',d:'Nome, cidade e reserva planejada',hl:1},{i:'x-circle',t:'Desativar',d:'Sai das escolhas. Boxes e histórico ficam guardados',danger:1}]):''})))}`;};
const bs=(s,dev)=>{const ph=dev==='phone';
  const list=ph?shell(basesList(1,s==='menu'),1):shell(settings('Bases e boxes',basesList(0,s==='menu')),0);
  if(s==='ok'||s==='menu')return list;
  if(s==='saved')return list+toast('<b>Três Lagoas</b> salva',ph);
  const editing=s==='edit'||s==='err';
  const body=field('Nome','Três Lagoas',{req:1})+field('Cidade','Três Lagoas · MS')
    +secLabel('package','Reserva planejada',NEW)+`<div class="rg2">${stepper('Ativos na reserva',editing?'5':'4','')}<p class="rhint" style="align-self:end">Hoje são 3 na reserva. Quem está nela é marcado no cadastro de cada veículo</p></div>`
    +(editing?`<p class="rsub">Vale a partir de</p>${quickPick(s==='err'?'other':'today',s==='err'?'01/08/2026':null)}${s==='err'?`<p class="rerr">${ic('warning','s14')}Use uma data depois de 01/09/2026, quando a reserva de 4 ativos começou</p>`:''}<p class="rsub">Como fica o histórico</p>${periods(s==='err'?[{n:'5 ativos',from:'01/08/2026',c:'new'},{n:'4 ativos',from:'01/09/2026',by:'Ana Souza'},{n:'3 ativos',from:'01/01/2026',to:'31/08/2026',by:'Carlos Lima'}]:[{n:'5 ativos',from:'15/12/2026',c:'new'},{n:'4 ativos',from:'01/09/2026',to:'14/12/2026',c:'closes',by:'Ana Souza'},{n:'3 ativos',from:'01/01/2026',to:'31/08/2026',by:'Carlos Lima'}])}`
      :`<p class="rsub">Como a reserva mudou</p>${periods([{n:'4 ativos',from:'01/09/2026',by:'Ana Souza'},{n:'3 ativos',from:'01/01/2026',to:'31/08/2026',by:'Carlos Lima'}])}`)
    
  return list+dialog({ctx:chip('map-pin','Três Lagoas',['6 boxes','42 pessoas']),title:'Editar Três Lagoas',desc:'O nome muda em todo lugar onde a base aparece',body,cons:editing&&s!=='err'?`${ic('pencil-simple','s14')}<span><b>1 alteração</b></span>`:'',action:'Salvar',dis:!editing||s==='err',size:'scroll'},ph);};

/* ================= (5) Ficha do veículo: the Resumo as today, plus the block Na operação ================= */
const vehicle=(ph)=>{
  const head=ph?`<div class="rvh ph"><div class="rvt"><h1>SUZ1P11</h1>${badge('Ativo')}</div><p>Cavalo · frota 1011</p><div class="rvb">${btn('Editar',{v:'ghost',i:'pencil-simple'})}${btn('Abrir OS',{i:'plus'})}</div></div>`
    :`<div class="rvh"><div><div class="rvt"><h1>SUZ1P11</h1>${badge('Ativo')}</div><p>Cavalo · frota 1011</p></div><div class="rvb">${btn('Editar',{v:'ghost',i:'pencil-simple'})}${btn('Abrir OS',{i:'plus'})}</div></div>`;
  const tb=`<div class="rvtabs">${['Resumo','OS','Conjunto e engates','Eixos e pneus','Leituras de km','Preventiva','Custos','Histórico'].map((t,i)=>`<span class="${i===0?'on':''}">${t}</span>`).join('')}</div>`;
  const sit=`<div class="rsit"><div><span class="rop"><i></i>Em operação</span><h2>Nenhuma parada registrada</h2></div><div class="reng"><b>Engatado agora</b><div><span class="on"><b>SUZ1P11</b><em>Cavalo</em></span><i></i><span><b>SUZ2C40</b><em>Carreta</em></span><i></i><span><b>SUZ2C41</b><em>Carreta</em></span></div><p>Bitrem 431 · desde 02/09</p><span class="rlk dk">Ver o conjunto</span></div></div>`;
  const nums=`<div class="rnums">${[['Custo por km · 90 dias','R$ 2,41','R$ 9.840 em OS'],['Disponibilidade · 90 dias','97,1%','63 h parado'],['OS abertas','0',''],['Km atual','212.480 km','612 km por dia']].map(n=>`<div><span>${n[0]}</span><b>${n[1]}</b>${n[2]?`<em>${n[2]}</em>`:''}</div>`).join('')}</div>`;
  const recent=`<div class="rcardp"><h3>OS recentes</h3>${[['OS-1042','Troca de lona de freio','Concluída · 28/11'],['OS-0987','Preventiva 200 mil km','Concluída · 02/10']].map(o=>`<div class="rwo"><b>${o[0]}</b><span>${o[1]}</span><em>${o[2]}</em></div>`).join('')}</div>`;
  const nl=(icon,t,sub,act,nw)=>`<div class="rnl"><span class="rnli">${ic(icon,'s16')}</span><span><b>${t}${nw?NEW:''}</b><em>${sub}</em></span>${act?`<span class="rnla">${act}</span>`:''}</div>`;
  const next=`<div class="rcardp"><h3>O que vem</h3>${nl('calendar-check','Revisão 220 mil','Vence em 7.520 km','Ver')}${nl('tire','Pneus','Monte os pneus por posição para ver sulco e rodízio')}${nl('gauge','Leitura de km','Última 14/12 às 18:02',`${ic('plus','s14')}Registrar`)}</div>`;
  const op=`<div class="rcardp"><h3>Na operação ${NEW}</h3>${nl('package','Na reserva de Três Lagoas','Desde 01/09/2026 · Ana Souza','Tirar')}${nl('wrench','Oficina responsável: Vale das Carretas','Desde 01/03/2026 · Carlos Lima','Trocar')}</div>`;
  const grid=ph?recent+next+op:`<div class="rvg">${recent}<div class="rcol">${next}${op}</div></div>`;
  return head+tb+sit+nums+grid;};
const OFC=[['Diesel Center','Campo Grande · MS',34],['Vale das Carretas','Três Lagoas · MS',148,'atual'],['Oficina Ribas','Ribas do Rio Pardo · MS',74],['Oficina própria','A própria empresa mantém',412]];
const at=(s,dev)=>{const ph=dev==='phone';
  const page=shell(vehicle(ph),ph);
  if(s==='ok')return page;
  if(s==='saved')return page+toast('Oficina responsável de <b>SUZ1P11</b> definida',ph);
  const vchip=chip('truck','SUZ1P11',['Cavalo','nº 1011']);
  if(s==='edit'){
    const main=`<p class="rcap">Hoje é mantido por</p><div class="rnow"><span class="rav">VC</span><b>Vale das Carretas</b><em>desde 01/03/2026</em></div><p class="rcap">Passa a ser mantido por <em>4 opções</em></p><div class="rpick">${search('Buscar oficina')}${OFC.map((x,i)=>`<div class="${i===0?'on':''}"><span class="rrad"></span><span class="rav ${x[0]==='Oficina própria'?'dk':''}">${x[0]==='Oficina própria'?ic('garage','s14'):x[0].split(' ').filter(w=>/^[A-ZÀ-Ý]/.test(w)).map(w=>w[0]).slice(0,2).join('')}</span><span><b>${x[0]}${x[3]?'<i class="pt">atual</i>':''}</b><em>${x[1]}</em></span><span class="rn"><b>${x[2]}</b><em>ativos</em></span></div>`).join('')}<div class="radd">${ic('plus','s14')}Cadastrar oficina parceira</div></div>`;
    const aside=`<p class="rcap">A partir de</p>${quickPick('today')}<p class="rcap">Como fica o histórico</p>${periods([{n:'Diesel Center',from:'15/12/2026',c:'new'},{n:'Vale das Carretas',from:'01/03/2026',to:'14/12/2026',c:'closes',by:'Carlos Lima'},{n:'Oficina própria',from:'01/01/2025',to:'28/02/2026'}])}${yearStrip([[0,16,''],[16,79,'cl'],[95,5,'nw']])}`;
    return page+dialog({ctx:vchip,title:'Definir oficina responsável',desc:'O período atual fecha na véspera da data escolhida. O histórico não se apaga',body:main,aside,cancel:'Cancelar',action:'Definir',size:'lg'},ph);}
  if(s==='reserva'){
    const main=`<p class="rcap">Hoje</p><div class="rnow"><span class="rav">${ic('package','s14')}</span><b>Na reserva de Três Lagoas</b><em>desde 01/09/2026</em></div><p class="rcap">Passa a ficar</p><div class="rpick">${[['Fora da reserva','Volta a contar como ativo em uso',1],['Na reserva de Três Lagoas','Parado de propósito para cobrir quebra',0,'atual']].map(x=>`<div class="${x[2]?'on':''}"><span class="rrad"></span><span><b>${x[0]}${x[3]?'<i class="pt">atual</i>':''}</b><em>${x[1]}</em></span></div>`).join('')}</div><p class="rhint">Três Lagoas fica com 2 ativos na reserva, para 4 planejados</p>`;
    const aside=`<p class="rcap">A partir de</p>${quickPick('today')}<p class="rcap">Como fica o histórico</p>${periods([{n:'Fora da reserva',from:'15/12/2026',c:'new'},{n:'Na reserva de Três Lagoas',from:'01/09/2026',to:'14/12/2026',c:'closes',by:'Ana Souza'},{n:'Fora da reserva',from:'01/01/2025',to:'31/08/2026'}])}${yearStrip([[0,67,''],[67,28,'cl'],[95,5,'nw']])}`;
    return page+dialog({ctx:vchip,title:'Reserva da base',desc:'O período atual fecha na véspera da data escolhida. O histórico não se apaga',body:main,aside,cancel:'Cancelar',action:'Definir',size:'lg'},ph);}
  return page;};

FX.bind({tr,of,tp,bs,at});
document.querySelectorAll('.themebar').forEach(t=>t.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{t.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));t.closest('section').querySelectorAll('.fx-device').forEach(d=>d.classList.toggle('dark',b.dataset.t==='dark'));})));
})();
