/* Certificate of the mandatory preventive (2.23 part 2): conclude with the certificate, pending, after. */
const F = FX;
const ICONS = document.documentElement.dataset.icons === 'local' ? '../_kit/icons/' : 'https://api.iconify.design/ph/';
const ic = (name, cls = 's16') => `<span class="ic ${cls}" style="--i:url(${ICONS}${name}.svg)"></span>`;
const isPhone = (d) => d === 'phone';
const tag = (text, tone = '') => `<span class="cx-tag ${tone}">${text}</span>`;
const MAND = tag('Obrigatório');
const CERT = { n: 'INM-2026-184377', until: '08/12/2028' };

/* ---------- 1 concluir ---------- */
function osBehind() {
  const line = (st, tone, name, extra, plate, who) => `<div class="cx-line"><span class="cx-st" style="color:hsl(var(--${tone}-ink))">${ic(st === 'Em andamento' ? 'timer' : st === 'Concluído' ? 'check-circle' : 'circle-dashed', 's14')}${st}</span><span class="cx-row" style="gap:8px;min-width:0"><b style="font-size:14px;font-weight:500">${name}</b>${extra}</span><span><b style="font:700 13px ui-monospace,monospace;letter-spacing:.04em">${plate}</b><small class="cx-muted" style="display:block;font-size:11.5px">Cavalo</small></span><span class="cx-muted" style="font-size:13px">${who}</span><span class="cx-muted" style="font-size:13px;text-align:right">1 h 05</span></div>`;
  return `<div class="cx-os"><div class="cx-card cx-oshead"><span class="cx-tile">${ic('truck', 's20')}</span><div><h2>QRT4B22</h2><span class="cx-muted">Preventiva · OS 1042 · Base Três Lagoas</span></div></div>
    <div class="cx-card" style="overflow:hidden"><div class="cx-row cx-pad" style="border-bottom:1px solid hsl(var(--border))"><b style="font:600 16px Inter">Serviços</b><span class="cx-muted" style="font-size:13px">2 serviços</span></div>
    ${line('Em andamento', 'primary', 'Cronotacógrafo', MAND, 'QRT4B22', 'Carlos Souza')}${line('Concluído', 'success', 'Troca de óleo e filtros', '', 'QRT4B22', 'Ana Lima')}</div></div>`;
}

function certBlock(s, d) {
  const later = s === 'later';
  const err = s === 'errors';
  const filled = s === 'filled' || s === 'busy' || err;
  const check = `<div class="cx-check ${later ? 'on' : ''}" role="checkbox" aria-checked="${later}"><span class="bx">${later ? ic('check', 's12') : ''}</span><span><b>Ainda não tenho o certificado</b><small>O serviço fecha agora e o certificado fica pendente na agenda e no veículo</small></span></div>`;
  if (later) return `<div class="cx-sec"><h4>Certificado <span>pedido por lei · vale 2 anos</span></h4>${check}<div class="cx-later" style="margin-top:12px">${ic('warning', 's20')}<span>Até alguém registrar, a próxima contagem parte de hoje mais 2 anos, marcada como <b>estimada</b>.</span></div></div>`;
  const number = F.input({ label: 'Número do certificado', required: 1, value: filled ? (err ? 'INM-2025-000912' : CERT.n) : '', placeholder: 'Como está no papel', state: err ? 'error' : s === 'empty' ? 'focus' : '', help: err ? 'Esse número já está no cronotacógrafo do QRT2E55. Confira o papel' : '' });
  const until = F.input({ label: 'Vence em', required: 1, icon: 'calendar-blank', value: err ? '30/11/2026' : CERT.until, state: err ? 'error' : '', help: err ? 'O vencimento tem de ser depois de hoje' : 'Pelo plano, 2 anos a partir de hoje. Mude se o papel disser outra data' });
  return `<div class="cx-sec"><h4>Certificado <span>pedido por lei · vale 2 anos</span></h4><div class="cx-fields ${isPhone(d) ? 'one' : ''}">${number}${until}</div><div style="margin-top:12px">${check}</div></div>`;
}

function concluirBody(s, d) {
  const svc = `<div class="cx-svc"><span class="cx-tile">${ic('seal-check', 's20')}</span><span style="min-width:0;flex:1"><b>Cronotacógrafo</b> ${MAND}<small>Ensaio no posto credenciado · QRT4B22</small></span></div>`;
  const worked = `<div class="cx-sec"><h4>Trabalharam <span>1 h 05 no total</span></h4><div class="cx-who">${F.initials('Carlos Souza')}<b>Carlos Souza</b><span class="cx-bar"><i style="width:100%"></i></span><b style="width:auto" class="num">1 h 05</b></div></div>`;
  return svc + (isPhone(d) ? '' : worked) + certBlock(s, d);
}

