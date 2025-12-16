# Документація та версіонування API

## Важливість документації API

Документація API — це набір інструкцій, які описують, як використовувати API. Добре написана документація:

- **Спрощує інтеграцію** — розробники швидше розуміють, як працювати з API
- **Зменшує кількість питань** — відповіді на більшість питань є в документації
- **Покращує якість** — добре задокументоване API зазвичай краще спроектоване
- **Прискорює розробку** — менше часу на з'ясування деталей

## Типи документації API

### 1. Референсна документація

Детальний опис всіх endpoints, параметрів, відповідей.

**Приклад:**
```
GET /users/{id}
Parameters:
  - id (path, required): User ID
Response:
  200 OK: User object
  404 Not Found: Error object
```

### 2. Підручники та туторіали

Покрокові інструкції для початківців.

**Приклад:**
```
1. Отримайте API ключ
2. Налаштуйте автентифікацію
3. Зробіть перший запит
```

### 3. Приклади коду

Готові приклади для різних мов програмування.

**Приклад:**
```bash
curl -X GET https://api.example.com/users/1 \
  -H "Authorization: Bearer token"
```

## Формати документації API

### OpenAPI (Swagger)

**OpenAPI** (раніше Swagger) — найпоширеніший формат документації REST API.

**Особливості:**
- Машинно-читабельний формат (YAML/JSON)
- Автоматична генерація документації
- Інтерактивне тестування
- Генерація клієнтського коду

**Приклад OpenAPI специфікації:**
```yaml
openapi: 3.0.0
info:
  title: Users API
  version: 1.0.0
paths:
  /users/{id}:
    get:
      summary: Get user by ID
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: integer
      responses:
        '200':
          description: Successful response
          content:
            application/json:
              schema:
                type: object
                properties:
                  id:
                    type: integer
                  name:
                    type: string
```

**Перегляд Swagger документації:**
```bash
# Swagger UI доступний за адресою
https://petstore.swagger.io/
```

### RAML (RESTful API Modeling Language)

**RAML** — мова для опису RESTful API.

**Особливості:**
- YAML-базований формат
- Модульна структура
- Підтримка прикладів

### API Blueprint

**API Blueprint** — формат документації на основі Markdown.

**Особливості:**
- Markdown синтаксис
- Легко читати та писати
- Підтримка прикладів

## Версіонування API

Версіонування API дозволяє вносити зміни без порушення роботи існуючих клієнтів.

### Навіщо потрібне версіонування?

1. **Зворотна сумісність** — старі клієнти продовжують працювати
2. **Поступові зміни** — можна додавати нові функції
3. **Контрольовані зміни** — клієнти знають, коли оновлюватися

### Стратегії версіонування

#### 1. Версіонування в URL

Версія вказується в URL:

```
https://api.example.com/v1/users
https://api.example.com/v2/users
```

**Переваги:**
- Простота реалізації
- Легко зрозуміти
- Чітке розділення версій

**Недоліки:**
- Забруднює URL
- Потрібно підтримувати кілька endpoints

**Приклад:**
```bash
# Версія 1
curl -X GET https://api.example.com/v1/users/1

# Версія 2
curl -X GET https://api.example.com/v2/users/1
```

#### 2. Версіонування в заголовках

Версія вказується в HTTP заголовку:

```http
GET /users/1 HTTP/1.1
Host: api.example.com
API-Version: 2
```

**Переваги:**
- Чисті URL
- Гнучкіше управління

**Недоліки:**
- Менш очевидно
- Потрібно налаштовувати заголовки

**Приклад:**
```bash
curl -X GET https://api.example.com/users/1 \
  -H "API-Version: 2"
```

#### 3. Версіонування в домені

Різні версії на різних доменах:

```
https://v1.api.example.com/users
https://v2.api.example.com/users
```

**Переваги:**
- Повна ізоляція версій
- Легко масштабувати

**Недоліки:**
- Складніше управління
- Додаткові витрати

## Приклади версіонування

### Версіонування в URL

