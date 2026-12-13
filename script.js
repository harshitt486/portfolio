const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
const toast = document.querySelector('.toast');
document.querySelector('.copy-email').addEventListener('click', async (event) => {
  const email = event.currentTarget.dataset.email;
  if (email.includes('YOUR_EMAIL')) {
    toast.textContent = 'Add your email address in index.html first.';
  } else {
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = 'Email address copied.';
    } catch {
      toast.textContent = 'Copy is unavailable in this browser.';
    }
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2400);
});
