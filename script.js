// PARTICLES (home hero only)
(function(){
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 4 + 2;
    p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;top:${Math.random()*100}%;background:${Math.random()>.5?'#1a6ff3':'#3fcf4a'};animation-duration:${Math.random()*20+10}s;animation-delay:-${Math.random()*20}s`;
    container.appendChild(p);
  }
})();

// COUNTER ANIMATION
function animateCounters(){
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;
  counters.forEach(el => {
    const target = +el.dataset.target;
    const suffix = target === 100 ? '%' : '+';
    let count = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = Math.floor(count) + suffix;
      if (count >= target) clearInterval(timer);
    }, 25);
  });
}
setTimeout(animateCounters, 500);

// SCROLL FADE IN
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: .1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// NAVBAR SCROLL
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  nav.style.background = window.scrollY > 50 ? 'rgba(8,12,20,.98)' : 'rgba(8,12,20,.95)';
});

// MOBILE MENU
function toggleMenu(){
  const m = document.getElementById('mobileMenu');
  if (m) m.classList.toggle('open');
}

// FAQ
function toggleFaq(el){
  const item = el.parentElement;
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

// CHATBOT
const chatKnowledge = {
  pricing: ['Our packages:\n\n• <b>Starter – KES 8,000</b> (5 pages, mobile-friendly, contact form)\n• <b>Business – KES 15,000</b> (10 pages, M-Pesa, full SEO, 1 month support)\n• <b>Premium – KES 25,000</b> (unlimited pages, e-commerce, 3 months support)\n\nAll prices are one-time with no hidden fees. See <a href="services.html#pricing" style="color:#3fcf4a">Services &amp; Pricing</a> or message us for a custom quote!'],
  mpesa: ['Yes! We build M-Pesa–ready websites using Safaricom\'s official <b>Daraja API (STK Push)</b>.\n\nWhen your customer clicks "Buy", a prompt goes straight to their phone and the money goes to your M-Pesa account automatically.'],
  howlong: ['Most websites are built and ready within <b>5–7 days</b> after we receive your content.\n\nE-commerce stores with M-Pesa take <b>10–14 days</b>.'],
  contact: ['Reach us directly:\n\n• <b>Email:</b> prijalabs@gmail.com\n• <b>Call/SMS:</b> 0110 451 459\n• <b>WhatsApp:</b> wa.me/254110451459\n• <b>Instagram:</b> @webriseke\n• <b>Location:</b> Nairobi, Kenya\n• <b>Hours:</b> Mon–Sat, 8am–9pm'],
  church: ['Church websites are one of our specialties! Check out <a href="https://kycofficial.vercel.app/" target="_blank" rel="noreferrer" style="color:#3fcf4a">Kasarani Youngsters Church</a> on our Work page for a live example.'],
  app: ['Yes, we build Android and cross-platform mobile apps with M-Pesa payments, push notifications, and admin dashboards. Starting from KES 35,000.'],
  default: ['I\'m not sure I understand — but our team will! Reach us on:\n\nWhatsApp: <a href="https://wa.me/254110451459" style="color:#3fcf4a">wa.me/254110451459</a>\nEmail: <a href="mailto:prijalabs@gmail.com" style="color:#3fcf4a">prijalabs@gmail.com</a>\nCall: 0110 451 459']
};

let chatOpen = false;
function toggleChat(){
  chatOpen = !chatOpen;
  const win = document.getElementById('chatWindow');
  const icon = document.getElementById('chatIcon');
  const notif = document.getElementById('chatNotif');
  if (!win || !icon) return;
  win.classList.toggle('open', chatOpen);
  icon.innerHTML = chatOpen
    ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
    : '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>';
  if (notif) notif.style.display = chatOpen ? 'none' : 'block';
}

function addMsg(text, type){
  const body = document.getElementById('chatBody');
  if (!body) return;
  const msg = document.createElement('div');
  msg.className = 'msg ' + type;
  msg.innerHTML = text.replace(/\n/g, '<br>');
  body.appendChild(msg);
  body.scrollTop = body.scrollHeight;
}

function askBot(key){
  const labels = { pricing: 'What are your prices?', mpesa: 'Can you add M-Pesa?', howlong: 'How long does it take?', contact: 'How do I contact you?' };
  addMsg(labels[key] || key, 'user');
  setTimeout(() => {
    const responses = chatKnowledge[key] || chatKnowledge.default;
    addMsg(responses[Math.floor(Math.random() * responses.length)], 'bot');
  }, 600);
}

function sendChat(){
  const input = document.getElementById('chatInput');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  addMsg(text, 'user');
  input.value = '';
  const lower = text.toLowerCase();
  let key = 'default';
  if (/price|cost|how much|ksh|kes|pric|cheap|afford|package/i.test(lower)) key = 'pricing';
  else if (/mpesa|m-pesa|pay|payment|safaricom|daraja|stk/i.test(lower)) key = 'mpesa';
  else if (/how long|time|days|fast|quick|deliver/i.test(lower)) key = 'howlong';
  else if (/contact|call|whatsapp|phone|reach|email/i.test(lower)) key = 'contact';
  else if (/church|pastor|ministry|sermon|tithe|giving/i.test(lower)) key = 'church';
  else if (/app|android|mobile|ios|iphone/i.test(lower)) key = 'app';
  setTimeout(() => {
    const responses = chatKnowledge[key] || chatKnowledge.default;
    addMsg(responses[0], 'bot');
  }, 700);
}

// FORM SUBMIT
function submitForm(){
  const nameEl = document.getElementById('f_name');
  const phoneEl = document.getElementById('f_phone');
  const typeEl = document.getElementById('f_type');
  const noteEl = document.getElementById('formNote');
  if (!nameEl || !phoneEl || !typeEl || !noteEl) return;
  const name = nameEl.value.trim();
  const phone = phoneEl.value.trim();
  const type = typeEl.value;
  if (!name || !phone || !type) {
    noteEl.textContent = 'Please fill in your name, phone and project type.';
    noteEl.style.color = '#ff6b6b';
    return;
  }
  const msg = `Hello WebRise.ke! My name is ${name}. Phone: ${phone}. I need: ${type}. Budget: ${document.getElementById('f_budget').value || 'not specified'}. Business: ${document.getElementById('f_biz').value || 'not specified'}. Details: ${document.getElementById('f_msg').value || 'none'}.`;
  const url = `https://wa.me/254110451459?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  noteEl.textContent = 'Opening WhatsApp... We\'ll reply within 1 hour!';
  noteEl.style.color = '#3fcf4a';
}

// CLOSE MOBILE MENU ON OUTSIDE CLICK
document.addEventListener('click', e => {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.hamburger');
  if (menu && hamburger && menu.classList.contains('open') && !menu.contains(e.target) && !hamburger.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// LEGAL DIALOG
function openLegal(kind){
  const dialog = document.getElementById('legalDialog');
  const title = document.getElementById('legalTitle');
  const body = document.getElementById('legalBody');
  if (!dialog || !title || !body) return;
  if (kind === 'privacy') {
    title.textContent = 'Privacy Policy';
    body.innerHTML = '<p>WebRise.ke (under Prijalabs) uses the details you submit in our quote form solely to prepare your quote and respond via WhatsApp or email.</p><p>We do not sell or share your personal details with third parties. To request removal of any inquiry, email <a href="mailto:prijalabs@gmail.com" style="color:#3fcf4a">prijalabs@gmail.com</a>.</p>';
  } else {
    title.textContent = 'Terms of Service';
    body.innerHTML = '<p>Standard website projects start with a 50% deposit via M-Pesa (Pochi la Biashara: 0110 451 459) and the remaining 50% on final delivery.</p><p>Delivery timelines begin once required business content is provided. For questions or support, reach <a href="mailto:prijalabs@gmail.com" style="color:#3fcf4a">prijalabs@gmail.com</a>.</p>';
  }
  if (typeof dialog.showModal === 'function') dialog.showModal();
}
document.getElementById('legalDialog')?.addEventListener('click', e => {
  if (e.target.id === 'legalDialog') e.target.close();
});

// Show chat notification after 3s
setTimeout(() => {
  if (!chatOpen && document.getElementById('chatBody')) {
    addMsg('Need a website for your business? I can help you find the right package. Ask me anything!', 'bot');
  }
}, 3000);
