(function () {
  function getEl(id) {
    return document.getElementById(id);
  }

  function showModal() {
    const overlay = getEl('login-modal-overlay');
    const card = getEl('login-modal-card');
    if (!overlay || !card) return;

    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
    // s'assure que le blur/transparence est bien pris en compte
    document.body.style.overflow = 'hidden';

    // petit effet entrée
    setTimeout(() => card.classList.add('scale-100', 'opacity-100'), 10);
    card.classList.remove('scale-95', 'opacity-0');

    // focus sur email
    const emailInput = getEl('login-email');
    if (emailInput) emailInput.focus();
  }

  function hideModal() {
    const overlay = getEl('login-modal-overlay');
    const card = getEl('login-modal-card');
    if (!overlay || !card) return;

    card.classList.add('scale-95', 'opacity-0');
    card.classList.remove('scale-100', 'opacity-100');

    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
  }

  function wireEvents() {
    const openBtn = document.getElementById('login-modal-open');
    const closeBtn = document.getElementById('login-modal-close');
    const overlay = getEl('login-modal-overlay');

    openBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      showModal();
    });

    closeBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      hideModal();
    });

    overlay?.addEventListener('click', (e) => {
      // clic sur l'overlay => fermer
      if (e.target === overlay) hideModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hideModal();
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const email = getEl('login-email')?.value || '';
    const password = getEl('login-password')?.value || '';

    const res = await fetch('http://127.0.0.1:3001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || 'Erreur de connexion');
      return;
    }

    localStorage.setItem('user', JSON.stringify(data.user));

    // redirection selon rôle
    switch (data.user.role) {
      case 'gouverneur':
        window.location.href = 'gouverneur.html';
        break;
      case 'bourgmestre':
        window.location.href = 'bourgmestre.html';
        break;
      case 'chef_quartier':
        window.location.href = 'chef-quartier.html';
        break;
      default:
        alert('Rôle inconnu');
    }
  }

  function wireForm() {
    const form = getEl('login-modal-form');
    form?.addEventListener('submit', handleSubmit);
  }

  document.addEventListener('DOMContentLoaded', () => {
    wireEvents();
    wireForm();
  });
})();

