const CONFIG = { showTeam: false, showGallery: true, showClients: true };

const CONTENT = {
  pt: {
    nav: { about: "Clínica", services: "Serviços", contacts: "Contactos", cta: "Ligar", heroBtn: "Marcar Avaliação" },
    hero: { tag: "Fisioterapia de Excelência em Braga", static: "Recupere o seu", titles: ["Movimento.", "Bem-estar.", "Equilíbrio.", "Conforto."], sub: "Excelência clínica e cuidado humano no coração de Braga. Porque viver sem dor muda tudo." },
    about: { over: "A Clínica", intro: "Fisioterapia focada em resultados e no paciente.", desc: ["Desde a nossa fundação, a Fisibalão dedica-se a devolver a funcionalidade e o bem-estar aos nossos pacientes através de planos de tratamento personalizados."] },
    services: { over: "Tratamentos", title: "Nossas Especialidades", items: [
      { t: "Fisioterapia Geral", d: "Tratamento especializado para dores de costas, lesões musculares e recuperação pós-cirúrgica." },
      { t: "Reabilitação Desportiva", d: "Focada em atletas, visando o retorno rápido e seguro à atividade física." },
      { t: "Terapia Manual", d: "Técnicas avançadas de mobilização para alívio imediato de tensões." }
    ]},
    contacts: { 
      title: "Fale Connosco.", sub: "R. Américo Ferreira Carvalho 132, 4715-213 Braga. Dê o primeiro passo.", 
      phone: "253 265 713", address: "R. Américo Ferreira Carvalho 132, Braga",
      btnPhone: "Ligar Agora", btnMap: "Ver no Mapa", hoursTitle: "Horário de Funcionamento",
      hours: [ { d: "Segunda - Sexta", t: "09:00 - 19:00" }, { d: "Sábado e Domingo", t: "Encerrado" } ]
    },
    footer: "© 2026 Fisibalão. Todos os direitos reservados. Braga, Portugal."
  },
  en: {
    nav: { about: "Clinic", services: "Services", contacts: "Contacts", cta: "Call", heroBtn: "Book Now" },
    hero: { tag: "Excellence in Physiotherapy", static: "Recover your", titles: ["Movement.", "Wellness.", "Balance.", "Comfort."], sub: "Clinical excellence and human care in the heart of Braga. Because living without pain changes everything." },
    about: { over: "The Clinic", intro: "Physiotherapy focused on results.", desc: ["Fisibalão is dedicated to restoring functionality through personalized treatment plans."] },
    services: { over: "Treatments", title: "Our Specialties", items: [
      { t: "General Physiotherapy", d: "Specialized treatment for back pain and muscle injuries." },
      { t: "Sports Rehab", d: "Focused on athletes for a safe return to physical activity." },
      { t: "Manual Therapy", d: "Advanced techniques for immediate tension relief." }
    ]},
    contacts: { 
      title: "Contact Us.", sub: "R. Américo Ferreira Carvalho 132, Braga.", 
      phone: "253 265 713", address: "R. Américo Ferreira Carvalho 132, Braga",
      btnPhone: "Call Now", btnMap: "View on Map", hoursTitle: "Opening Hours",
      hours: [ { d: "Monday - Friday", t: "09:00 - 19:00" }, { d: "Saturday & Sunday", t: "Closed" } ]
    },
    footer: "© 2026 Fisibalão. All rights reserved. Braga, Portugal."
  }
};

let currentLang = "pt";

