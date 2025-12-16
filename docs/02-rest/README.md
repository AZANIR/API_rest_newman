# REST (Representational State Transfer)

## Що таке REST?

**REST (Representational State Transfer)** — це архітектурний стиль для розробки веб-сервісів, запропонований Роєм Філдінгом у 2000 році. REST використовує стандартні HTTP методи для взаємодії між клієнтом і сервером.

## Основні принципи REST

### 1. Клієнт-Серверна архітектура

Клієнт та сервер розділені та можуть розвиватися незалежно:
- **Клієнт** — відповідає за інтерфейс користувача
- **Сервер** — відповідає за зберігання даних та бізнес-логіку

### 2. Безстанова взаємодія (Stateless)

Кожен HTTP запит містить всю необхідну інформацію для обробки:
- Сервер не зберігає стан клієнта між запитами
- Кожен запит обробляється незалежно
- Легше масштабувати та балансувати навантаження

**Приклад:**
```http
GET /users/1 HTTP/1.1
Host: api.example.com
Authorization: Bearer token123
```

### 3. Кешування (Cacheable)

Відповіді можуть бути кешовані для підвищення продуктивності:
- GET запити зазвичай кешуються
- POST, PUT, DELETE зазвичай не кешуються
- Використовуються HTTP заголовки для керування кешем

### 4. Уніфікований інтерфейс

Використання стандартних HTTP методів:
- **GET** — отримання ресурсу
- **POST** — створення ресурсу
- **PUT** — повне оновлення ресурсу
- **PATCH** — часткове оновлення ресурсу
- **DELETE** — видалення ресурсу

### 5. Система шарів (Layered System)

Архітектура може складатися з кількох шарів:
- Проксі-сервери
- Балансувальники навантаження
- Кеш-сервери
- Клієнт не знає про проміжні шари

### 6. Код на вимогу (Code on Demand) - Опціонально

Сервер може передавати виконуваний код клієнту (наприклад, JavaScript).

## RESTful vs REST

**REST** — це архітектурний стиль (набір принципів).

**RESTful** — API, яке дотримується принципів REST.

### Характеристики RESTful API

✅ Використовує стандартні HTTP методи  
✅ Використовує статус-коди HTTP  
✅ Використовує URI для ідентифікації ресурсів  
✅ Підтримує JSON або XML  
✅ Безстанова взаємодія  

## Ресурси та URI

### Ресурси

**Ресурс** — це будь-яка сутність, яку можна назвати та адресувати:
- Користувач
- Продукт
- Замовлення
- Файл

### URI (Uniform Resource Identifier)

URI використовується для ідентифікації ресурсів:

```
https://api.example.com/users/1
│      │              │     │
│      │              │     └─ ID ресурсу
│      │              └─────── Колекція ресурсів
│      └────────────────────── Домен
└───────────────────────────── Протокол
```

### Правила іменування URI

✅ **Використовуйте іменники (не дієслова):**
```
✅ GET /users
❌ GET /getUsers
```

✅ **Використовуйте множину для колекцій:**
```
✅ GET /users
❌ GET /user
```

✅ **Використовуйте ієрархію для зв'язаних ресурсів:**
```
✅ GET /users/1/orders
❌ GET /userOrders?userId=1
```

✅ **Використовуйте kebab-case або camelCase:**
```
✅ GET /user-profiles
✅ GET /userProfiles
```

## HTTP методи в REST

### GET — Отримання ресурсу

Отримує представлення ресурсу. Не повинен змінювати стан сервера.

**Приклад:**
```bash
# Отримати всіх користувачів
curl -X GET https://api.example.com/users

# Отримати конкретного користувача
curl -X GET https://api.example.com/users/1
```

**Використання Newman:**
```bash
newman run collection.json -n "Get Users"
```

### POST — Створення ресурсу

Створює новий ресурс. Сервер визначає ID нового ресурсу.

**Приклад:**
```bash
curl -X POST https://api.example.com/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com"
  }'
```

**Використання Newman:**
```bash
newman run collection.json -n "Create User"
```

### PUT — Повне оновлення ресурсу

