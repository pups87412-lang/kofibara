/* =========================================
   ТОКИО — Firebase Auth + Firestore + Корзина
   ========================================= */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ПРАВИЛЬНЫЙ КОНФИГ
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

document.addEventListener('DOMContentLoaded', () => {
  injectCartModal();
  injectAccountModal();
  bindHeaderButtons();
  renderCartCount();
  bindDishCards();
  bindBurgerMenu(); // Подключаем мобильное меню
});

/* ===== МОБИЛЬНОЕ МЕНЮ (БУРГЕР) ===== */
function bindBurgerMenu() {
  const burger = document.getElementById('burgerBtn');
  const nav = document.querySelector('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }
}

/* ===== МОДАЛКА КОРЗИНЫ ===== */
function injectCartModal() {
  if (document.getElementById('cartModal')) return;
  const html = `
  <div class="modal-overlay" id="cartModal">
    <div class="modal">
      <button class="modal-close" onclick="closeCart()">×</button>
      <h3>Корзина</h3>
      <div id="cartItems"></div>
      <div class="cart-total" id="cartTotalRow" style="display:none;">
        <span>Итого:</span>
        <span class="sum" id="cartTotalSum">0 ₽</span>
      </div>
      <div id="cartAuthNote" style="color:#6B7280;font-size:14px;margin-bottom:14px;display:none;">
        Для оформления заказа войдите через Google.
      </div>
      <button class="btn btn-red" id="checkoutBtn" onclick="checkout()">Оформить заказ</button>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', html);
}

/* ===== МОДАЛКА АККАУНТА ===== */
function injectAccountModal() {
  if (document.getElementById('accountModal')) return;
  const html = `
  <div class="modal-overlay" id="accountModal">
    <div class="modal">
      <button class="modal-close" onclick="closeAccount()">×</button>
      <div id="accountGuest">
        <h3>Вход</h3>
        <p style="color:#6B7280;font-size:14px;margin-bottom:18px;">
          Войдите через Google, чтобы оформлять заказы.
        </p>
        <button class="btn btn-red" onclick="loginWithGoogle()">
          Войти через Google
        </button>
      </div>
      <div id="accountUser" style="display:none;">
        <h3>Аккаунт</h3>
        <p id="accountName" style="margin-bottom:6px;font-size:17px;font-weight:700;"></p>
        <p id="accountEmail" style="color:#6B7280;font-size:14px;margin-bottom:18px;"></p>
        <button class="btn btn-outline" onclick="logoutUser()">Выйти</button>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', html);
}

/* ===== КНОПКИ В ШАПКЕ ===== */
function bindHeaderButtons() {
  const cartBtn = document.getElementById('cartBtn');
  const accountBtn = document.getElementById('accountBtn');
  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (accountBtn) accountBtn.addEventListener('click', openAccount);
}

/* ===== ЛОГИКА ОКНА БЛЮДА ===== */
function bindDishCards() {
  const cards = document.querySelectorAll('.menu-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const name = card.getAttribute('data-name');
      const price = parseInt(card.getAttribute('data-price'));
      const desc = card.getAttribute('data-desc');
      const comp = card.getAttribute('data-comp');

      document.getElementById('dishTitle').textContent = name;
      document.getElementById('dishDesc').textContent = desc;
      document.getElementById('dishComp').textContent = comp;
      document.getElementById('dishPrice').textContent = price + ' ₽';

      const addBtn = document.getElementById('dishAddBtn');
      addBtn.onclick = () => {
        addToCart(name, price);
        closeDishModal();
      };

      document.getElementById('dishModal').classList.add('open');
    });
  });
}

window.closeDishModal = function () {
  document.getElementById('dishModal').classList.remove('open');
};

/* ===== ОТКРЫТИЕ / ЗАКРЫТИЕ ===== */
window.openCart = function () {
  renderCart();
  document.getElementById('cartModal').classList.add('open');
};
window.closeCart = function () {
  document.getElementById('cartModal').classList.remove('open');
};
window.openAccount = function () {
  document.getElementById('accountModal').classList.add('open');
};
window.closeAccount = function () {
  document.getElementById('accountModal').classList.remove('open');
};

/* ===== КОРЗИНА ===== */
window.addToCart = function (name, price) {
  const existing = cart.find(i => i.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name, price, qty: 1 });
  saveCart();
  renderCartCount();
  alert(`«${name}» добавлено в корзину`);
};

function saveCart() {
  localStorage.setItem('tokyo_cart', JSON.stringify(cart));
}

