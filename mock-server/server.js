const express = require('express');
const app = express();
const PORT = 3000;

// Middleware для парсингу JSON
app.use(express.json());

// Мокові дані
let products = [
  {
    id: 1,
    name: "Laptop",
    price: 999.99,
    description: "High-performance laptop"
  },
  {
    id: 2,
    name: "Mouse",
    price: 29.99,
    description: "Wireless mouse"
  },
  {
    id: 3,
    name: "Keyboard",
    price: 79.99,
    description: "Mechanical keyboard"
  }
];

let users = [
  {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    age: 30
  },
  {
    id: 2,
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@example.com",
    age: 25
  },
  {
    id: 3,
    firstName: "Bob",
    lastName: "Johnson",
    email: "bob.johnson@example.com",
    age: 35
  },
  {
    id: 4,
    firstName: "Alice",
    lastName: "Williams",
    email: "alice.williams@example.com",
    age: 28
  }
];

// ========== PRODUCTS ENDPOINTS ==========

// GET /products - Отримати всі продукти
app.get('/products', (req, res) => {
  res.status(200).json(products);
});

// GET /products/:id - Отримати продукт за ID
app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (product) {
    res.status(200).json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// POST /products - Створити новий продукт
app.post('/products', (req, res) => {
  const { name, price, description } = req.body;
  
  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }
  
  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    name,
    price: parseFloat(price),
    description: description || ''
  };
  
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /products/:id - Оновити продукт
app.put('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  products[productIndex] = { ...products[productIndex], ...req.body };
  res.status(200).json(products[productIndex]);
});

// DELETE /products/:id - Видалити продукт
app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  products.splice(productIndex, 1);
  res.status(200).json({ message: 'Product deleted' });
});

// ========== USERS ENDPOINTS ==========

// GET /users - Отримати всіх користувачів (з підтримкою пагінації та сортування)
app.get('/users', (req, res) => {
  let result = [...users];
  
  // Сортування
  const sortKey = req.query.sortKey || 'id';
  const sortOrder = req.query.sortOrder || 'ASC';
  
  if (sortKey) {
    result.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      
      if (sortOrder === 'DESC') {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      } else {
        return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
      }
    });
  }
  
  // Пагінація
  const page = parseInt(req.query.page) || 1;
  const pageSize = parseInt(req.query.pageSize) || 10;
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  
  const paginatedResult = result.slice(startIndex, endIndex);
  
  res.status(200).json(paginatedResult);
});

// GET /users/:id - Отримати користувача за ID
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  
  if (user) {
    res.status(200).json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// POST /users - Створити нового користувача
app.post('/users', (req, res) => {
  const { firstName, lastName, email, age } = req.body;
  
  if (!firstName || !email) {
    return res.status(400).json({ error: 'First name and email are required' });
  }
  
  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    firstName,
    lastName: lastName || '',
    email,
    age: age ? parseInt(age) : null
  };
  
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT /users/:id - Оновити користувача
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  users[userIndex] = { ...users[userIndex], ...req.body };
  res.status(200).json(users[userIndex]);
});

// DELETE /users/:id - Видалити користувача
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  users.splice(userIndex, 1);
  res.status(200).json({ message: 'User deleted' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`🚀 Mock API Server запущено на http://localhost:${PORT}`);
  console.log(`📋 Доступні endpoints:`);
  console.log(`   GET    /products`);
  console.log(`   GET    /products/:id`);
  console.log(`   POST   /products`);
  console.log(`   PUT    /products/:id`);
  console.log(`   DELETE /products/:id`);
  console.log(`   GET    /users (з підтримкою ?page=1&pageSize=2&sortKey=firstName&sortOrder=ASC)`);
  console.log(`   GET    /users/:id`);
  console.log(`   POST   /users`);
  console.log(`   PUT    /users/:id`);
  console.log(`   DELETE /users/:id`);
});

