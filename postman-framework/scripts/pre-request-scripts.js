/**
 * Pre-request Scripts для Postman Framework
 * 
 * Ці скрипти можна використовувати в Pre-request Script секції запитів
 * або в колекції/папці для автоматичного виконання перед кожним запитом
 */

// Генерація унікального ID
function generateUniqueId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Генерація випадкового email
function generateRandomEmail() {
    const random = Math.random().toString(36).substring(7);
    return `test_${random}@example.com`;
}

// Генерація випадкового рядка
function generateRandomString(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// Встановлення timestamp
pm.environment.set("timestamp", new Date().toISOString());

// Встановлення унікального ID для тесту
pm.environment.set("test_id", generateUniqueId());

// Приклад використання в Pre-request Script:
// pm.environment.set("unique_id", generateUniqueId());
// pm.environment.set("test_email", generateRandomEmail());

