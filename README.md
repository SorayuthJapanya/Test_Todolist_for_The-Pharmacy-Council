<div align= "center">

<hr>
</div>

<div align="center">
<a href="https://github.com/SorayuthJapanya/Task-Manager_web-application" target="blank">
<img src="client\public\vite.svg" width="90" alt="Logo" />
</a>

<h2> Project Name : Task Management </h2>

![](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![](https://img.shields.io/badge/node.js-339933?style=for-the-badge&logo=Node.js&logoColor=white)
![](https://img.shields.io/badge/express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![](https://img.shields.io/badge/-MongoDB-13aa52?style=for-the-badge&logo=mongodb&logoColor=white)

<img src="image\banner.png" width="80%">

</div>

## 💡 Overview

A full-stack **Task Management application** built with the **MERN stack** (MongoDB, Express, React, Node.js) and TypeScript.  
The app allows users to register, log in, and manage tasks with statuses like `pending`, `in-progress`, and `completed`.

## ✨ Features

- 🔐 Authentication (JWT with Refresh Tokens)
- ✅ CRUD operations for tasks
- 📂 Image upload with Cloudinary
- 📊 Task progress indicator
- 🎨 Responsive UI with TailwindCSS & DaisyUI
- ⚡ Real-time data fetching with React Query
  Whether you're a solo developer or part of a large team, FixHub is the perfect tool for tracking and resolving issues with ease.🐞

## 👩‍💻 Tech Stack

**Frontend**

- React + TypeScript
- React Router
- React Query
- TailwindCSS + DaisyUI
- Axios

**Backend**

- Node.js + Express + TypeScript
- MongoDB + Mongoose
- JWT Authentication
- Multer (file uploads)
- Cloudinary SDK

**Deployment**

- Frontend → [Vercel](https://task-manager-web-application-one.vercel.app)
- Backend → [Render](https://task-management-server-7zxr.onrender.com)

## 📦 Getting Started

To get a local copy of this project up and running, follow these steps.

### 🚀 Prerequisites

- **Node.js** (v16.x or higher) and **npm** or **pnpm**.
- **Pnpm** If you prefer using npm for package management and running scripts.
- **MongoDB Altas** (or MongoDB Compass).

## 🛠️ Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/SorayuthJapanya/Task-Manager_web-application.git
    cd Task-Manager_web-application
    ```

2.  **Setup Backend (Node.js + Express):**

    Using Pnpm:

    ```bash
    cd server
    pnpm install
    ```

    Change a `.env.example` to `.env` file in the root directory:

    ```bash
    mv .env.example .env
    nano .env
    ```

    Set up environment variables: Edit a `.env` file following variables:

    ```env
    NODE_ENV=development
    PORT=3001
    APP_ORIGIN=http://localhost:5173

    # Database
    MONGO_URI=your_mongodb_connection_string

    # Json Web Token
    JWT_ACCESS_SECRET= # generate a jwt secret with randomBytes
    JWT_REFRESH_SECRET= # generate a jwt secret with randomBytes
    ACCESS_TOKEN_EXPITY= # exp access tpken
    REFRESH_TOKEN_EXPITY= # exp refresh token

    # Cloudinary api
    CLOUDINATY_CLOUD_NAKE=your_cloud_name
    CLOUDINATY_API_KEY=your_api_key
    CLOUDINATY_SECRET_KEY=your_secret_key
    ```

    Start the development server:

    ```bash
    pnpm run dev
    ```

    Backend will run on: `http://localhost:3001`

3.  **Setup Frontend (React + Vite):**

    Using Pnpm:

    ```bash
    cd client
    pnpm install
    ```

    Change a `.env.example` to `.env` file in the root directory:

    ```bash
    mv .env.example .env
    nano .env
    ```

    Set up environment variables: Edit a `.env` file following variables:

    ```env
    VITE_BASE_URL=http://localhost:3001
    ```

    Start the development client:

    ```bash
    nppm run dev
    ```

    Frontend will run on: `http://localhost:5173`

## 📖 Usage

### ✔ Running the Website

- **Development mode:** `npm run dev`, `pnpm run dev`, `yarn dev`, or `bun dev`.
- **Production mode:** `npm run build && npm start`, `pnpm run build && pnpm start`, `yarn build && yarn start`, or `bun run build && bun start`.

> Open [http://localhost:5173](http://localhost:5173) to view the app in your browser.

### 🔑 API Endpoints (Backend)

| Method | Endpoint             | Description               |
| ------ | -------------------- | ------------------------- |
| POST   | `/api/auth/register` | Register a new user       |
| POST   | `/api/auth/login`    | Login user                |
| POST   | `/api/auth/logout`   | Logout user               |
| GET    | `/api/auth/current`  | Get current user          |
| GET    | `/api/auth/refresh`  | Get refresh access token  |
| GET    | `/api/tasks`         | Get all tasks             |
| GET    | `/api/tasks:id`      | Get task                  |
| POST   | `/api/tasks`         | Create a new task         |
| PUT    | `/api/tasks/:id`     | Update task (status, etc) |
| DELETE | `/api/tasks/:id`     | Delete task               |

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss.

## 📜 License

Would you like me to also **add code snippets in README** showing how to make a sample API call (e.g., `fetch tasks` with Axios)? That way, anyone reading your README can quickly test the API.
