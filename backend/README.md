# Backend – Store Rating Platform

This is the backend API for the Store Rating Platform assignment, built with Express.js, Sequelize, and PostgreSQL.

---

## **Features**

- JWT authentication and role-based access control.
- RESTful API for users, stores, and ratings.
- Admin endpoints for adding users and stores.
- Secure password hashing and validation.
- All list endpoints support filtering and sorting.

---

## **Setup & Installation**

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   - Copy `.env.example` to `.env` and fill in:
     ```
     DB_NAME=ratingapp
     DB_USER=your_db_user
     DB_PASS=your_db_password
     DB_HOST=localhost
     JWT_SECRET=your_jwt_secret
     ```

3. **Set up the database:**
   - Create the database in pgAdmin or psql.
   - The app will auto-create tables on first run.

4. **Run the backend server:**
   ```bash
   npm run dev
   ```
   - The server runs on `http://localhost:5000`.

---

## **API Endpoints**

- **Auth:** `/api/auth/signup`, `/api/auth/login`
- **Users:** `/api/users/add`, `/api/users/list`, `/api/users/update-password`
- **Stores:** `/api/stores/add`, `/api/stores/list`, `/api/stores/admin-list`
- **Ratings:** `/api/ratings/submit`, `/api/ratings/user/:storeId`, `/api/ratings/store/:storeId/list`
- **Dashboards:** `/api/admin/dashboard`, `/api/owner/dashboard`

All endpoints require JWT authentication except signup/login.

---

## **Testing**

- Use Postman or the frontend to test endpoints.
- To test admin/owner roles, create users with the desired role via the admin endpoint or directly in the database.
- All endpoints return clear error messages for validation and constraint errors.

---

## **Best Practices**

- All models and associations are defined for data integrity.
- Sorting and filtering are supported via query parameters.
- Centralized error handling and validation.
- Sensitive data (passwords, JWT secret) is never exposed.

---

## **Notes**

- For schema changes, use Sequelize migrations or `sequelize.sync({ force: true })` in development.
- For any issues, check backend logs for detailed error messages.

---