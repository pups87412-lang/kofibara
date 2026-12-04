console.log("1. Файл cart.js начал загружаться");

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getFirestore, collection, addDoc, serverTimestamp, getDocs
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

console.log("2. Модули Firebase успешно загружены");

const firebaseConfig = {
  apiKey: "AIzaSyDtvlIH7Fo6-ZZI6xaaDiu7UexqnH6cDfE",
  authDomain: "tokyo-sushi-9220e.firebaseapp.com",
  projectId: "tokyo-sushi-9220e",
  storageBucket: "tokyo-sushi-9220e.firebasestorage.app",
  messagingSenderId: "616191395753",
  appId: "1:616191395753:web:c7fbd35c82ff287ed6e6b8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let currentUser = null;
let cart = JSON.parse(localStorage.getItem('tokyo_cart') || '[]');

// ===== БАЗА БЛЮД =====
const menuData = [
  // ... (тут твои 30 блюд, я их не трогаю, они остаются как есть) ...
  { id: 1, category: 'rolls', name: "Филадельфия", price: 590, emoji: "🍣", desc: "Классический ролл с нежным лососем.", comp: "Рис, нори, лосось, сливочный сыр, огурец." },
  { id: 2, category: 'rolls', name: "Калифорния", price: 520, emoji: "🍱", desc: "Ролл с крабом и икрой тобико.", comp: "Рис, нори, краб, авокадо, икра тобико, майонез." },
  { id: 3, category: 'rolls', name: "Дракон", price: 640, emoji: "🐉", desc: "Запеченный ролл с угрем под соусом унаги.", comp: "Рис, нори, угорь, авокадо, соус унаги, кунжут." },
  { id: 4, category: 'rolls', name: "Запеченный Токио", price: 540, emoji: "🌋", desc: "Горячий ролл под сырной шапкой.", comp: "Рис, нори, лосось, сыр, спайси-соус, кунжут." },
  { id: 5, category: 'rolls', name: "Канада", price: 560, emoji: "🍁", desc: "Ролл с лососем и угрем.", comp: "Рис, нори, лосось, угорь, сыр, кунжут." },
  { id: 6, category: 'rolls', name: "Унаги маки", price: 480, emoji: "🍣", desc: "Нежный ролл с копченым угрем.", comp: "Рис, нори, угорь, огурец, соус унаги." },
  { id: 7, category: 'rolls', name: "Спайси лосось", price: 490, emoji: "🌶️", desc: "Острый ролл для любителей пикантного.", comp: "Рис, нори, лосось, спайси-соус, лук." },
  { id: 8, category: 'rolls', name: "Овощной", price: 350, emoji: "🥒", desc: "Легкий ролл с хрустящими овощами.", comp: "Рис, нори, огурец, авокадо, болгарский перец, кунжут." },
  { id: 9, category: 'rolls', name: "Цезарь маки", price: 550, emoji: "🥗", desc: "Необычный ролл со вкусом салата Цезарь.", comp: "Рис, нори, курица, салат айсберг, пармезан, соус." },
  { id: 10, category: 'rolls', name: "Сет Классик", price: 1200, emoji: "🍙", desc: "Набор из 24 кусочков популярных роллов.", comp: "Филадельфия, Калифорния, Овощной." },
  { id: 11, category: 'food', name: "Рамен с говядиной", price: 450, emoji: "🍜", desc: "Сытный суп с лапшой и мясом.", comp: "Бульон, лапша рамен, говядина, яйцо, зелёный лук, нори." },
  { id: 12, category: 'food', name: "Мисо-суп", price: 290, emoji: "🍲", desc: "Традиционный японский суп.", comp: "Бульон даси, паста мисо, тофу, водоросли вакаме, зелёный лук." },
  { id: 13, category: 'food', name: "Удон с курицей", price: 390, emoji: "🍜", desc: "Пшеничная лапша с курицей.", comp: "Лапша удон, куриное филе, болгарский перец, соус терияки." },
  { id: 14, category: 'food', name: "Удон с креветкой", price: 430, emoji: "🍤", desc: "Лапша с тигровыми креветками.", comp: "Лапша удон, креветки, шампиньоны, соус терияки." },
  { id: 15, category: 'food', name: "Рис с терияки", price: 350, emoji: "🍚", desc: "Жареный рис с курицей и соусом.", comp: "Рис, куриное филе, морковь, лук, соус терияки." },
  { id: 16, category: 'food', name: "Салат Чука", price: 280, emoji: "🥗", desc: "Классический японский салат.", comp: "Водоросли чука, ореховый соус, кунжут." },
  { id: 17, category: 'food', name: "Том Ям с креветками", price: 550, emoji: "🍲", desc: "Острый тайский суп.", comp: "Кокосовое молоко, креветки, шампиньоны, лемонграсс, чили." },
  { id: 18, category: 'food', name: "Курица Терияки", price: 420, emoji: "🍗", desc: "Куриное филе в сладком соусе.", comp: "Куриное филе, соус терияки, кунжут, рис." },
  { id: 19, category: 'food', name: "Картофель фри", price: 150, emoji: "🍟", desc: "Хрустящий картофель.", comp: "Картофель, масло растительное, соль." },
  { id: 20, category: 'food', name: "Креветки темпура", price: 490, emoji: "🍤", desc: "Креветки в хрустящем кляре.", comp: "Тигровые креветки, кляр темпура, соус." },
  { id: 21, category: 'drinks', name: "Зелёный чай", price: 150, emoji: "🍵", desc: "Освежающий японский чай.", comp: "Чайные листья сенча, горячая вода." },
  { id: 22, category: 'drinks', name: "Кола", price: 150, emoji: "🥤", desc: "Классический охлаждающий напиток.", comp: "Газированная вода, сахар, красители, кофеин." },
  { id: 23, category: 'drinks', name: "Спрайт", price: 150, emoji: "🥤", desc: "Освежающий лимон-лайм.", comp: "Газированная вода, сахар, ароматизаторы." },
  { id: 24, category: 'drinks', name: "Сок апельсиновый", price: 180, emoji: "🍊", desc: "Свежевыжатый сок.", comp: "Апельсины." },
  { id: 25, category: 'drinks', name: "Сок яблочный", price: 180, emoji: "🍏", desc: "Натуральный яблочный сок.", comp: "Яблоки." },
  { id: 26, category: 'drinks', name: "Морс клюквенный", price: 190, emoji: "🍹", desc: "Домашний ягодный морс.", comp: "Клюква, вода, сахар." },
  { id: 27, category: 'drinks', name: "Вода с лимоном", price: 120, emoji: "💧", desc: "Минеральная вода.", comp: "Вода, лимон." },
  { id: 28, category: 'drinks', name: "Лимонад Тархун", price: 160, emoji: "🍾", desc: "Газированный напиток со вкусом тархуна.", comp: "Вода, экстракт тархуна, сахар." },
  { id: 29, category: 'drinks', name: "Молочный коктейль", price: 250, emoji: "🥛", desc: "Нежный ванильный коктейль.", comp: "Молоко, мороженое, сироп." },
  { id: 30, category: 'drinks', name: "Байкал", price: 150, emoji: "🥤", desc: "Легендарный тонизирующий напиток.", comp: "Вода, экстракты трав, сахар." }
];

let currentCategory = 'all';
let currentSort = 'default';

// Ждем полной загрузки страницы (включая картинки и скрипты)
window.addEventListener('load', () => {
  console.log("3. Страница загружена, запускаем функции");
  injectCartModal();
  injectAccountModal();
  bindHeaderButtons();
  renderCartCount();
  bindBurgerMenu();
  initMenu();
});

/* ===== ИНИЦИАЛИЗАЦИЯ И РЕНДЕР МЕНЮ ===== */
function initMenu() {
  console.log("4. initMenu запущена");
  renderMenu();

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentCategory = e.target.getAttribute('data-filter');
      renderMenu();
    });
  });

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderMenu();
    });
  }
}

