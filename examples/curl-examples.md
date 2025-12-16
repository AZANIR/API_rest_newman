# Приклади curl команд

Колекція прикладів використання curl для тестування API.

## Базові команди

### GET запит

```bash
# Простий GET запит
curl -X GET https://api.example.com/users

# GET запит з заголовками
curl -X GET https://api.example.com/users \
  -H "Accept: application/json" \
  -H "Authorization: Bearer token123"
```

### POST запит

```bash
# POST запит з JSON
curl -X POST https://api.example.com/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com"
  }'

# POST запит з файлом
curl -X POST https://api.example.com/upload \
  -F "file=@image.jpg" \
  -F "name=John Doe"
```

### PUT запит

```bash
curl -X PUT https://api.example.com/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com"
  }'
```

### DELETE запит

```bash
curl -X DELETE https://api.example.com/users/1
```

## Petstore API приклади

### Отримати pet за ID

```bash
curl -X GET https://petstore.swagger.io/v2/pet/1
```

### Створити нового pet

```bash
curl -X POST https://petstore.swagger.io/v2/pet \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1,
    "category": {
      "id": 1,
      "name": "Dogs"
    },
    "name": "doggie",
    "photoUrls": ["string"],
    "tags": [
      {
        "id": 1,
        "name": "tag1"
      }
    ],
    "status": "available"
  }'
```

### Оновити pet

```bash
curl -X PUT https://petstore.swagger.io/v2/pet \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1,
    "name": "updated-doggie",
    "status": "sold"
  }'
```

### Видалити pet

```bash
curl -X DELETE https://petstore.swagger.io/v2/pet/1
```

### Створити замовлення

```bash
curl -X POST https://petstore.swagger.io/v2/store/order \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1,
    "petId": 1,
    "quantity": 1,
    "shipDate": "2024-01-15T10:30:00Z",
    "status": "placed",
    "complete": false
  }'
```

## Локальний API приклади

### Отримати всі продукти

```bash
curl -X GET http://localhost:3000/products
```

### Отримати продукт за ID

```bash
curl -X GET http://localhost:3000/products/1
```

### Створити продукт

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "price": 99.99,
    "description": "Test description"
  }'
```

### Отримати користувачів з пагінацією

```bash
curl -X GET "http://localhost:3000/users?page=1&pageSize=2"
```

### Отримати користувачів з сортуванням

```bash
curl -X GET "http://localhost:3000/users?sortOrder=ASC&sortKey=firstName"
```

## Автентифікація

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

### API Key в заголовку

```bash
curl -X GET https://api.example.com/users \
  -H "X-API-Key: your-api-key"
```

### API Key в query параметрі

```bash
curl -X GET "https://api.example.com/users?api_key=your-api-key"
```

## Заголовки

### Встановлення Content-Type

```bash
curl -X POST https://api.example.com/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John"}'
```

### Встановлення Accept

```bash
curl -X GET https://api.example.com/users \
  -H "Accept: application/json"
```

### Кілька заголовків

```bash
curl -X POST https://api.example.com/users \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer token" \
  -d '{"name": "John"}'
```

## Query параметри

### Прості параметри

```bash
curl -X GET "https://api.example.com/users?page=1&limit=10"
```

### URL-encoded параметри

```bash
curl -X GET "https://api.example.com/search?q=test%20query&type=user"
```

## Відображення відповіді

### Тільки заголовки

```bash
curl -I https://api.example.com/users
```

### Детальна інформація

```bash
curl -v https://api.example.com/users
```

### Тільки тіло відповіді

```bash
curl -s https://api.example.com/users
```

### Збереження в файл

```bash
curl -X GET https://api.example.com/users -o response.json
```

## Обробка помилок

### Перевірка статус-коду

```bash
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" https://api.example.com/users)
echo "HTTP Code: $HTTP_CODE"
```

### Обробка помилок в скрипті

```bash
response=$(curl -s -w "\n%{http_code}" https://api.example.com/users)
body=$(echo "$response" | head -n -1)
status=$(echo "$response" | tail -n 1)

if [ "$status" -eq 200 ]; then
    echo "Success: $body"
else
    echo "Error: HTTP $status"
fi
```

## Корисні опції

### Timeout

```bash
curl --max-time 10 https://api.example.com/users
```

### Перевірка SSL

```bash
# Пропустити перевірку SSL (небезпечно!)
curl -k https://api.example.com/users
```

### Слідування редиректів

```bash
curl -L https://api.example.com/users
```

### Cookies

```bash
# Зберегти cookies
curl -c cookies.txt https://api.example.com/login

# Використати cookies
curl -b cookies.txt https://api.example.com/users
```

## Приклади для різних ОС

### Windows (PowerShell)

```powershell
# GET запит
Invoke-RestMethod -Uri "https://api.example.com/users" -Method Get

# POST запит
$body = @{
    name = "John Doe"
    email = "john@example.com"
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://api.example.com/users" -Method Post -Body $body -ContentType "application/json"
```

### Mac/Linux

```bash
# Використання curl (як показано вище)
curl -X GET https://api.example.com/users
```

## Додаткові ресурси

- [curl Documentation](https://curl.se/docs/)
- [HTTPie](https://httpie.io/) - альтернатива curl з кращим синтаксисом
- [Postman](https://www.postman.com/) - GUI інструмент для тестування API