function concluirDialog(s, d) {
  const later = s === 'later';
  const disabled = s === 'empty' || s === 'errors';
  const action = s === 'busy' ? 'Concluindo…' : 'Concluir';
  const consequence = later ? 'Fecha o serviço. O certificado fica pendente até alguém registrar' : 'Fecha o serviço e a contagem recomeça pela validade do certificado';
  const o = { eyebrow: 'Ordem de serviço · OS 1042', title: 'Concluir o serviço', body: concluirBody(s, d), action, disabled, consequence, consequenceIcon: 'info' };
  if (isPhone(d) || d === 'tablet-p') return F.sheet(o);
  return F.dialog({ ...o, size: 'lg', actionIcon: s === 'busy' ? null : 'check' });
}

function mechanicBehind(d) {
  return `<div class="cx-col" style="padding:${d === 'phone' ? 12 : 20}px"><div class="cx-run"><div class="cx-row"><span class="pill">${ic('timer', 's14')}Em andamento</span><span style="flex:1"></span><span style="font-size:12.5px;opacity:.85">OS 1042 · Box 3</span></div><div><b style="font:800 18px Sora;display:block">Cronotacógrafo</b><span style="font-size:13px;opacity:.9"><b>QRT4B22</b> · Ensaio no posto credenciado</span></div><span class="big">1:05</span></div></div>`;
}

const concluir = (s, d) => `<div class="cx-bg">${d === 'web' ? osBehind() : mechanicBehind(d)}${concluirDialog(s, d)}</div>`;

/* ---------- 2 pendente ---------- */
function boardCard(o) {
  return `<div class="cx-bcard ${o.on ? 'on' : ''}"><div class="cx-row" style="justify-content:space-between;align-items:flex-start"><div style="min-width:0"><div class="k">${o.name}</div><div class="t">${o.title}</div></div><span class="cx-pill ${o.pillTone || ''}">${o.pill}</span></div><div class="cx-chips">${o.chips.join('')}</div><div class="cx-act"><span class="cx-row" style="gap:4px">${ic('truck', 's14')}Cavalo</span><b>${ic(o.actIcon, 's14')}${o.act}</b></div></div>`;
}
const pendingCard = (old) => boardCard({ on: 1, name: 'QRT4B22', title: 'Cronotacógrafo', pill: old ? 'há 15 dias' : 'feita hoje', pillTone: old ? 'w' : 's', chips: [`<span class="cx-chip w">${ic('warning', 's12')}Falta o certificado</span>`, '<span class="cx-chip">OS 1042</span>'], act: 'Registrar certificado', actIcon: 'note-pencil' });
const doneCard = boardCard({ name: 'C-320', title: 'Preventiva 20 mil', pill: 'feita ontem', pillTone: 's', chips: ['<span class="cx-chip">OS 1039</span>'], act: 'Ver a OS', actIcon: 'arrow-square-out' });
const otherCards = [
  boardCard({ name: 'TGA3H62', title: 'Revisão 60 mil', pill: 'sáb 12/12', pillTone: 'w', chips: [`<span class="cx-chip">${ic('road-horizon', 's12')}Na estrada</span>`, `<span class="cx-chip">${ic('timer', 's12')}leva 5 h</span>`], act: 'Marcar dia', actIcon: 'calendar-check' }),
  boardCard({ name: 'RTB7F31', title: 'Lubrificação carreta', pill: 'qui 17/12', chips: [`<span class="cx-chip">${ic('road-horizon', 's12')}Na estrada</span>`], act: 'Marcar dia', actIcon: 'calendar-check' }),
];

function agendaBoard(s) {
  const old = s === 'old';
  const col = (title, n, body, dot) => `<div><div class="cx-colh"><i class="${dot || ''}"></i>${title}<span class="n">${n}</span></div><div class="cx-colb">${body}</div></div>`;
  const hero = `<div class="cx-hero"><span class="cx-tile ${old ? 'warn' : ''}">${ic(old ? 'warning' : 'calendar-check', 's20')}</span><div style="flex:1"><b>${old ? 'Um certificado pendente há 15 dias' : 'Frota em dia esta semana'}</b><span class="cx-muted" style="font-size:13.5px">${old ? 'O cronotacógrafo do QRT4B22 foi feito na OS 1042 e falta registrar o certificado' : 'A próxima é a Revisão 60 mil do TGA3H62, no sáb 12/12. Falta registrar 1 certificado'}</span></div></div>`;
  return `${hero}<div class="cx-board" style="height:auto">${col('A agendar', 2, otherCards.join(''), 'p')}${col('Agendada', 0, '<div class="cx-ghost">Nada agendado</div>')}${col('Na oficina', 0, '<div class="cx-ghost">Nada na oficina</div>')}${col('Feita (7 dias)', 2, pendingCard(old) + doneCard)}</div>`;
}

