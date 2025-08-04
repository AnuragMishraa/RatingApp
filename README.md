# Store Rating Platform

This is a full-stack web application for rating stores, built as an assignment project.  
It features role-based access for System Administrators, Store Owners, and Normal Users, with a modern React.js frontend and an Express.js + PostgreSQL backend.

---

## **Project Requirements**

- **Backend:** Express.js (Node.js), PostgreSQL, Sequelize ORM
- **Frontend:** React.js (with Material-UI)
- **Database:** PostgreSQL (managed via pgAdmin)
- **Authentication:** JWT-based, role-based access control

---

## **Features**

### **System Administrator**
- Add new stores, normal users, and admin users.
- Dashboard with total users, stores, and ratings.
- View/filter/sort all users and stores.
- View user details (including store owner ratings).
- Logout.

### **Normal User**
- Register and log in.
- Update password.
- View/search stores, see/store/modify ratings.
- Logout.

### **Store Owner**
- Log in.
- Update password.
- Dashboard: see users who rated their store and average rating.
- Logout.

---

## **Project Structure**

```
store-rating-app/
│
├── README.md
├── backend/
│   └── README.md
└── frontend/
    └── README.md
```

---

## **Installation Guide**

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd store-rating-app
   ```

2. **Install backend and frontend dependencies:**
   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

3. **Set up PostgreSQL database:**
   - Use pgAdmin to create a database (e.g., `ratingapp`).
   - Create a user with privileges if needed.

4. **Configure environment variables:**
   - Copy `.env.example` to `.env` in the backend and fill in your DB credentials and JWT secret.

5. **Run the backend:**
   ```bash
   cd backend
   npm run dev
   ```

6. **Run the frontend:**
   ```bash
   cd frontend
   npm start
   ```

7. **Access the app:**  
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## **Testing Guide**

- **Role-based testing:**  
  - Register as a normal user via the signup page.
  - Use the admin dashboard to add users with `admin` or `owner` roles.
  - Log in as different users to test all role-based features.

- **Data validation:**  
  - All forms enforce validation as per requirements.
  - Tables support sorting and filtering.

- **No data states:**  
  - If no data exists, a "No Data Found" message and icon are shown, with an "Add" button for admins.

---

## **Notes**

- This project is for assignment submission and demonstrates best practices in full-stack development, code reusability, and user experience.
- For detailed backend and frontend instructions, see their respective README files.

---

## **Backend API Documentation**

### **Base URL**

```
http://localhost:5000/api
```

### **Authentication**

- **Login:** `POST /login`
  - Body: `{ "email": "user@example.com", "password": "yourpassword" }`
  - Returns a JWT token.

- **Signup:** `POST /signup`
  - Body: `{ "name": "John Doe", "email": "user@example.com", "password": "yourpassword", "address": "123 Main St" }`
  - Role is set to `user` by default.

### **Users**

- **Get all users (Admin only):** `GET /users`
- **Get user by ID (Admin only):** `GET /users/:id`
- **Update user (Admin or self):** `PUT /users/:id`
- **Delete user (Admin only):** `DELETE /users/:id`

### **Stores**

- **Get all stores:** `GET /stores`
- **Get store by ID:** `GET /stores/:id`
- **Add new store (Admin only):** `POST /stores`
- **Update store (Admin or owner):** `PUT /stores/:id`
- **Delete store (Admin only):** `DELETE /stores/:id`

### **Ratings**

- **Get ratings for a store:** `GET /stores/:storeId/ratings`
- **Add rating:** `POST /stores/:storeId/ratings`
  - Body: `{ "rating": 4 }`
- **Update rating (self):** `PUT /stores/:storeId/ratings`
  - Body: `{ "rating": 5 }`
- **Delete rating (self):** `DELETE /stores/:storeId/ratings`

### **Sample Responses**

- **Successful login:**
  ```json
  {
    "token": "your_jwt_token"
  }
  ```

- **User data:**
  ```json
  {
    "id": 1,
    "name": "John Doe",
    "email": "user@example.com",
    "role": "user",
    "address": "123 Main St"
  }
  ```

- **Store data:**
  ```json
  {
    "id": 1,
    "name": "Best Store",
    "address": "456 Elm St",
    "owner_id": 1
  }
  ```

- **Rating submission response:**
  ```json
  {
    "message": "Rating submitted"
  }
  ```

---

## **Frontend Guide**

### **Folder Structure**

```
frontend/
│
├── public/
│   └── index.html
│
├── src/
│   ├── api.js
│   ├── App.js
│   ├── index.js
│   └── components/
│       ├── Auth/
│       ├── Dashboard/
│       ├── Ratings/
│       └── Stores/
│
└── package.json
```

### **Main Files**

- **`api.js`:** Centralized API calls using Axios.
- **`App.js`:** Main application component, routing setup.
- **`index.js`:** Application entry point.

### **Components**

- **Auth:** Signup and login forms.
- **Dashboard:** Admin dashboard, user management.
- **Ratings:** Components for viewing and submitting ratings.
- **Stores:** Store listing and details.

### **Styling**

- Material-UI components for a modern look.
- Custom CSS in `src/styles` directory.

---

## **Deployment Guide**

1. **Build the frontend:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Serve the frontend build with the backend:**
   - In `backend/server.js`, add:
     ```javascript
     const path = require('path');
     app.use(express.static(path.join(__dirname, '../frontend/build')));
     app.get('*', (req, res) => {
       res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
     });
     ```

3. **Deploy the application:**
   - Deploy the backend (e.g., Heroku, DigitalOcean).
   - Configure environment variables and database.

---

## **Future Improvements**

- Implement email verification and password recovery.
- Add store categories and advanced search filters.
- Enable push notifications for new ratings and replies.
- Create mobile applications using React Native.

---

## **Acknowledgments**

- Inspired by real-world rating platforms.
- Built with passion for learning full-stack development.

---