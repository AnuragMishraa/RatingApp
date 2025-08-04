# Frontend – Store Rating Platform

This is the React.js frontend for the Store Rating Platform assignment, using Material-UI for a modern, responsive UI.

---

## **Features**

- Role-based dashboards for admin, owner, and user.
- Elegant, interactive UI with centralized theming.
- All tables support sorting and filtering.
- Reusable components for dialogs, tables, and forms.
- Responsive design and clear feedback for all actions.

---

## **Setup & Installation**

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the frontend:**
   ```bash
   npm start
   ```
   - The app runs on [http://localhost:3000](http://localhost:3000).

3. **API Configuration:**
   - The frontend expects the backend API at `http://localhost:5000/api`.
   - If your backend runs elsewhere, update the `baseURL` in `src/api/api.js`.

---

## **Testing Guide**

- **Role-based testing:**  
  - Register as a normal user via the signup page.
  - Use the admin dashboard to add users with `admin` or `owner` roles.
  - Log in as different users to test all role-based features.

- **Table sorting/filtering:**  
  - Click on table headers to sort by name, email, etc.
  - Use filter fields above tables to search.

- **No data states:**  
  - If no data exists, a "No Data Found" message and icon are shown, with an "Add" button for admins.

- **Form validation:**  
  - All forms enforce validation as per requirements (name, email, password, etc.).

---

## **Customization**

- **Theme:**  
  - Colors and styles are defined in `src/theme.js` and applied globally.
- **Reusable components:**  
  - All dialogs and tables are in `src/components/Common` and `src/components/Dialog`.

---

## **Notes**

- This frontend is designed for assignment submission and demonstrates best practices in React development, code reusability, and user experience.
- For backend/API details, see the backend README.

---