function agendaPhone(s) {
  const old = s === 'old';
  return `<div class="cx-col" style="padding:12px"><div class="cx-row" style="gap:6px;flex-wrap:wrap">${F.fchip('A agendar', { count: 2 })}${F.fchip('Agendada', { count: 0 })}${F.fchip('Feita', { on: 1, count: 2 })}</div><div class="cx-plist">${pendingCard(old)}${doneCard}</div></div>`;
}

function vehicleTab(content, d) {
  const tabs = ['Resumo', 'Preventiva', 'OS', 'Conjunto', 'Leituras de km'];
  return `<div class="cx-card" style="margin:${isPhone(d) ? 0 : 16}px;border-radius:${isPhone(d) ? 0 : 16}px;overflow:hidden"><div class="cx-vh"><span class="cx-tile">${ic('truck', 's20')}</span><div><b style="font:800 22px Sora;display:block">QRT4B22</b><span class="cx-muted" style="font-size:13px">Cavalo · Volvo FMX 500 · Base Três Lagoas</span></div></div><div class="cx-vtabs" style="margin-top:14px;overflow:hidden">${tabs.map((t) => `<span class="${t === 'Preventiva' ? 'on' : ''}">${t}</span>`).join('')}</div>${content}</div>`;
}

function preventiveRows(state) {
  const cert =
    state === 'pending'
      ? `<div class="cx-prow"><span class="cx-tile warn">${ic('seal-check', 's20')}</span><span class="m"><b>Cronotacógrafo</b> ${MAND}<small>Feito hoje na OS 1042 · falta o certificado · próxima estimada em 08/12/2028</small></span><span class="cx-link">Registrar certificado</span></div>`
      : `<div class="cx-prow"><span class="cx-tile ok">${ic('seal-check', 's20')}</span><span class="m"><b>Cronotacógrafo</b> ${MAND}<small>Certificado ${CERT.n} · vence em ${CERT.until}</small></span>${tag('Em dia', 'ok')}</div>`;
  const revisao = `<div class="cx-prow"><span class="cx-tile muted">${ic('wrench', 's20')}</span><span class="m"><b>Revisão 60 mil</b><small>a cada 60 mil km ou 6 meses · vence em 4.200 km</small></span>${tag('Próxima')}</div>`;
  return `<div class="cx-h3">Preventivas do plano <span class="cnt">2</span><span style="flex:1"></span><span class="cx-link">Abrir o plano ›</span></div><div class="cx-col" style="gap:8px">${cert}${revisao}</div>`;
}

function history(state, d) {
  const entries = [
    state === 'fixed'
      ? [`Certificado corrigido`, `Era INM-2026-184371 · Ana Lima, hoje às 16:40 · motivo: número digitado errado`, 'pencil-simple', 'muted']
      : null,
    state === 'pending' ? ['Cronotacógrafo feito', 'OS 1042 · Carlos Souza, hoje às 15:20 · certificado pendente', 'seal-check', 'warn'] : ['Cronotacógrafo feito', `OS 1042 · certificado ${CERT.n} · vence em ${CERT.until}`, 'seal-check', 'ok'],
    ['Troca de óleo e filtros', 'OS 1042 · Ana Lima, hoje às 11:05', 'drop', 'muted'],
    ['Cronotacógrafo feito', 'OS 0611 · certificado INM-2024-077120 · venceu em 10/12/2026', 'seal-check', 'muted'],
  ].filter(Boolean);
  return `<div class="cx-h3">Histórico</div>${entries.map(([t, sub, icon, tone]) => `<div class="cx-hist"><span class="cx-tile ${tone}" style="width:30px;height:30px;border-radius:8px">${ic(icon, 's16')}</span><span><b style="font-size:13.5px">${t}</b><small>${sub}</small></span></div>`).join('')}${isPhone(d) ? '' : '<span class="cx-link">Ver tudo ›</span>'}`;
}

