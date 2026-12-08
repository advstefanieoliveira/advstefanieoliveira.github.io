/**
 * Interações dos formulários de agendamento e contato (Home e página Contato).
 */
document.addEventListener('DOMContentLoaded', () => {
  // Formulário da página inicial (index.html)
  const homeForm = document.getElementById('contact-form');
  const homeSuccess = document.getElementById('form-success');
  const homeResetBtn = document.getElementById('form-success-reset');

  if (homeForm && homeSuccess) {
    homeForm.addEventListener('submit', (event) => {
      event.preventDefault();
      homeSuccess.classList.remove('hidden');
      homeForm.classList.add('hidden');
    });
  }

  if (homeForm && homeSuccess && homeResetBtn) {
    homeResetBtn.addEventListener('click', () => {
      homeForm.reset();
      homeForm.classList.remove('hidden');
      homeSuccess.classList.add('hidden');
    });
  }

  // Formulário e modal da página de contato/agendamento (contato/index.html)
  const agendamentoForm = document.getElementById('agendamento-form');
  const modal = document.getElementById('feedback-modal');
  const modalCloseBtn = document.getElementById('feedback-modal-close');

  if (agendamentoForm && modal) {
    agendamentoForm.addEventListener('submit', (event) => {
      event.preventDefault();
      modal.classList.remove('hidden');
    });
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.classList.add('hidden');
      }
    });
  }

  if (modal && modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
    });
  }
});
