/**
 * Scripts locais da Landing Page (WhatsApp CTA e inicialização de ícones Lucide).
 */
window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}

function trackWhatsAppConversion(originLocation) {
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', {
      content_name: 'WhatsApp Triagem Jurídica Integrada',
      content_category: 'Advocacia Multi-Areas',
      origin_section: originLocation,
    });
  }

  if (typeof gtag === 'function') {
    gtag('event', 'conversion', {
      send_to: 'AW-CONVERSION-ID-STUB/WhatsAppClick',
      event_category: 'Contact',
      event_label: originLocation,
    });
  }

  const msg = encodeURIComponent(
    'Olá, Dra. Stefanie Lima! Gostaria de uma avaliação preliminar para o meu caso com a sua equipe jurídica.'
  );
  const whatsappUrl = `https://wa.me/551132809000?text=${msg}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
});
