# E-Pharmacy Server

Backend (REST API) for the E-Pharmacy online pharmacy: product catalog, stores, customer reviews, user registration and authentication, shopping cart, and order checkout.

## Stack

- Node.js (≥ 22.9, CommonJS), Express 5
- MongoDB + Mongoose
- JWT authentication (`Authorization: Bearer <token>`), bcryptjs
- Validation: Joi
- API documentation: Swagger UI (OpenAPI 3)
- ESLint + Prettier

## Getting Started

```bash
git clone https://github.com/realisticsergio/E-Pharmacy-server.git
cd E-Pharmacy-server
npm install
cp .env.example .env   # fill in the values
npm run dev            # or npm start
```

## Environment Variables

| Variable          | Description                                                                 |
| ----------------- | --------------------------------------------------------------------------- |
| `PORT`            | Server port (default `3001`)                                                |
| `MONGODB_URI`     | MongoDB connection string (required)                                        |
| `MONGODB_DB_NAME` | Database name, overrides the one in `MONGODB_URI` (e.g. `e-pharmacy`)       |
| `DNS_SERVERS`     | Optional: DNS servers for `mongodb+srv://` lookups (e.g. `8.8.8.8,1.1.1.1`) |
| `JWT_SECRET`      | Secret for signing tokens (required, the server will not start without it)  |
| `JWT_EXPIRES_IN`  | Token lifetime (e.g. `23h`)                                                 |
| `CORS_ORIGINS`    | Comma-separated list of allowed frontend origins                            |
| `ENABLE_API_DOCS` | `false` disables Swagger UI                                                 |

## Scripts

```bash
npm start              # start the server
npm run dev            # start with auto-reload
npm run lint           # ESLint
npm run format         # format with Prettier
npm run format:check   # check formatting
```

## API

Swagger documentation is available once the server is running:

- Swagger UI: `http://localhost:3001/api-docs`
- OpenAPI JSON: `http://localhost:3001/api-docs.json`

| Method | Route                   | Access  | Description                                    |
| ------ | ----------------------- | ------- | ---------------------------------------------- |
| POST   | `/api/user/register`    | public  | Register a user                                |
| POST   | `/api/user/login`       | public  | Log in, returns a token                        |
| GET    | `/api/user/logout`      | private | Log out                                        |
| GET    | `/api/user/user-info`   | private | Current user's name and email                  |
| GET    | `/api/stores`           | public  | List of stores                                 |
| GET    | `/api/stores/nearest`   | public  | 6 nearest stores                               |
| GET    | `/api/products`         | public  | Catalog: search, category filter, pagination   |
| GET    | `/api/products/:id`     | public  | Product details                                |
| GET    | `/api/customer-reviews` | public  | Customer reviews                               |
| GET    | `/api/promo-banners`    | public  | Promo banners                                  |
| GET    | `/api/cart`             | private | User's cart with total amount                  |
| PUT    | `/api/cart/update`      | private | Update product quantity in cart (0 removes it) |
| POST   | `/api/cart/checkout`    | private | Place an order and clear the cart              |

Private routes require the `Authorization: Bearer <token>` header.

## Project Structure

```
src/
  config/        database connection
  controllers/   request handlers
  docs/          OpenAPI specification
  middlewares/   authentication, validation, error handling
  models/        Mongoose models
  routes/        Express routes
  services/      JWT utilities
  utils/         helper functions
  validators/    Joi schemas
  app.js         Express setup
  server.js      entry point
```

## Author

Shambir Serhiy

## License

ISC
