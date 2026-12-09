// Service worker de Kroneternus: la app funciona sin conexión.
// Para forzar una actualización en todos los dispositivos, subí el número de VERSION.
const VERSION = 'kro-v162';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './img/heroe_constructor.jpg', './img/gem_am.png', './img/cr_phantom.jpg', './img/fig/phantom_stand.webp', './img/fig/phantom_atk.webp', './img/fig/phantom_def.webp', './img/tray_felt.webp', './img/gem_zf.png', './img/gem_rb.png', './img/rol_minero.png', './img/rol_agricultor.png', './img/rol_constructor.png', './img/rol_negociador.png', './img/rol_soldado.png', './img/rol_herrero.png', './img/rol_sacerdote.png', './img/rol_hechicero.png', './img/heroe_minero.jpg', './img/heroe_agricultor.jpg', './img/heroe_negociador.jpg', './img/heroe_herrero.jpg', './img/heroe_sacerdote.jpg', './img/heroe_hechicero.jpg', './img/heroe_soldado.jpg', './img/vortheon.jpg','./img/heroe_minero_f.jpg','./img/heroe_sacerdote_f.jpg','./img/heroe_constructor_f.jpg','./img/heroe_herrero_f.jpg','./img/heroe_soldado_f.jpg','./img/heroe_arquero_f.jpg','./img/heroe_lancero.jpg','./img/fig/arquero_f_stand.webp','./img/fig/arquero_f_atk.webp','./img/fig/arquero_f_def.webp','./img/fig/lancero_stand.webp','./img/fig/lancero_atk.webp','./img/fig/lancero_def.webp','./img/heroe_agricultor_f.jpg','./img/heroe_negociador_f.jpg','./img/cr_sombra.jpg','./img/cr_acechador.jpg','./img/cr_coloso.jpg','./img/cr_guardian_tierra.jpg','./img/cr_guardian_ruinas.jpg','./img/cr_guardian_amatista.jpg', './img/titulo.png', './img/portada.jpg', './img/emblema_menu.png', './img/loseta_almacen.png', './img/loseta_amatista.png', './img/loseta_arboles.png', './img/loseta_casas.png', './img/loseta_fauna.png', './img/loseta_herreria.png', './img/loseta_mercado.png', './img/loseta_molino.png', './img/loseta_monasterio.png', './img/loseta_ruinas.png', './img/loseta_ruinas_cofre.png', './img/loseta_taller.png', './img/loseta_tierra.png', './img/loseta_tierra_cofre.png', './img/hab_azar.jpg', './img/hab_impulso.jpg', './img/hab_niebla.jpg', './img/hab_mano_firme.jpg', './img/hab_certero.jpg', './img/hab_perforar.jpg', './img/hab_furia.jpg', './img/hab_ejecutor.jpg', './img/hab_escudo.jpg', './img/hab_esquiva.jpg', './img/hab_espinas.jpg', './img/hab_guardian.jpg', './img/hab_anulacion.jpg', './img/hab_reflejo.jpg', './img/hab_vendaje.jpg', './img/hab_canto.jpg', './img/hab_ofrenda.jpg', './img/hab_ultima.jpg', './img/hab_sed.jpg', './img/hab_retirada.jpg', './img/art_taller.png', './img/art_herreria.png', './img/art_monasterio.png','./img/gema_abismo.png', './img/gema_ojo1.gif', './img/gema_ojo2.gif', './img/gema_ojo3.gif', './img/cr_titan_abismo.jpg', './img/ui/a_btn_n.webp', './img/ui/a_btn_p.webp', './img/ui/a_btn_d.webp', './img/ui/a_btnL_n.webp', './img/ui/a_panel.webp', './img/ui/card_n.webp', './img/ui/strip.webp', './img/ui/slot_e.webp', './img/ui/bar_hp_f.webp', './img/ui/vs.webp', './img/ui/menu_n.webp', './img/ui/close_n.webp', './img/ui/i_help.webp', './img/ui/i_boot.webp', './img/ui/i_pp.webp', './img/ui/i_pawn.webp', './img/ui/i_cards.webp', './img/ui/card_frame.webp', './img/ui/ring.webp', './img/ui/i_sword.webp', './img/ui/i_heart.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Red primero (para recibir actualizaciones) y caché como respaldo sin conexión.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range') || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
