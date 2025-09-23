import { getCurrentUser } from "@/libs/api/auth";
import { useQuery } from "@tanstack/react-query";

export const AUTHUSER = "authUser";

const useAuthUser = (opt = {}) => {
  return useQuery({
    queryKey: [AUTHUSER],
    queryFn: getCurrentUser,
    staleTime: Infinity,
    ...opt,
  });
};

export default useAuthUser;