function updateLanguage(code) {
  currentLang = code;
  const d = CONTENT[code];
  
  // 1. Navegação
  const navLinksHtml = `
    <li><a href="#about" class="nav-link text-lg md:text-[11px]" onclick="closeMobileMenu()">${d.nav.about}</a></li>
    <li><a href="#services" class="nav-link text-lg md:text-[11px]" onclick="closeMobileMenu()">${d.nav.services}</a></li>
    <li><a href="#contacts" class="nav-link text-lg md:text-[11px]" onclick="closeMobileMenu()">${d.nav.contacts}</a></li>
  `;
  document.getElementById('nav-list').innerHTML = navLinksHtml;
  document.getElementById('mobile-nav-list').innerHTML = navLinksHtml;

  // 2. Idioma Ativo
  document.getElementById('active-flag').textContent = code === 'pt' ? '🇵🇹' : '🇬🇧';
  document.getElementById('active-lang').textContent = code.toUpperCase();

  // 3. Hero Section
  document.getElementById('cta-nav-text').textContent = d.nav.cta;
  document.getElementById('hero-tag').textContent = d.hero.tag;
  document.getElementById('hero-static').textContent = d.hero.static;
  document.getElementById('hero-sub').textContent = d.hero.sub;
  document.getElementById('hero-cta-text').textContent = d.nav.heroBtn;

  // 4. Secção Sobre
  document.getElementById('about-mini').textContent = d.about.over;
  document.getElementById('about-intro').textContent = d.about.intro;
  document.getElementById('about-desc').innerHTML = d.about.desc.map(p => `<p>${p}</p>`).join('');
  
  // 5. Secção Serviços (Títulos e Grelha)
  document.getElementById('services-overline').textContent = d.services.over;
  document.getElementById('services-title').textContent = d.services.title;
  document.getElementById('services-grid').innerHTML = d.services.items.map(s => `
    <div class="p-8 border border-blue-50 bg-white rounded-2xl shadow-sm text-left">
      <h4 class="font-bold text-blue-950 mb-3">${s.t}</h4>
      <p class="f-sm text-blue-900/70 leading-relaxed">${s.d}</p>
    </div>
  `).join('');

  // 6. Secção Contactos
  document.getElementById('contact-title').textContent = d.contacts.title;
  document.getElementById('contact-sub').textContent = d.contacts.sub;
  document.getElementById('contact-pills').innerHTML = `
    <a href="https://www.facebook.com/clinicafisibalao" target="_blank" class="w-full sm:w-auto px-8 py-3.5 bg-[var(--primary)] text-white rounded-full font-bold f-xs uppercase tracking-widest hover:bg-[var(--secondary)] transition flex items-center justify-center gap-2"><i data-lucide="facebook" class="w-4 h-4"></i> Facebook</a>
    <a href="tel:253265713" class="w-full sm:w-auto px-8 py-3.5 bg-blue-950 text-white rounded-full font-bold f-xs uppercase tracking-widest hover:bg-black transition flex items-center justify-center gap-2"><i data-lucide="phone" class="w-4 h-4"></i> ${d.contacts.btnPhone}</a>
  `;

  document.getElementById('hours-title').textContent = d.contacts.hoursTitle;
  document.getElementById('hours-box').innerHTML = d.contacts.hours.map((h) => `
    <div class="flex justify-between py-3.5 border-b border-blue-50 last:border-0">
      <span class="f-sm font-medium text-blue-800/60">${h.d}</span>
      <span class="f-sm font-bold text-blue-950">${h.t}</span>
    </div>
  `).join('');

  // 7. Footer
  document.getElementById('footer-copy').textContent = d.footer;

  // Reiniciar Utilitários
  initRotator();
  lucide.createIcons();
  ScrollTrigger.refresh();
}

let rotInterval;
function initRotator() {
  if(rotInterval) clearInterval(rotInterval);
  const list = CONTENT[currentLang].hero.titles;
  const container = document.getElementById('title-rotator');
  if(!container) return;
  container.innerHTML = list.map(t => `<span class="title-item">${t}</span>`).join('');
  const items = container.querySelectorAll('.title-item');
  let idx = 0; gsap.set(items[0], { opacity: 1, y: 0 });
  rotInterval = setInterval(() => {
    const cur = items[idx]; idx = (idx+1)%items.length; const nxt = items[idx];
    gsap.to(cur, { y: "-100%", opacity: 0, duration: 0.8, ease: "power4.inOut" });
    gsap.fromTo(nxt, { y: "100%", opacity: 0 }, { y: "0%", opacity: 1, duration: 0.8, ease: "power4.inOut" });
  }, 3000);
}

function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if(menu) menu.classList.remove('active');
}

window.onload = () => {
  updateLanguage('pt');

  // Menu de idiomas Desktop
  const langMenu = document.getElementById('lang-menu');
  if(langMenu) {
    langMenu.innerHTML = `
      <button onclick="updateLanguage('pt')" class="flex items-center gap-3 w-full px-4 py-3 text-xs font-bold hover:bg-blue-50 text-blue-900">🇵🇹 Português</button>
      <button onclick="updateLanguage('en')" class="flex items-center gap-3 w-full px-4 py-3 text-xs font-bold hover:bg-blue-50 text-blue-900">🇬🇧 English</button>
    `;
    document.getElementById('lang-btn').onclick = (e) => { 
      e.stopPropagation(); 
      langMenu.classList.toggle('hidden'); 
    };
  }

  // Animações Iniciais GSAP
  gsap.to("#nav", { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", delay: 0.2 });
  
  ScrollTrigger.batch(".reveal", { 
    onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: 0.15 }) 
  });
  
  // Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if(menuBtn && mobileMenu) {
    menuBtn.onclick = () => mobileMenu.classList.toggle('active');
  }
};