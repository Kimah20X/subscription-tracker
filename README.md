# 💰 Subscription Tracker

A backend application for managing user subscriptions — track plans, payments, and renewals efficiently.

---

## 🚀 Features
- User authentication & authorization (JWT)
- CRUD operations for subscriptions
- Organized MVC architecture
- Error handling middleware
- Environment-based configurations
- Database integration (MongoDB or PostgreSQL)
- Ready for deployment on Render, Railway, or Vercel

---

## 🗂️ Folder Structure
```
subscription-tracker/
├── app.js                  # Application entry point
├── config/                 # Environment & database configs
├── controllers/            # Logic for each route
├── database/               # Database connection
├── middlewares/            # Custom middlewares
├── models/                 # Database models/schemas
├── routes/                 # Route definitions
├── utils/                  # Helper utilities
├── .env.development.local  # Dev environment variables
├── .env.production.local   # Production environment variables
├── package.json            # Dependencies
└── README.md
```
---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/subscription-tracker.git
cd subscription-tracker
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create environment files
**.env.development.local**
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=your_database_url_here
JWT_SECRET=your_secret_key
```

**.env.production.local**
```env
PORT=5000
NODE_ENV=production
DATABASE_URL=your_live_database_url_here
JWT_SECRET=your_secret_key
```

### 4. Run the application
For development:
```bash
npm run dev
```

For production:
```bash
npm start
```

## 🧪 Testing
Use **Postman** or **Thunder Client** to test your API endpoints.  

**Example Routes**

- POST  `/api/v1/auth/register` | Register a new user |
- POST  `/api/v1/auth/login` | Log in a user |
- GET  `/api/v1/subscriptions` | Get all subscriptions |
- POST  `/api/v1/subscriptions` | Add a new subscription |

---

## 🧱 Tech Stack
- **Node.js**
- **Express.js**
- **MongoDB / PostgreSQL**
- **JWT Authentication**
- **dotenv** for environment management

---

## 🧑‍💻 Author
**Lydia Pam**  
Backend Developer 💻  
[GitHub](https://github.com/Kimah20X)

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
