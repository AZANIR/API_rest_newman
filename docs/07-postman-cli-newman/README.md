# Postman CLI та Newman

## Огляд інструментів

### Postman CLI

**Postman CLI** — командний інструмент для роботи з Postman API та колекціями з командного рядка.

**Основні можливості:**
- Відправка HTTP запитів
- Робота з колекціями
- Синхронізація з Postman Cloud
- Інтеграція в CI/CD

### Newman

**Newman** — CLI-версія Postman Collection Runner. Дозволяє запускати Postman колекції з командного рядка.

**Основні можливості:**
- Запуск колекцій з командного рядка
- Робота з environments
- Генерація звітів (HTML, JSON, Allure)
- Інтеграція в CI/CD pipelines

## Порівняння Postman CLI та Newman

| Характеристика | Postman CLI | Newman |
|----------------|-------------|--------|
| **Призначення** | Робота з Postman API | Запуск колекцій |
| **Встановлення** | `npm install -g postman-cli` | `npm install -g newman` |
| **Використання** | Синхронізація, управління | Тестування, автоматизація |
| **Звіти** | Обмежені | Різноманітні (HTML, Allure) |
| **CI/CD** | Так | Так |

## Встановлення Postman CLI

### Вимоги

- Node.js (версія 10 або вище)
- npm або yarn

### Встановлення

```bash
# Глобальне встановлення
npm install -g @postman/cli

# Перевірка встановлення
postman --version
```

### Перший запуск

```bash
# Авторизація в Postman
postman login

# Перевірка статусу
postman whoami
```

## Використання Postman CLI

### Синхронізація колекцій

```bash
# Завантажити колекцію з Postman Cloud
postman collection pull <collection-id>

# Завантажити environment
postman environment pull <environment-id>
```

### Відправка запитів

```bash
# Відправити GET запит
postman send GET https://api.example.com/users

# Відправити POST запит
postman send POST https://api.example.com/users \
  --header "Content-Type: application/json" \
  --data '{"name":"John","email":"john@example.com"}'
```

## Встановлення Newman

### Вимоги

- Node.js (версія 10 або вище)
- npm або yarn

### Встановлення

```bash
# Глобальне встановлення
npm install -g newman

# Перевірка встановлення
newman --version
```

### Встановлення репортерів

```bash
# HTML репортер
npm install -g newman-reporter-htmlextra

# Allure репортер
npm install -g newman-reporter-allure

# JSON репортер (вбудований)
# Не потрібно встановлювати окремо
```

## Використання Newman

### Базовий запуск

```bash
# Запуск колекції
newman run collection.json

# Запуск з environment
newman run collection.json -e environment.json

# Запуск з глобальними змінними
newman run collection.json -g globals.json
```

### Запуск з різними репортерами

```bash
# HTML звіт
newman run collection.json -r htmlextra

# Allure звіт
newman run collection.json -r allure

# JSON звіт
newman run collection.json -r json

# Кілька репортерів одночасно
newman run collection.json -r htmlextra,allure,json
```

### Налаштування звітів

```bash
# HTML звіт з кастомним шляхом
newman run collection.json -r htmlextra \
  --reporter-htmlextra-export report.html

# Allure звіт з кастомним шляхом
newman run collection.json -r allure \
  --reporter-allure-export allure-results
```

### Фільтрація запитів

```bash
# Запуск конкретного запиту за назвою
newman run collection.json -n "Get Users"

# Запуск конкретного запиту за індексом
newman run collection.json -n 1

# Пропуск конкретного запиту
newman run collection.json --exclude "Delete User"
```

### Додаткові опції

```bash
# Детальний вивід
newman run collection.json --verbose

# Зупинка при першій помилці
newman run collection.json --bail

# Timeout для запитів (в мілісекундах)
newman run collection.json --timeout-request 5000

# Кількість ітерацій
newman run collection.json --iteration-count 3

# Запуск з затримкою між запитами
newman run collection.json --delay-request 1000
```

## Робота з environments

### Створення environment файлу

```json
{
  "name": "Local Environment",
  "values": [
    {
      "key": "base_url",
      "value": "http://localhost:3000",
      "type": "default",
      "enabled": true
    },
    {
      "key": "api_key",
      "value": "your-api-key",
      "type": "secret",
      "enabled": true
    }
  ]
}
```

### Використання environment

