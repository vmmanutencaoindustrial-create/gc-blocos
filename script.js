/* GC Blocos de Concreto - Interações */

// ===== Header sticky shadow =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 20);
});

// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('is-open');
  });
  // fecha ao clicar em link
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('is-open'));
  });
}

// ===== Smooth scroll para âncoras =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

// ===== Form de orçamento → WhatsApp =====
function enviarOrcamento(e) {
  e.preventDefault();
  const form = e.target;
  const nome = form.nome.value;
  const telefone = form.telefone.value;
  const produto = form.produto.value;
  const mensagem = form.mensagem.value;

  const texto =
    `*Pedido de Orçamento — Site GC Blocos*\n\n` +
    `*Nome:* ${nome}\n` +
    `*Telefone:* ${telefone}\n` +
    `*Produto:* ${produto}\n` +
    `*Detalhes:* ${mensagem || '(sem detalhes adicionais)'}`;

  const whatsappURL = `https://wa.me/5511000000000?text=${encodeURIComponent(texto)}`;
  window.open(whatsappURL, '_blank');
  return false;
}

// ===== Reveal on scroll (animação simples) =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.produto, .diferencial, .badge-card, .aplicacao').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(el);
});
