# Backend-TypeORM-Auth-Base

A simple and secure Node.js backend API with TypeScript, featuring user authentication, role management, and RESTful endpoints.

## 🚀 Features

- ✅ **User Management** - Complete CRUD operations for users
- ✅ **Role Management** - Role-based access control (RBAC)
- ✅ **JWT Authentication** - Secure token-based authentication
- ✅ **RESTful API** - Well-structured REST endpoints
- ✅ **Swagger Documentation** - Interactive API documentation
- ✅ **TypeORM Integration** - Modern ORM with TypeScript support
- ✅ **MySQL Support** - Reliable database integration
- ✅ **Input Validation** - Joi schema validation
- ✅ **Error Handling** - Centralized error management
- ✅ **Docker Support** - Containerized deployment
- ✅ **Email Integration** - Gmail SMTP support

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **ORM:** TypeORM
- **Database:** MySQL
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** Joi
- **Documentation:** Swagger/OpenAPI
- **Email:** Nodemailer (Gmail)
- **Containerization:** Docker

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/CaglarTaha/Node-TypeORM-Backend-Base.git
cd Backend-Simple
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Setup
Copy the example environment file and configure your settings:
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
# Database Configuration
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
DB_DATABASE=your_database_name
DB_HOST=localhost
DB_PORT=3306

# Gmail Configuration (for email functionality)
GMAIL_USER=your-email@gmail.com
GMAIL_PASS=your-gmail-app-password
GMAIL_NAME=Your Name

# Contact Information
CONTACT_ADDRESS=Your contact address

# Application Configuration
APP_PORT=8080
NODE_ENV=development

# JWT Configuration
SECRET_KEY=your-very-secret-jwt-key-here
```

### 4. Database Setup
Make sure MySQL is running and create your database:
```sql
CREATE DATABASE your_database_name;
```

### 5. Run the application

**Development mode:**
```bash
npm run dev
```

**Production build:**
```bash
npm run build
npm start
```

The server will start on `http://localhost:8080`

## 📚 API Documentation

Once the server is running, visit:
- **Swagger UI:** `http://localhost:8080/api-docs`

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## 👥 Default Roles

- **Admin** - Full access to all resources
- **User** - Limited access to user-specific resources

## 🐳 Docker Support

### Using Docker Compose
```bash
docker-compose up -d
```

### Building Docker Image
```bash
docker build -t backend-simple .
docker run -p 8080:8080 backend-simple
```

## 📁 Project Structure

```
src/
├── controllers/     # Request handlers
├── core/           # Core configurations
├── entity/         # TypeORM entities
├── interfaces/     # TypeScript interfaces
├── middleware/     # Express middlewares
├── routes/         # API routes
├── services/       # Business logic
├── swagger/        # API documentation schemas
├── utils/          # Utility functions
└── validators/     # Input validation schemas
```

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run build:clean` - Clean build directory

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Contact

For any questions or suggestions, please open an issue or contact the repository maintainer.

## 🙏 Acknowledgments

- TypeORM for excellent ORM functionality
- Express.js for robust web framework
- JWT for secure authentication
- Swagger for API documentation