# E-Pharmacy Server

Серверна частина (REST API) для онлайн-аптеки E-Pharmacy: каталог товарів, аптеки, відгуки, реєстрація та авторизація користувачів, кошик і оформлення замовлення.

## Стек

- Node.js (≥ 22.9, CommonJS), Express 5
- MongoDB + Mongoose
- JWT-авторизація (`Authorization: Bearer <token>`), bcryptjs
- Валідація: Joi
- Документація API: Swagger UI (OpenAPI 3)
- ESLint + Prettier

## Початок роботи

```bash
git clone https://github.com/realisticsergio/E-Pharmacy-server.git
cd E-Pharmacy-server
npm install
cp .env.example .env   # заповніть значення
npm run dev            # або npm start
```

## Змінні середовища

| Змінна            | Опис                                                                          |
| ----------------- | ----------------------------------------------------------------------------- |
| `PORT`            | Порт сервера (за замовчуванням `3001`)                                        |
| `MONGODB_URI`     | Рядок підключення до MongoDB (обов'язково)                                    |
| `MONGODB_DB_NAME` | Назва бази даних, перекриває ту, що в `MONGODB_URI` (наприклад `e-pharmacy`)  |
| `DNS_SERVERS`     | Необов'язково: DNS-сервери для `mongodb+srv://` (наприклад `8.8.8.8,1.1.1.1`) |
| `JWT_SECRET`      | Секрет для підпису токенів (обов'язково, без нього сервер не стартує)         |
| `JWT_EXPIRES_IN`  | Час життя токена (наприклад `23h`)                                            |
| `CORS_ORIGINS`    | Дозволені адреси фронтенду через кому                                         |
| `ENABLE_API_DOCS` | `false` вимикає Swagger UI                                                    |

## Скрипти

```bash
npm start              # запуск сервера
npm run dev            # запуск з автоперезавантаженням
npm run lint           # ESLint
npm run format         # форматування Prettier
npm run format:check   # перевірка форматування
```

## API

Документація Swagger доступна після запуску сервера:

- Swagger UI: `http://localhost:3001/api-docs`
- OpenAPI JSON: `http://localhost:3001/api-docs.json`

| Метод | Маршрут                 | Доступ    | Опис                                            |
| ----- | ----------------------- | --------- | ----------------------------------------------- |
| POST  | `/api/user/register`    | публічний | Реєстрація користувача                          |
| POST  | `/api/user/login`       | публічний | Вхід, повертає токен                            |
| GET   | `/api/user/logout`      | приватний | Вихід                                           |
| GET   | `/api/user/user-info`   | приватний | Ім'я та email поточного користувача             |
| GET   | `/api/stores`           | публічний | Список аптек                                    |
| GET   | `/api/stores/nearest`   | публічний | 6 найближчих аптек                              |
| GET   | `/api/products`         | публічний | Каталог: пошук, фільтр за категорією, пагінація |
| GET   | `/api/products/:id`     | публічний | Інформація про товар                            |
| GET   | `/api/customer-reviews` | публічний | Відгуки покупців                                |
| GET   | `/api/promo-banners`    | публічний | Промо-банери                                    |
| GET   | `/api/cart`             | приватний | Кошик користувача із загальною сумою            |
| PUT   | `/api/cart/update`      | приватний | Зміна кількості товару в кошику (0 — видалити)  |
| POST  | `/api/cart/checkout`    | приватний | Оформлення замовлення та очищення кошика        |

Приватні маршрути потребують заголовка `Authorization: Bearer <token>`.

## Структура проєкту

```
src/
  config/        підключення до БД
  controllers/   обробники запитів
  docs/          специфікація OpenAPI
  middlewares/   авторизація, валідація, обробка помилок
  models/        моделі Mongoose
  routes/        маршрути Express
  services/      робота з JWT
  utils/         допоміжні функції
  validators/    схеми Joi
  app.js         налаштування Express
  server.js      точка входу
```

## Автор

Shambir Serhiy

## Ліцензія

ISC
