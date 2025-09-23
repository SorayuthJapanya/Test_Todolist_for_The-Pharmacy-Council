import { Route, Routes } from "react-router";
import { AuthLayout } from "./components/layouts/AuthLayout";
import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";
import { Toaster } from "react-hot-toast";
import { MainLayout } from "./components/layouts/MainLayout";
import { Dashboard } from "./pages/dashboard/Dashboard";
import { HomePage } from "./pages/HomePage";
import { MyTask } from "./pages/task/MyTask";

export const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-base via-base200 to-neutral/20">
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Main Layout */}
        <Route path="/" element={<MainLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="tasks" element={<MyTask />} />
        </Route>
        // AuthLayout
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        {/* React Toast */}
      </Routes>
      <Toaster />
    </div>
  );
};
