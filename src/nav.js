// Navegación + Gestión de Tema Unificada
(function(){
  const STORAGE_KEY='uiTheme';
  let manual=false;
  // Construir NAV primero
  const path = location.pathname.split('/').pop().toLowerCase();
  const isActive = f=>path===f.toLowerCase();
  const navHtml = `
    <div class="main-nav" role="navigation" aria-label="Principal">
      <div style="display:flex;align-items:center;gap:10px;width:100%;">
        <div class="nav-brand">F1 HUB</div>
        <button class="mobile-toggle" id="nav-toggle" aria-label="Mostrar menú" aria-expanded="false">≡</button>
      </div>
      <div class="nav-center toggle-group" role="tablist">
        <a class="toggle ${isActive('index.html')?'active':''}" href="index.html" role="tab" aria-selected="${isActive('index.html')}">Inicio</a>
        <a class="toggle ${isActive('simulator.html')?'active':''}" href="simulator.html" role="tab" aria-selected="${isActive('simulator.html')}">Simulador</a>
        <a class="toggle ${isActive('analytics.html')?'active':''}" href="analytics.html" role="tab" aria-selected="${isActive('analytics.html')}">Analizador</a>
      </div>
      <div class="nav-right">
        <div class="nav-item"><a class="nav-link" href="pilotos.html">Pilotos</a></div>
        <div class="nav-item">
          <span class="nav-link" aria-haspopup="true" aria-expanded="false" aria-label="Menú GP">GP</span>
          <div class="dropdown-menu" role="menu" aria-label="Submenú GP">
            <a role="menuitem" href="gp-qatar.html">GP Qatar</a>
            <a role="menuitem" href="gp-abu-dhabi.html">GP Abu Dhabi</a>
            <a role="menuitem" href="gp-sprint-qatar.html">Sprint Qatar</a>
          </div>
        </div>
        <button id="btn-theme" class="nav-btn theme-switch" type="button" aria-pressed="false" aria-label="Cambiar a tema oscuro" title="Cambiar tema">
          <i class="bi bi-sun-fill" aria-hidden="true"></i>
        </button>
      </div>
    </div>`;
  const rootEl=document.getElementById('nav-root');
  if(rootEl){rootEl.innerHTML=navHtml;}

  if(!document.querySelector('link[href*="bootstrap-icons"]')){
    const link=document.createElement('link');
    link.rel='stylesheet';
    link.href='https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css';
    document.head.appendChild(link);
  }

  function resolveInitial(){
    const stored=localStorage.getItem(STORAGE_KEY);
    if(stored==='light'||stored==='dark') return stored;
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    return prefersLight?'light':'dark';
  }
  function applyTheme(theme){
    document.body.classList.toggle('light', theme==='light');
    document.body.dataset.theme=theme;
    const btn=document.getElementById('btn-theme');
    if(btn){
      const icon=btn.querySelector('i');
      const isLight=theme==='light';
      icon.className = isLight ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
      btn.setAttribute('aria-pressed', isLight);
      btn.setAttribute('aria-label', isLight? 'Cambiar a tema oscuro' : 'Cambiar a tema claro');
      btn.classList.add('theme-anim');
      setTimeout(()=>btn.classList.remove('theme-anim'),400);
    }
    window.dispatchEvent(new CustomEvent('themechange',{detail:{theme}}));
  }
  const initial=resolveInitial();
  applyTheme(initial);

  // Escuchar cambios del sistema si el usuario no eligió manualmente
  if(window.matchMedia){
    const mq=window.matchMedia('(prefers-color-scheme: light)');
    mq.addEventListener('change', e=>{ if(!manual){ applyTheme(e.matches?'light':'dark'); } });
  }
  // Click del botón (delegado) + evento global
  document.addEventListener('click', e=>{
    if(e.target && (e.target.id==='btn-theme' || e.target.closest?.('#btn-theme'))){
      const newTheme = document.body.classList.contains('light')?'dark':'light';
      localStorage.setItem(STORAGE_KEY,newTheme);
      manual=true;
      applyTheme(newTheme);
    }
  });
  document.addEventListener('keydown', e=>{
    if(e.key==='t' && !e.ctrlKey && !e.metaKey){ ThemeManager.toggle(); }
  });
  // Exponer API mínima para otros scripts
  window.ThemeManager={
    get:()=>document.body.classList.contains('light')?'light':'dark',
    toggle:()=>{const t=document.body.classList.contains('light')?'dark':'light';manual=true;localStorage.setItem(STORAGE_KEY,t);applyTheme(t);}
  };

  function setNavOpen(open){
    const nav=document.querySelector('.main-nav');
    const toggle=document.getElementById('nav-toggle');
    if(!nav||!toggle)return;
    nav.classList.toggle('nav-open',open);
    toggle.setAttribute('aria-expanded',open);
    toggle.textContent=open?'×':'≡';
  }
  document.addEventListener('click',e=>{
    if(e.target && e.target.id==='nav-toggle'){setNavOpen(!document.querySelector('.main-nav').classList.contains('nav-open'));}
    else if(!e.target.closest('.main-nav')){setNavOpen(false);} // click fuera cierra
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){setNavOpen(false);}});
})();
