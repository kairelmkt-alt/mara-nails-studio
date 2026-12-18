/* Mara Nails Studio — interações do site (sem bibliotecas externas) */
(function () {
  'use strict';

  /* ===== Configuração =====
     WHATSAPP: só números, com 55 + DDD. */
  var WHATSAPP = '5563981485350';

  var MSG_PADRAO = 'Olá, Stephany! Vi o site da Mara Nails Studio e quero agendar um horário.';

  function linkWhats(texto) {
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto);
  }

  function reais(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  // Botões gerais de WhatsApp já saem com uma mensagem de saudação
  document.querySelectorAll('.js-wpp').forEach(function (a) {
    a.href = linkWhats(MSG_PADRAO);
  });

  /* ===== Montar o atendimento ===== */
  var itens = Array.prototype.slice.call(document.querySelectorAll('.item'));
  var barra = document.querySelector('[data-pedido]');
  var qtdEl = document.querySelector('[data-pedido-qtd]');
  var totalEl = document.querySelector('[data-pedido-total]');
  var enviar = document.querySelector('[data-pedido-enviar]');
  var limpar = document.querySelector('[data-pedido-limpar]');

  function atualizar() {
    var escolhidos = itens.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
    if (!escolhidos.length) {
      barra.hidden = true;
      document.body.classList.remove('tem-pedido');
      return;
    }
    var total = 0;
    var linhas = escolhidos.map(function (b) {
      var preco = Number(b.dataset.preco);
      total += preco;
      return '• ' + b.dataset.nome + ' – ' + reais(preco);
    });
    qtdEl.textContent = escolhidos.length === 1 ? '1 serviço' : escolhidos.length + ' serviços';
    totalEl.textContent = reais(total);
    enviar.href = linkWhats(
      'Olá, Stephany! Vi o site da Mara Nails Studio e quero agendar:\n' +
      linhas.join('\n') +
      '\nTotal: ' + reais(total) +
      '\n\nQuais horários você tem disponíveis?'
    );
    barra.hidden = false;
    document.body.classList.add('tem-pedido');
  }

  itens.forEach(function (b) {
    b.addEventListener('click', function () {
      var ativo = b.getAttribute('aria-pressed') === 'true';
      b.setAttribute('aria-pressed', ativo ? 'false' : 'true');
      atualizar();
    });
  });

  limpar.addEventListener('click', function () {
    itens.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    atualizar();
    var primeiro = itens[0];
    if (primeiro) primeiro.focus();
  });
})();
