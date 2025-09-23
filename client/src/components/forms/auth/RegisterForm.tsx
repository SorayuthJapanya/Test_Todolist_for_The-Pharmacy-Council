import { registerApi } from "@/libs/api/auth";
import type { RegisterPayload } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";
import { KeyRound, Loader2, Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";

export const RegisterForm = () => {
  const [agree, setAgree] = useState(false);
  const [registerData, setRegisterData] = useState<RegisterPayload>({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const { mutate: registerHandler, isPending } = useMutation({
    mutationFn: registerApi,
    onSuccess: (res) => {
      toast.success(res.message);
      navigate("/dashboard", {
        replace: true,
      });
    },
    onError: (error) => {
      toast.error(error.message || "Register failed");
    },
  });

  const handleRegisterInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value,
    });
  };

  const inputCheckBoxAgreeHandler = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setAgree(e.target.checked);
  };

  const handleRegisterFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !registerData.username ||
      !registerData.email ||
      !registerData.password ||
      !registerData.confirmPassword
    ) {
      toast.error("All feilds are required");
    }

    if (agree === false) {
      toast.error("Please agree to all terms");
      return;
    }
    registerHandler(registerData);
  };

  return (
    <form onSubmit={handleRegisterFormSubmit} className="card-body">
      <div className="space-y-4 text-sm: md:text-base">
        {/* Username */}
        <div className="flex flex-col gap-2">
          <p>Username</p>
          <label className="input outline-none w-full flex items-center gap-2 hover:input-secondary duration-200">
            <User className="size-4" />
            <input
              type="text"
              name="username"
              value={registerData?.username}
              onChange={handleRegisterInputChange}
              required
              placeholder="Username"
              title="Only letters, numbers or dash"
            />
          </label>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <p>Email</p>
          <label className="input outline-none w-full flex items-center gap-2 hover:input-secondary duration-300">
            <Mail className="size-4" />
            <input
              type="Email"
              name="email"
              value={registerData?.email}
              onChange={handleRegisterInputChange}
              required
              placeholder="example@gmail.com"
              title="Only letters, numbers or dash"
            />
          </label>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <p>Password</p>
          <label className="input outline-none w-full flex items-center gap-2 hover:input-secondary duration-300">
            <KeyRound className="size-4" />
            <input
              type="password"
              name="password"
              value={registerData.password}
              onChange={handleRegisterInputChange}
              required
              placeholder="********"
              min={6}
              title="Only letters, numbers or dash"
            />
          </label>
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-2">
          <p>Confirm password</p>
          <label className="input w-full flex items-center gap-2 hover:input-secondary focus:input-secondary duration-300">
            <Lock className="size-4" />
            <input
              type="password"
              name="confirmPassword"
              value={registerData.confirmPassword}
              onChange={handleRegisterInputChange}
              required
              placeholder="********"
              min={6}
              title="Only letters, numbers or dash"
            />
          </label>
        </div>

        {/* Agree all term */}
        <label
          htmlFor="agree"
          className="flex items-center gap-2 cursor-pointer"
        >
          <input
            id="agree"
            type="checkbox"
            className="checkbox size-5"
            checked={agree}
            onChange={inputCheckBoxAgreeHandler}
          />
          <p className="text-xs">I agree to all terms</p>
        </label>

        {/* Submit */}
        <button className="btn btn-outline btn-secondary w-full">
          {isPending ? <Loader2 className="size-4 animate-spin" /> : "Register"}
        </button>

        {/* Footer Form */}
        <p className="text-sm">
          Already have an account?{" "}
          <Link to={"/login"} className="text-secondary">
            Sign In
          </Link>
        </p>
      </div>
    </form>
  );
};
