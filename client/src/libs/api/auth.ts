import { axiosInstance } from "@/config/axiosInstace";
import type { LoginPayload, RegisterPayload } from "@/types/auth";
import { AxiosError } from "axios";
import toast from "react-hot-toast";

export const registerApi = async (data: RegisterPayload) => {
  const res = await axiosInstance.post("/api/auth/register", data);
  return res.data;
};

export const loginApi = async (data: LoginPayload) => {
  const res = await axiosInstance.post("/api/auth/login", data);
  return res.data;
};

export const getCurrentUser = async () => {
  try {
    const res = await axiosInstance.get("/api/auth/current");
    return res.data;
  } catch (error) {
    if (error instanceof AxiosError && error.response) {
      const { status, data } = error.response;

      if (status === 403 && data?.message === "jwt must be provided") {
        await axiosInstance.get("/api/auth/refresh");
        const res = await axiosInstance.get("/api/auth/current");
        return res.data;
      }

      toast.error(data?.message || "Unknown error");
    } else {
      toast.error("Unknown error");
    }
  }
};

export const logoutApi = async () => {
  const res = await axiosInstance.post("/api/auth/logout");
  return res.data;
};
