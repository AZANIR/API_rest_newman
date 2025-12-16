# Структура відповіді REST API

## Структура HTTP відповіді

HTTP відповідь складається з трьох основних частин:

```
Status Line
Headers
Body (опціонально)
```

### Приклад повної HTTP відповіді

```http
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 123
Date: Mon, 23 May 2024 22:38:34 GMT
Server: Apache/2.4.1

{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

## Компоненти HTTP відповіді

### 1. Status Line (Рядок статусу)

Містить версію протоколу, статус-код та статус-повідомлення:

```
HTTP/1.1 200 OK
```

**Компоненти:**
- **HTTP/1.1** — версія протоколу
- **200** — статус-код
- **OK** — статус-повідомлення

### 2. Headers (Заголовки)

Містять метадані про відповідь:

```http
Header-Name: Header-Value
```

**Найважливіші заголовки відповіді:**

#### Content-Type
Вказує формат даних в тілі відповіді:
```http
Content-Type: application/json
Content-Type: application/xml
Content-Type: text/html
```

#### Content-Length
Розмір тіла відповіді в байтах:
```http
Content-Length: 123
```

#### Status
HTTP статус-код (для деяких протоколів):
```http
Status: 200 OK
```

#### Date
Дата та час відповіді:
```http
Date: Mon, 23 May 2024 22:38:34 GMT
```

#### Server
Інформація про сервер:
```http
Server: Apache/2.4.1
```

#### Cache-Control
Налаштування кешування:
```http
Cache-Control: no-cache
Cache-Control: max-age=3600
```

### 3. Body (Тіло відповіді)

Містить дані, які повертає сервер.

## Формати відповідей

### JSON (JavaScript Object Notation)

Найпоширеніший формат для REST API:

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

**Приклад відповіді:**
```http
HTTP/1.1 200 OK
Content-Type: application/json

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

**Приклад відповіді:**
```http
HTTP/1.1 200 OK
Content-Type: application/xml

<user>
  <id>1</id>
  <name>John Doe</name>
  <email>john@example.com</email>
</user>
```

## Типи відповідей

### Успішна відповідь (200 OK)

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

### Відповідь зі списком (200 OK)

```json
{
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    {
      "id": 2,
      "name": "Jane Doe",
      "email": "jane@example.com"
    }
  ],
  "total": 2,
  "page": 1,
  "limit": 10
}
```

### Відповідь з пагінацією

```json
{
  "data": [
    {
      "id": 1,
      "name": "John Doe"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

### Відповідь про створення (201 Created)

```http
HTTP/1.1 201 Created
Location: /users/123
Content-Type: application/json

{
  "id": 123,
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Відповідь про помилку (400 Bad Request)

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

### Відповідь про помилку (404 Not Found)

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "User with id 999 not found"
  }
}
```

### Відповідь про помилку (500 Internal Server Error)

```json
{
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "An internal server error occurred"
  }
}
```

## Валідація структури відповіді

### Перевірка статус-коду

**У Postman:**
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});
```

**У Newman (автоматично через Postman тести):**
```bash
newman run collection.json
```

### Перевірка заголовків

**У Postman:**
```javascript
pm.test("Content-Type is application/json", function () {
    pm.response.to.have.header("Content-Type", "application/json");
});
```

### Перевірка структури JSON

**У Postman:**
```javascript
pm.test("Response has required fields", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('id');
    pm.expect(jsonData).to.have.property('name');
    pm.expect(jsonData).to.have.property('email');
});
```

### Перевірка типів даних

**У Postman:**
```javascript
pm.test("Data types are correct", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.id).to.be.a('number');
    pm.expect(jsonData.name).to.be.a('string');
    pm.expect(jsonData.email).to.be.a('string');
});
```

## JSON Schema валідація

### Створення JSON Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "id": {
      "type": "integer"
    },
    "name": {
      "type": "string"
    },
    "email": {
      "type": "string",
      "format": "email"
    }
  },
  "required": ["id", "name", "email"]
}
```

### Валідація з JSON Schema в Postman

```javascript
const schema = {
    "type": "object",
    "properties": {
        "id": {"type": "integer"},
        "name": {"type": "string"},
        "email": {"type": "string"}
    },
    "required": ["id", "name", "email"]
};

pm.test("Response matches JSON Schema", function () {
    pm.response.to.have.jsonSchema(schema);
});
```

## Приклади валідації

### Перевірка часу відповіді

**У Postman:**
```javascript
pm.test("Response time is less than 200ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(200);
});
```

### Перевірка розміру відповіді

**У Postman:**
```javascript
pm.test("Response size is reasonable", function () {
    pm.expect(pm.response.responseSize).to.be.below(10000);
});
```

### Перевірка масиву

**У Postman:**
```javascript
pm.test("Response is an array", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.be.an('array');
    pm.expect(jsonData.length).to.be.above(0);
});
```

## Приклади для Newman

### Запуск з валідацією

```bash
# Запуск колекції з тестами
newman run collection.json

# Запуск з HTML звітом
newman run collection.json -r htmlextra

# Запуск з детальним виводом
newman run collection.json --verbose
```

### Перевірка результатів

```bash
# Запуск з exit-on-error
newman run collection.json --bail

# Запуск з timeout
newman run collection.json --timeout-request 5000
```

## Стандартні структури відповідей

### Успішна операція

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe"
  }
}
```

### Помилка

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error message",
    "details": {}
  }
}
```

### Відповідь з метаданими

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100
  }
}
```

## Best Practices

1. **Використовуйте консистентну структуру**
2. **Повертайте правильні статус-коди**
3. **Вказуйте Content-Type**
4. **Валідуйте відповіді в тестах**
5. **Використовуйте JSON Schema для валідації**
6. **Обробляйте помилки правильно**

## Висновок

Розуміння структури відповідей дозволяє:
- Правильно валідувати API
- Створювати ефективні тести
- Обробляти помилки
- Забезпечити якість API

## Додаткові ресурси

- [JSON Schema](https://json-schema.org/)
- [MDN - HTTP Response](https://developer.mozilla.org/en-US/docs/Web/HTTP/Messages#http_responses)
- [Postman - Test Scripts](https://learning.postman.com/docs/writing-scripts/test-scripts/)

## Наступні кроки

- Вивчіть [статус-коди HTTP](../05-status-codes/README.md)
- Ознайомтеся з [документацією та версіонуванням API](../06-documentation-api-versioning/README.md)
- Дізнайтеся про [Postman CLI та Newman](../07-postman-cli-newman/README.md)

