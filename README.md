# API REST Testing з Postman та Newman

Комплексні навчальні матеріали та фреймворки для тестування REST API з використанням Postman GUI та Newman CLI.

## 📚 Про проєкт

Цей репозиторій містить:

- **Теоретичні матеріали** - детальна документація з основ API, REST, HTTP запитів/відповідей
- **Postman Framework** - готовий фреймворк для роботи з Postman GUI
- **Newman Framework** - готовий фреймворк для автоматизації з Newman CLI
- **Практичні приклади** - приклади використання curl та Newman команд

## 📁 Структура проєкту

```
API_rest_newman/
├── docs/                          # Теоретичні матеріали
│   ├── 01-api-overview/          # Огляд API
│   ├── 02-rest/                  # REST архітектура
│   ├── 03-request-structure-methods/  # Структура HTTP запитів
│   ├── 04-response-structure/    # Структура відповідей
│   ├── 05-status-codes/          # Статус-коди HTTP
│   ├── 06-documentation-api-versioning/  # Документація та версіонування
│   └── 07-postman-cli-newman/    # Postman CLI та Newman
├── postman-framework/            # Фреймворк для Postman GUI
│   ├── collections/               # Postman колекції
│   ├── environments/             # Environment файли
│   ├── scripts/                  # Переіспользовувані скрипти
│   ├── data/                     # Тестові дані
│   ├── README.md                 # Документація фреймворку
│   └── SETUP.md                  # Інструкція з налаштування
├── newman-framework/             # Фреймворк для Newman CLI
│   ├── collections/              # Postman колекції
│   ├── environments/            # Environment файли
│   ├── config/                   # Конфігураційні файли
│   ├── scripts/                  # Скрипти для автоматизації
│   ├── reports/                  # Згенеровані звіти
│   ├── package.json             # npm залежності та скрипти
│   ├── README.md                # Документація фреймворку
│   └── SETUP.md                 # Інструкція з налаштування
├── examples/                     # Практичні приклади
│   ├── curl-examples.md         # Приклади curl команд
│   └── newman-examples.md       # Приклади Newman команд
├── presentation/                 # Презентації
├── package.json                  # Кореневий package.json
└── README.md                     # Цей файл
```

## 🚀 Швидкий старт

### Для роботи з Postman GUI