```bash
# Запуск з environment
newman run collection.json -e local.json

# Запуск з кількома environments
newman run collection.json -e local.json,dev.json

# Перевизначення змінних через CLI
newman run collection.json -e local.json \
  --env-var "base_url=http://localhost:4000"
```

## Генерація звітів

### HTML звіт

```bash
# Базовий HTML звіт
newman run collection.json -r htmlextra

# HTML звіт з кастомним шляхом
newman run collection.json -r htmlextra \
  --reporter-htmlextra-export ./reports/report.html

# HTML звіт з темами
newman run collection.json -r htmlextra \
  --reporter-htmlextra-template ./custom-template.hbs
```

### Allure звіт

```bash
# Генерація Allure результатів
newman run collection.json -r allure \
  --reporter-allure-export ./allure-results

# Генерація Allure звіту (після запуску)
allure generate ./allure-results --clean -o ./allure-report

# Відкриття Allure звіту
allure serve ./allure-results
```

### JSON звіт

```bash
# JSON звіт
newman run collection.json -r json \
  --reporter-json-export ./reports/report.json
```

## npm скрипти для Newman

### package.json

```json
{
  "name": "api-tests",
  "version": "1.0.0",
  "scripts": {
    "test": "newman run collections/api-tests.json",
    "test:html": "newman run collections/api-tests.json -r htmlextra --reporter-htmlextra-export reports/report.html",
    "test:allure": "newman run collections/api-tests.json -r allure --reporter-allure-export allure-results",
    "test:local": "newman run collections/api-tests.json -e environments/local.json",
    "test:dev": "newman run collections/api-tests.json -e environments/dev.json",
    "test:prod": "newman run collections/api-tests.json -e environments/prod.json",
    "report:allure": "allure generate allure-results --clean -o allure-report",
    "report:serve": "allure serve allure-results"
  },
  "devDependencies": {
    "newman": "^6.0.0",
    "newman-reporter-htmlextra": "^1.23.0",
    "newman-reporter-allure": "^1.0.7"
  }
}
```

### Використання скриптів

```bash
# Базовий запуск
npm test

# Запуск з HTML звітом
npm run test:html

# Запуск з Allure звітом
npm run test:allure

# Запуск з локальним environment
npm run test:local

# Генерація Allure звіту
npm run report:allure

# Відкриття Allure звіту
npm run report:serve
```

## Інтеграція в CI/CD

### GitHub Actions (приклад)

```yaml
name: API Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm install
      - name: Run Newman tests
        run: npm test
      - name: Generate HTML report
        run: npm run test:html
      - name: Upload HTML report
        uses: actions/upload-artifact@v2
        with:
          name: html-report
          path: reports/report.html
```

### Jenkins Pipeline (приклад)

```groovy
pipeline {
    agent any
    stages {
        stage('Test') {
            steps {
                sh 'npm install'
                sh 'npm test'
            }
        }
        stage('Report') {
            steps {
                sh 'npm run test:html'
                publishHTML([
                    reportDir: 'reports',
                    reportFiles: 'report.html',
                    reportName: 'API Test Report'
                ])
            }
        }
    }
}
```

## Best Practices

1. **Використовуйте environment файли** для різних середовищ
2. **Генеруйте звіти** для аналізу результатів
3. **Використовуйте npm скрипти** для зручності
4. **Інтегруйте в CI/CD** для автоматизації
5. **Використовуйте версіонування** для колекцій
6. **Документуйте колекції** в Postman

## Висновок

Postman CLI та Newman — потужні інструменти для автоматизації тестування API:

- **Postman CLI** — для синхронізації та управління
- **Newman** — для запуску тестів та генерації звітів

Обидва інструменти дозволяють інтегрувати тестування API в CI/CD pipelines та автоматизувати процес тестування.

## Додаткові ресурси

- [Newman Documentation](https://learning.postman.com/docs/running-collections/using-newman-cli/command-line-integration-with-newman/)
- [Postman CLI Documentation](https://learning.postman.com/docs/postman-cli/postman-cli-overview/)
- [Newman Reporters](https://github.com/postmanlabs/newman#reporters)
- [Allure Framework](https://docs.qameta.io/allure/)

## Наступні кроки

- Використайте [Postman Framework](../../postman-framework/README.md) для роботи з Postman GUI
- Використайте [Newman Framework](../../newman-framework/README.md) для автоматизації з CLI

