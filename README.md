# Winter Internship Tasks (9-Day Learning & Development Log)

A 9-day progressive full-stack web development internship repository by **Janani A S**, covering HTML/CSS/JavaScript fundamentals, React & Tailwind CSS, REST APIs with Node.js & Express, MongoDB & Mongoose, Cloudinary media uploads, and JWT-based authentication with role-based access control.

---

## Repository Structure

```text
.
├── day-1/   # HTML & CSS Resume Page
├── day-2/   # React Fundamentals, Routing, Forms & Tailwind CSS (my-app)
├── day-3/   # Full-Stack Student/User Management App (React + Express + MongoDB)
├── day-4/   # Express.js Routing, Middleware & Mongoose CRUD Practice
├── day-5/   # BookNest — Online Book Store Frontend (HTML, CSS, JS)
├── day-6/   # Express & MongoDB User CRUD REST API
├── day-7/   # Full-Stack User Management with Cloudinary Image Upload & Role Middleware
├── day-8/   # Full-Stack JWT Authentication & Role-Based Access Control System
└── day-9/   # JavaScript DOM Manipulation & Event Handling
```

---

## 9-Day Progress Summary

### Day 1 — HTML & CSS Resume (`day-1/`)
- **Focus:** Semantic HTML structure and basic CSS styling.
- **What was built:** A personal resume webpage (`index.html`, `style.css`, `main.js`) organized into sections:
  - Contact header, Education table (College, HSC, SSLC), Projects (`SkillGap AI`), Technical Skills, Certifications, Achievements, Workshops, and Declaration.

### Day 2 — React Fundamentals, Routing & Forms (`day-2/my-app/`)
- **Focus:** Modern React with Vite, component architecture, client-side routing, form validation, and API calls.
- **Tech Stack:** React 19, Vite, React Router DOM, Tailwind CSS, shadcn/ui (`Button`, `Card`), Lucide React, React Hook Form, Zod, Axios.
- **What was built:**
  - Practiced state, effects, props, and Context API (`Basic`, `Counter`, `Effect`, `Profile`, `TaskCard`, `TaskList`, `UserContext`).
  - Configured multi-page routing (`DashboardLayout`, `Home`, `Marks`, `Attendance`, `Login`, `Admin`, `ProtectedRoute`).
  - Implemented schema-based form validation with `react-hook-form` and `zod` (`FormComponent.jsx`).
  - Integrated API requests using `fetch` (`CallApi.jsx`) and an Axios client (`src/services/api.js`).

### Day 3 — Full-Stack User Management (`day-3/intern student project/`)
- **Focus:** Connecting a React frontend to an Express + MongoDB backend.
- **Tech Stack:** React, Vite, Node.js, Express, MongoDB, Mongoose, CORS, dotenv.
- **What was built:**
  - **Backend (`Task-user/`):** Express server (`server.js`), Mongoose `User` schema (`Models/UserModel.js`), custom request logger (`middleware/logger.js`), and REST endpoints (`Routes/UserRoutes.js`: `GET /api/users`, `POST /api/users/add`, `DELETE /api/users/:id`).
  - **Frontend (`Frontend/` & `Task-user/pulseworks-frontend/`):** React UI to create, list, and delete student records via `fetch`, plus a Vite starter app.

### Day 4 — Express.js Routing, Security Middleware & Mongoose (`day-4/`)
- **Focus:** Modular Express routers, HTTP middleware, and MongoDB CRUD operations.
- **Tech Stack:** Node.js, Express 5, Mongoose, CORS, Helmet, dotenv.
- **What was built:**
  - Configured an Express server (`server.js`) with `cors`, `helmet`, `express.json()`, and `dotenv`.
  - Created a modular router (`studentRouter.js`) for `/students` (`GET`, `POST`, `PUT /:id`, `DELETE /:id`).
  - Practiced Mongoose schema definition and CRUD methods (`create`, `find`, `findOne`, `findById`, `findByIdAndUpdate`, `findByIdAndDelete`) in `College.js` and `index.js` for `/college`.