1. Встановіть [Postman](https://www.postman.com/downloads/)
2. Перейдіть до [Postman Framework](postman-framework/)
3. Дотримуйтесь інструкцій у [SETUP.md](postman-framework/SETUP.md)

### Для роботи з Newman CLI

1. Встановіть [Node.js](https://nodejs.org/)
2. Встановіть Newman: `npm install -g newman`
3. Перейдіть до [Newman Framework](newman-framework/)
4. Дотримуйтесь інструкцій у [SETUP.md](newman-framework/SETUP.md)

**Для тестування локальних колекцій (store, local-api):**
5. Запустіть мок-сервер з папки [mock-server](mock-server/):
   ```bash
   cd mock-server
   npm install
   npm start
   ```

## 📖 Теоретичні матеріали

### 1. [Огляд API](docs/01-api-overview/README.md)

- Що таке API
- Типи API (REST, SOAP, GraphQL)
- Принципи роботи API
- Приклади використання

### 2. [REST](docs/02-rest/README.md)

- Що таке REST
- Принципи REST архітектури
- RESTful vs REST
- Ресурси та URI
- HTTP методи в REST

### 3. [Структура HTTP запитів та методи](docs/03-request-structure-methods/README.md)

- Структура HTTP запиту
- HTTP методи (GET, POST, PUT, DELETE, PATCH)
- Заголовки (Headers)
- Тіло запиту (Body)
- Query та Path параметри

### 4. [Структура відповідей](docs/04-response-structure/README.md)

- Структура HTTP відповіді
- Заголовки відповіді
- Формати даних (JSON, XML)
- Валідація структури відповіді
- JSON Schema валідація

### 5. [Статус-коди HTTP](docs/05-status-codes/README.md)

- Класи статус-кодів (2xx, 3xx, 4xx, 5xx)
- Найпоширеніші статус-коди
- Обробка помилок
- Тестування статус-кодів

### 6. [Документація та версіонування API](docs/06-documentation-api-versioning/README.md)

- Важливість документації API
- Формати документації (OpenAPI/Swagger)
- Версіонування API
- Стратегії версіонування

### 7. [Postman CLI та Newman](docs/07-postman-cli-newman/README.md)

- Встановлення Postman CLI та Newman
- Порівняння інструментів
- Базові команди
- Генерація звітів
- Інтеграція в CI/CD

## 🛠 Фреймворки

### Postman Framework

Фреймворк для роботи з Postman GUI.

**Особливості:**
- Готові колекції з тестами
- Environment файли для різних середовищ
- Переіспользовувані скрипти
- Тестові дані

**Документація:**
- [README.md](postman-framework/README.md)
- [SETUP.md](postman-framework/SETUP.md)

### Newman Framework

Фреймворк для автоматизації з Newman CLI.

**Особливості:**
- npm скрипти для зручності
- Генерація звітів (HTML, Allure)
- Скрипти для автоматизації
- Конфігураційні файли

**Документація:**
- [README.md](newman-framework/README.md)
- [SETUP.md](newman-framework/SETUP.md)

## 📝 Практичні приклади

### [Приклади curl команд](examples/curl-examples.md)

Колекція прикладів використання curl для тестування API:
- Базові HTTP методи
- Автентифікація
- Заголовки та параметри
- Обробка помилок

### [Приклади Newman команд](examples/newman-examples.md)

Колекція прикладів використання Newman:
- Базові команди
- Робота з репортерами
- Фільтрація запитів
- CI/CD інтеграція

## 🎯 Для кого ці матеріали

Ці матеріали призначені для:

- **Студентів** - вивчення основ API тестування
- **Початківців** - ознайомлення з REST API та інструментами
- **Тестувальників** - автоматизація тестування API
- **Розробників** - розуміння принципів REST API

## 📋 Вимоги

### Для Postman Framework

- [Postman](https://www.postman.com/downloads/) (Desktop або Web версія)

### Для Newman Framework

- [Node.js](https://nodejs.org/) (версія 10 або вище)
- npm або yarn
- Newman: `npm install -g newman`

## 🔧 Встановлення

### Встановлення залежностей для Newman Framework

```bash
cd newman-framework
npm install
```

### Встановлення репортерів

```bash
npm install -g newman-reporter-htmlextra
npm install -g newman-reporter-allure
```

## 💻 Використання

### Запуск тестів з Newman

**⚠️ Важливо:** Всі тести потребують environment файл для правильної роботи!

```bash
# З папки newman-framework з production environment (рекомендовано)
cd newman-framework
npm run test:prod-env

# Або напряму з environment файлом
newman run collections/petstore.collection.json -e environments/prod.json
```

### Генерація звітів

```bash
# HTML звіт з environment файлом
newman run collections/petstore.collection.json -e environments/prod.json \
  -r htmlextra --reporter-htmlextra-export reports/report.html

# Allure звіт з environment файлом
newman run collections/petstore.collection.json -e environments/prod.json \
  -r allure --reporter-allure-export allure-results
allure generate allure-results --clean -o allure-report
```

## 📚 Додаткові ресурси

### Офіційна документація

- [Postman Learning Center](https://learning.postman.com/)
- [Newman Documentation](https://learning.postman.com/docs/running-collections/using-newman-cli/command-line-integration-with-newman/)
- [REST API Tutorial](https://restfulapi.net/)
- [MDN Web Docs - HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)

### Корисні посилання

- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) - безкоштовний фейковий REST API
- [Petstore API](https://petstore.swagger.io/) - Swagger Petstore API
- [OpenAPI Specification](https://swagger.io/specification/)

## 🎓 Навчальні матеріали

У папці `presentation/` знаходяться презентації:

- `01_Oglyad-API.pdf` - Огляд API
- `02_Struktura-HTTP-zapitiv-ta-metodi.pdf` - Структура HTTP запитів
- `03_Struktura-vidpovidi-REST-API.pdf` - Структура відповідей REST API
- `06_Postman-CLI-vs-Newman-Porivnyannya-instrumentiv-dlya-avtomatizaciyi-API-testuvannya.pdf` - Порівняння Postman CLI та Newman

## 🤝 Внесок

Матеріали підготовлені для навчальних цілей. Якщо ви знайшли помилку або маєте пропозиції:

1. Створіть Issue
2. Або внесіть зміни через Pull Request

## 📄 Ліцензія

MIT License - дивіться файл LICENSE для деталей.

## 👥 Автори

Матеріали підготовлені для навчальних цілей.

---

**Приємного навчання та тестування API! 🚀**
