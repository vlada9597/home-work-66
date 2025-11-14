# home-work-66: Розширення функціональності сервера Express з MongoDB Atlas

## Технології
- Node.js
- Express.js
- MongoDB Atlas
- Body-parser

---

## Опис проекту

Проєкт реалізує сервер на **Express.js** з підключенням до **MongoDB Atlas**.  
Раніше сервер дозволяв лише читати дані з бази.  
У цьому проєкті додано повний **CRUD функціонал**: створення, оновлення, видалення та розширене читання даних з бази.

---

## 1️⃣ Запуск проекту

1. Встановити залежності:

npm install
Додати "type": "module" у package.json:

"type": "module"

В config/db.js вставити свій рядок підключення MongoDB Atlas:
const uri = 'mongodb+srv://USERNAME:PASSWORD@cluster0.mongodb.net/home-work-66?retryWrites=true&w=majority';

Запустити сервер:
npm start

2️⃣ Маршрути та функціональність
Базовий шлях для всіх маршрутів: /items

-------------------

a) Читання документів
GET /items

Опціонально можна передати проекцію (вибір полів):
GET /items?projection={"name":1,"price":1}

Приклад відповіді:
[
  {"_id":"64f123abc","name":"Item1","price":100},
  {"_id":"64f123def","name":"Item2","price":200}
]

-----------------------


b) Створення документів
POST /items/add
Тіло запиту:
{
  "name": "Item1",
  "price": 100
}
POST /items/add-many

Тіло запиту:
[
  {"name": "Item2", "price": 200},
  {"name": "Item3", "price": 300}
]
Відповідь:
{
  "acknowledged": true,
  "insertedId": "64f123abc"
}
або для add-many:
{
  "acknowledged": true,
  "insertedCount": 2,
  "insertedIds": ["64f123abc","64f123def"]
}

------------------


c) Оновлення документів
PUT /items/update — оновлення одного документа
{
  "filter": {"name": "Item1"},
  "update": {"price": 150}
}
PUT /items/update-many — оновлення кількох документів
{
  "filter": {"price": {"$gt": 100}},
  "update": {"onSale": true}
}
PUT /items/replace — заміна одного документа
{
  "filter": {"name": "Item2"},
  "replacement": {"name": "NewItem2", "price": 250}
}
Приклад відповіді:
{
  "acknowledged": true,
  "matchedCount": 1,
  "modifiedCount": 1
}

---------------

d) Видалення документів
DELETE /items/delete — видалення одного документа
{
  "filter": {"name": "Item1"}
}
DELETE /items/delete-many — видалення кількох документів
{
  "filter": {"price": {"$lt": 200}}
}
Приклад відповіді:
{
  "acknowledged": true,
  "deletedCount": 1
}
або для delete-many:
{
  "acknowledged": true,
  "deletedCount": 2
}

---------------

3️⃣ Підсумок
Сервер успішно підключений до MongoDB Atlas.

Додано повний CRUD функціонал:

Створення: insertOne, insertMany

Читання: find з проекцією

Оновлення: updateOne, updateMany, replaceOne

Видалення: deleteOne, deleteMany

Приклади запитів дозволяють легко перевірити роботу всіх маршрутів через Postman, curl або Insomnia.

-----------

4️⃣ Перевірка роботи
Запустити сервер: npm start

Використати Postman або curl для тестування всіх маршрутів.

Перевірити відповіді у форматі JSON для підтвердження коректної роботи.
