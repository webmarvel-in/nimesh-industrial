// =========================================================
//  NIMESH INDUSTRIAL — interactions
//  NOTE: WA_NUMBER is the single place to change the WhatsApp
//  number all CTAs route to (currently the client's number).
// =========================================================
const WA_NUMBER = '919979910671';

function waOpen(message) {
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
}

// ---- Nav scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveTab();
});

// ---- Mobile menu ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
function closeMobile() { mobileMenu.classList.remove('open'); }

// ---- Bottom nav active tab ----
const tabs = ['home', 'categories', 'videos', 'contact'];
function setTab(id) {
  tabs.forEach(t => {
    const el = document.getElementById('bn-' + t);
    if (el) el.classList.toggle('active', t === id);
  });
}
function updateActiveTab() {
  const mid = window.scrollY + window.innerHeight / 2;
  let current = 'home';
  tabs.forEach(t => {
    const sec = document.getElementById(t);
    if (sec && sec.offsetTop <= mid) current = t;
  });
  setTab(current);
}

// ---- Category enquiry ----
function enquireCategory(name) {
  waOpen(`Hello Nimesh Industrial! 👋\n\nI'm interested in your *${name}* range. Please share the product list, specifications and pricing.\n\nMy requirement: \nDelivery city: `);
}

// ---- Product quote ----
function requestQuote(name, spec, price) {
  waOpen(`Hello Nimesh Industrial! 👋\n\nI'd like a quote for:\n\n*${name}*\nSpecs: ${spec}\nListed: ${price}\n\nQuantity required: \nDelivery city: \nGSTIN (if any): `);
}

// ---- Video modal ----
const vmodal = document.getElementById('vmodal');
const vmodalText = document.getElementById('vmodal-text');
const vmodalWa = document.getElementById('vmodal-wa');
function openVideo(title) {
  vmodalText.textContent = `In the live website, your machine demo video for "${title}" plays right here — embedded straight from YouTube. Want to see this machine running now? Ask us for the demo clip on WhatsApp.`;
  vmodalWa.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hello Nimesh Industrial! Please share the demo video for: ${title}`)}`;
  vmodal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeVideo() {
  vmodal.classList.remove('open');
  document.body.style.overflow = '';
}
vmodal.addEventListener('click', e => { if (e.target === vmodal) closeVideo(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeVideo(); });

// ---- FAQ accordion ----
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-a').style.maxHeight = null;
    });
    if (!open) {
      item.classList.add('open');
      const a = item.querySelector('.faq-a');
      a.style.maxHeight = a.scrollHeight + 'px';
    }
  });
});

// ---- Keyboard activation for role=button anchors (category cards, footer links) ----
document.querySelectorAll('a[role="button"]').forEach(el => {
  el.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
  });
});

// ---- Reveal on scroll ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ---- PWA install prompt ----
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  showInstallBanner();
});
function showInstallBanner() {
  if (document.getElementById('install-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'install-banner';
  banner.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;flex:1">
      <img src="icon-192.png" width="38" height="38" style="border-radius:8px" alt="Nimesh Industrial" />
      <div>
        <strong style="font-size:14px;color:#1A1D21;font-family:Oswald,sans-serif;text-transform:uppercase;letter-spacing:.02em">Add Nimesh Industrial</strong>
        <p style="font-size:12px;color:#646C75;margin-top:2px">Browse the catalogue like an app</p>
      </div>
    </div>
    <button id="install-btn" style="background:#F5820B;color:#16181B;border:none;padding:9px 16px;border-radius:6px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;text-transform:uppercase">Install</button>
    <button id="dismiss-btn" style="background:none;border:none;color:#646C75;font-size:22px;cursor:pointer;padding:0 4px;line-height:1">&times;</button>`;
  Object.assign(banner.style, {
    position: 'fixed', bottom: '80px', left: '12px', right: '12px',
    background: '#fff', borderRadius: '14px', padding: '14px 16px',
    display: 'flex', alignItems: 'center', gap: '12px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.18)', zIndex: '300',
    border: '1px solid #E9E7E2', animation: 'slideUp 0.4s ease'
  });
  const style = document.createElement('style');
  style.textContent = '@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}';
  document.head.appendChild(style);
  document.body.appendChild(banner);
  document.getElementById('install-btn').addEventListener('click', async () => {
    banner.remove();
    if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; }
  });
  document.getElementById('dismiss-btn').addEventListener('click', () => banner.remove());
}

// init
updateActiveTab();
