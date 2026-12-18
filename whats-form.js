/* Mara Nails Studio — formulário rápido antes de abrir o WhatsApp.
   A cliente preenche nome, dia e horário; a mensagem já sai completa.
   Nada é salvo nem enviado para servidor: os dados vão só para o link do WhatsApp. */
(function () {
  'use strict';

  var WHATSAPP = '5563981485350';
  var SERVICOS = [
    'Alongamento com Fibra de Vidro', 'Banho em Gel', 'Esmaltação em Gel', 'Baby Boom',
    'Baby Color', 'Manutenção', 'Reposição de Unha', 'Decoração Personalizada'
  ];
  var HORARIOS = ['Manhã', 'Tarde', 'Noite', 'Qualquer horário'];
  var DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];

  function reais(v) { return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }
  function el(tag, attrs, texto) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (texto) e.textContent = texto;
    return e;
  }
  function isoHoje() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function diaBonito(iso) {
    if (!iso) return 'qualquer dia';
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    return DIAS[d.getDay()] + ', ' + String(p[2]).padStart(2, '0') + '/' + String(p[1]).padStart(2, '0');
  }

  /* ===== Monta o formulário (uma vez) ===== */
  var dlg = el('dialog', { class: 'zap', 'aria-labelledby': 'zap-titulo' });
  var form = el('form', { class: 'zap__form', novalidate: '' });

  var fechar = el('button', { type: 'button', class: 'zap__fechar', 'aria-label': 'Fechar' }, '×');
  var titulo = el('h2', { id: 'zap-titulo', class: 'zap__titulo' });
  var resumo = el('div', { class: 'zap__resumo' });

  function campo(rotulo, input, extra) {
    var l = el('label', { class: 'campo' + (extra ? ' ' + extra : '') });
    l.appendChild(el('span', null, rotulo));
    l.appendChild(input);
    return l;
  }

  var inNome = el('input', { name: 'nome', type: 'text', autocomplete: 'given-name', maxlength: '60', required: '' });
  var selServico = el('select', { name: 'servico' });
  SERVICOS.concat(['Ainda não sei, quero ajuda para escolher']).forEach(function (s) { selServico.appendChild(el('option', null, s)); });
  var inDia = el('input', { name: 'dia', type: 'date' });
  var selHora = el('select', { name: 'hora' });
  HORARIOS.forEach(function (h) { selHora.appendChild(el('option', null, h)); });

  var cNome = campo('Seu nome', inNome);
  var cServico = campo('Serviço', selServico);
  var cDia = campo('Dia que prefere', inDia);
  var cHora = campo('Melhor horário', selHora);
  var duplo = el('div', { class: 'campo-duplo' });
  duplo.appendChild(cDia); duplo.appendChild(cHora);
  var dica = el('p', { class: 'zap__dica' }, 'Deixe o dia em branco se tanto faz. A Stephany confirma o horário pelo WhatsApp.');
  var erro = el('p', { class: 'lembrete__erro', role: 'alert', hidden: '' });

  var enviar = el('button', { type: 'submit', class: 'btn btn--wpp zap__enviar' });
  enviar.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" class="ico" width="20" height="20"><use href="#i-wpp"/></svg><span>Continuar no WhatsApp</span>';
  var privacidade = el('p', { class: 'zap__priv' }, 'Seus dados não ficam salvos no site: vão só na mensagem para a Stephany.');

  [fechar, titulo, resumo, cNome, cServico, duplo, dica, erro, enviar, privacidade].forEach(function (n) { form.appendChild(n); });
  dlg.appendChild(form);
  document.body.appendChild(dlg);

  fechar.addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); // toque fora fecha
  form.addEventListener('input', function () { erro.hidden = true; });

  /* ===== Abrir ===== */
  var atual = {};

  function abrir(opts) {
    atual = opts || {};
    var servicos = atual.servicos || [];
    var produto = atual.produto;
    resumo.textContent = '';
    erro.hidden = true;
    inDia.min = isoHoje();

    if (produto) {
      titulo.textContent = 'Quase lá!';
      resumo.appendChild(el('p', null, produto.nome + ' — ' + reais(produto.preco)));
      cServico.hidden = true; duplo.hidden = true; dica.hidden = true;
    } else {
      titulo.textContent = 'Agende seu horário';
      cServico.hidden = servicos.length > 0;
      duplo.hidden = false; dica.hidden = false;
      if (servicos.length) {
        var total = 0;
        var ul = el('ul');
        servicos.forEach(function (s) { total += Number(s.preco); ul.appendChild(el('li', null, s.nome + ' — ' + reais(s.preco))); });
        resumo.appendChild(ul);
        resumo.appendChild(el('p', { class: 'zap__total' }, 'Total estimado: ' + reais(total)));
      }
    }
    resumo.hidden = !resumo.childNodes.length;
    dlg.showModal();
    inNome.focus();
  }

  function mensagem() {
    var nome = inNome.value.trim();
    var linhas = ['Olá, Stephany! 💅'];
    if (atual.produto) {
      linhas.push('Vim pelo site da Mara Nails Studio e tenho interesse neste produto:', '');
      linhas.push('• *' + atual.produto.nome + '* — ' + reais(atual.produto.preco), '');
      linhas.push('👤 Nome: ' + nome, '');
      linhas.push('Ainda tem disponível? Fico no aguardo!');
      return linhas.join('\n');
    }
    var servicos = atual.servicos || [];
    if (servicos.length) {
      var total = 0;
      linhas.push('Vim pelo site da Mara Nails Studio e quero agendar:', '');
      servicos.forEach(function (s) { total += Number(s.preco); linhas.push('• ' + s.nome + ' — ' + reais(s.preco)); });
      linhas.push('', '*Total estimado: ' + reais(total) + '*', '');
    } else {
      linhas.push('Vim pelo site da Mara Nails Studio e quero agendar um horário.', '');
      linhas.push('✨ Serviço: ' + selServico.value);
    }
    linhas.push('👤 Nome: ' + nome);
    linhas.push('📅 Dia que prefiro: ' + diaBonito(inDia.value));
    linhas.push('⏰ Melhor horário: ' + selHora.value, '');
    linhas.push('Tem horário livre? Fico no aguardo!');
    return linhas.join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!inNome.value.trim()) {
      erro.textContent = 'Escreva seu nome para a Stephany saber quem é.';
      erro.hidden = false; inNome.focus(); return;
    }
    if (inDia.value && inDia.value < isoHoje()) {
      erro.textContent = 'Escolha um dia a partir de hoje.';
      erro.hidden = false; inDia.focus(); return;
    }
    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(mensagem()), '_blank', 'noopener,noreferrer');
    dlg.close();
  });

  // Todo botão marcado com .js-wpp abre o formulário em vez de ir direto
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.js-wpp');
    if (!a) return;
    e.preventDefault();
    abrir({});
  });

  window.MaraWhats = { abrir: abrir };
})();
