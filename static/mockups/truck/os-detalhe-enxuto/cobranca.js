/* D · what someone outside charged on the OS: the workshop that did a service, the tow truck that brought the vehicle.
   Asked when the external service closes, kept as a group of the Peças tab, reversed with a reason, every line kept.
   Uses the model A page above (stripA, FRONTS, frontChip, STATE, I, F) */
(() => {
const ST = STATE.working;
const EXT = ['Reparar chicote da lanterna', 'PTK8C38', 'Traseira'];
const PARTS = [['Lona de freio 4516', 'SP-00412', 4, 'R$ 1.096,00', 'delivered'], ['Rebite de lona', 'SP-00413', 32, 'R$ 57,60', 'delivered'], ['Câmara de freio tipo 30', 'SP-00291', 1, 'R$ 412,00', 'approved']];
const PST = { delivered: ['Entregue', 'check-circle'], approved: ['Aprovada', 'check'] };
/* kind, partner, document, plate, by, when, amount, cents */
const C1 = ['external', 'Vale das Carretas', 'NF 4471', 'PTK8C38', 'Marcos Lima', '16/12, 14:20', 'R$ 1.840,00'];
const C2 = ['roadside', 'Guincho Rota 262', 'Recibo 0932', 'PTK7C37', 'Marcos Lima', '15/12, 07:05', 'R$ 950,00'];
const C3 = ['roadside', 'Guincho Rota 262', 'Recibo 0932', 'PTK7C37', 'Ana Souza', '17/12, 09:12', 'R$ 590,00'];
const KIND = { external: ['Oficina de fora', 'handshake'], roadside: ['Socorro', 'truck'] };

const pill = (s) => `<span class="cb-pst t-${s}">${I(PST[s][1], 's12')}${PST[s][0]}</span>`;
const tabsP = (n) => {
  const items = [['Serviços', 'wrench', `${ST.done}/6`], ['Peças', 'package', String(n), 1], ['Checklists', 'list-checks'], ['Visão geral', 'file-text'], ['Histórico', 'clock-counter-clockwise'], ['Linha do tempo', 'git-branch']];
  return `<div class="od-tabs">${items.map(([l, ic, k, on]) => `<span class="od-tab ${on ? 'on' : ''}">${I(ic)}${l}${k ? `<span class="n">${k}</span>` : ''}</span>`).join('')}</div>`;
};
const head = (dev) => {
  if (dev === 'tablet') return `<div class="od-card cb-tstrip">${pill2()}<span class="grow"></span>${F.ring(ST.done, 6, 40)}<span class="cb-tk"><span>Progresso</span><b>${ST.done} de 6 serviços</b></span>${F.btn('Pausar', { icon: 'pause', variant: 'outline' })}${F.btn('Concluir OS', { icon: 'check' })}</div><div class="a-fronts">${FRONTS.map((f, i) => frontChip(f, i, ST, false, false)).join('')}</div>`;
  return `${stripA(ST, 'working', 'web', [['Serviços', '2 de 6'], ['Executores', 2], ['Peças', 3]])}<div class="a-fronts"><span class="mut" style="font-size:12px;font-weight:600;letter-spacing:.04em">FRENTES</span>${FRONTS.map((f, i) => frontChip(f, i, ST, false, false)).join('')}<span class="grow"></span><span class="mut" style="font-size:12.5px">0 de 3 prontas</span></div>`;
};
const pill2 = () => `<span class="od-pill in_maintenance"><i></i>Em manutenção há 2h 10min</span>`;

/* ---------- the Peças tab ---------- */
const partRow = ([n, sku, q, cost, s]) => `<div class="cb-l"><div class="nm"><small>NI ${sku}</small><b>${n}</b></div><div class="qty">${q}<small>un</small></div><div class="dep">${I('warehouse', 's14')}<span class="trunc">Depósito Mucuri</span></div><div class="cost">${cost}</div><div class="sx">${pill(s)}</div></div>`;
const chargeRow = (c, o = {}) => {
  const [k, who, doc, plate, by, at, amount] = c;
  return `<div class="cb-l cb-c ${o.rev ? 'rev' : ''} ${o.just ? 'just' : ''} ${o.sel ? 'sel' : ''}"><div class="nm"><span class="cb-k">${I(KIND[k][1], 's14')}</span><b>${KIND[k][0]} · ${who}</b><small>${doc}<em class="cb-by"> · ${by}, ${at}</em></small></div><div class="qty"><span class="od-plate">${plate}</span></div><div class="dep"><span class="trunc">${by} · ${at}</span></div><div class="cost">${amount}</div><div class="sx">${o.rev ? '<span class="cb-pst t-rev">Estornada</span>' : o.ro ? '' : `<span class="cb-more ${o.menu ? 'on' : ''}">${I('dots-three')}${o.menu ? `<span class="od-pop cb-pop"><span class="mo d">${I('arrow-u-up-left')}Estornar</span></span>` : ''}</span>`}</div></div>`;
};
const reversalRow = (amount, by, at, why) => `<div class="cb-l cb-c cb-r"><div class="nm"><span class="cb-k">${I('arrow-u-up-left', 's14')}</span><b>Estorno</b><small class="cb-why">${why}<em class="cb-by"> · ${by}, ${at}</em></small></div><div class="qty"></div><div class="dep"><span class="trunc">${by} · ${at}</span></div><div class="cost">−${amount}</div><div class="sx"></div></div>`;
const reverseForm = (st, dev) => st === 'conflito'
  ? `<div class="cb-form ${dev}"><div class="cb-warn">${I('warning', 's16')}<span><b>Carlos Lima já estornou esta cobrança às 09:08</b><span>A lista foi atualizada. Nada foi estornado duas vezes</span></span>${F.btn('Entendi', { variant: 'outline', size: 'sm' })}</div></div>`
  : `<div class="cb-form ${dev}"><div class="cb-ff grow">${F.input({ label: 'Por que estornar?', value: 'Valor errado, o recibo é de R$ 590,00', state: 'focus', required: 1 })}</div><div class="cb-fb">${F.btn('Cancelar', { variant: 'outline' })}${F.btn('Estornar R$ 950,00', { variant: 'danger' })}</div><div class="cb-help">O valor sai do custo da OS. A cobrança e o estorno ficam na lista e no histórico</div></div>`;
const newForm = (st, dev) => {
  const road = st !== 'nosocorro';
  const seg = `<div class="fx-seg boxed cb-seg" role="radiogroup"><span class="${st === 'novo' ? 'on' : ''}">${I('handshake', 's14')}Oficina de fora</span><span class="${st === 'novo' ? '' : 'on'} ${road ? '' : 'dis'}" ${road ? '' : 'title="Só em OS aberta por quebra, acidente ou pneu na estrada"'}>${I('truck', 's14')}Socorro</span></div>`;
  const isRoad = st === 'socorro';
  return `<div class="cb-new ${dev}"><div class="cb-nrow">${seg}${F.input({ label: 'Veículo', value: isRoad ? 'PTK7C37 · cavalo' : 'PTK8C38 · 1º reboque', select: 1 })}${F.input({ label: isRoad ? 'Quem fez o socorro' : 'Oficina', value: isRoad ? 'Guincho Rota 262' : 'Vale das Carretas', select: 1 })}${F.input({ label: 'Valor cobrado', value: isRoad ? 'R$ 590,00' : 'R$ 1.840,00', state: 'focus', required: 1 })}${F.input({ label: 'Nota ou recibo', value: isRoad ? '0932' : '', placeholder: 'Opcional' })}</div>${road ? '' : `<div class="cb-help">${I('info', 's14')}Socorro só em OS aberta por quebra, acidente ou pneu na estrada</div>`}<div class="cb-nfoot"><span class="cb-help">Enter lança e deixa a linha aberta para a próxima</span>${F.btn('Cancelar', { variant: 'outline', size: 'sm' })}${F.btn('Lançar', { size: 'sm' })}</div></div>`;
};
const addLine = () => `<div class="cb-add">${I('plus', 's14')}Lançar cobrança de fora</div>`;
const groupHead = (icon, name, where, right) => `<div class="cb-gh">${I(icon, 's14 mut')}<b>${name}</b>${where ? `<span class="mut">· ${where}</span>` : ''}<span class="ct">${right}</span></div>`;

const partsTab = (st, dev) => {
  const parts = groupHead('wrench', 'Troca de lona de freio', 'PTK7C37 · Eixo 2', '3 peças') + PARTS.map(partRow).join('');
  if (st === 'hoje') return `<div class="od-card cb-tab">${parts}</div>`;
  if (st === 'semcusto') return `<div class="od-card cb-tab nocost">${parts.replace(/<div class="cost">[^<]*<\/div>/g, '')}</div>`;
  let rows = '', total = 'R$ 2.790,00', n = 2;
  if (st === 'vazio') { rows = ''; total = ''; n = 0; }
  else if (st === 'estornada') { rows = chargeRow(C1) + chargeRow(C2, { rev: 1 }) + reversalRow('R$ 950,00', 'Ana Souza', '17/12, 09:10', 'Valor errado, o recibo é de R$ 590,00') + chargeRow(C3, { just: 1 }); total = 'R$ 2.430,00'; n = 2; }
  else if (st === 'estornar' || st === 'conflito') rows = chargeRow(C1) + (st === 'conflito' ? chargeRow(C2, { rev: 1 }) + reversalRow('R$ 950,00', 'Carlos Lima', '17/12, 09:08', 'Lançado em dobro') : chargeRow(C2, { sel: 1 })) + reverseForm(st, dev);
  else if (st === 'menu') rows = chargeRow(C1) + chargeRow(C2, { menu: 1 });
  else rows = chargeRow(C1) + chargeRow(C2);
  if (st === 'conflito') { total = 'R$ 1.840,00'; n = 1; }
  const create = ['novo', 'socorro', 'nosocorro'].includes(st) ? newForm(st, dev) : addLine();
  const right = n ? `${n} ${n === 1 ? 'cobrança' : 'cobranças'} · <b>${total}</b>` : 'Nada lançado';
  return `<div class="od-card cb-tab">${parts}${groupHead('receipt', 'Cobrado por fora', 'oficina de fora e socorro', right)}${rows}${create}</div>`;
};
const renderP = (st, dev) => `<div class="cb-pg ${dev}">${head(dev)}${tabsP(3)}${partsTab(st, dev)}</div>`;

/* ---------- Concluir o serviço ---------- */
const svcCard = `<div class="cb-svc"><span class="wb">${I('wrench', 's18')}</span><div style="min-width:0"><b>${EXT[0]}</b><small>${EXT[1]} · ${EXT[2]}</small></div></div>`;
const worked = `<div class="cb-sec"><h4>Trabalharam <span>1h 10min no total</span></h4><div class="cb-tb">${F.initials('André Luiz Fogaça')}<b>André Luiz</b><span class="bar"><i style="width:100%"></i></span><span class="val">1h 10min</span></div></div>`;
const extNote = `<div class="cb-out">${I('handshake', 's16')}<span>Esteve na <b>Vale das Carretas</b> de 15/12 a 16/12, pausado como serviço externo</span></div>`;
const chargeSec = (st) => {
  const empty = st === 'semvalor', err = st === 'erro';
  return `<div class="cb-sec"><h4>Quanto a oficina de fora cobrou <span>Entra no custo da OS</span></h4><div class="cb-dgrid">${F.input({ label: 'Valor cobrado', value: empty ? '' : err ? 'R$ 0,00' : 'R$ 1.840,00', placeholder: 'R$ 0,00', state: err ? 'error' : empty ? '' : 'focus', help: err ? '<span class="cb-err">Informe um valor maior que zero</span>' : '' })}${F.input({ label: 'Oficina', value: 'Vale das Carretas', select: 1 })}${F.input({ label: 'Nota ou recibo', value: empty ? '' : 'NF 4471', placeholder: 'Opcional' })}</div></div>`;
};
const dialog = (st) => {
  const today = st === 'hoje', noCost = st === 'semcusto';
  const body = svcCard + (today ? '' : extNote) + worked + (today || noCost ? '' : chargeSec(st));
  const cons = today ? 'Fecha o serviço e congela o custo de mão de obra no valor de hoje.' : noCost ? 'Fecha o serviço.' : st === 'semvalor' ? 'Fecha o serviço sem a cobrança. Dá para lançar depois na aba Peças, em Cobrado por fora.' : 'Fecha o serviço, congela a mão de obra e lança R$ 1.840,00 no custo da OS.';
  return F.dialog({ eyebrow: 'Ordem de serviço · OS-000014', title: 'Concluir o serviço', body, consequence: cons, action: 'Concluir', actionIcon: 'check', disabled: st === 'erro' });
};
const servicesBg = (dev) => `<div class="cb-pg cb-bg ${dev}">${head(dev)}${tabs(ST).replace('Peças<span class="n">2', 'Peças<span class="n">3')}${servicesList(ST, dev === 'tablet' ? 'phone' : 'web')}</div>`;
const renderD = (st, dev) => `<div>${servicesBg(dev)}${dialog(st)}</div>`;

/* ---------- side by side: today and with the charge ---------- */
const renderDiffD = () => `<div class="cb-diff"><div><div class="cb-cap">Hoje</div><div class="cb-stage">${dialog('hoje')}</div></div><div><div class="cb-cap">Com a cobrança <span class="cb-newtag">novo</span></div><div class="cb-stage">${dialog('ext')}</div></div></div>`;
const renderDiffP = () => `<div class="cb-diff"><div><div class="cb-cap">Hoje</div>${partsTab('hoje', 'web')}</div><div><div class="cb-cap">Com a cobrança <span class="cb-newtag">novo</span></div>${partsTab('lista', 'web')}</div></div>`;

F.bind({ cbd: (s, dev) => renderD(s, dev), cbp: (s, dev) => renderP(s, dev), cbdd: renderDiffD, cbpd: renderDiffP });
})();