### Day 5 — BookNest Online Book Store UI (`day-5/`)
- **Focus:** Responsive static web design and interactive vanilla JavaScript.
- **Tech Stack:** HTML5, CSS3, Vanilla JavaScript.
- **What was built:**
  - Designed the **BookNest** storefront (`index.html`, `style.css`, `main.js`) with a header navigation bar, live cart badge, hero section, book categories, popular book cards, and About/Footer sections.
  - Added interactive cart counting (`addToCart()`) and real-time search filtering across book cards.

### Day 6 — Express & MongoDB User CRUD API (`day-6/`)
- **Focus:** Clean RESTful API architecture with MongoDB persistence.
- **Tech Stack:** Node.js, Express, Mongoose, dotenv.
- **What was built:**
  - Implemented complete user CRUD operations under `/api/users` (`server.js`, `models/UserModel.js`, `routes/UserRoutes.js`):
    - `POST /api/users` — Create user
    - `GET /api/users` — List all users
    - `GET /api/users/:id` — Fetch user by ID
    - `PUT /api/users/:id` — Update user with schema validation
    - `DELETE /api/users/:id` — Delete user

### Day 7 — User Management with Image Upload & Role Middleware (`day-7/UserManagement/`)
- **Focus:** File uploads to Cloudinary, custom middleware, and full-stack CRUD integration.
- **Tech Stack:** React, Vite, Axios, Node.js, Express 5, Mongoose, Multer, Cloudinary, bcrypt, CORS, dotenv.
- **What was built:**
  - **Backend (`backend/`):**
    - Configured `multer` memory storage with image MIME/size validation (`middlewares/upload.js`) and streamed uploads to Cloudinary (`config/cloudinary.js`).
    - Added request logging (`middlewares/logger.js`) and admin role verification on delete (`middlewares/checkRole.js`).
    - Explored password hashing and verification in `bcrypt-demo.js`.
  - **Frontend (`frontend/`):**
    - Built a student management interface (`src/App.jsx`) supporting create, read, update, delete, and image upload with live preview and client-side validation.

### Day 8 — Authentication & Role-Based Access Control (`day-8/Authentication-System/`)
- **Focus:** Secure user authentication with bcrypt, JWT, HttpOnly cookies, and RBAC.
- **Tech Stack:** React, Vite, Axios, Node.js, Express 5, Mongoose, bcrypt, jsonwebtoken, cookie-parser, CORS, dotenv.
- **What was built:**
  - **Backend:**
    - Implemented registration, login, logout, and profile retrieval (`controllers/authController.js`, `routes/authRoutes.js`) using `bcrypt` password hashing and `jsonwebtoken` signed tokens stored in `HttpOnly` cookies.
    - Added JWT cookie verification (`middleware/authMiddleware.js`) and role-based route protection (`middleware/roleMiddleware.js`) for `/api/auth/admin` and `/api/auth/user`.
  - **Frontend (`frontend/`):**
    - Built a Login/Register interface (`src/App.jsx`) sending credentialed requests (`withCredentials: true`) to the authentication API.

### Day 9 — JavaScript DOM Manipulation (`day-9/`)
- **Focus:** DOM querying, dynamic content updates, and event listeners.
- **Tech Stack:** HTML5, CSS3, Vanilla JavaScript.
- **What was built:**
  - Practiced `document.querySelector`, `getElementById`, `textContent`, `innerHTML`, `classList.add`, and `addEventListener` (`index.html`, `style.css`, `main.js`), creating a multi-element counter updated on button click.

---

## Getting Started

1. **Static HTML/CSS/JS days (`day-1`, `day-5`, `day-9`):**
   Open `index.html` directly in a browser or use a live server extension.

2. **Node.js / Express & React days (`day-2`, `day-3`, `day-4`, `day-6`, `day-7`, `day-8`):**
   Navigate into the respective frontend/backend directory, install dependencies, configure `.env` where required (such as `PORT`, `MONGODB_URI` / `MONGO_URI` / `MONGODB_URL`, `JWT_SECRET`, and Cloudinary credentials), and start the dev server:
   ```bash
   npm install
   npm run dev
   ```
