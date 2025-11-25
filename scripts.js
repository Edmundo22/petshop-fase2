/*
  scripts.js
  Funções JavaScript para a Etapa 2 do projeto PetShop.

  - Atualiza saudação na página inicial de acordo com o horário.
  - Atualiza automaticamente o ano atual no rodapé.
  - Valida o formulário de cadastro e agendamento, exibindo mensagem de sucesso.
*/

document.addEventListener('DOMContentLoaded', function () {
  atualizarSaudacao();
  atualizarAnoRodape();
  configurarFormularioCadastro();
});

/**
 * Atualiza a saudação na página inicial, se o elemento existir.
 * Usa o horário atual do navegador (função temporal).
 */
function atualizarSaudacao() {
  var saudacaoElemento = document.getElementById('saudacao');
  if (!saudacaoElemento) {
    return; // Se não estiver na página inicial, não faz nada
  }

  var agora = new Date();
  var hora = agora.getHours();
  var saudacao;

  if (hora < 12) {
    saudacao = 'Bom dia, bem-vindo ao PetShop!';
  } else if (hora < 18) {
    saudacao = 'Boa tarde, bem-vindo ao PetShop!';
  } else {
    saudacao = 'Boa noite, bem-vindo ao PetShop!';
  }

  saudacaoElemento.textContent = saudacao;

  // Atualiza a cada minuto (60000 ms), caso a página fique aberta
  setTimeout(atualizarSaudacao, 60000);
}

/**
 * Define o ano atual no rodapé do site.
 */
function atualizarAnoRodape() {
  var anoSpan = document.getElementById('anoAtual');
  if (!anoSpan) {
    return;
  }
  var ano = new Date().getFullYear();
  anoSpan.textContent = ano;
}

/**
 * Configura o comportamento do formulário de cadastro e agendamento.
 * Utiliza a validação HTML5 + classes do Bootstrap.
 */
function configurarFormularioCadastro() {
  var form = document.getElementById('form-cadastro');
  if (!form) {
    return; // Se a página não tiver o formulário, não faz nada
  }

  form.addEventListener('submit', function (event) {
    // Verifica se o formulário é válido segundo o HTML5
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    // Impede o envio real (não existe backend)
    event.preventDefault();

    // Coleta alguns dados para exibir na mensagem de confirmação
    var nomeCliente = document.getElementById('nomeCliente').value;
    var nomePet = document.getElementById('nomePet').value;
    var tipoServico = document.getElementById('tipoServico').value;
    var dataAgendamento = document.getElementById('dataAgendamento').value;
    var horaAgendamento = document.getElementById('horaAgendamento').value;

    var mensagem = 'Obrigado, ' + nomeCliente +
      '! O cadastro foi recebido e o agendamento do serviço de ' +
      tipoServico.toUpperCase() + ' para o pet ' + nomePet +
      ' está registrado para ' + dataAgendamento +
      ' às ' + horaAgendamento + '.';

    var alerta = document.getElementById('mensagem-sucesso');
    if (alerta) {
      alerta.textContent = mensagem;
      alerta.classList.remove('d-none');
    }

    // Limpa o formulário após o "envio"
    form.reset();
    form.classList.remove('was-validated');
  }, false);
}