function vehicleBody(state, d) {
  const left = `<div class="cx-card cx-pad">${preventiveRows(state)}</div>`;
  const right = `<div class="cx-card cx-pad">${history(state, d)}</div>`;
  if (isPhone(d)) return `<div class="cx-col" style="padding:12px;background:hsl(var(--background))">${left}${right}</div>`;
  return `<div class="cx-vgrid" style="background:hsl(var(--background))">${left}${right}</div>`;
}

function registerDialog(d, fix) {
  const svc = `<div class="cx-svc"><span class="cx-tile">${ic('seal-check', 's20')}</span><span style="min-width:0;flex:1"><b>Cronotacógrafo</b> ${MAND}<small>QRT4B22 · feito hoje na OS 1042 por Carlos Souza</small></span></div>`;
  const number = F.input({ label: 'Número do certificado', required: 1, value: CERT.n, state: 'focus' });
  const until = F.input({ label: 'Vence em', required: 1, icon: 'calendar-blank', value: CERT.until, help: fix ? '' : 'Pelo plano, 2 anos a partir da conclusão' });
  const reason = fix ? F.input({ label: 'O que estava errado', required: 1, value: 'Número digitado errado' }) : '';
  const body = `${svc}<div class="cx-fields ${isPhone(d) ? 'one' : ''}">${number}${until}</div>${reason}`;
  const o = {
    eyebrow: fix ? 'Preventiva · QRT4B22' : 'Preventiva · OS 1042',
    title: fix ? 'Corrigir o certificado' : 'Registrar o certificado',
    body,
    action: fix ? 'Salvar a correção' : 'Registrar',
    consequence: fix ? 'O número anterior fica no histórico, com quem corrigiu e o motivo' : 'A contagem do cronotacógrafo passa a valer pelo vencimento do certificado',
  };
  return isPhone(d) ? F.sheet(o) : F.dialog({ ...o, actionIcon: 'check' });
}

const pendente = (s, d) => {
  if (s === 'vehicle') return `<div class="cx-bg">${vehicleTab(vehicleBody('pending', d), d)}</div>`;
  if (s === 'register') return `<div class="cx-bg">${isPhone(d) ? agendaPhone('agenda') : agendaBoard('agenda')}${registerDialog(d, false)}</div>`;
  return `<div class="cx-bg">${isPhone(d) ? agendaPhone(s) : agendaBoard(s)}</div>`;
};

/* ---------- 3 depois ---------- */
function comingBoard(d) {
  const card = boardCard({ on: 1, name: 'QRT4B22', title: 'Cronotacógrafo', pill: 'vence em 60 dias', pillTone: 'w', chips: [`<span class="cx-chip">${ic('road-horizon', 's12')}Na estrada</span>`, `<span class="cx-chip">${ic('timer', 's12')}leva 1 h</span>`, '<span class="cx-chip">Obrigatório</span>'], act: 'Marcar dia', actIcon: 'calendar-check' });
  if (isPhone(d)) return `<div class="cx-col" style="padding:12px"><div class="cx-row" style="gap:6px;flex-wrap:wrap">${F.fchip('A agendar', { on: 1, count: 3 })}${F.fchip('Agendada', { count: 0 })}${F.fchip('Feita', { count: 0 })}</div><div class="cx-plist">${card}${otherCards[0]}</div></div>`;
  return `<div class="cx-hero"><span class="cx-tile">${ic('calendar-check', 's20')}</span><div><b>Frota em dia esta semana</b><span class="cx-muted" style="font-size:13.5px">O certificado do cronotacógrafo do QRT4B22 vence em 08/10/2028. Marque o dia no posto credenciado</span></div></div><div class="cx-board" style="height:auto"><div><div class="cx-colh"><i class="p"></i>A agendar<span class="n">3</span></div><div class="cx-colb">${card}${otherCards.join('')}</div></div><div><div class="cx-colh"><i></i>Agendada<span class="n">0</span></div><div class="cx-colb"><div class="cx-ghost">Nada agendado</div></div></div><div><div class="cx-colh"><i></i>Na oficina<span class="n">0</span></div><div class="cx-colb"><div class="cx-ghost">Nada na oficina</div></div></div><div><div class="cx-colh"><i></i>Feita (7 dias)<span class="n">0</span></div><div class="cx-colb"><div class="cx-ghost">Nada feito nos últimos 7 dias</div></div></div></div>`;
}

