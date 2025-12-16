/**
 * Test Scripts для Postman Framework
 * 
 * Ці скрипти можна використовувати в Tests секції запитів
 * або в колекції/папці для автоматичного виконання після кожного запиту
 */

// Базові перевірки статус-коду
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Перевірка часу відповіді
pm.test("Response time is less than 1000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(1000);
});

// Перевірка Content-Type
pm.test("Content-Type is application/json", function () {
    pm.response.to.have.header("Content-Type", "application/json");
});

// Перевірка наявності JSON відповіді
pm.test("Response is JSON", function () {
    pm.response.to.be.json;
});

// Збереження значення з відповіді для наступних запитів
if (pm.response.code === 200) {
    var jsonData = pm.response.json();
    if (jsonData.id) {
        pm.environment.set("last_created_id", jsonData.id);
    }
}

// Перевірка структури відповіді
pm.test("Response has required fields", function () {
    var jsonData = pm.response.json();
    // Додайте перевірки для конкретних полів
    // pm.expect(jsonData).to.have.property('id');
    // pm.expect(jsonData).to.have.property('name');
});

// JSON Schema валідація (потрібна бібліотека tv4 або ajv)
// const schema = {
//     "type": "object",
//     "properties": {
//         "id": {"type": "integer"},
//         "name": {"type": "string"}
//     },
//     "required": ["id", "name"]
// };
// pm.test("Response matches JSON Schema", function () {
//     pm.response.to.have.jsonSchema(schema);
// });

