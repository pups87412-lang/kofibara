/* ===== БАЗА ===== */
* { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --bg: #F2F6F4;
  --card: #FFFFFF;
  --soft: #E0EFE9;
  --accent: #0F766E;
  --accent-hover: #0D9488;
  --text: #1F2937;
  --muted: #6B7280;
  --border: #D1E0D9;
  --shadow: 0 10px 30px rgba(15, 118, 110, .08);
}

body {
  font-family: 'Segoe UI', 'Inter', Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

a { color: var(--text); text-decoration: none; }
img { max-width: 100%; display: block; }
.text-center { text-align: center; }

/* ===== ШАПКА ===== */
header {
  position: sticky; top: 0; z-index: 100;
  background: rgba(255, 255, 255, .92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}
.header-inner {
  max-width: 1180px; margin: 0 auto; padding: 16px 24px;
  display: flex; align-items: center; justify-content: space-between; gap: 20px;
  position: relative;
}
.logo { font-size: 22px; font-weight: 800; letter-spacing: 2px; color: var(--text); }
.logo span { color: var(--accent); }
nav { display: flex; gap: 26px; }
nav a { font-size: 15px; color: var(--muted); font-weight: 500; transition: color .2s; }
nav a:hover, nav a.active { color: var(--accent); }
.header-actions { display: flex; gap: 12px; align-items: center; }

.burger-menu {
  display: none;
  background: none; border: none; cursor: pointer;
  font-size: 26px; color: var(--text); padding: 5px;
}

.btn {
  border: none; cursor: pointer; padding: 11px 20px; border-radius: 12px;
  font-size: 14px; font-weight: 600; font-family: inherit; transition: .2s; white-space: nowrap;
}
.btn-red { background: var(--accent); color: #fff; box-shadow: 0 6px 16px rgba(15, 118, 110, .25); }
.btn-red:hover { background: var(--accent-hover); transform: translateY(-1px); }
.btn-outline { background: #fff; color: var(--text); border: 1px solid var(--border); }
.btn-outline:hover { border-color: var(--accent); color: var(--accent); }

/* ===== HERO ===== */
.hero { max-width: 1180px; margin: 0 auto; padding: 80px 24px 60px; text-align: center; }
.hero h1 { font-size: 48px; line-height: 1.15; font-weight: 800; margin-bottom: 18px; letter-spacing: -0.5px; }
.hero h1 span { color: var(--accent); }
.hero p { color: var(--muted); font-size: 18px; max-width: 560px; margin: 0 auto 32px; }

/* ===== БАННЕР АКЦИЙ ===== */
.promo-banner {
  max-width: 1180px; margin: 0 auto 40px; padding: 30px;
  background: linear-gradient(135deg, var(--accent) 0%, #14B8A6 100%);
  border-radius: 20px; color: #fff; text-align: center;
  box-shadow: 0 15px 30px rgba(15, 118, 110, .2);
}
.promo-banner h2 { font-size: 28px; margin-bottom: 8px; }
.promo-banner p { font-size: 16px; opacity: 0.9; }

/* ===== ПРЕИМУЩЕСТВА ===== */
.features { max-width: 1180px; margin: 0 auto; padding: 20px 24px 70px; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
.feature-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 30px 24px; box-shadow: var(--shadow); transition: transform .2s; text-align: center; }
.feature-card:hover { transform: translateY(-4px); }
.feature-card h3 { font-size: 18px; margin-bottom: 8px; color: var(--accent); }
.feature-card p { color: var(--muted); font-size: 15px; }

/* ===== СЕКЦИИ / КАРТОЧКИ ===== */
.section-title { max-width: 1180px; margin: 0 auto 26px; padding: 0 24px; font-size: 30px; font-weight: 800; text-align: center; }
.hits, .menu-grid { max-width: 1180px; margin: 0 auto 70px; padding: 0 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 22px; }
.hit-card, .menu-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; overflow: hidden; box-shadow: var(--shadow); transition: transform .2s, border-color .2s; cursor: pointer; text-align: center; }
.hit-card:hover, .menu-card:hover { transform: translateY(-5px); border-color: var(--accent); }
.hit-card .img-placeholder, .menu-card .img-placeholder { height: 160px; background: var(--soft); display: flex; align-items: center; justify-content: center; color: var(--muted); font-size: 48px; }
.hit-card .hit-body, .menu-card .menu-body { padding: 18px; }
.hit-card h4, .menu-card h4 { font-size: 17px; margin-bottom: 4px; }
.menu-card .desc { color: var(--muted); font-size: 13px; margin-bottom: 10px; }
.price { color: var(--accent); font-weight: 700; font-size: 16px; margin-bottom: 14px; }
.hit-card .btn { width: 100%; }

/* ===== ФИЛЬТРЫ И СОРТИРОВКА МЕНЮ ===== */
.menu-controls {
  max-width: 1180px;
  margin: 0 auto 30px;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.filter-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-btn {
  background: var(--card);
  border: 1px solid var(--border);
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
  color: var(--muted);
}

.filter-btn:hover { border-color: var(--accent); color: var(--accent); }
.filter-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }

.sort-select {
  background: var(--card);
  border: 1px solid var(--border);
  padding: 10px 15px;
  border-radius: 12px;
  font-size: 14px;
  font-family: inherit;
  color: var(--text);
  cursor: pointer;
  outline: none;
}
.sort-select:focus { border-color: var(--accent); }

/* ===== СТРАНИЦЫ ИНФО ===== */
.info-page {
  max-width: 800px; margin: 0 auto 70px; padding: 40px;
  background: var(--card); border-radius: 20px;
  border: 1px solid var(--border); box-shadow: var(--shadow);
  text-align: center;
}
.info-page h3 { color: var(--accent); font-size: 24px; margin-bottom: 16px; }
.info-page p { color: var(--text); font-size: 16px; margin-bottom: 16px; line-height: 1.7; }
.info-page .btn { margin-top: 20px; }

/* ===== КОНТАКТЫ ===== */
.contacts { max-width: 800px; margin: 0 auto 70px; padding: 40px; background: var(--card); border-radius: 20px; border: 1px solid var(--border); box-shadow: var(--shadow); text-align: center; }
.contacts h2 { font-size: 26px; margin-bottom: 16px; }
.contacts p { color: var(--muted); margin-bottom: 8px; font-size: 16px; }
.contacts a { color: var(--accent); font-weight: 600; }

/* ===== МОДАЛКИ ===== */
.modal-overlay, .dish-modal-overlay {
  position: fixed; inset: 0; background: rgba(31, 41, 55, .5); backdrop-filter: blur(6px);
  display: none; align-items: center; justify-content: center; z-index: 500; padding: 20px;
}
.modal-overlay.open, .dish-modal-overlay.open { display: flex; }
.modal, .dish-modal {
  background: var(--card); border-radius: 20px; padding: 32px 28px; width: 100%; max-width: 440px;
  position: relative; box-shadow: 0 20px 60px rgba(31, 41, 55, .25); animation: pop .22s ease;
}
@keyframes pop { from { opacity: 0; transform: translateY(12px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
.modal h3, .dish-modal h3 { font-size: 22px; margin-bottom: 18px; font-weight: 800; }
.modal-close {
  position: absolute; top: 16px; right: 18px; background: var(--soft); border: none;
  width: 32px; height: 32px; border-radius: 50%; color: var(--text); font-size: 20px; cursor: pointer; transition: .2s;
}
.modal-close:hover { background: var(--accent); color: #fff; }

/* ===== КОРЗИНА ===== */
.cart-item { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid var(--border); text-align: left; }
.cart-item:last-child { border-bottom: none; }
.cart-item .name { font-size: 15px; font-weight: 600; }
.cart-item .qty { color: var(--muted); font-size: 13px; }
.cart-total { display: flex; justify-content: space-between; font-size: 18px; font-weight: 800; margin: 18px 0; }
.cart-total .sum { color: var(--accent); }
.cart-empty { color: var(--muted); text-align: center; padding: 24px 0; }

/* ===== МОДАЛКА БЛЮДА ===== */
.dish-modal h3 { margin-bottom: 10px; }
.dish-modal .dish-desc { color: var(--muted); font-size: 15px; margin-bottom: 16px; }
.dish-modal .dish-composition { font-size: 14px; color: var(--text); margin-bottom: 20px; }
.dish-modal .dish-footer { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.dish-modal .dish-price { font-size: 24px; font-weight: 800; color: var(--accent); }

/* ===== АДМИН-ПАНЕЛЬ ===== */
.admin-container { max-width: 1000px; margin: 40px auto 70px; padding: 0 24px; }
.admin-login { max-width: 400px; margin: 0 auto; background: var(--card); padding: 30px; border-radius: 20px; box-shadow: var(--shadow); text-align: center; }
.admin-input { width: 100%; padding: 12px; border: 1px solid var(--border); border-radius: 10px; margin-bottom: 15px; font-size: 16px; text-align: center; }
.order-card { background: var(--card); border: 1px solid var(--border); padding: 20px; border-radius: 15px; margin-bottom: 15px; box-shadow: var(--shadow); text-align: left; }
.order-card h4 { color: var(--accent); margin-bottom: 10px; }
.order-card p { font-size: 14px; margin-bottom: 5px; }
.order-card ul { margin-left: 20px; font-size: 14px; color: var(--muted); margin-bottom: 10px; }

/* ===== ПОДВАЛ ===== */
footer { background: var(--card); border-top: 1px solid var(--border); padding: 28px 24px; text-align: center; color: var(--muted); font-size: 14px; }

/* ===== АДАПТИВ (МОБИЛЬНАЯ ВЕРСИЯ) ===== */
@media (max-width: 720px) {
  .hero h1 { font-size: 34px; }
  .header-inner { padding: 14px 16px; }
  
  .burger-menu { display: block; }
  
  nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: var(--card);
    flex-direction: column;
    padding: 20px;
    border-bottom: 1px solid var(--border);
    box-shadow: 0 10px 20px rgba(0,0,0,0.05);
    gap: 15px;
  }
  nav.open { display: flex; }
}

