/* Mara Nails Studio — página "Agende seu horário" (sem bibliotecas externas) */
(function () {
  'use strict';

  var cfg = window.MARA_CONFIG || {};
  var WHATSAPP = /^\d{12,13}$/.test(cfg.whatsapp || '') ? cfg.whatsapp : '5563981485350';

  function linkWhats(texto) {
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto);
  }
  function reais(valor) {
    return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  // Campos que a cliente completa antes de enviar (o WhatsApp abre o texto para edição)
  var CAMPOS = 'Meu nome: \nDia que prefiro: \nMelhor horário para mim: ';

  document.querySelectorAll('.js-wpp').forEach(function (a) {
    a.href = linkWhats(
      'Olá, Stephany! 💅\n' +
      'Vim pelo site da Mara Nails Studio e quero agendar um horário.\n\n' +
      'Serviço: \n' + CAMPOS + '\n\n' +
      'Fico no aguardo!'
    );
  });

  /* ===== Agenda do Google =====
     Só aceita links do próprio Google. O link de incorporação
     (calendar.google.com/calendar/appointments/...) aparece dentro da página;
     o link curto (calendar.app.google/...) abre em outra aba. */
  var agenda = (cfg.agenda || '').trim();
  var EMBUTIDO = /^https:\/\/calendar\.google\.com\/calendar\/appointments\/[\w\-\/?=&%.]+$/;
  var CURTO = /^https:\/\/calendar\.app\.google\/[\w\-]+\/?$/;
  var quadro = document.querySelector('[data-agenda]');
  var espera = document.querySelector('[data-agenda-espera]');
  var linkAba = document.querySelector('[data-agenda-link]');
  var passos = document.querySelector('[data-agenda-passos]');
  if (EMBUTIDO.test(agenda) || CURTO.test(agenda)) passos.hidden = false;

  if (EMBUTIDO.test(agenda)) {
    var url = new URL(agenda);
    url.searchParams.set('gv', 'true');
    var frame = document.createElement('iframe');
    frame.src = url.href;
    frame.title = 'Agenda de horários da Mara Nails Studio';
    frame.loading = 'lazy';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    quadro.insertBefore(frame, quadro.firstChild);
    linkAba.href = url.href;
    quadro.hidden = false;
    espera.hidden = true;
  } else if (CURTO.test(agenda)) {
    var p = espera.querySelector('p:not(.ag-espera__titulo)');
    var titulo = espera.querySelector('.ag-espera__titulo');
    var botao = espera.querySelector('.btn');
    titulo.textContent = 'Veja os horários livres';
    p.textContent = 'A agenda abre em outra aba. Escolha o horário, preencha seus dados e pronto.';
    botao.href = agenda;
    botao.classList.remove('js-wpp');
    botao.querySelector('span').textContent = 'Abrir a agenda';
  }

  /* ===== Produtos ===== */
  var produtos = Array.isArray(cfg.produtos) ? cfg.produtos : [];
  var validos = produtos.filter(function (p) {
    return p && typeof p.nome === 'string' && p.nome.trim() && isFinite(Number(p.preco));
  });

  if (validos.length) {
    var lista = document.querySelector('[data-produtos-lista]');
    validos.forEach(function (p) {
      var li = document.createElement('li');
      li.className = 'produto';

      var foto = typeof p.foto === 'string' ? p.foto.trim() : '';
      if (/^[\w\-]+\.(webp|jpe?g|png)$/i.test(foto)) {
        var img = document.createElement('img');
        img.src = foto;
        img.alt = p.nome;
        img.loading = 'lazy';
        img.className = 'produto__foto';
        li.appendChild(img);
      }

      var nome = document.createElement('h3');
      nome.className = 'produto__nome';
      nome.textContent = p.nome;
      li.appendChild(nome);

      if (typeof p.descricao === 'string' && p.descricao.trim()) {
        var desc = document.createElement('p');
        desc.className = 'produto__desc';
        desc.textContent = p.descricao;
        li.appendChild(desc);
      }

      var preco = document.createElement('p');
      preco.className = 'produto__preco';
      preco.textContent = reais(p.preco);
      li.appendChild(preco);

      var a = document.createElement('a');
      a.className = 'btn btn--linha btn--sm';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.href = linkWhats(
        'Olá, Stephany! 💅\n' +
        'Vim pelo site da Mara Nails Studio e tenho interesse neste produto:\n\n' +
        '• *' + p.nome.trim() + '* — ' + reais(p.preco) + '\n\n' +
        'Meu nome: \n\n' +
        'Ainda tem disponível? Fico no aguardo!'
      );
      a.textContent = 'Quero este';
      li.appendChild(a);

      lista.appendChild(li);
    });
    document.querySelector('[data-produtos]').hidden = false;
    document.querySelector('[data-menu-produtos]').hidden = false;
  }
})();
