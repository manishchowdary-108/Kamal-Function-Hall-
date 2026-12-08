const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  });
});

const inquiryForm = document.querySelector('#inquiry-form');
const formspreeEndpoint = window.KAMAL_CONFIG?.FORMSPREE_ENDPOINT;

if (inquiryForm instanceof HTMLFormElement && formspreeEndpoint) {
  inquiryForm.action = formspreeEndpoint;
}

inquiryForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const note = document.querySelector('#form-note');
  const submitButton = inquiryForm.querySelector('button[type="submit"]');
  if (!(note instanceof HTMLElement) || !(submitButton instanceof HTMLButtonElement)) return;
  if (!formspreeEndpoint) {
    note.textContent = 'The inquiry form is not configured yet. Please contact the venue by phone or email.';
    return;
  }

  submitButton.disabled = true;
  note.textContent = 'Sending your inquiry…';

  try {
    const response = await fetch(inquiryForm.action, {
      method: 'POST',
      body: new FormData(inquiryForm),
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) throw new Error('Form submission failed');

    inquiryForm.reset();
    note.textContent = 'Thank you! Your inquiry has been sent. We’ll be in touch soon.';
  } catch {
    note.textContent = 'Sorry, your inquiry could not be sent. Please try again in a moment.';
  } finally {
    submitButton.disabled = false;
  }
});