function renderCartCount() {
  const el = document.getElementById('cartCount');
  if (!el) return;
  const total = cart.reduce((s, i) => s + i.qty, 0);
  el.textContent = total > 0 ? total : '';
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
    totalRow.style.display = 'none';
    authNote.style.display = 'none';
    checkoutBtn.style.display = 'none';
    return;
  }

  box.innerHTML = cart.map((i, idx) => `
    <div class="cart-item">
      <div>
        <div class="name">${i.name}</div>
        <div class="qty">${i.qty} × ${i.price} ₽</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <span>${i.qty * i.price} ₽</span>
        <button class="btn btn-outline" style="padding:4px 10px;" onclick="removeFromCart(${idx})">×</button>
      </div>
    </div>
  `).join('');

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  totalSum.textContent = total + ' ₽';
  totalRow.style.display = 'flex';
  checkoutBtn.style.display = 'block';

  if (!currentUser) {
    authNote.style.display = 'block';
    checkoutBtn.textContent = 'Войти для оформления';
  } else {
    authNote.style.display = 'none';
    checkoutBtn.textContent = 'Оформить заказ';
  }
}

window.removeFromCart = function (idx) {
  cart.splice(idx, 1);
  saveCart();
  renderCart();
  renderCartCount();
};

/* ===== ВХОД / ВЫХОД ===== */
window.loginWithGoogle = async function () {
  const provider = new GoogleAuthProvider();
  try {
    await signInWithPopup(auth, provider);
    closeAccount();
  } catch (e) {
    alert('Ошибка входа: ' + e.message);
  }
};

window.logoutUser = async function () {
  try { await signOut(auth); }
  catch (e) { alert('Ошибка выхода: ' + e.message); }
};

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  const guest = document.getElementById('accountGuest');
  const userBox = document.getElementById('accountUser');
  const nameEl = document.getElementById('accountName');
  const emailEl = document.getElementById('accountEmail');

  if (user) {
    if (guest) guest.style.display = 'none';
    if (userBox) userBox.style.display = 'block';
    if (nameEl) nameEl.textContent = user.displayName || 'Пользователь';
    if (emailEl) emailEl.textContent = user.email || '';
  } else {
    if (guest) guest.style.display = 'block';
    if (userBox) userBox.style.display = 'none';
  }
  renderCart();
});

/* ===== ОФОРМЛЕНИЕ ЗАКАЗА ===== */
window.checkout = async function () {
  if (!currentUser) {
    closeCart();
    openAccount();
    return;
  }
  if (cart.length === 0) return;

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const btn = document.getElementById('checkoutBtn');
  btn.disabled = true;
  btn.textContent = 'Отправка...';

  try {
    await addDoc(collection(db, 'orders'), {
      user: {
        uid: currentUser.uid,
        name: currentUser.displayName || '',
        email: currentUser.email || ''
      },
      items: cart,
      total: total,
      status: 'Новый', // Добавили статус для будущего шага
      createdAt: serverTimestamp()
    });
    cart = [];
    saveCart();
    renderCart();
    renderCartCount();
    alert('Заказ оформлен! Мы свяжемся с вами.');
    closeCart();
  } catch (e) {
    alert('Ошибка при оформлении: ' + e.message);
  } finally {
    btn.disabled = false;
  }
};

/* ===== ЛОГИКА АДМИН-ПАНЕЛИ ===== */
window.checkAdminPass = async function() {
  const pass = document.getElementById('adminPass').value;
  if (pass === 'admin123') {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('ordersScreen').style.display = 'block';
    
    const list = document.getElementById('ordersList');
    list.innerHTML = '<p style="text-align:center;">Загрузка заказов...</p>';

    try {
      const querySnapshot = await getDocs(collection(db, 'orders'));
      list.innerHTML = '';
      
      if (querySnapshot.empty) {
        list.innerHTML = '<p style="text-align:center;">Заказов пока нет.</p>';
        return;
      }

      const orders = [];
      querySnapshot.forEach((doc) => orders.push(doc.data()));
      orders.sort((a, b) => b.createdAt.toMillis() - a.createdAt.toMillis());

      orders.forEach((order, index) => {
        const date = new Date(order.createdAt.toMillis()).toLocaleString('ru-RU');
        const itemsHtml = order.items.map(i => `<li>${i.name} — ${i.qty} шт. (${i.price} ₽)</li>`).join('');
        
        list.innerHTML += `
          <div class="order-card">
            <h4>Заказ №${orders.length - index} — ${order.total} ₽</h4>
            <p><strong>Клиент:</strong> ${order.user.name} (${order.user.email})</p>
            <p><strong>Дата:</strong> ${date}</p>
            <p><strong>Состав:</strong></p>
            <ul>${itemsHtml}</ul>
          </div>
        `;
      });
    } catch (e) {
      list.innerHTML = `<p style="color:red; text-align:center;">Ошибка загрузки: ${e.message}</p>`;
    }
  } else {
    alert('Неверный код!');
  }
};
