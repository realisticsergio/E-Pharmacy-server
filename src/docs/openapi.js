// OpenAPI 3.0 description of the E-Pharmacy client API (13 endpoints).

const ref = (name) => ({ $ref: `#/components/schemas/${name}` });
const json = (schema) => ({ 'application/json': { schema } });
const ok = (description, schema) => ({ description, content: json(schema) });
const error = (description) => ({
  description,
  content: json(ref('Error')),
});
const listOf = (name) => ({ type: 'array', items: ref(name) });

const errors = {
  400: error('Validation error'),
  401: error('Missing, invalid or expired token'),
  404: error('Resource not found'),
  409: error('Email already in use'),
};

const objectId = {
  type: 'string',
  pattern: '^[a-fA-F0-9]{24}$',
  example: '6b230765378002aba99d7344',
};

const bearer = [{ bearerAuth: [] }];

const openapi = {
  openapi: '3.0.3',
  info: {
    title: 'E-Pharmacy API',
    version: '1.0.0',
    description:
      'REST API for the E-Pharmacy online pharmacy client. Private endpoints require `Authorization: Bearer <token>` (token from register or login).',
  },
  servers: [{ url: '/' }],
  tags: [
    { name: 'User', description: 'Authentication and user profile' },
    { name: 'Stores', description: 'Medicine stores' },
    { name: 'Products', description: 'Product catalog' },
    { name: 'Content', description: 'Customer reviews and promo banners' },
    { name: 'Cart', description: 'Shopping cart and checkout' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
    },
    schemas: {
      Error: {
        type: 'object',
        properties: {
          status: { type: 'integer', example: 400 },
          message: { type: 'string', example: '"email" is required' },
        },
      },
      RegisterRequest: {
        type: 'object',
        required: ['name', 'email', 'phone', 'password'],
        properties: {
          name: {
            type: 'string',
            minLength: 2,
            maxLength: 50,
            description: 'Letters, spaces, apostrophes, dots and hyphens',
            example: 'Anna Smith',
          },
          email: { type: 'string', format: 'email', example: 'anna@mail.com' },
          phone: {
            type: 'string',
            pattern: '^\\+?\\d{10,15}$',
            example: '+380501234567',
          },
          password: {
            type: 'string',
            minLength: 8,
            maxLength: 64,
            description: 'At least one letter and one digit',
            example: 'Passw0rd1',
          },
        },
      },
      LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email', example: 'anna@mail.com' },
          password: { type: 'string', example: 'Passw0rd1' },
        },
      },
      PublicUser: {
        type: 'object',
        properties: {
          name: { type: 'string', example: 'Anna Smith' },
          email: { type: 'string', example: 'anna@mail.com' },
          phone: { type: 'string', example: '+380501234567' },
        },
      },
      AuthResponse: {
        type: 'object',
        properties: {
          token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIs...' },
          user: ref('PublicUser'),
        },
      },
      UserInfo: {
        type: 'object',
        properties: {
          name: { type: 'string', example: 'Anna Smith' },
          email: { type: 'string', example: 'anna@mail.com' },
        },
      },
      Message: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Logout successful' },
        },
      },
      Store: {
        type: 'object',
        properties: {
          _id: objectId,
          name: { type: 'string', example: 'Healthy Life Pharmacy' },
          address: { type: 'string', example: 'Shevchenka St, 100' },
          city: { type: 'string', example: 'Kyiv' },
          phone: { type: 'string', example: '0957384912' },
          rating: { type: 'number', minimum: 0, maximum: 5, example: 4 },
        },
      },
      Product: {
        type: 'object',
        description:
          'Mirrors the existing `products` collection; `price` and `stock` are stored as strings.',
        properties: {
          _id: objectId,
          id: { type: 'string', example: '1' },
          photo: { type: 'string', format: 'uri' },
          name: { type: 'string', example: 'Acetaminophen' },
          suppliers: { type: 'string', example: 'Square' },
          stock: { type: 'string', example: '12' },
          price: { type: 'string', example: '28.57' },
          category: { type: 'string', example: 'Medicine' },
        },
      },
      ProductList: {
        type: 'object',
        properties: {
          products: listOf('Product'),
          page: { type: 'integer', example: 1 },
          limit: { type: 'integer', example: 12 },
          total: { type: 'integer', example: 60 },
          totalPages: { type: 'integer', example: 5 },
        },
      },
      Review: {
        type: 'object',
        properties: {
          _id: objectId,
          name: { type: 'string', example: 'Maria Tkachuk' },
          testimonial: { type: 'string', example: 'Great service!' },
        },
      },
      PromoBanner: {
        type: 'object',
        properties: {
          title: { type: 'string', example: 'Huge Sale' },
          discount: { type: 'string', example: '70%' },
          buttonText: { type: 'string', example: 'Shop now' },
          link: { type: 'string', example: '/medicine' },
        },
      },
      CartItem: {
        type: 'object',
        properties: {
          product: ref('Product'),
          quantity: { type: 'integer', example: 2 },
          subtotal: { type: 'number', example: 57.14 },
        },
      },
      Cart: {
        type: 'object',
        properties: {
          items: listOf('CartItem'),
          totalAmount: { type: 'number', example: 57.14 },
        },
      },
      UpdateCartRequest: {
        type: 'object',
        required: ['productId', 'quantity'],
        properties: {
          productId: objectId,
          quantity: {
            type: 'integer',
            minimum: 0,
            maximum: 99,
            description: 'New quantity for the product; 0 removes it',
            example: 2,
          },
        },
      },
      CheckoutRequest: {
        type: 'object',
        required: ['name', 'email', 'phone', 'address', 'paymentMethod'],
        properties: {
          name: { type: 'string', example: 'Anna Smith' },
          email: { type: 'string', format: 'email', example: 'anna@mail.com' },
          phone: { type: 'string', example: '+380501234567' },
          address: {
            type: 'string',
            minLength: 5,
            maxLength: 200,
            example: 'Kyiv, Khreshchatyk St, 1',
          },
          paymentMethod: {
            type: 'string',
            enum: ['Cash On Delivery', 'Bank'],
          },
        },
      },
      OrderItem: {
        type: 'object',
        properties: {
          productId: objectId,
          name: { type: 'string', example: 'Acetaminophen' },
          photo: { type: 'string' },
          price: { type: 'number', example: 28.57 },
          quantity: { type: 'integer', example: 2 },
          subtotal: { type: 'number', example: 57.14 },
        },
      },
      Order: {
        type: 'object',
        properties: {
          _id: objectId,
          userId: objectId,
          items: listOf('OrderItem'),
          name: { type: 'string' },
          email: { type: 'string' },
          phone: { type: 'string' },
          address: { type: 'string' },
          paymentMethod: {
            type: 'string',
            enum: ['Cash On Delivery', 'Bank'],
          },
          totalAmount: { type: 'number', example: 57.14 },
          status: { type: 'string', example: 'Pending' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
    },
  },
  paths: {
    '/api/user/register': {
      post: {
        tags: ['User'],
        summary: 'Register a new user',
        description: 'Creates the user and returns a token for auto-login.',
        requestBody: { required: true, content: json(ref('RegisterRequest')) },
        responses: {
          201: ok('User created', ref('AuthResponse')),
          400: errors[400],
          409: errors[409],
        },
      },
    },
    '/api/user/login': {
      post: {
        tags: ['User'],
        summary: 'Log in',
        requestBody: { required: true, content: json(ref('LoginRequest')) },
        responses: {
          200: ok('Logged in', ref('AuthResponse')),
          400: errors[400],
          401: error('Email or password is wrong'),
        },
      },
    },
    '/api/user/logout': {
      get: {
        tags: ['User'],
        summary: 'Log out (invalidates the current token)',
        security: bearer,
        responses: {
          200: ok('Logged out', ref('Message')),
          401: errors[401],
        },
      },
    },
    '/api/user/user-info': {
      get: {
        tags: ['User'],
        summary: 'Current user name and email',
        security: bearer,
        responses: {
          200: ok('Current user', ref('UserInfo')),
          401: errors[401],
        },
      },
    },
    '/api/stores': {
      get: {
        tags: ['Stores'],
        summary: 'All medicine stores (sorted by name)',
        responses: { 200: ok('Store list', listOf('Store')) },
      },
    },
    '/api/stores/nearest': {
      get: {
        tags: ['Stores'],
        summary: '6 random stores from the nearest-stores list',
        responses: { 200: ok('Nearest stores', listOf('Store')) },
      },
    },
    '/api/products': {
      get: {
        tags: ['Products'],
        summary: 'Product catalog with search, category filter and pagination',
        parameters: [
          {
            name: 'name',
            in: 'query',
            description:
              'Case-insensitive search by product name (`title` is accepted as an alias)',
            schema: { type: 'string', maxLength: 100 },
          },
          {
            name: 'category',
            in: 'query',
            description: 'Exact category, case-insensitive',
            schema: { type: 'string', maxLength: 50 },
          },
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', minimum: 1, default: 1 },
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 12 },
          },
        ],
        responses: {
          200: ok('Paginated products', ref('ProductList')),
          400: errors[400],
        },
      },
    },
    '/api/products/{id}': {
      get: {
        tags: ['Products'],
        summary: 'Single product',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: objectId },
        ],
        responses: {
          200: ok('Product', ref('Product')),
          400: errors[400],
          404: errors[404],
        },
      },
    },
    '/api/customer-reviews': {
      get: {
        tags: ['Content'],
        summary: 'Customer reviews',
        responses: { 200: ok('Review list', listOf('Review')) },
      },
    },
    '/api/promo-banners': {
      get: {
        tags: ['Content'],
        summary: 'Promo banners',
        responses: { 200: ok('Banner list', listOf('PromoBanner')) },
      },
    },
    '/api/cart': {
      get: {
        tags: ['Cart'],
        summary: "Current user's cart with products and total",
        security: bearer,
        responses: {
          200: ok('Cart', ref('Cart')),
          401: errors[401],
        },
      },
    },
    '/api/cart/update': {
      put: {
        tags: ['Cart'],
        summary: 'Set the quantity of a product in the cart (0 removes it)',
        security: bearer,
        requestBody: {
          required: true,
          content: json(ref('UpdateCartRequest')),
        },
        responses: {
          200: ok('Updated cart', ref('Cart')),
          400: errors[400],
          401: errors[401],
          404: error('Product not found'),
        },
      },
    },
    '/api/cart/checkout': {
      post: {
        tags: ['Cart'],
        summary: 'Place an order from the cart and clear the cart',
        security: bearer,
        requestBody: { required: true, content: json(ref('CheckoutRequest')) },
        responses: {
          201: ok('Order created', ref('Order')),
          400: error('Validation error or empty cart'),
          401: errors[401],
        },
      },
    },
  },
};

module.exports = openapi;
