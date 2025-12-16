# Newman Framework

Фреймворк для автоматизації тестування API з використанням Newman CLI. Дозволяє запускати Postman колекції з командного рядка та генерувати звіти в різних форматах.

## ⚠️ Важливо: Environment файли

**Всі тести потребують environment файл для правильної роботи!** 

Без environment файлу змінні типу `{{base_url}}` не будуть замінені, і тести не працюватимуть. Завжди використовуйте флаг `-e` з відповідним environment файлом:

```bash
# ✅ Правильно - з environment файлом
newman run collections/petstore.collection.json -e environments/prod.json

# ❌ Неправильно - без environment файлу
newman run collections/petstore.collection.json
```

**Доступні environments:**
- `environments/prod.json` - для Petstore API (https://petstore.swagger.io/v2)
- `environments/dev.json` - для development середовища
- `environments/local.json` - для локального API (http://localhost:3000)

## 🖥️ Локальний мок-сервер

**Для тестування колекцій `store` та `local-api` потрібен локальний мок-сервер!**

### Швидкий запуск мок-сервера

```bash
# Перейдіть до папки mock-server
cd ../mock-server

# Встановіть залежності (перший раз)
npm install

# Запустіть сервер (json-server - найпростіший варіант)
npm start
```

Сервер запуститься на `http://localhost:3000`

**Детальні інструкції:** дивіться [mock-server/README.md](../mock-server/README.md)

**Примітка:** Залиште сервер запущеним у окремому терміналі під час запуску тестів!

## 📁 Структура фреймворку

```
newman-framework/
├── collections/          # Postman колекції
│   ├── petstore.collection.json
│   ├── store.collection.json
│   └── local-api.collection.json
├── environments/         # Environment файли
│   ├── local.json
│   ├── dev.json
│   └── prod.json
├── config/              # Конфігураційні файли
│   └── newman-config.json
├── scripts/             # Скрипти для автоматизації
│   ├── run-tests.sh
│   ├── run-tests.bat
│   └── generate-reports.sh
├── reports/             # Згенеровані звіти
├── allure-results/     # Allure результати
├── package.json        # npm залежності та скрипти
├── README.md           # Ця документація
└── SETUP.md            # Інструкція з налаштування
```

## 🚀 Швидкий старт

### 1. Встановлення залежностей

```bash
cd newman-framework
npm install
```

### 2. Базовий запуск

**⚠️ Важливо:** Всі тести потребують environment файл для правильної роботи!

```bash
# Запуск колекції Petstore з production environment (рекомендовано)
npm run test:prod-env

# Або напряму через newman
newman run collections/petstore.collection.json -e environments/prod.json
```

**Примітка:** Команда `npm test` без environment файлу не працюватиме, оскільки змінні `{{base_url}}` не будуть замінені.

### 3. Запуск з environment

```bash
# З локальним environment
npm run test:local-env

# З dev environment
npm run test:dev-env

# З prod environment
npm run test:prod-env
```

### 4. Генерація звітів

```bash
# HTML звіт
npm run test:html

# Allure звіт
npm run test:allure
npm run report:allure
```

## 📚 npm Скрипти

### Базові команди

**⚠️ Важливо:** Всі команди потребують environment файл для правильної роботи!

```bash
# Запуск тестів Petstore з production environment (рекомендовано)
npm run test:prod-env

# Запуск тестів Store (потребує environment)
newman run collections/store.collection.json -e environments/local.json

# Запуск тестів Local API (потребує environment)
newman run collections/local-api.collection.json -e environments/local.json
```

**Примітка:** Команди `npm test`, `npm run test:petstore`, `npm run test:store`, `npm run test:local` без environment файлу не працюватимуть.

### Запуск з різними environments

```bash
# Локальне середовище
npm run test:local-env

# Development середовище
npm run test:dev-env

# Production середовище
npm run test:prod-env
```

### Генерація звітів

**⚠️ Важливо:** Всі команди потребують environment файл!

```bash
# HTML звіт з production environment (Petstore)
newman run collections/petstore.collection.json -e environments/prod.json \
  -r htmlextra --reporter-htmlextra-export reports/petstore-report.html

# HTML звіт для Store з local environment
newman run collections/store.collection.json -e environments/local.json \
  -r htmlextra --reporter-htmlextra-export reports/store-report.html

# HTML звіт для Local API з local environment
newman run collections/local-api.collection.json -e environments/local.json \
  -r htmlextra --reporter-htmlextra-export reports/local-api-report.html

# Allure звіт з production environment (Petstore)
newman run collections/petstore.collection.json -e environments/prod.json \
  -r allure --reporter-allure-export allure-results/petstore

# Allure звіт для Store з local environment
newman run collections/store.collection.json -e environments/local.json \
  -r allure --reporter-allure-export allure-results/store

# Allure звіт для Local API з local environment
newman run collections/local-api.collection.json -e environments/local.json \
  -r allure --reporter-allure-export allure-results/local-api

# Генерація Allure звіту
allure generate allure-results --clean -o allure-report

# Відкриття Allure звіту
allure serve allure-results
```

### Запуск всіх тестів

**⚠️ Важливо:** Всі команди потребують environment файли!

```bash
# Всі колекції з відповідними environments
newman run collections/petstore.collection.json -e environments/prod.json && \
newman run collections/store.collection.json -e environments/local.json && \
newman run collections/local-api.collection.json -e environments/local.json

# Всі колекції з HTML звітами
newman run collections/petstore.collection.json -e environments/prod.json \
  -r htmlextra --reporter-htmlextra-export reports/petstore-report.html && \
newman run collections/store.collection.json -e environments/local.json \
  -r htmlextra --reporter-htmlextra-export reports/store-report.html && \
newman run collections/local-api.collection.json -e environments/local.json \
  -r htmlextra --reporter-htmlextra-export reports/local-api-report.html
```

### Очищення

```bash
# Видалення згенерованих звітів
npm run clean
```

## 🔧 Використання скриптів

### Bash скрипт (Linux/Mac)

```bash
# Базовий запуск
./scripts/run-tests.sh

# З параметрами
./scripts/run-tests.sh collections/petstore.collection.json environments/prod.json html

# Генерація Allure звіту
./scripts/generate-reports.sh allure
```

### Batch скрипт (Windows)

```cmd
REM Базовий запуск
scripts\run-tests.bat

REM З параметрами
scripts\run-tests.bat collections\petstore.collection.json environments\prod.json html
```

## 📊 Типи звітів

### HTML звіт (htmlextra)

Детальний HTML звіт з результатами тестів.

```bash
newman run collections/petstore.collection.json -r htmlextra \
  --reporter-htmlextra-export reports/report.html
```

**Переваги:**
- Детальна інформація про тести
- Кольорове виділення результатів
- Легко читати

### Allure звіт

Професійний звіт з графіками та статистикою.

```bash
# Генерація результатів
newman run collections/petstore.collection.json -r allure \
  --reporter-allure-export allure-results

# Генерація звіту
allure generate allure-results --clean -o allure-report

# Відкриття звіту
allure serve allure-results
```

**Переваги:**
- Професійний вигляд
- Графіки та статистика
- Історія запусків

### JSON звіт

JSON формат для автоматичної обробки.

```bash
newman run collections/petstore.collection.json -r json \
  --reporter-json-export reports/report.json
```

## 🌍 Environments

### Local Environment

Для локального API:
- `base_url`: `http://localhost:3000`

### Dev Environment

Для development:
- `base_url`: `https://dev-api.example.com`

### Prod Environment

Для production (Petstore):
- `base_url`: `https://petstore.swagger.io/v2`

## ⚙️ Конфігурація

Файл `config/newman-config.json` містить налаштування Newman:

```json
{
  "collection": "collections/petstore.collection.json",
  "environment": "environments/prod.json",
  "reporters": ["cli", "htmlextra", "allure"],
  "timeout": 30000,
  "timeoutRequest": 5000
}
```

## 💡 Приклади використання

### Базовий запуск

**⚠️ Важливо:** Завжди використовуйте environment файл!

```bash
# З production environment (рекомендовано для Petstore)
newman run collections/petstore.collection.json -e environments/prod.json
```

### Запуск з environment

```bash
newman run collections/petstore.collection.json -e environments/prod.json
```

### Запуск з HTML звітом

```bash
newman run collections/petstore.collection.json -e environments/prod.json \
  -r htmlextra \
  --reporter-htmlextra-export reports/report.html
```

### Запуск з Allure звітом

```bash
newman run collections/petstore.collection.json -e environments/prod.json \
  -r allure \
  --reporter-allure-export allure-results
```

### Запуск конкретного запиту

```bash
newman run collections/petstore.collection.json -e environments/prod.json -n "Get Users"
```

### Запуск з детальним виводом

```bash
newman run collections/petstore.collection.json -e environments/prod.json --verbose
```

### Запуск з зупинкою при помилці

```bash
newman run collections/petstore.collection.json -e environments/prod.json --bail
```

### Запуск з timeout

```bash
newman run collections/petstore.collection.json -e environments/prod.json --timeout-request 10000
```

## 🔄 Інтеграція в CI/CD

### GitHub Actions (приклад)

```yaml
name: API Tests

on: [push]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: cd newman-framework && npm install
      - run: cd newman-framework && npm test
      - run: cd newman-framework && npm run test:html
      - uses: actions/upload-artifact@v2
        with:
          name: html-report
          path: newman-framework/reports/report.html
```

## 📖 Додаткова документація

- [Newman Documentation](https://learning.postman.com/docs/running-collections/using-newman-cli/command-line-integration-with-newman/)
- [Newman Reporters](https://github.com/postmanlabs/newman#reporters)
- [Allure Framework](https://docs.qameta.io/allure/)

## 🆘 Вирішення проблем

### Newman не встановлено

```bash
npm install -g newman
```

### Репортери не встановлені

```bash
npm install -g newman-reporter-htmlextra
npm install -g newman-reporter-allure
```

### Allure не встановлено

```bash
# Windows (через Scoop)
scoop install allure

# Mac (через Homebrew)
brew install allure

# Linux
# Завантажте з https://github.com/allure-framework/allure2/releases
```

### Колекція не знайдена

Перевірте шлях до колекції. Використовуйте відносний шлях від папки `newman-framework`.

## 📄 Ліцензія

MIT License

## 👥 Автори

Матеріали підготовлені для навчальних цілей.

