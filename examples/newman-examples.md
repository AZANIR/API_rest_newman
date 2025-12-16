# Приклади Newman команд

Колекція прикладів використання Newman для автоматизації тестування API.

## Базові команди

### Простий запуск

```bash
# Запуск колекції
newman run collection.json

# Запуск з повним шляхом
newman run /path/to/collection.json
```

### Запуск з environment

```bash
# З environment файлом
newman run collection.json -e environment.json

# З кількома environments
newman run collection.json -e env1.json -e env2.json
```

### Запуск з глобальними змінними

```bash
newman run collection.json -g globals.json
```

## Репортери

### HTML звіт

```bash
# Базовий HTML звіт
newman run collection.json -r htmlextra

# HTML звіт з кастомним шляхом
newman run collection.json -r htmlextra \
  --reporter-htmlextra-export report.html

# HTML звіт з темою
newman run collection.json -r htmlextra \
  --reporter-htmlextra-export report.html \
  --reporter-htmlextra-template custom-template.hbs
```

### Allure звіт

```bash
# Генерація Allure результатів
newman run collection.json -r allure \
  --reporter-allure-export allure-results

# Генерація Allure звіту
allure generate allure-results --clean -o allure-report

# Відкриття Allure звіту
allure serve allure-results
```

### JSON звіт

```bash
newman run collection.json -r json \
  --reporter-json-export report.json
```

### Кілька репортерів

```bash
newman run collection.json -r cli,htmlextra,allure,json
```

## Фільтрація запитів

### Запуск конкретного запиту

```bash
# За назвою
newman run collection.json -n "Get Users"

# За індексом
newman run collection.json -n 1

# Кілька запитів
newman run collection.json -n "Get Users" -n "Create User"
```

### Пропуск запитів

```bash
# Пропустити конкретний запит
newman run collection.json --exclude "Delete User"

# Пропустити кілька запитів
newman run collection.json --exclude "Delete User" --exclude "Update User"
```

## Налаштування виконання

### Кількість ітерацій

```bash
# Запуск кілька разів
newman run collection.json --iteration-count 3
```

### Затримка між запитами

```bash
# Затримка 1 секунда
newman run collection.json --delay-request 1000
```

### Timeout

```bash
# Timeout для запитів (5 секунд)
newman run collection.json --timeout-request 5000

# Timeout для скриптів (5 секунд)
newman run collection.json --timeout-script 5000

# Загальний timeout (30 секунд)
newman run collection.json --timeout 30000
```

### Зупинка при помилці

```bash
# Зупинитися при першій помилці
newman run collection.json --bail
```

### Детальний вивід

```bash
# Verbose режим
newman run collection.json --verbose
```

## Робота зі змінними

### Перевизначення змінних

```bash
# Environment змінні
newman run collection.json -e environment.json \
  --env-var "base_url=http://localhost:4000"

# Глобальні змінні
newman run collection.json -g globals.json \
  --global-var "api_key=your-key"
```

### Експорт змінних

```bash
# Експорт environment
newman run collection.json -e environment.json \
  --export-environment exported-env.json

# Експорт globals
newman run collection.json -g globals.json \
  --export-globals exported-globals.json
```

## Приклади для Petstore API

### Запуск Petstore колекції

```bash
# Базовий запуск
newman run collections/petstore.collection.json

# З prod environment
newman run collections/petstore.collection.json \
  -e environments/prod.json

# З HTML звітом
newman run collections/petstore.collection.json \
  -r htmlextra \
  --reporter-htmlextra-export reports/petstore-report.html
```

### Запуск конкретних тестів

```bash
# Тільки тести Pet
newman run collections/petstore.collection.json -n "Pet"

# Тільки тести Store
newman run collections/petstore.collection.json -n "Store"
```

## Приклади для локального API

### Запуск з локальним environment

```bash
newman run collections/store.collection.json \
  -e environments/local.json
```

### Запуск з детальним виводом

```bash
newman run collections/store.collection.json \
  -e environments/local.json \
  --verbose
```

## npm скрипти приклади

### Використання npm скриптів

```bash
# Базовий запуск
npm test

# Запуск з HTML звітом
npm run test:html

# Запуск з Allure звітом
npm run test:allure

# Запуск з локальним environment
npm run test:local-env

# Запуск всіх колекцій
npm run test:all
```

### Кастомні скрипти

Додайте в `package.json`:

```json
{
  "scripts": {
    "test:custom": "newman run collections/custom.json -e environments/dev.json -r htmlextra"
  }
}
```

## CI/CD інтеграція

### GitHub Actions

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
      - run: npm install -g newman newman-reporter-htmlextra
      - run: newman run collections/petstore.collection.json -r htmlextra
      - uses: actions/upload-artifact@v2
        with:
          name: html-report
          path: newman-report.html
```

### Jenkins

```groovy
pipeline {
    agent any
    stages {
        stage('Test') {
            steps {
                sh 'npm install -g newman newman-reporter-htmlextra'
                sh 'newman run collections/petstore.collection.json -r htmlextra'
            }
        }
    }
}
```

## Обробка помилок

### Перевірка exit code

```bash
# В bash скрипті
if newman run collection.json; then
    echo "Tests passed"
else
    echo "Tests failed"
    exit 1
fi
```

### Збереження логів

```bash
# Зберегти вивід в файл
newman run collection.json > output.log 2>&1

# Зберегти тільки помилки
newman run collection.json 2> errors.log
```

## Продвинуті приклади

### Запуск з конфігураційним файлом

```bash
# Використання конфігураційного файлу
newman run collection.json --config config.json
```

### Паралельний запуск

```bash
# Запуск кількох колекцій паралельно
newman run collection1.json &
newman run collection2.json &
wait
```

### Умовний запуск

```bash
# Запуск тільки якщо файл існує
if [ -f "collection.json" ]; then
    newman run collection.json
fi
```

## Додаткові ресурси

- [Newman Documentation](https://learning.postman.com/docs/running-collections/using-newman-cli/command-line-integration-with-newman/)
- [Newman GitHub](https://github.com/postmanlabs/newman)
- [Newman Reporters](https://github.com/postmanlabs/newman#reporters)

