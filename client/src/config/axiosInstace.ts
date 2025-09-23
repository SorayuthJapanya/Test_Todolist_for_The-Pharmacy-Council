import axios from "axios";

interface ApiClientConfig {
  baseURL: string;
  withCredentials: boolean
}

const options: ApiClientConfig = {
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true,
};

export const axiosInstance = axios.create(options);
