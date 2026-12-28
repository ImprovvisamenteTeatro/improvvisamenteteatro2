// ── DATA DELL'OPEN DAY: SI CAMBIA SOLO QUI ───────────────────
// Scrivi la data come anno-mese-giorno e il testo da mostrare. Esempio:
//   var OPEN_DAY = { data: '2027-01-24', testo: '24 gennaio 2027, ore 18:00, Spazio OIT' };
// Senza data, o quando il giorno è passato, il sito mostra da solo "Prossima data in arrivo".
var OPEN_DAY = { data: '', testo: '' };
(function(){
  function mostra(){
    var fine = OPEN_DAY.data ? new Date(OPEN_DAY.data + 'T23:59:59') : null;
    if (!fine || isNaN(fine) || fine < new Date() || !OPEN_DAY.testo) return;
    document.querySelectorAll('.od-data').forEach(function(el){ el.textContent = OPEN_DAY.testo; });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mostra) : mostra();
})();

// Antonio bio hover
(function(){function initRobertaHover(){var card=document.getElementById(`roberta-card`),modal=document.getElementById(`roberta-modal`);if(!(!card||!modal)){var timer;card.addEventListener(`mouseenter`,function(){clearTimeout(timer),modal.style.setProperty(`display`,`flex`,`important`)}),card.addEventListener(`mouseleave`,function(e){
// Check if mouse moved to the modal
var rect=modal.getBoundingClientRect();e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom||(timer=setTimeout(function(){modal.style.setProperty(`display`,`none`,`important`),document.body.style.overflow=``},150))}),modal.addEventListener(`mouseenter`,function(){clearTimeout(timer)}),modal.addEventListener(`mouseleave`,function(){timer=setTimeout(function(){modal.style.setProperty(`display`,`none`,`important`),document.body.style.overflow=``},150)})}}
// Init when DOM is ready
document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,initRobertaHover):initRobertaHover()})(),(function(){function initAntonioHover(){var card=document.getElementById(`antonio-card`),modal=document.getElementById(`antonio-modal`);if(!(!card||!modal)){var timer;card.addEventListener(`mouseenter`,function(){clearTimeout(timer),modal.style.setProperty(`display`,`flex`,`important`)}),card.addEventListener(`mouseleave`,function(e){var rect=modal.getBoundingClientRect();e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom||(timer=setTimeout(function(){modal.style.setProperty(`display`,`none`,`important`)},150))}),modal.addEventListener(`mouseenter`,function(){clearTimeout(timer)}),modal.addEventListener(`mouseleave`,function(){timer=setTimeout(function(){modal.style.setProperty(`display`,`none`,`important`)},150)})}}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,initAntonioHover):initAntonioHover()})();function openAntonioBio(){document.getElementById(`antonio-modal`).style.setProperty(`display`,`flex`,`important`)}function closeAntonioBio(){document.getElementById(`antonio-modal`).style.setProperty(`display`,`none`,`important`)}function openRobertaBio(){var m=document.getElementById(`roberta-modal`);m&&(m.style.setProperty(`display`,`flex`,`important`),document.body.style.overflow=`hidden`)}function closeRobertaBio(){var m=document.getElementById(`roberta-modal`);m&&(m.style.setProperty(`display`,`none`,`important`),document.body.style.overflow=``)}function showView(v){
// Overlay flash
var overlay=document.getElementById('view-overlay');
if(overlay){overlay.classList.add('active');setTimeout(function(){overlay.classList.remove('active');},250);}
// Hide ALL views
[`site-view`,`corsi-view`,`accademia-view`,`chisiamo-view`,`eventi-view`,`b2b-view`,`corso-view`,`corso-view-extra`,`openday-view`,`contatti-view`,`gallery-view`,`metodo-view`].forEach(function(id){var el=document.getElementById(id);if(el){el.style.setProperty(`display`,`none`,`important`);el.classList.add(`spa-hidden`);}});
// Show target
var target=document.getElementById(v+`-view`);
if(target){target.style.setProperty(`display`,`block`,`important`);target.classList.remove(`spa-hidden`);}
if(v==='corso'){var extra=document.getElementById('corso-view-extra');if(extra){extra.style.setProperty('display','block','important');extra.classList.remove('spa-hidden');}}
// Urgency bar
[`urgency-bar`,`urgency-popup`].forEach(function(id){var el=document.getElementById(id);el&&(el.style.display=v===`site`?``:`none`)});
// Mobile menu close
var mm=document.getElementById(`mobileMenu`);mm&&(mm.style.display=`none`,mm.classList.remove(`open`));
var hb=document.getElementById(`hamburger`);hb&&(hb.classList.remove(`open`),hb.setAttribute(`aria-expanded`,`false`));
document.body.style.overflow=``;
// Nav active highlight
document.querySelectorAll(`.nav-links a`).forEach(function(a){
  a.classList.remove(`nav-active`);
  (a.getAttribute(`onclick`)||``).indexOf(`showView('`+(v===`corso`?`corsi`:v)+`')`)>-1&&a.classList.add(`nav-active`);
});
window.scrollTo(0,0);
document.body.classList.toggle('vista-corso',v==='corso'||v==='openday');
if (window.__triggerReveal) window.__triggerReveal();
// Deep link: aggiorna l'URL con la sezione corrente, così si può linkare
// o condividere direttamente una sezione (es. sito.it/#corsi) e il tasto
// indietro del browser torna alla sezione precedente.
if (!window.__spaSuppressPush) {
  try {
    var __hash = '#' + v;
    if (location.hash !== __hash) { history.pushState({view:v}, '', __hash); }
  } catch(e){}
}
}