```bash
# Версія 1 - стара версія
GET /v1/users/1

# Версія 2 - нова версія
GET /v2/users/1
```

**У Postman:**
```javascript
// Використання environment змінної
const baseUrl = pm.environment.get("base_url");
const version = pm.environment.get("api_version");
const url = `${baseUrl}/v${version}/users/1`;
```

**У Newman:**
```bash
# Використання environment файлу
newman run collection.json -e environment.json
```

### Версіонування в заголовках

```bash
curl -X GET https://api.example.com/users/1 \
  -H "API-Version: 2" \
  -H "Accept: application/vnd.api+json;version=2"
```

## Документування змін між версіями

### Changelog

Ведення списку змін між версіями:

```markdown
## Version 2.0.0 (2024-01-15)

### Added
- Нове поле `avatar` в об'єкті User
- Підтримка пагінації для GET /users

### Changed
- Поле `email` тепер обов'язкове
- Формат дати змінено з ISO 8601 на Unix timestamp

### Deprecated
- Endpoint GET /v1/users застарілий, використовуйте GET /v2/users

### Removed
- Поле `phone` видалено з об'єкта User
```

## Інструменти для документації

### Swagger UI

Інтерактивна документація з можливістю тестування:

```bash
# Встановлення Swagger UI
npm install -g swagger-ui-serve

# Запуск
swagger-ui-serve swagger.json
```

### Postman

Postman дозволяє:
- Створювати колекції з документацією
- Експортувати документацію
- Публікувати документацію

**Експорт колекції:**
```bash
# Експорт колекції з Postman
# File -> Export -> Collection v2.1
```

**Імпорт в Newman:**
```bash
newman run exported-collection.json
```

### Redoc

Альтернатива Swagger UI з кращим дизайном:

```bash
# Встановлення Redoc
npm install -g redoc-cli

# Генерація документації
redoc-cli bundle openapi.yaml
```

## Best Practices документації

1. **Оновлюйте документацію разом з API**
2. **Додавайте приклади для кожного endpoint**
3. **Описуйте всі можливі помилки**
4. **Вказуйте обов'язкові та опціональні параметри**
5. **Додавайте схеми валідації**
6. **Ведіть changelog**

## Best Practices версіонування

1. **Використовуйте семантичне версіонування (SemVer)**
   - MAJOR.MINOR.PATCH (наприклад, 2.1.3)
   - MAJOR — breaking changes
   - MINOR — нові функції (backward compatible)
   - PATCH — виправлення помилок

2. **Підтримуйте мінімум 2 версії**
3. **Давайте достатньо часу на міграцію**
4. **Документуйте breaking changes**
5. **Використовуйте deprecation warnings**

## Приклади для Newman

### Робота з різними версіями

```bash
# Запуск з версією 1
newman run collection.json -e v1-environment.json

# Запуск з версією 2
newman run collection.json -e v2-environment.json
```

### Environment файли для версій

**v1-environment.json:**
```json
{
  "name": "API v1",
  "values": [
    {
      "key": "base_url",
      "value": "https://api.example.com/v1"
    }
  ]
}
```

**v2-environment.json:**
```json
{
  "name": "API v2",
  "values": [
    {
      "key": "base_url",
      "value": "https://api.example.com/v2"
    }
  ]
}
```

## Висновок

Документація та версіонування API є критично важливими для:
- Успішної інтеграції
- Підтримки зворотної сумісності
- Поступового розвитку API
- Зменшення кількості питань

## Додаткові ресурси

- [OpenAPI Specification](https://swagger.io/specification/)
- [Semantic Versioning](https://semver.org/)
- [API Versioning Best Practices](https://restfulapi.net/versioning/)
- [Swagger UI](https://swagger.io/tools/swagger-ui/)

## Наступні кроки

- Дізнайтеся про [Postman CLI та Newman](../07-postman-cli-newman/README.md)
- Почати використовувати [Postman Framework](../../postman-framework/README.md)
- Почати використовувати [Newman Framework](../../newman-framework/README.md)

