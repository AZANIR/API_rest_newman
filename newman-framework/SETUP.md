# Інструкція з налаштування Newman Framework

Покрокова інструкція для налаштування та використання Newman Framework.

## Крок 1: Встановлення Node.js

### Windows

1. Завантажте Node.js з [офіційного сайту](https://nodejs.org/)
2. Встановіть Node.js (рекомендована версія LTS)
3. Перевірте встановлення:
   ```cmd
   node --version
   npm --version
   ```

### Mac

```bash
# Через Homebrew
brew install node

# Або завантажте з офіційного сайту
```

### Linux

```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Перевірка
node --version
npm --version
```

## Крок 2: Встановлення Newman

### Глобальне встановлення

```bash
npm install -g newman
```

### Перевірка встановлення

```bash
newman --version
```

## Крок 3: Встановлення репортерів

### HTML репортер

```bash
npm install -g newman-reporter-htmlextra
```

### Allure репортер

```bash
npm install -g newman-reporter-allure
```

## Крок 4: Встановлення Allure (опціонально)

### Windows (через Scoop)

```powershell
scoop install allure
```

### Mac (через Homebrew)

```bash
brew install allure
```

### Linux

1. Завантажте з [GitHub Releases](https://github.com/allure-framework/allure2/releases)
2. Розпакуйте архів
3. Додайте до PATH

### Перевірка встановлення

```bash
allure --version
```

## Крок 5: Встановлення залежностей проєкту

```bash
cd newman-framework
npm install
```

Це встановить:
- `newman`
- `newman-reporter-htmlextra`
- `newman-reporter-allure`

## Крок 6: Перевірка структури

Переконайтеся, що структура проєкту правильна:

```
newman-framework/
├── collections/
│   ├── petstore.collection.json
│   ├── store.collection.json
│   └── local-api.collection.json
├── environments/
│   ├── local.json
│   ├── dev.json
│   └── prod.json
├── config/
│   └── newman-config.json
├── scripts/
│   ├── run-tests.sh
│   ├── run-tests.bat
│   └── generate-reports.sh
├── package.json
└── README.md
```

## Крок 7: Перший запуск

**⚠️ Важливо:** Всі тести потребують environment файл для правильної роботи! Без environment файлу змінні `{{base_url}}` не будуть замінені, і тести не працюватимуть.

### Базовий запуск (рекомендовано)

```bash
# З папки newman-framework з production environment
npm run test:prod-env
```

Або напряму:

```bash
newman run collections/petstore.collection.json -e environments/prod.json
```

### Запуск з іншими environments

```bash
# З local environment
npm run test:local-env

# З dev environment
npm run test:dev-env

# З production environment
npm run test:prod-env
```

## Крок 8: Генерація звітів

### HTML звіт

**⚠️ Важливо:** Не забудьте додати environment файл!

```bash
# З production environment
newman run collections/petstore.collection.json -e environments/prod.json \
  -r htmlextra \
  --reporter-htmlextra-export reports/report.html
```

Відкрийте `reports/report.html` в браузері.

### Allure звіт

**⚠️ Важливо:** Не забудьте додати environment файл!

```bash
# Генерація результатів з production environment
newman run collections/petstore.collection.json -e environments/prod.json \
  -r allure --reporter-allure-export allure-results

# Генерація звіту
allure generate allure-results --clean -o allure-report

# Відкриття звіту
allure serve allure-results
```

## Крок 9: Налаштування для локального API

Якщо ви використовуєте локальний API:

### Варіант 1: Використання мок-сервера (рекомендовано)

1. Перейдіть до папки мок-сервера:
   ```bash
   cd ../mock-server
   ```

2. Встановіть залежності (перший раз):
   ```bash
   npm install
   ```

3. Запустіть мок-сервер:
   ```bash
   npm start
   ```
   
   Сервер запуститься на `http://localhost:3000`

4. У **новому терміналі** перейдіть до newman-framework та запустіть тести:
   ```bash
   cd newman-framework
   npm run test:store
   ```

**Детальні інструкції:** дивіться [mock-server/README.md](../mock-server/README.md)

### Варіант 2: Використання власного локального API

1. Запустіть ваш локальний API сервер на порту 3000
2. Перевірте значення в `environments/local.json`
3. Запустіть тести:

```bash
npm run test:local-env
```

## Крок 10: Використання скриптів

### Linux/Mac

```bash
# Надання прав на виконання
chmod +x scripts/*.sh

# Запуск
./scripts/run-tests.sh collections/petstore.collection.json environments/prod.json html
```

### Windows

```cmd
scripts\run-tests.bat collections\petstore.collection.json environments\prod.json html
```

## Перевірка налаштування

Виконайте наступні команди для перевірки:

```bash
# 1. Перевірка Node.js
node --version
npm --version

# 2. Перевірка Newman
newman --version

# 3. Перевірка репортерів
npm list -g | grep newman

# 4. Перевірка Allure (якщо встановлено)
allure --version

# 5. Запуск тестів (з environment файлом!)
cd newman-framework
npm run test:prod-env
```

Всі команди мають виконатися без помилок.

## Наступні кроки

- Ознайомтеся з [README.md](README.md) для детальної інформації
- Спробуйте різні npm скрипти
- Генеруйте звіти в різних форматах
- Інтегруйте в CI/CD pipeline

## Допомога

Якщо виникли проблеми:

1. Перевірте версії Node.js та npm
2. Переконайтеся, що всі залежності встановлені
3. Перевірте шляхи до файлів
4. Перегляньте [офіційну документацію Newman](https://learning.postman.com/docs/running-collections/using-newman-cli/command-line-integration-with-newman/)

## Типові помилки

### "newman: command not found"

Встановіть Newman глобально:
```bash
npm install -g newman
```

### "Cannot find module 'newman-reporter-htmlextra'"

Встановіть репортер:
```bash
npm install -g newman-reporter-htmlextra
```

### "Collection file not found"

Перевірте шлях до колекції. Використовуйте відносний шлях від папки `newman-framework`.

### "Environment file not found"

Перевірте шлях до environment файлу. Використовуйте відносний шлях від папки `newman-framework`.

