/* Mara Nails Studio — interações da página inicial (sem bibliotecas externas).
   Os botões de WhatsApp abrem o formulário rápido de whats-form.js. */
(function () {
  'use strict';

  function reais(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  /* ===== Montar o atendimento ===== */
  var itens = Array.prototype.slice.call(document.querySelectorAll('.item'));
  var barra = document.querySelector('[data-pedido]');
  var qtdEl = document.querySelector('[data-pedido-qtd]');
  var totalEl = document.querySelector('[data-pedido-total]');
  var enviar = document.querySelector('[data-pedido-enviar]');
  var limpar = document.querySelector('[data-pedido-limpar]');

  function escolhidos() {
    return itens
      .filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })
      .map(function (b) { return { nome: b.dataset.nome, preco: Number(b.dataset.preco) }; });
  }

  function atualizar() {
    var lista = escolhidos();
    if (!lista.length) {
      barra.hidden = true;
      document.body.classList.remove('tem-pedido');
      return;
    }
    var total = lista.reduce(function (s, i) { return s + i.preco; }, 0);
    qtdEl.textContent = lista.length === 1 ? '1 serviço' : lista.length + ' serviços';
    totalEl.textContent = reais(total);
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

  enviar.addEventListener('click', function (e) {
    e.preventDefault();
    window.MaraWhats.abrir({ servicos: escolhidos() });
  });

  limpar.addEventListener('click', function () {
    itens.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    atualizar();
    var primeiro = itens[0];
    if (primeiro) primeiro.focus();
  });
})();