Повністю замінює ресурс. Якщо ресурс не існує, може створити його.

**Приклад:**
```bash
curl -X PUT https://api.example.com/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com"
  }'
```

### PATCH — Часткове оновлення ресурсу

Оновлює тільки вказані поля ресурсу.

**Приклад:**
```bash
curl -X PATCH https://api.example.com/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newemail@example.com"
  }'
```

### DELETE — Видалення ресурсу

Видаляє ресурс.

**Приклад:**
```bash
curl -X DELETE https://api.example.com/users/1
```

**Використання Newman:**
```bash
newman run collection.json -n "Delete User"
```

## Статус-коди в REST

REST API використовує стандартні HTTP статус-коди:

- **200 OK** — успішний запит
- **201 Created** — ресурс створено
- **204 No Content** — успішне видалення
- **400 Bad Request** — невалідний запит
- **401 Unauthorized** — потрібна автентифікація
- **403 Forbidden** — доступ заборонено
- **404 Not Found** — ресурс не знайдено
- **500 Internal Server Error** — помилка сервера

Детальніше про статус-коди: [Статус-коди HTTP](../05-status-codes/README.md)

## Формати даних

### JSON (JavaScript Object Notation)

Найпоширеніший формат для REST API:

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

### XML (eXtensible Markup Language)

Також використовується в деяких API:

```xml
<user>
  <id>1</id>
  <name>John Doe</name>
  <email>john@example.com</email>
</user>
```

## Приклади RESTful API

### Приклад 1: CRUD операції з користувачами

```bash
# Створити користувача
POST /users
Body: {"name": "John", "email": "john@example.com"}

# Отримати всіх користувачів
GET /users

# Отримати користувача за ID
GET /users/1

# Оновити користувача
PUT /users/1
Body: {"name": "Jane", "email": "jane@example.com"}

# Видалити користувача
DELETE /users/1
```

### Приклад 2: Вкладені ресурси

```bash
# Отримати замовлення користувача
GET /users/1/orders

# Отримати конкретне замовлення
GET /users/1/orders/5

# Створити замовлення для користувача
POST /users/1/orders
Body: {"productId": 10, "quantity": 2}
```

### Приклад 3: Фільтрація та пагінація

```bash
# Отримати користувачів з пагінацією
GET /users?page=1&limit=10

# Фільтрація
GET /users?status=active

# Сортування
GET /users?sortBy=name&order=asc

# Пошук
GET /users?search=john
```

## Тестування REST API

### Використання curl

```bash
# GET запит
curl -X GET https://api.example.com/users

# POST запит
curl -X POST https://api.example.com/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com"}'

# PUT запит
curl -X PUT https://api.example.com/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com"}'

# DELETE запит
curl -X DELETE https://api.example.com/users/1
```

### Використання Newman

```bash
# Запуск всієї колекції
newman run users.collection.json

# Запуск з environment
newman run users.collection.json -e local.json

# Запуск з HTML звітом
newman run users.collection.json -r htmlextra

# Запуск з Allure звітом
newman run users.collection.json -r allure
```

## Best Practices REST API

1. **Використовуйте правильні HTTP методи**
2. **Використовуйте правильні статус-коди**
3. **Використовуйте іменники в URI**
4. **Використовуйте множину для колекцій**
5. **Повертайте JSON за замовчуванням**
6. **Використовуйте версіонування API**
7. **Документуйте API**
8. **Обробляйте помилки правильно**

## Висновок

REST — це простий та ефективний спосіб створення веб-API. Дотримання принципів REST забезпечує:
- Простоту використання
- Масштабованість
- Підтримуваність
- Стандартизацію

## Додаткові ресурси

- [REST API Tutorial](https://restfulapi.net/)
- [MDN - HTTP Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)
- [Roy Fielding's Dissertation](https://www.ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)

## Наступні кроки

- Вивчіть [структуру HTTP запитів](../03-request-structure-methods/README.md)
- Ознайомтеся з [структурою відповідей](../04-response-structure/README.md)
- Дізнайтеся про [статус-коди HTTP](../05-status-codes/README.md)

