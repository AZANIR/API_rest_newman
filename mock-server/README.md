# Mock API Server

Мок-сервер для тестування API з Postman та Newman. Підтримує всі endpoints, необхідні для тестування колекцій.

## 🚀 Швидкий старт

### Варіант 1: json-server (рекомендовано - найпростіший)

#### Встановлення

```bash
cd mock-server
npm install
```

#### Запуск

```bash
npm start
```

Сервер запуститься на `http://localhost:3000`

**Переваги:**
- ✅ Найпростіший варіант
- ✅ Автоматична підтримка CRUD операцій
- ✅ Автоматична підтримка фільтрації та пагінації
- ✅ Автоматичне оновлення при зміні db.json

### Варіант 2: Express сервер (більше контролю)

#### Встановлення

```bash
cd mock-server
npm install
```

#### Запуск

```bash
npm run start:express
```

Сервер запуститься на `http://localhost:3000`

**Переваги:**
- ✅ Повний контроль над логікою
- ✅ Можна додати складну логіку
- ✅ Легко розширювати

## 📋 Доступні Endpoints

### Products

- `GET /products` - Отримати всі продукти
- `GET /products/:id` - Отримати продукт за ID
- `POST /products` - Створити новий продукт
- `PUT /products/:id` - Оновити продукт
- `DELETE /products/:id` - Видалити продукт

### Users

- `GET /users` - Отримати всіх користувачів
  - Підтримка пагінації: `?page=1&pageSize=2`
  - Підтримка сортування: `?sortKey=firstName&sortOrder=ASC`
- `GET /users/:id` - Отримати користувача за ID
- `POST /users` - Створити нового користувача
- `PUT /users/:id` - Оновити користувача
- `DELETE /users/:id` - Видалити користувача

## 📝 Приклади використання

### Отримати всі продукти

```bash
curl http://localhost:3000/products
```

### Отримати продукт за ID

```bash
curl http://localhost:3000/products/1
```

### Створити новий продукт

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Product",
    "price": 199.99,
    "description": "Product description"
  }'
```

### Отримати користувачів з пагінацією

```bash
curl "http://localhost:3000/users?page=1&pageSize=2"
```

### Отримати користувачів з сортуванням

```bash
curl "http://localhost:3000/users?sortKey=firstName&sortOrder=ASC"
```

## 🔧 Налаштування

### Зміна порту (json-server)

```bash
json-server --watch db.json --port 3001
```

### Зміна порту (Express)

Відредагуйте `PORT` в файлі `server.js`

## 🧪 Тестування з Newman

Після запуску сервера:

```bash
cd ../newman-framework
npm run test:store
```

## 📁 Структура

```
mock-server/
├── db.json          # Дані для json-server
├── server.js        # Express сервер
├── package.json     # Залежності
└── README.md        # Ця документація
```

## 🆘 Вирішення проблем

### Порт 3000 вже зайнятий

**json-server:**
```bash
json-server --watch db.json --port 3001
```

**Express:**
Змініть `PORT` в `server.js` на інший порт (наприклад, 3001) та оновіть `base_url` в `environments/local.json`

### Модулі не знайдено

```bash
cd mock-server
npm install
```

### Сервер не запускається

Перевірте, чи встановлено Node.js:
```bash
node --version
```

Має бути версія 10 або вище.

## 💡 Поради

1. **Для швидкого старту** - використовуйте json-server (`npm start`)
2. **Для навчання** - використовуйте Express сервер (`npm run start:express`)
3. **Для CI/CD** - можна запускати сервер у фоновому режимі перед тестами
4. **Для розробки** - json-server автоматично оновлює дані при зміні db.json

## 📚 Додаткова інформація

- [json-server документація](https://github.com/typicode/json-server)
- [Express документація](https://expressjs.com/)

