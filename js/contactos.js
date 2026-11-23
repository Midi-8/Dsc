/**
 * DSC — Domingos Silva & Cunha, Lda.
 * Formulário de Contacto
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('dsc-contact-form');
  const feedback = document.getElementById('form-feedback');
  const assuntoInput = document.getElementById('assunto');

  const produto = new URLSearchParams(window.location.search).get('produto');
  if (produto && assuntoInput) {
    assuntoInput.value = `Pedido de informação — ${produto}`;
  }

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const mensagem = form.mensagem.value.trim();
    const rgpd = form.rgpd.checked;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!nome || !emailValid || !mensagem || !rgpd) {
      if (feedback) {
        feedback.textContent = !emailValid && email
          ? 'Por favor, indique um endereço de email válido.'
          : 'Por favor, preencha os campos obrigatórios e aceite o consentimento.';
        feedback.className = 'text-[13px] p-4 border border-red-300 bg-red-50 text-red-800';
      }
      return;
    }

    if (feedback) {
      feedback.textContent = 'Mensagem registada com sucesso. A equipa da DSC entrará em contacto brevemente.';
      feedback.className = 'text-[13px] p-4 border border-dsc-olive/25 bg-dsc-oliveBg text-dsc-olive';
    }

    if (window.showDscToast) {
      window.showDscToast('Mensagem enviada com sucesso.');
    }

    form.reset();
  });
});
