# Статус-коди HTTP

## Що таке статус-коди?

**Статус-коди HTTP** — це тризначні числові коди, які вказують результат обробки HTTP запиту. Вони дозволяють клієнту зрозуміти, чи був запит успішним, чи виникла помилка.

## Структура статус-кодів

Статус-коди поділяються на 5 класів:

```
1xx - Інформаційні
2xx - Успішні
3xx - Перенаправлення
4xx - Помилки клієнта
5xx - Помилки сервера
```

## Класи статус-кодів

### 1xx - Інформаційні (Informational)

Вказують, що запит отримано та обробляється.

**Рідко використовуються в REST API.**

#### 100 Continue
Сервер отримав початкові заголовки запиту та готовий прийняти тіло.

#### 101 Switching Protocols
Сервер перемикається на інший протокол.

### 2xx - Успішні (Success)

Вказують, що запит успішно оброблено.

#### 200 OK ✅

Найпоширеніший статус-код. Запит успішно оброблено.

**Використання:**
- GET запити
- PUT запити
- PATCH запити

**Приклад відповіді:**
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 1,
  "name": "John Doe"
}
```

**Тестування в Postman:**
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});
```

**Використання Newman:**
```bash
newman run collection.json
```

#### 201 Created ✅

Ресурс успішно створено.

**Використання:**
- POST запити (створення нового ресурсу)

**Приклад відповіді:**
```http
HTTP/1.1 201 Created
Location: /users/123
Content-Type: application/json

{
  "id": 123,
  "name": "John Doe",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

**Тестування в Postman:**
```javascript
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

pm.test("Location header is present", function () {
    pm.expect(pm.response.headers.get("Location")).to.exist;
});
```

#### 204 No Content ✅

Запит успішно оброблено, але відповідь не містить тіла.

**Використання:**
- DELETE запити
- PUT запити (коли не потрібно повертати дані)

**Приклад відповіді:**
```http
HTTP/1.1 204 No Content
```

**Тестування в Postman:**
```javascript
pm.test("Status code is 204", function () {
    pm.response.to.have.status(204);
});

pm.test("Response body is empty", function () {
    pm.response.to.have.body("");
});
```

### 3xx - Перенаправлення (Redirection)

Вказують, що для завершення запиту потрібна додаткова дія.

#### 301 Moved Permanently

Ресурс переміщено назавжди на нову адресу.

#### 302 Found (Temporary Redirect)

Ресурс тимчасово переміщено на іншу адресу.

#### 304 Not Modified

Ресурс не змінився з моменту останнього запиту (використовується з кешуванням).

### 4xx - Помилки клієнта (Client Error)

Вказують, що помилка виникла через неправильний запит клієнта.

#### 400 Bad Request ❌

Запит містить синтаксичну помилку або невалідні дані.

**Використання:**
- Невалідні дані в тілі запиту
- Відсутні обов'язкові поля
- Неправильний формат даних

**Приклад відповіді:**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "email",
        "message": "Email is required"
      }
    ]
  }
}
```

**Тестування в Postman:**
```javascript
pm.test("Status code is 400", function () {
    pm.response.to.have.status(400);
});

pm.test("Error message is present", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('error');
});
```

#### 401 Unauthorized ❌

Потрібна автентифікація для доступу до ресурсу.

**Використання:**
- Відсутній токен автентифікації
- Невалідний токен
- Токен прострочений

**Приклад відповіді:**
```json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authentication required"
  }
}
```

**Тестування в Postman:**
```javascript
pm.test("Status code is 401", function () {
    pm.response.to.have.status(401);
});
```

#### 403 Forbidden ❌

Доступ до ресурсу заборонено (навіть з автентифікацією).

**Використання:**
- Недостатньо прав доступу
- Ресурс заборонено для користувача

**Приклад відповіді:**
```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "You don't have permission to access this resource"
  }
}
```

#### 404 Not Found ❌

Ресурс не знайдено.

**Використання:**
- Неіснуючий ID ресурсу
- Неправильний URL

