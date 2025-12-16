# Огляд API

## Що таке API?

**API (Application Programming Interface)** — це набір правил, протоколів та інструментів, які дозволяють різним програмним додаткам взаємодіяти між собою. API визначає, як програми можуть запитувати та обмінюватися даними.

### Основні поняття

- **Інтерфейс** — спосіб взаємодії між компонентами системи
- **Протокол** — набір правил для обміну даними
- **Endpoint** — конкретна адреса (URL), на яку відправляються запити
- **Request (Запит)** — повідомлення від клієнта до сервера
- **Response (Відповідь)** — повідомлення від сервера до клієнта

## Навіщо потрібні API?

1. **Розділення відповідальності** — клієнт та сервер можуть розроблятися незалежно
2. **Масштабованість** — один API може обслуговувати багато клієнтів
3. **Повторне використання** — один API може використовуватися в різних додатках
4. **Стандартизація** — єдині правила для взаємодії

## Типи API

### 1. REST API

**REST (Representational State Transfer)** — найпоширеніший архітектурний стиль для веб-API.

**Особливості:**
- Використовує стандартні HTTP методи (GET, POST, PUT, DELETE)
- Статус-коди для індикації результату
- JSON або XML як формат даних
- Безстанова архітектура (stateless)

**Приклад REST API:**
```
GET https://api.example.com/users
POST https://api.example.com/users
PUT https://api.example.com/users/1
DELETE https://api.example.com/users/1
```

### 2. SOAP API

**SOAP (Simple Object Access Protocol)** — протокол для обміну структурованими повідомленнями.

**Особливості:**
- Використовує XML
- Строга структура повідомлень
- Вбудована безпека
- Складніша в налаштуванні

### 3. GraphQL API

**GraphQL** — мова запитів для API, розроблена Facebook.

**Особливості:**
- Клієнт визначає, які дані потрібні
- Один endpoint для всіх запитів
- Менше надлишкових даних
- Складніша реалізація на сервері

## Принципи роботи API

### Клієнт-Серверна архітектура

```
┌─────────┐         HTTP Request          ┌─────────┐
│ Клієнт  │ ────────────────────────────> │ Сервер  │
│         │                               │         │
│         │ <──────────────────────────── │         │
└─────────┘      HTTP Response            └─────────┘
```

1. **Клієнт** формує запит (Request)
2. **Сервер** обробляє запит
3. **Сервер** повертає відповідь (Response)
4. **Клієнт** обробляє відповідь

### HTTP як основа

API зазвичай використовують протокол HTTP/HTTPS для передачі даних:

- **HTTP** — протокол передачі гіпертексту
- **HTTPS** — захищена версія HTTP (з шифруванням)

## Приклади використання API

### Приклад 1: Отримання списку користувачів

**Використання curl:**
```bash
curl -X GET https://jsonplaceholder.typicode.com/users
```

**Використання Postman CLI:**
```bash
# Встановлення Postman CLI
npm install -g postman-cli

# Запуск запиту
postman send GET https://jsonplaceholder.typicode.com/users
```

**Використання Newman:**
```bash
# Створіть колекцію з запитом GET /users
newman run collection.json -e environment.json
```

### Приклад 2: Створення нового ресурсу

**Використання curl:**
```bash
curl -X POST https://jsonplaceholder.typicode.com/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Post",
    "body": "This is a test",
    "userId": 1
  }'
```

**Використання Postman CLI:**
```bash
postman send POST https://jsonplaceholder.typicode.com/posts \
  --header "Content-Type: application/json" \
  --data '{"title":"Test Post","body":"This is a test","userId":1}'
```

### Приклад 3: Отримання конкретного ресурсу

**Використання curl:**
```bash
curl -X GET https://jsonplaceholder.typicode.com/posts/1
```

**Використання Newman:**
```bash
# Запуск колекції з конкретним запитом
newman run collection.json -n 1
```

## Популярні публічні API для тестування

1. **JSONPlaceholder** — `https://jsonplaceholder.typicode.com`
   - Безкоштовний фейковий REST API
   - Підтримує CRUD операції
   - Ідеальний для навчання

2. **Petstore** — `https://petstore.swagger.io`
   - Swagger Petstore API
   - Документація з OpenAPI
   - Приклади для всіх HTTP методів

3. **ReqRes** — `https://reqres.in`
   - Тестовий API для навчання
   - Підтримка автентифікації
   - Різні статус-коди

## Структура API запиту

### Базовий формат

```
METHOD /path?query=params HTTP/1.1
Headers: value
Body: data
```

**Приклад:**
```
GET /users?page=1&limit=10 HTTP/1.1
Host: api.example.com
Accept: application/json
```

## Структура API відповіді

### Базовий формат

```
HTTP/1.1 Status Code
Headers: value
Body: data
```

**Приклад:**
```
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 123

{
  "id": 1,
  "name": "John Doe"
}
```

## Висновок

API — це фундамент сучасних веб-додатків. Розуміння принципів роботи API дозволяє:
- Ефективно тестувати веб-додатки
- Інтегрувати різні системи
- Розробляти масштабовані додатки
- Автоматизувати тестування

## Додаткові ресурси

- [MDN Web Docs - HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [REST API Tutorial](https://restfulapi.net/)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/)
- [Postman Learning Center](https://learning.postman.com/)

## Наступні кроки

- Вивчіть [REST архітектуру](../02-rest/README.md)
- Ознайомтеся з [структурою HTTP запитів](../03-request-structure-methods/README.md)
- Дізнайтеся про [структуру відповідей](../04-response-structure/README.md)