function toggleMenu(){var menu=document.getElementById(`mobileMenu`),ham=document.getElementById(`hamburger`);!menu||!ham||(menu.style.display===`flex`?(menu.classList.remove(`open`),ham.classList.remove(`open`),ham.setAttribute(`aria-expanded`,`false`),document.body.style.overflow=``,setTimeout(function(){menu.style.display=`none`},280)):(menu.style.display=`flex`,requestAnimationFrame(function(){menu.classList.add(`open`)}),ham.classList.add(`open`),ham.setAttribute(`aria-expanded`,`true`),document.body.style.overflow=`hidden`))}
// Close menu when clicking outside
document.addEventListener(`click`,function(e){var nav=document.getElementById(`navLinks`),ham=document.getElementById(`hamburger`);!nav||!ham||nav.classList.contains(`open`)&&!nav.contains(e.target)&&!ham.contains(e.target)&&(nav.classList.remove(`open`),ham.classList.remove(`open`),document.body.style.overflow=``)});

;
(function(){function animateCounters(){document.querySelectorAll(`#about-stats-box .about-num[data-target]`).forEach(function(el){var target=parseInt(el.getAttribute(`data-target`)),suffix=el.getAttribute(`data-suffix`)||``,duration=1800,start=null,startVal=0;function easeOut(t){return 1-(1-t)**3}function step(ts){start||=ts;var elapsed=ts-start,progress=Math.min(elapsed/duration,1);el.textContent=Math.round(startVal+easeOut(progress)*(target-startVal))+suffix,progress<1?requestAnimationFrame(step):el.textContent=target+suffix}requestAnimationFrame(step)})}
// Trigger when box enters viewport
var box=document.getElementById(`about-stats-box`);if(box){var triggered=!1,obs=new IntersectionObserver(function(entries){entries[0].isIntersecting&&!triggered&&(triggered=!0,animateCounters(),obs.disconnect())},{threshold:.3});obs.observe(box)}})();
;

// ── VIEW NAVIGATION ──────────────────────────────────
// showView is already defined earlier in the page
// This script handles reveal animations and nav active states

// ── REVEAL ANIMATION OBSERVER ────────────────────────
(function(){
  if(!window.IntersectionObserver){
    document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('visible'); });
    return;
  }
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, {threshold:0.1});
  document.querySelectorAll('.reveal').forEach(function(el){ obs.observe(el); });
  // Ricontrollo manuale dopo un cambio di view (gli elementi appena mostrati
  // potrebbero già essere in viewport e l'observer non li ha ancora notificati)
  window.__triggerReveal = function(){
    document.querySelectorAll('.reveal:not(.visible)').forEach(function(el){
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        el.classList.add('visible');
        obs.unobserve(el);
      }
    });
  };
})();

// ── HIGHLIGHT COURSE SECTION ─────────────────────────
// Apre la pagina "Orari e prezzi" e, se indicato, scorre al corso richiesto
function showCorso(id){
  var v = document.getElementById('corso-view-extra');
  if(v.classList.contains('spa-hidden')) showView('corso');
  if(id) setTimeout(function(){
    var el = document.getElementById(id);
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
  }, 120);
}

;
// ── STICKY NAV — scroll class ─────────────────
(function(){var nav=document.getElementById(`mainNav`);if(!nav)return;function upd(){nav.classList.toggle(`scrolled`,window.scrollY>60)}window.addEventListener(`scroll`,upd,{passive:!0}),upd()})();
;
(function(){
var popup = document.getElementById('b2b-popup');
var b2bTimer = null;
window.closeb2bPopup = function(){
  if(!popup) return;
  popup.style.opacity = '0';
  var d = popup.querySelector('div');
  if(d) d.style.transform = 'translateX(100%)';
  setTimeout(function(){ popup.style.display = 'none'; }, 400);
  sessionStorage.setItem('b2b_popup_dismissed','1');
};
var _origSV = window.showView;
window.showView = function(view){
  typeof _origSV === 'function' && _origSV(view);
  clearTimeout(b2bTimer);
  if(view === 'b2b' && popup && !sessionStorage.getItem('b2b_popup_dismissed')){
    b2bTimer = setTimeout(function(){
      popup.style.display = 'flex';
      popup.style.opacity = '0';
      var d = popup.querySelector('div');
      if(d) d.style.transform = 'translateX(100%)';
      requestAnimationFrame(function(){
        popup.style.opacity = '1';
        if(d) d.style.transform = 'translateX(0)';
      });
    }, 8000);
  } else if(popup) {
    popup.style.display = 'none';
  }
};
})();
;

