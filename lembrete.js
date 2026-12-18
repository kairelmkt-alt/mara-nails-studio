/* Mara Nails Studio — lembrete da véspera (uso da Stephany). Não salva nada. */
(function () {
  'use strict';

  var form = document.querySelector('[data-form]');
  var erro = document.querySelector('[data-erro]');
  var previa = document.querySelector('[data-previa]');
  var previaTexto = document.querySelector('[data-previa-texto]');
  var DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];

  // Amanhã como data padrão
  var amanha = new Date();
  amanha.setDate(amanha.getDate() + 1);
  form.data.value = amanha.getFullYear() + '-' + String(amanha.getMonth() + 1).padStart(2, '0') + '-' + String(amanha.getDate()).padStart(2, '0');

  function telefone(valor) {
    var d = String(valor).replace(/\D/g, '');
    if (d.length === 10 || d.length === 11) d = '55' + d;
    return /^55\d{10,11}$/.test(d) ? d : null;
  }

  function quando(dataIso) {
    var p = dataIso.split('-').map(Number);
    var dia = new Date(p[0], p[1] - 1, p[2]);
    var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    var diff = Math.round((dia - hoje) / 86400000);
    var ddmm = String(p[2]).padStart(2, '0') + '/' + String(p[1]).padStart(2, '0');
    var semana = DIAS[dia.getDay()];
    if (diff === 1) return 'amanhã, ' + semana + ' (' + ddmm + ')';
    if (diff === 0) return 'hoje (' + ddmm + ')';
    return (dia.getDay() === 0 || dia.getDay() === 6 ? 'no ' : 'na ') + semana + ', ' + ddmm;
  }

  function mensagem() {
    var nome = form.nome.value.trim().split(/\s+/)[0];
    return 'Oi, ' + nome + '! Tudo bem? 💅\n\n' +
      'Passando para lembrar do seu horário ' + quando(form.data.value) +
      ' às ' + form.hora.value + ', para ' + form.servico.value + ', no Mara Nails Studio.\n\n' +
      'Posso confirmar sua presença? Se precisar remarcar, é só me avisar por aqui.\n\nStephany';
  }

  function validar() {
    if (!form.nome.value.trim()) return 'Preencha o nome da cliente.';
    if (!telefone(form.telefone.value)) return 'Confira o WhatsApp da cliente: use DDD + número, por exemplo (63) 99999-9999.';
    if (!form.data.value) return 'Escolha o dia do horário.';
    if (!form.hora.value) return 'Escolha a hora do horário.';
    return '';
  }

  function atualizarPrevia() {
    if (form.nome.value.trim() && form.data.value && form.hora.value) {
      previaTexto.textContent = mensagem();
      previa.hidden = false;
    } else {
      previa.hidden = true;
    }
  }

  form.addEventListener('input', function () { erro.hidden = true; atualizarPrevia(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var problema = validar();
    if (problema) {
      erro.textContent = problema;
      erro.hidden = false;
      return;
    }
    var url = 'https://wa.me/' + telefone(form.telefone.value) + '?text=' + encodeURIComponent(mensagem());
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  form.addEventListener('reset', function () {
    erro.hidden = true;
    previa.hidden = true;
    setTimeout(function () { form.data.value = amanha.getFullYear() + '-' + String(amanha.getMonth() + 1).padStart(2, '0') + '-' + String(amanha.getDate()).padStart(2, '0'); }, 0);
  });

  atualizarPrevia();
})();