function renderMenu() {
  console.log("5. renderMenu запущена");
  const grid = document.getElementById('menuGrid');
  
  if (!grid) {
    console.error("ОШИБКА: Элемент с id='menuGrid' не найден в HTML!");
    return;
  }

  let filtered = menuData.filter(item => 
    currentCategory === 'all' || item.category === currentCategory
  );

  if (currentSort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  }

  console.log(`6. Отрисовываем ${filtered.length} блюд`);

  grid.innerHTML = filtered.map(item => `
    <div class="menu-card" data-id="${item.id}">
      <div class="img-placeholder">${item.emoji}</div>
      <div class="menu-body">
        <h4>${item.name}</h4>
        <p class="desc">${item.desc}</p>
        <span class="price">${item.price} ₽</span>
      </div>
    </div>
  `).join('');
}

/* ===== ОСТАЛЬНОЙ КОД БЕЗ ИЗМЕНЕНИЙ (КЛИКИ, КОРЗИНА, АВТОРИЗАЦИЯ) ===== */
document.addEventListener('click', (e) => {
  const card = e.target.closest('.menu-card');
  if (card && !e.target.closest('.dish-add-btn')) {
    const id = parseInt(card.getAttribute('data-id'));
    const dish = menuData.find(d => d.id === id);
    if (dish) {
      document.getElementById('dishTitle').textContent = dish.name;
      document.getElementById('dishDesc').textContent = dish.desc;
      document.getElementById('dishComp').textContent = dish.comp;
      document.getElementById('dishPrice').textContent = dish.price + ' ₽';
      document.getElementById('dishAddBtn').onclick = () => {
        addToCart(dish.name, dish.price);
        closeDishModal();
      };
      document.getElementById('dishModal').classList.add('open');
    }
  }
});