// ── MODULI (Netlify Forms) ───────────────────────────────────
// Il messaggio "ricevuto" compare solo se l'invio è andato davvero a buon fine.
// In caso di errore i dati restano nel modulo e la persona può riprovare o scrivere su WhatsApp.
(function(){
  var MODULI = {
    'open-day-booking': { lead:'open_day', ok:'od-success', nascondi:['form-box-header'] },
    'brochure-request': { lead:'brochure', ok:'brochure-success', nascondi:['brochure-form-header'], errore:'brochure-err' },
    'b2b-lead':         { lead:'b2b', ok:'b2b-form-success', nascondi:[] }
  };
  function scaricaBrochure(){
    var a = document.createElement('a');
    a.href = '/brochure-improvvisamenteteatro.pdf';
    a.download = 'Brochure-Improvvisamente-Teatro-2026-27.pdf';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }
  document.addEventListener('submit', function(e){
    var f = e.target, nome = f.getAttribute('name'), m = MODULI[nome];
    if (!m) return;
    e.preventDefault();
    if (f.dataset.invio === '1') return;
    var err = m.errore ? document.getElementById(m.errore) : f.querySelector('.form-errore');
    var btn = f.querySelector('button[type=submit]') || f.querySelector('button');
    function messaggio(html){ if (err) { err.innerHTML = html; err.hidden = !html; err.style.display = html ? 'block' : 'none'; } }
    messaggio('');
    f.dataset.invio = '1';
    var testo = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Invio in corso…'; }
    fetch('/', { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams(new FormData(f)).toString() })
      .then(function(r){
        if (!r.ok) throw new Error('invio non riuscito: ' + r.status);
        if (window.dataLayer) window.dataLayer.push({event:'generate_lead', lead_type:m.lead});
        f.style.display = 'none';
        m.nascondi.forEach(function(id){ var x = document.getElementById(id); if (x) x.style.display = 'none'; });
        var ok = document.getElementById(m.ok); if (ok) ok.style.display = 'block';
        if (nome === 'brochure-request') scaricaBrochure();
      })
      .catch(function(){
        messaggio('Non siamo riusciti a inviare la richiesta. Riprova tra poco oppure <a href="https://wa.me/393401578545" target="_blank" rel="noopener">scrivici su WhatsApp</a>.');
      })
      .then(function(){
        f.dataset.invio = '';
        if (btn) { btn.disabled = false; btn.innerHTML = testo; }
      });
  });
})();

// ── MASTERCLASS TABS (Cinema / Teatro / Comunicazione) ──
function showMasterclassCat(cat) {
  ['cinema', 'teatro', 'comunicazione'].forEach(function (c) {
    var panel = document.getElementById('masterclass-panel-' + c);
    var tab = document.getElementById('masterclass-tab-' + c);
    if (panel) panel.style.display = (c === cat ? 'grid' : 'none');
    if (tab) tab.classList.toggle('active', c === cat);
  });
  if (window.__triggerReveal) requestAnimationFrame(function(){ window.__triggerReveal(); });
}

// ── LINK DIRETTI ALLE SEZIONI (deep link) ───────────────
// Permette di condividere/aprire un link tipo sito.it/#corsi e arrivare
// direttamente a quella sezione, invece che sempre alla home. Gestisce
// anche il tasto Indietro/Avanti del browser.
(function(){
  var validViews = ['site','corsi','accademia','chisiamo','eventi','b2b','corso','openday','contatti','gallery','metodo'];

  function viewFromHash(){
    var h = (location.hash || '').replace('#', '');
    return validViews.indexOf(h) > -1 ? h : null;
  }

  // Richiama showView senza far scattare un nuovo pushState (lo gestiamo
  // già qui separatamente con replaceState, per non "sporcare" la history
  // con doppie voci quando sincronizziamo invece di navigare).
  function goTo(v){
    if (typeof showView !== 'function') return;
    window.__spaSuppressPush = true;
    try { showView(v); } finally { window.__spaSuppressPush = false; }
  }

  function init(){
    var v = viewFromHash();
    if (v) {
      goTo(v);
      history.replaceState({view:v}, '', '#' + v);
    } else {
      history.replaceState({view:'site'}, '', location.pathname + location.search);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.addEventListener('popstate', function(e){
    var v = (e.state && e.state.view) || viewFromHash() || 'site';
    goTo(v);
  });
})();
