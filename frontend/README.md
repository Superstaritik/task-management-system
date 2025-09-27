# ✨ Task Manager (Frontend)

This is the user interface for the Task Management System, built with React and Vite. It consumes the REST API built with Node.js/Express.

---

## Key Technologies

* **Framework:** React
* **Build Tool:** Vite
* **Styling:** Tailwind CSS (for rapid, utility-first styling)
* **Routing:** React Router DOM
* **State/Data Fetching:** React Context API (for global auth state) & Axios

---

## 💻 Local Setup & Installation

1.  **Clone the repository (if not done already):**
    ```bash
    git clone [your-repo-url]
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a file named `.env.development` in the root of the `frontend` directory and define the base URL for your local backend API:
    ```env
    # frontend/.env.development
    VITE_BACKEND_URL=http://localhost:5000/api
    ```

4.  **Run the Application:**
    Ensure your **backend server is running** (on port 5000) before starting the frontend.
    ```bash
    npm run dev
    ```
    The application will be accessible at `http://localhost:3000/`.

---