const depois = (s, d) => {
  if (s === 'coming') return `<div class="cx-bg">${comingBoard(d)}</div>`;
  if (s === 'fix') return `<div class="cx-bg">${vehicleTab(vehicleBody('fixed', d), d)}${registerDialog(d, true)}</div>`;
  return `<div class="cx-bg">${vehicleTab(vehicleBody('done', d), d)}</div>`;
};

/* ---------- 4 e se não der ---------- */
const UNHAPPY = [
  ['O mecânico não tem o papel na mão', '"Ainda não tenho o certificado" conclui o serviço; o cartão fica em Feita com "Falta o certificado" e a aba do veículo mostra "Registrar certificado"', 'Registrar sem atrito: o serviço não espera o papel'],
  ['Ninguém registra por dias', 'O cartão continua em Feita até registrar (não some em 7 dias); a partir de 7 dias, o topo da agenda conta "certificado pendente há N dias"', 'Pendência de lei não pode sumir da tela'],
  ['Número já usado em outro veículo', 'Erro no campo: "Esse número já está no cronotacógrafo do QRT2E55. Confira o papel"', 'Um certificado é de um veículo só'],
  ['Vencimento no passado ou hoje', 'Erro no campo: "O vencimento tem de ser depois de hoje"', 'Certificado vencido não conta como feito'],
  ['O papel diz outra validade que o plano', 'A data digitada vale; a contagem segue o papel e o plano não muda', 'O papel manda; o plano é só o padrão'],
  ['Número digitado errado depois de salvo', '"Corrigir o certificado" pede o motivo; o anterior fica no histórico', 'Histórico não se apaga'],
  ['Serviço cancelado ou desfeito', 'Sem certificado a pedir; a preventiva volta para A agendar como antes', 'O certificado nasce só de serviço concluído'],
  ['Feito fora, num posto credenciado sem OS', 'Fica para a preventiva avulsa: "Registrar certificado" no veículo cria a conclusão com o papel (ver decisão 4)', 'Fato que não entra não se recupera'],
  ['Duas pessoas registrando ao mesmo tempo', 'A segunda recebe "Alguém registrou este certificado agora" com o número salvo', 'Escrita condicional, 409'],
  ['Sem sinal no tablet', 'Espera a fila local da 2.9 (decisão 9); até lá, o botão mostra o erro de conexão e mantém o que foi digitado', 'Nada do que a pessoa digitou se perde'],
  ['Mecânico sem permissão de registrar', 'Vê só "Ainda não tenho o certificado" marcado e travado, com "Quem registra é o encarregado"', 'Permissão por ação (ver decisão 2)'],
];
const senao = () => `<div class="cx-table"><div class="r"><span>E se</span><span>O que a tela faz</span><span>Por quê</span></div>${UNHAPPY.map(([a, b, c]) => `<div class="r"><b>${a}</b><span>${b}</span><span class="cx-muted">${c}</span></div>`).join('')}</div>`;

/* ---------- 5 para decidir ---------- */
const DECISIONS = [
  ['Concluir sem o certificado', 'Pode concluir e o certificado fica pendente, ou o serviço só fecha com o número?', '<em>Recomendado: pode concluir.</em> O papel costuma chegar depois do posto credenciado, e travar o serviço segura o veículo no pátio.'],
  ['Quem registra o certificado', 'Uma permissão nova (por exemplo, "Registrar certificado") ou basta quem conclui o serviço?', '<em>Recomendado: quem conclui registra na hora;</em> depois, quem tem a permissão da preventiva (encarregado, planejador).'],
  ['Foto ou arquivo do certificado', 'Pedir a foto do papel junto com o número?', '<em>Recomendado: ainda não.</em> Guardar arquivo muda o custo de servir; entra quando o Analytics de conformidade pedir.'],
  ['Certificado feito fora da OS', 'Registrar direto na aba do veículo, sem OS, como uma conclusão avulsa?', '<em>Recomendado: sim, pela preventiva avulsa</em> que já existe (2.18), com o número no mesmo passo.'],
  ['Contagem enquanto falta o papel', 'Com o certificado pendente, a próxima conta da conclusão mais a validade do plano (estimada) ou fica parada?', '<em>Recomendado: estimada</em>, marcada assim na aba do veículo, e corrigida pelo vencimento real quando registrar.'],
];
const decidir = () => DECISIONS.map(([t, q, r], i) => `<div class="cx-q"><span class="n">${i + 1}</span><b>${t}</b><p>${q}</p><p>${r}</p></div>`).join('');

F.bind({ concluir, pendente, depois, senao, decidir });
