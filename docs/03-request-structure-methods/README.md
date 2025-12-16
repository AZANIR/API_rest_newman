# Структура HTTP запитів та методи

## Структура HTTP запиту

HTTP запит складається з трьох основних частин:

```
Request Line
Headers
Body (опціонально)
```

### Приклад повного HTTP запиту

```http
POST /users HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer token123
Content-Length: 45

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

## Компоненти HTTP запиту

### 1. Request Line (Рядок запиту)

Містить метод, шлях та версію протоколу:

```
METHOD /path?query=params HTTP/1.1
```

**Приклад:**
```
GET /users?page=1 HTTP/1.1
```

**Компоненти:**
- **METHOD** — HTTP метод (GET, POST, PUT, DELETE тощо)
- **/path** — шлях до ресурсу
- **?query=params** — query параметри (опціонально)
- **HTTP/1.1** — версія протоколу

### 2. Headers (Заголовки)

Містять метадані про запит:

```http
Header-Name: Header-Value
```

**Найважливіші заголовки:**

#### Content-Type
Вказує формат даних в тілі запиту:
```http
Content-Type: application/json
Content-Type: application/xml
Content-Type: application/x-www-form-urlencoded
```

#### Authorization
Використовується для автентифікації:
```http
Authorization: Bearer token123
Authorization: Basic base64(username:password)
```

#### Accept
Вказує, який формат відповіді очікує клієнт:
```http
Accept: application/json
Accept: application/xml
Accept: */*
```

#### User-Agent
Інформація про клієнта:
```http
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
```

#### Host
Домен сервера:
```http
Host: api.example.com
```

### 3. Body (Тіло запиту)

Містить дані, які відправляються на сервер. Використовується для POST, PUT, PATCH методів.

**JSON формат:**
```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**XML формат:**
```xml
<user>
  <name>John Doe</name>
  <email>john@example.com</email>
</user>
```

**Form data:**
```
name=John+Doe&email=john%40example.com
```

## HTTP методи

### GET — Отримання ресурсу

Отримує дані з сервера. Не повинен змінювати стан сервера.

**Характеристики:**
- Безпечний (idempotent)
- Може бути кешований
- Не має тіла запиту
- Може мати query параметри

**Приклад:**
```bash
curl -X GET "https://api.example.com/users?page=1&limit=10"
```

**Структура запиту:**
```http
GET /users?page=1&limit=10 HTTP/1.1
Host: api.example.com
Accept: application/json
```

**Використання Newman:**
```bash
newman run collection.json -n "Get Users"
```

### POST — Створення ресурсу

Створює новий ресурс на сервері.

**Характеристики:**
- Не є безпечним
- Не є ідемпотентним
- Має тіло запиту
- Сервер визначає ID нового ресурсу

**Приклад:**
```bash
curl -X POST https://api.example.com/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com"
  }'
```

**Структура запиту:**
```http
POST /users HTTP/1.1
Host: api.example.com
Content-Type: application/json
Content-Length: 45

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Використання Newman:**
```bash
newman run collection.json -n "Create User"
```

### PUT — Повне оновлення ресурсу

Повністю замінює ресурс. Якщо ресурс не існує, може створити його.

**Характеристики:**
- Ідемпотентний
- Має тіло запиту
- Повністю замінює ресурс

**Приклад:**
```bash
curl -X PUT https://api.example.com/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com"
  }'
```

**Структура запиту:**
```http
PUT /users/1 HTTP/1.1
Host: api.example.com
Content-Type: application/json
Content-Length: 50

{
  "id": 1,
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

### PATCH — Часткове оновлення ресурсу

Оновлює тільки вказані поля ресурсу.

**Характеристики:**
- Не є ідемпотентним (залежить від реалізації)
- Має тіло запиту
- Оновлює тільки вказані поля

**Приклад:**
```bash
curl -X PATCH https://api.example.com/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newemail@example.com"
  }'
```

**Структура запиту:**
```http
PATCH /users/1 HTTP/1.1
Host: api.example.com
Content-Type: application/json
Content-Length: 30

{
  "email": "newemail@example.com"
}
```

### DELETE — Видалення ресурсу

Видаляє ресурс з сервера.

**Характеристики:**
- Ідемпотентний
- Не має тіла запиту
- Видаляє ресурс

**Приклад:**
```bash
curl -X DELETE https://api.example.com/users/1
```

**Структура запиту:**
```http
DELETE /users/1 HTTP/1.1
Host: api.example.com
```

**Використання Newman:**
```bash
newman run collection.json -n "Delete User"
```

### HEAD — Отримання заголовків

Отримує тільки заголовки відповіді без тіла.

**Характеристики:**
- Безпечний
- Ідемпотентний
- Корисний для перевірки наявності ресурсу

**Приклад:**
```bash
curl -X HEAD https://api.example.com/users/1
```

### OPTIONS — Отримання доступних методів

Отримує список доступних HTTP методів для ресурсу.

**Приклад:**
```bash
curl -X OPTIONS https://api.example.com/users
```

**Відповідь:**
```http
HTTP/1.1 200 OK
Allow: GET, POST, PUT, DELETE, OPTIONS
```

## Query параметри

Query параметри додаються до URL після знаку `?`:

```
GET /users?page=1&limit=10&sort=name
```

**Приклад:**
```bash
curl -X GET "https://api.example.com/users?page=1&limit=10&sort=name&order=asc"
```

**Використання Newman:**
```bash
# Query параметри можна вказати в колекції або через environment змінні
newman run collection.json -e environment.json
```

## Path параметри

Path параметри є частиною URL:

```
GET /users/1
GET /users/1/orders/5
```

**Приклад:**
```bash
curl -X GET https://api.example.com/users/1
curl -X GET https://api.example.com/users/1/orders/5
```

## Приклади з різними форматами

### JSON запит

```bash
curl -X POST https://api.example.com/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com"
  }'
```

### XML запит

```bash
curl -X POST https://api.example.com/users \
  -H "Content-Type: application/xml" \
  -d '<user><name>John Doe</name><email>john@example.com</email></user>'
```

### Form data запит

```bash
curl -X POST https://api.example.com/users \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "name=John+Doe&email=john%40example.com"
```

### Multipart form data

```bash
curl -X POST https://api.example.com/upload \
  -F "file=@image.jpg" \
  -F "name=John Doe"
```

## Автентифікація в запитах

### Bearer Token

```bash
curl -X GET https://api.example.com/users \
  -H "Authorization: Bearer your-token-here"
```

### Basic Authentication

```bash
curl -X GET https://api.example.com/users \
  -u username:password
```

### API Key

```bash
curl -X GET "https://api.example.com/users?api_key=your-api-key"
```

## Приклади для Newman

### Запуск з різними методами

```bash
# Запуск всієї колекції
newman run collection.json

# Запуск конкретного запиту
newman run collection.json -n "Create User"

# Запуск з environment
newman run collection.json -e local.json

# Запуск з глобальними змінними
newman run collection.json -g globals.json
```

### Запуск з query параметрами

```bash
# Query параметри встановлюються в колекції або через environment
newman run collection.json -e environment.json
```

## Best Practices

1. **Використовуйте правильні HTTP методи**
2. **Вказуйте Content-Type для POST/PUT/PATCH**
3. **Використовуйте правильні заголовки**
4. **Валідуйте дані перед відправкою**
5. **Використовуйте HTTPS для безпеки**
6. **Обробляйте помилки правильно**

## Висновок

Розуміння структури HTTP запитів та методів є основою для ефективного тестування API. Правильне використання методів та параметрів забезпечує коректну взаємодію з API.

## Додаткові ресурси

- [MDN - HTTP Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)
- [MDN - HTTP Headers](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers)
- [HTTP/1.1 Specification](https://tools.ietf.org/html/rfc7231)

## Наступні кроки

- Вивчіть [структуру відповідей](../04-response-structure/README.md)
- Ознайомтеся з [статус-кодами HTTP](../05-status-codes/README.md)
- Дізнайтеся про [документацію та версіонування API](../06-documentation-api-versioning/README.md)

