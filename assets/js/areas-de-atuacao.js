/**
 * Interações da página Áreas de Atuação:
 * - Filtro de categorias de atuação
 * - Acordeão de Perguntas Frequentes (FAQ)
 */
function filterPractice(category) {
  const buttons = document.querySelectorAll('#practiceFilterNav .filter-btn');
  buttons.forEach((btn) => {
    if (btn.getAttribute('data-category') === category) {
      btn.classList.remove('bg-surface', 'text-on-surface-variant');
      btn.classList.add('bg-primary-container', 'text-on-primary');
    } else {
      btn.classList.remove('bg-primary-container', 'text-on-primary');
      btn.classList.add('bg-surface', 'text-on-surface-variant');
    }
  });

  const cards = document.querySelectorAll('.practice-card');
  cards.forEach((card) => {
    const type = card.getAttribute('data-type');
    if (category === 'all' || type === category) {
      card.style.display = 'grid';
      if (category !== 'all') {
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      card.style.display = 'none';
    }
  });
}

function toggleFaq(button) {
  const content = button.nextElementSibling;
  const icon = button.querySelector('.faq-icon');
  if (!content || !icon) return;

  const isHidden = content.classList.contains('hidden');

  document.querySelectorAll('#faqAccordion .faq-content').forEach((c) => {
    c.classList.add('hidden');
  });
  document.querySelectorAll('#faqAccordion .faq-icon').forEach((i) => {
    i.style.transform = 'rotate(0deg)';
  });

  if (isHidden) {
    content.classList.remove('hidden');
    icon.style.transform = 'rotate(180deg)';
  } else {
    content.classList.add('hidden');
    icon.style.transform = 'rotate(0deg)';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#practiceFilterNav .filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');
      if (category) filterPractice(category);
    });
  });

  document.querySelectorAll('#faqAccordion .faq-item > button').forEach((btn) => {
    btn.addEventListener('click', () => toggleFaq(btn));
  });
});
