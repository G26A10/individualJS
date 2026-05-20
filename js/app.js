// ============================================================
// app.js — основная логика приложения
// Здесь всё: отрисовка карточек, поиск, фильтры, сортировка, модалка
// ============================================================


// --- Находим нужные элементы на странице ---
const gallery       = document.getElementById('gallery');
const searchInput   = document.getElementById('searchInput');
const sortSelect    = document.getElementById('sortSelect');
const filterBtns    = document.querySelectorAll('.filter-btn');
const emptyMessage  = document.getElementById('emptyMessage');

// Модальное окно
const modal         = document.getElementById('modal');
const modalClose    = document.getElementById('modalClose');
const modalImage    = document.getElementById('modalImage');
const modalTitle    = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalCalories = document.getElementById('modalCalories');
const modalDesc     = document.getElementById('modalDescription');


// --- Переменные состояния ---
let currentCategory = 'all';   // какая категория выбрана
let currentSearch   = '';      // что введено в поиск
let currentSort     = 'default'; // как отсортировано


// ============================================================
// Функция: создать одну карточку
// Принимает объект блюда, возвращает HTML-элемент карточки
// ============================================================
function createCard(item) {
  // Создаём div карточки
  const card = document.createElement('div');
  card.classList.add('card');

  // Заполняем содержимое карточки
  card.innerHTML = `
    <img src="${item.image}" alt="${item.name}" loading="lazy" />
    <div class="card-body">
      <span class="category">${item.category}</span>
      <h3>${item.name}</h3>
      <p class="calories"> ${item.calories} ккал</p>
    </div>
  `;

  // При клике на карточку — открываем модальное окно
  card.addEventListener('click', () => {
    openModal(item);
  });

  return card;
}


// ============================================================
// Функция: отрисовать галерею
// Фильтрует, сортирует и выводит карточки
// ============================================================
function renderGallery() {
  // Шаг 1: берём исходный массив
  let items = [...foodData];

  // Шаг 2: фильтруем по категории
  if (currentCategory !== 'all') {
    items = items.filter(item => item.category === currentCategory);
  }

  // Шаг 3: фильтруем по поиску (ищем по названию, без учёта регистра)
  if (currentSearch.trim() !== '') {
    items = items.filter(item =>
      item.name.toLowerCase().includes(currentSearch.toLowerCase())
    );
  }

  // Шаг 4: сортируем
  if (currentSort === 'name-asc') {
    items.sort((a, b) => a.name.localeCompare(b.name));
  } else if (currentSort === 'name-desc') {
    items.sort((a, b) => b.name.localeCompare(a.name));
  } else if (currentSort === 'calories-asc') {
    items.sort((a, b) => a.calories - b.calories);
  } else if (currentSort === 'calories-desc') {
    items.sort((a, b) => b.calories - a.calories);
  }

  // Шаг 5: очищаем галерею и рисуем заново
  gallery.innerHTML = '';

  // Если ничего не нашли — показываем сообщение
  if (items.length === 0) {
    emptyMessage.style.display = 'block';
    return;
  }

  emptyMessage.style.display = 'none';

  // Добавляем карточки в галерею
  items.forEach(item => {
    const card = createCard(item);
    gallery.appendChild(card);
  });
}


// ============================================================
// Функция: открыть модальное окно
// ============================================================
function openModal(item) {
  // Заполняем данными
  modalImage.src        = item.image;
  modalImage.alt        = item.name;
  modalTitle.textContent    = item.name;
  modalCategory.textContent = ' Категория: ' + item.category;
  modalCalories.textContent = ' Калории: ' + item.calories + ' ккал';
  modalDesc.textContent     = item.description;

  // Показываем модалку
  modal.classList.add('open');

  // Запрещаем прокрутку страницы пока открыта модалка
  document.body.style.overflow = 'hidden';
}


// ============================================================
// Функция: закрыть модальное окно
// ============================================================
function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = ''; // возвращаем прокрутку
}


// ============================================================
// Обработчики событий
// ============================================================

// Поиск — срабатывает при каждом вводе символа
searchInput.addEventListener('input', () => {
  currentSearch = searchInput.value;
  renderGallery();
});

// Сортировка — срабатывает при выборе пункта
sortSelect.addEventListener('change', () => {
  currentSort = sortSelect.value;
  renderGallery();
});

// Кнопки фильтра — срабатывают при клике
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Убираем класс active у всех кнопок
    filterBtns.forEach(b => b.classList.remove('active'));

    // Добавляем active только нажатой
    btn.classList.add('active');

    // Запоминаем выбранную категорию
    currentCategory = btn.dataset.category;

    renderGallery();
  });
});

// Закрыть модалку по кнопке ✕
modalClose.addEventListener('click', closeModal);

// Закрыть модалку при клике на тёмный фон (не на само окно)
modal.addEventListener('click', (event) => {
  // Проверяем: кликнули именно по фону, а не по содержимому
  if (event.target === modal) {
    closeModal();
  }
});

// Закрыть модалку по нажатию Escape
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
  }
});


// ============================================================
// Запуск — рисуем галерею при загрузке страницы
// ============================================================
renderGallery();