**Приклад відповіді:**
```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "User with id 999 not found"
  }
}
```

**Тестування в Postman:**
```javascript
pm.test("Status code is 404", function () {
    pm.response.to.have.status(404);
});
```

#### 409 Conflict ❌

Конфлікт з поточним станом ресурсу.

**Використання:**
- Спроба створити ресурс, який вже існує
- Конфлікт версій

**Приклад відповіді:**
```json
{
  "error": {
    "code": "CONFLICT",
    "message": "User with this email already exists"
  }
}
```

#### 422 Unprocessable Entity ❌

Запит валідний, але не може бути оброблений через семантичні помилки.

**Використання:**
- Валідація бізнес-логіки
- Невалідні значення полів

**Приклад відповіді:**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "age",
        "message": "Age must be between 18 and 100"
      }
    ]
  }
}
```

### 5xx - Помилки сервера (Server Error)

Вказують, що помилка виникла на стороні сервера.

#### 500 Internal Server Error ❌

Внутрішня помилка сервера.

**Використання:**
- Непередбачена помилка
- Помилка в коді сервера
- Помилка бази даних

**Приклад відповіді:**
```json
{
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "An internal server error occurred"
  }
}
```

**Тестування в Postman:**
```javascript
pm.test("Status code is 500", function () {
    pm.response.to.have.status(500);
});
```

#### 502 Bad Gateway ❌

Сервер отримав невалідну відповідь від upstream сервера.

#### 503 Service Unavailable ❌

Сервер тимчасово недоступний.

**Використання:**
- Сервер на обслуговуванні
- Перевантаження сервера

#### 504 Gateway Timeout ❌

Сервер не отримав відповідь від upstream сервера вчасно.

## Тестування статус-кодів

### У Postman

```javascript
// Перевірка успішного статус-коду
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Перевірка помилки
pm.test("Status code is 404", function () {
    pm.response.to.have.status(404);
});

// Перевірка діапазону статус-кодів
pm.test("Status code is 2xx", function () {
    pm.expect(pm.response.code).to.be.oneOf([200, 201, 204]);
});
```

### У Newman

```bash
# Запуск колекції з перевіркою статус-кодів
newman run collection.json

# Запуск з exit-on-error (зупиниться при першій помилці)
newman run collection.json --bail

# Запуск з детальним виводом
newman run collection.json --verbose
```

## Найпоширеніші статус-коди в REST API

| Код | Назва | Використання |
|-----|-------|--------------|
| 200 | OK | Успішний GET, PUT, PATCH |
| 201 | Created | Успішне створення (POST) |
| 204 | No Content | Успішне видалення (DELETE) |
| 400 | Bad Request | Невалідний запит |
| 401 | Unauthorized | Потрібна автентифікація |
| 403 | Forbidden | Доступ заборонено |
| 404 | Not Found | Ресурс не знайдено |
| 409 | Conflict | Конфлікт стану |
| 422 | Unprocessable Entity | Валідаційна помилка |
| 500 | Internal Server Error | Помилка сервера |

## Best Practices

1. **Використовуйте правильні статус-коди**
2. **200 для успішних GET, PUT, PATCH**
3. **201 для успішного створення (POST)**
4. **204 для успішного видалення (DELETE)**
5. **400 для невалідних запитів**
6. **404 для неіснуючих ресурсів**
7. **500 для помилок сервера**
8. **Тестуйте всі можливі статус-коди**

## Висновок

Розуміння статус-кодів HTTP є критично важливим для:
- Правильного тестування API
- Обробки помилок
- Створення надійних додатків
- Дотримання стандартів REST

## Додаткові ресурси

- [MDN - HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)
- [HTTP Status Code Registry](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml)
- [REST API Tutorial - Status Codes](https://restfulapi.net/http-status-codes/)

## Наступні кроки

- Ознайомтеся з [документацією та версіонуванням API](../06-documentation-api-versioning/README.md)
- Дізнайтеся про [Postman CLI та Newman](../07-postman-cli-newman/README.md)