function injectCartModal() {
  if (document.getElementById('cartModal')) return;
  const html = `
  <div class="modal-overlay" id="cartModal">
    <div class="modal">
      <button class="modal-close" onclick="closeCart()">×</button>
      <h3>Корзина</h3>
      <div id="cartItems"></div>
      <div class="cart-total" id="cartTotalRow" style="display:none;">
        <span>Итого:</span><span class="sum" id="cartTotalSum">0 ₽</span>
      </div>
      <div id="cartAuthNote" style="color:#6B7280;font-size:14px;margin-bottom:14px;display:none;">Для оформления войдите через Google.</div>
      <button class="btn btn-red" id="checkoutBtn" onclick="checkout()">Оформить заказ</button>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', html);
}

function injectAccountModal() {
  if (document.getElementById('accountModal')) return;
  const html = `
  <div class="modal-overlay" id="accountModal">
    <div class="modal">
      <button class="modal-close" onclick="closeAccount()">×</button>
      <div id="accountGuest">
        <h3>Вход</h3>
        <button class="btn btn-red" onclick="loginWithGoogle()">Войти через Google</button>
      </div>
      <div id="accountUser" style="display:none;">
        <h3>Аккаунт</h3>
        <p id="accountName" style="margin-bottom:6px;"></p>
        <p id="accountEmail" style="color:#6B7280;font-size:14px;margin-bottom:18px;"></p>
        <button class="btn btn-outline" onclick="logoutUser()">Выйти</button>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', html);
}

function bindHeaderButtons() {
  const cartBtn = document.getElementById('cartBtn');
  const accountBtn = document.getElementById('accountBtn');
  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (accountBtn) accountBtn.addEventListener('click', openAccount);
}

function bindBurgerMenu() {
  const burger = document.getElementById('burgerBtn');
  const nav = document.querySelector('nav');
  if (burger && nav) burger.addEventListener('click', () => nav.classList.toggle('open'));
}

window.closeDishModal = () => document.getElementById('dishModal').classList.remove('open');
window.openCart = () => { renderCart(); document.getElementById('cartModal').classList.add('open'); };
window.closeCart = () => document.getElementById('cartModal').classList.remove('open');
window.openAccount = () => document.getElementById('accountModal').classList.add('open');
window.closeAccount = () => document.getElementById('accountModal').classList.remove('open');

window.addToCart = function (name, price) {
  const existing = cart.find(i => i.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name, price, qty: 1 });
  saveCart();
  renderCartCount();
  alert(`«${name}» добавлено в корзину`);
};

function saveCart() { localStorage.setItem('tokyo_cart', JSON.stringify(cart)); }
function renderCartCount() {
  const el = document.getElementById('cartCount');
  if (el) el.textContent = cart.reduce((s, i) => s + i.qty, 0) || '';
}

