# 🚀 Task Manager API (Backend)

This is the Node.js/Express API that powers the Task Management System. It handles all user authentication, task management logic, database interaction, and ensures data security through JWT.

---

## Key Technologies

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (via Mongoose ODM)
* **Authentication:** JSON Web Tokens (JWT)
* **Validation:** Express-Validator
* **Deployment Target:** Render (or similar service)

---

## 💻 Local Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone [your-repo-url]
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a file named `.env` in the root of the `backend` directory and add the following variables:
    ```env
    # Database Configuration
    MONGODB_URI=mongodb://localhost:27017/taskmanager # Or your MongoDB Atlas connection string
    
    # JWT Secret Key
    JWT_SECRET=YOUR_SUPER_STRONG_RANDOM_SECRET_KEY
    
    # Server Port
    PORT=5000
    ```

4.  **Run the Server:**
    The server uses `nodemon` for automatic restarts during development.
    ```bash
    npm run dev 
    ```
    The API will be running at `http://localhost:5000`.

---

## 🌐 API Endpoints

| Category | Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Creates a new user account. | Public |
| **Auth** | `POST` | `/api/auth/login` | Authenticates user and returns JWT. | Public |
| **Auth** | `GET` | `/api/auth/me` | Gets current logged-in user details. | Private |
| **Tasks**| `GET` | `/api/tasks` | Retrieves user's tasks (supports pagination/filters). | Private |
| **Tasks**| `POST` | `/api/tasks` | Creates a new task. | Private |
| **Users**| `GET` | `/api/users` | Gets all users. | Admin Only |

---

## ⚙️ Deployment

The API is configured for production deployment using environment variables (`MONGODB_URI`, etc.).

* **CORS:** The CORS origin must be updated in `server.js` to allow requests from the deployed frontend URL (e.g., `https://[your-frontend].netlify.app`).
* **Hosting:** Deployed via **Render** (or another cloud provider).