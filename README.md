---

# 📘 **Simple Blog Platform (MERN Stack)**

A beginner-friendly blogging platform built using the **MERN Stack** (MongoDB, Express, React, Node.js).
Users can create posts, view all posts, and read individual posts.
No authentication — simple, clean, and perfect for learning CRUD operations.

---

## 🚀 **Features**

* 📝 Create new blog posts
* 📄 View all posts
* 🔍 Read single post in detail
* 🔒 No authentication (beginner-friendly)
* 🔌 Fully functional REST API
* ⚛️ React frontend with React Router
* 🗄 MongoDB for database
* 🌐 Express + Node.js backend

---

## 🏗 **Tech Stack**

### **Frontend**

* React
* React Router DOM
* Axios
* Vite

### **Backend**

* Node.js
* Express
* MongoDB
* Mongoose
* CORS

---

## 📂 **Project Structure**

```
simple-blog/
│
├── backend/
│   ├── index.js
│   ├── models/
│   │   └── Post.js
│   ├── routes/
│       └── posts.js
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Create.jsx
    │   │   └── Post.jsx
    ├── index.css
```

---

# ⚙️ **Installation & Setup**

## 1️⃣ Clone the Repository

```
git clone https://github.com/yourusername/simple-blog.git
cd simple-blog
```

---

## 2️⃣ Setup Backend

```
cd backend
npm install
```

Create a **.env** file:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```
node index.js
```

---

## 3️⃣ Setup Frontend

```
cd ../frontend
npm install
npm run dev
```

Frontend will start at:

```
http://localhost:5173
```

Backend runs at:

```
http://localhost:5000
```

---

# 🛠 **API Endpoints**

### **GET /posts**

Fetch all posts.

### **GET /posts/:id**

Fetch a single post.

### **POST /posts**

Create a new post.
Body:

```json
{
  "title": "My first post",
  "content": "Hello world!"
}
```

---

# 🎯 **Future Improvements**

* Add user authentication
* Add markdown editor (react-markdown)
* Add image upload
* Improve UI using Tailwind CSS
* Add edit/delete functionality

---

# 🤝 **Contributing**

Contributions are welcome!
Feel free to open issues or submit PRs.

---

# 📄 **License**

This project is licensed under the **MIT License**.

---
