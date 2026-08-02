# 📝 Task Manager

A full-stack Todo Manager application built using React, Node.js, Express.js, and MongoDB. It allows users to securely manage their personal tasks with authentication and authorization.

---

## 🚀 Features

- User Signup
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- Add New Tasks
- View Tasks
- Update Tasks
- Delete Single Task
- Delete Multiple Tasks
- Select All Tasks
- User-specific Task Management
- Logout Functionality

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- CSS

### Backend
- Node.js
- Express.js
- JWT (JSON Web Token)
- bcrypt

### Database
- MongoDB Atlas

---

## 📸 Screenshots

### Login Page
(Add Screenshot Here)

### Signup Page
(Add Screenshot Here)

### Dashboard
(Add Screenshot Here)

---

## 📂 Project Structure

```
Todo_list_project
│
├── Backend
│   ├── index.js
│   ├── db.js
│   ├── package.json
│   └── ...
│
├── Frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── ...
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/Todo_list_project.git
```

### 2. Navigate to the project folder

```bash
cd Todo_list_project
```

### 3. Install Backend Dependencies

```bash
cd Backend
npm install
```

### 4. Install Frontend Dependencies

```bash
cd ../Frontend
npm install
```

### 5. Create a `.env` file inside the Backend folder

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 6. Start the Backend

```bash
cd Backend
npm start
```

### 7. Start the Frontend

```bash
cd Frontend
npm run dev
```

### 8. Open in Browser

```
http://localhost:5173
```

---

## 🔐 Authentication

- Passwords are securely hashed using bcrypt.
- JWT is used for authentication.
- Protected routes prevent unauthorized access.
- Every user can only access and manage their own tasks.

---

## 🌟 Future Improvements

- Search tasks
- Filter tasks by status
- Add due dates
- Task priority (High, Medium, Low)
- Dark mode
- Email verification
- Forgot password functionality
- Responsive mobile design
- Deploy the application using Vercel and Render

---

## 👨‍💻 Author

**Harsh Awdhane**

GitHub: https://github.com/your-username

LinkedIn: https://www.linkedin.com/in/your-linkedin-profile

---

## 📄 License

This project is created for learning and educational purposes.