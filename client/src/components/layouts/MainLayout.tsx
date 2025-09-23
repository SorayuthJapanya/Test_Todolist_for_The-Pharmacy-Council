import useAuthUser from "@/hooks/useAuthUser";
import { Navigate, Outlet } from "react-router";
import { NavBar } from "../NavBar";
import { Footer } from "../Footer";
import { Loader2 } from "lucide-react";

export const MainLayout = () => {
  const { data: authUser, isLoading } = useAuthUser();
  return (
    <div className="flex flex-col">
      <NavBar />
      {isLoading ? (
        <div className="w-full h-[90vh] flex items-center justify-center">
          <Loader2 className="size-5 animate-spin" />
        </div>
      ) : authUser ? (
        <div className="w-full min-h-screen px-4 md:px-24 py-10 lg:py-20 max-w-7xl mx-auto">
          <Outlet />
        </div>
      ) : (
        <Navigate
          to="/login"
          replace
          state={{ redirectUrl: window.location.pathname }}
        />
      )}
      <Footer />
    </div>
  );
};