function renderCart() {
  const box = document.getElementById('cartItems');
  const totalRow = document.getElementById('cartTotalRow');
  const totalSum = document.getElementById('cartTotalSum');
  const authNote = document.getElementById('cartAuthNote');
  const checkoutBtn = document.getElementById('checkoutBtn');
  if (!box) return;

  if (cart.length === 0) {
    box.innerHTML = `<p class="cart-empty">Корзина пуста</p>`;
    totalRow.style.display = 'none'; authNote.style.display = 'none'; checkoutBtn.style.display = 'none';
    return;
  }

  box.innerHTML = cart.map((i, idx) => `
    <div class="cart-item">
      <div><div class="name">${i.name}</div><div class="qty">${i.qty} × ${i.price} ₽</div></div>
      <div style="display:flex;align-items:center;gap:10px;">
        <span>${i.qty * i.price} ₽</span>
        <button class="btn btn-outline" style="padding:4px 10px;" onclick="removeFromCart(${idx})">×</button>
      </div>
    </div>
  `).join('');

  totalSum.textContent = cart.reduce((s, i) => s + i.price * i.qty, 0) + ' ₽';
  totalRow.style.display = 'flex'; checkoutBtn.style.display = 'block';
  
  if (!currentUser) {
    authNote.style.display = 'block'; checkoutBtn.textContent = 'Войти для оформления';
  } else {
    authNote.style.display = 'none'; checkoutBtn.textContent = 'Оформить заказ';
  }
}

window.removeFromCart = (idx) => { cart.splice(idx, 1); saveCart(); renderCart(); renderCartCount(); };

window.loginWithGoogle = async () => {
  try { await signInWithPopup(auth, new GoogleAuthProvider()); closeAccount(); }
  catch (e) { alert('Ошибка входа: ' + e.message); }
};

window.logoutUser = async () => { try { await signOut(auth); } catch (e) { alert(e.message); } };

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  const guest = document.getElementById('accountGuest');
  const userBox = document.getElementById('accountUser');
  if (user) {
    if (guest) guest.style.display = 'none';
    if (userBox) userBox.style.display = 'block';
    document.getElementById('accountName').textContent = user.displayName || 'Пользователь';
    document.getElementById('accountEmail').textContent = user.email || '';
  } else {
    if (guest) guest.style.display = 'block';
    if (userBox) userBox.style.display = 'none';
  }
  renderCart();
});

window.checkout = async () => {
  if (!currentUser) { closeCart(); openAccount(); return; }
  if (cart.length === 0) return;

  const btn = document.getElementById('checkoutBtn');
  btn.disabled = true; btn.textContent = 'Отправка...';

  try {
    await addDoc(collection(db, 'orders'), {
      user: { uid: currentUser.uid, name: currentUser.displayName || '', email: currentUser.email || '' },
      items: cart, total: cart.reduce((s, i) => s + i.price * i.qty, 0),
      status: 'Новый', createdAt: serverTimestamp()
    });
    cart = []; saveCart(); renderCart(); renderCartCount();
    alert('Заказ оформлен!'); closeCart();
  } catch (e) { alert('Ошибка: ' + e.message); }
  finally { btn.disabled = false; }
};

window.checkAdminPass = async () => {
  if (document.getElementById('adminPass').value === 'admin123') {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('ordersScreen').style.display = 'block';
    const list = document.getElementById('ordersList');
    list.innerHTML = '<p style="text-align:center;">Загрузка...</p>';
    try {
      const snap = await getDocs(collection(db, 'orders'));
      list.innerHTML = snap.empty ? '<p style="text-align:center;">Заказов нет.</p>' : '';
      const orders = [];
      snap.forEach(d => orders.push(d.data()));
      orders.sort((a, b) => b.createdAt.toMillis() - a.createdAt.toMillis());
      orders.forEach((o, idx) => {
        const date = new Date(o.createdAt.toMillis()).toLocaleString('ru-RU');
        const items = o.items.map(i => `<li>${i.name} — ${i.qty} шт. (${i.price} ₽)</li>`).join('');
        list.innerHTML += `
          <div class="order-card">
            <h4>Заказ №${orders.length - idx} — ${o.total} ₽</h4>
            <p><strong>Клиент:</strong> ${o.user.name} (${o.user.email})</p>
            <p><strong>Дата:</strong> ${date}</p>
            <ul>${items}</ul>
          </div>`;
      });
    } catch (e) { list.innerHTML = `<p style="color:red;">Ошибка: ${e.message}</p>`; }
  } else { alert('Неверный код!'); }
};
