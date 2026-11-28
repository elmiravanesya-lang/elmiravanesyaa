const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Membuka dan menutup menu pada layar kecil.
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});

// Menutup menu setelah salah satu tautan dipilih.
navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

// Menandai menu sesuai section yang sedang terlihat.
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach((section) => sectionObserver.observe(section));

// Menampilkan tahun secara otomatis.
document.getElementById('year').textContent = new Date().getFullYear();

// Validasi formulir sederhana. Data tidak dikirim ke server.
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.className = 'form-message';

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const gender = contactForm.querySelector('input[name="gender"]:checked');
  const message = document.getElementById('message').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !gender || !message) {
    formMessage.textContent = 'Mohon lengkapi nama, email, jenis kelamin, dan pesan.';
    formMessage.classList.add('error');
    return;
  }

  if (!emailPattern.test(email)) {
    formMessage.textContent = 'Format email belum benar. Periksa kembali email kamu.';
    formMessage.classList.add('error');
    return;
  }

  formMessage.textContent = `Terima kasih, ${name}! Formulir berhasil divalidasi.`;
  formMessage.classList.add('success');
});

contactForm.addEventListener('reset', () => {
  formMessage.textContent = '';
  formMessage.className = 'form-message';
});
