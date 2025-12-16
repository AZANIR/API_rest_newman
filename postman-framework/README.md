# Postman Framework

Фреймворк для тестування API з використанням Postman GUI. Містить готові колекції, environments, скрипти та тестові дані для швидкого старту тестування API.

## ⚠️ Важливо: Локальний мок-сервер

**Для тестування колекцій `store` та `local-api` потрібен локальний мок-сервер!**

Перед запуском тестів цих колекцій у Postman:

1. **Запустіть мок-сервер** (у окремому терміналі):
   ```bash
   cd ../mock-server
   npm install  # тільки перший раз
   npm start    # або npm run start:express
   ```

2. **У Postman:**
   - Виберіть **Local Environment** у правому верхньому куті
   - Переконайтеся, що `base_url` = `http://localhost:3000`

3. **Запустіть тести** колекцій `store` або `local-api`

**Детальні інструкції:** дивіться [mock-server/README.md](../mock-server/README.md)

## 📁 Структура фреймворку

```
postman-framework/
├── collections/          # Postman колекції з тестами
│   ├── petstore.collection.json
│   ├── store.collection.json
│   └── local-api.collection.json
├── environments/         # Environment файли
│   ├── local.json
│   ├── dev.json
│   └── prod.json
├── scripts/             # Переіспользовувані скрипти
│   ├── pre-request-scripts.js
│   └── test-scripts.js
├── data/                # Тестові дані
│   └── test-data.json
├── README.md            # Ця документація
└── SETUP.md             # Інструкція з налаштування
```

## 🚀 Швидкий старт

### 1. Встановлення Postman

Завантажте та встановіть Postman з [офіційного сайту](https://www.postman.com/downloads/).

### 2. Імпорт колекцій

1. Відкрийте Postman
2. Натисніть **Import** (або `Ctrl+O`)
3. Виберіть файли з папки `collections/`
4. Натисніть **Import**

### 3. Імпорт environments

1. Відкрийте Postman
2. Натисніть **Import**
3. Виберіть файли з папки `environments/`
4. Натисніть **Import**

### 4. Вибір environment

1. У правому верхньому куті Postman виберіть environment
2. Виберіть потрібний environment (Local, Dev, Prod)

### 5. Запуск тестів

1. Відкрийте колекцію
2. Натисніть **Run** (або `Ctrl+Alt+R`)
3. Виберіть запити для запуску
4. Натисніть **Run [Collection Name]**

## 📚 Колекції

### Petstore Collection

Колекція для тестування Petstore API (https://petstore.swagger.io).

**Містить:**
- CRUD операції з Pet
- CRUD операції з Store
- Тести статус-кодів
- Тести структури відповіді
- Тести часу відповіді

### Store Collection

Колекція для тестування локального Store API.

**⚠️ Важливо:** Для роботи цієї колекції потрібен запущений мок-сервер на `http://localhost:3000`

**Містить:**
- CRUD операції з Products
- Тести пагінації
- Тести сортування
- Тести з query параметрами

**Як запустити мок-сервер:**
```bash
cd ../mock-server
npm install  # тільки перший раз
npm start    # або npm run start:express
```

Детальні інструкції: [mock-server/README.md](../mock-server/README.md)

### Local API Collection

Розширена колекція для локального API з прикладами всіх HTTP методів.

**⚠️ Важливо:** Для роботи цієї колекції потрібен запущений мок-сервер на `http://localhost:3000`

**Містить:**
- Приклади GET, POST, PUT, DELETE
- Тести помилок (404, 400)
- Приклади з path та query параметрами

**Як запустити мок-сервер:**
```bash
cd ../mock-server
npm install  # тільки перший раз
npm start    # або npm run start:express
```

Детальні інструкції: [mock-server/README.md](../mock-server/README.md)

## 🌍 Environments

### Local Environment

Для роботи з локальним API сервером:
- `base_url`: `http://localhost:3000`

**⚠️ Важливо:** Перед використанням Local Environment запустіть мок-сервер:

```bash
cd ../mock-server
npm install  # тільки перший раз
npm start    # або npm run start:express
```

Сервер має бути запущений у окремому терміналі під час тестування колекцій `store` та `local-api`.

### Dev Environment

Для роботи з development середовищем:
- `base_url`: `https://dev-api.example.com`

### Prod Environment

Для роботи з production середовищем (Petstore):
- `base_url`: `https://petstore.swagger.io/v2`

## 📝 Скрипти

### Pre-request Scripts

Скрипти, які виконуються перед кожним запитом.

**Функції:**
- `generateUniqueId()` - генерація унікального ID
- `generateRandomEmail()` - генерація випадкового email
- `generateRandomString()` - генерація випадкового рядка

**Використання:**
Скопіюйте потрібний код в Pre-request Script секцію запиту або колекції.

### Test Scripts

Скрипти для автоматичної перевірки відповідей.

**Перевірки:**
- Статус-код
- Час відповіді
- Content-Type
- Структура JSON
- Наявність полів

**Використання:**
Скопіюйте потрібний код в Tests секцію запиту або колекції.

## 🧪 Тестові дані

Файл `data/test-data.json` містить приклади тестових даних:
- Користувачі
- Продукти
- Замовлення

Використовуйте ці дані для тестування API.

## 💡 Best Practices

1. **Використовуйте environments** для різних середовищ
2. **Додавайте тести** для кожного запиту
3. **Використовуйте змінні** для динамічних значень
4. **Організовуйте колекції** по функціональності
5. **Документуйте запити** в описі

## 🔧 Налаштування

### Зміна base_url

1. Відкрийте environment
2. Змініть значення `base_url`
3. Збережіть зміни

### Додавання нових змінних

1. Відкрийте environment
2. Натисніть **Add**
3. Введіть назву та значення
4. Збережіть зміни

### Використання змінних в запитах

Використовуйте синтаксис `{{variable_name}}`:

```
{{base_url}}/users
{{api_key}}
```

## 📖 Додаткова документація

- [Postman Learning Center](https://learning.postman.com/)
- [Postman Scripting](https://learning.postman.com/docs/writing-scripts/intro-to-scripts/)
- [Postman Variables](https://learning.postman.com/docs/sending-requests/variables/)

## 🆘 Вирішення проблем

### Колекція не імпортується

- Перевірте формат файлу (має бути JSON)
- Переконайтеся, що файл не пошкоджений
- Спробуйте імпортувати через Postman API

### Environment не працює

- Перевірте, чи обрано правильний environment
- Перевірте назви змінних (чутливі до регістру)
- Переконайтеся, що змінні enabled

### Тести не проходять

- Перевірте, чи API доступний
- Перевірте правильність URL
- Перевірте налаштування автентифікації

### Помилка "ECONNREFUSED" для Local Environment

Якщо ви отримуєте помилку `ECONNREFUSED 127.0.0.1:3000`:

1. **Перевірте, чи запущений мок-сервер:**
   ```bash
   cd ../mock-server
   npm start
   ```

2. **Перевірте, чи обрано правильний environment:**
   - У правому верхньому куті Postman виберіть **Local Environment**

3. **Перевірте значення `base_url`:**
   - Має бути `http://localhost:3000`

4. **Якщо використовуєте інший порт:**
   - Змініть порт у мок-сервері або оновіть `base_url` в Local Environment

## 📄 Ліцензія

MIT License

## 👥 Автори

Матеріали підготовлені для навчальних цілей.

