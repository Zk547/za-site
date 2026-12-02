// Année automatique dans les pieds de page.
document.querySelectorAll('.year').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Menu mobile accessible au clavier.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
  const closeMenu = () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Ouvrir le menu');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    navigation.classList.toggle('open', !isOpen);
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      menuButton.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 700) closeMenu();
  });
}

// Apparition progressive des éléments au défilement.
const revealElements = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}


// ===== Interactions =====
const FORMSPREE_URL = 'https://formspree.io/f/VOTRE_ID_FORMSPREE';
const CONTACT_EMAIL = 'zkv1488@gmail.com';
const PAYMENT_LINKS = { Essentiel: 'https://buy.stripe.com/TON_LIEN_ESSENTIEL', Pro: 'https://buy.stripe.com/TON_LIEN_PRO', Premium: 'https://buy.stripe.com/TON_LIEN_PREMIUM' };

const billingButtons = document.querySelectorAll('.billing-toggle button');
billingButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const mode = button.dataset.billing;
    billingButtons.forEach((other) => {
      const active = other === button;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.price').forEach((price) => {
      price.querySelector('.amount').textContent = price.dataset[mode];
      price.querySelector('.per').textContent = mode === 'year' ? '/mois, facturé à l’année' : '/mois';
    });
  });
});

document.querySelectorAll('.plan-btn').forEach((link) => {
  const paymentLink = PAYMENT_LINKS[link.dataset.plan];
  if (paymentLink) {
    link.href = paymentLink;
    link.target = '_blank';
    link.rel = 'noopener';
    link.querySelector('.label').textContent = 'Payer en ligne';
  }
});

document.querySelectorAll('[data-count]').forEach((element) => {
  if (reducedMotion || !('IntersectionObserver' in window)) return;
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || '';
  element.textContent = '0' + suffix;
  const counter = new IntersectionObserver(([entry], currentObserver) => {
    if (!entry.isIntersecting) return;
    currentObserver.disconnect();
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / 1200, 1);
      element.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3))) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  counter.observe(element);
});

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  const feedback = contactForm.querySelector('.form-feedback');
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const plan = new URLSearchParams(window.location.search).get('plan');
  const subject = contactForm.querySelector('#subject');

  if (plan && subject) {
    const option = Array.from(subject.options).find((item) => item.textContent.startsWith('Commande'));
    if (option) {
      option.textContent = 'Commande du pack ' + plan;
      option.value = option.textContent;
      subject.value = option.value;
    }
  }

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    if (data.get('_gotcha')) return;

    if (FORMSPREE_URL.includes('VOTRE_ID')) {
      const body = 'Nom : ' + data.get('name') + '\nE-mail : ' + data.get('email') + '\n\n' + data.get('message');
      window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(data.get('subject')) + '&body=' + encodeURIComponent(body);
      feedback.textContent = 'Votre application e-mail s’ouvre pour envoyer le message.';
      return;
    }

    const originalLabel = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.textContent = 'Envoi en cours…';
    feedback.textContent = '';
    try {
      const response = await fetch(FORMSPREE_URL, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Envoi refusé');
      feedback.textContent = '✓ Merci ! Votre message a bien été envoyé, nous vous répondons rapidement.';
      contactForm.reset();
    } catch (error) {
      feedback.textContent = 'L’envoi a échoué. Écrivez-nous directement à ' + CONTACT_EMAIL + '.';
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalLabel;
    }
  });
}
