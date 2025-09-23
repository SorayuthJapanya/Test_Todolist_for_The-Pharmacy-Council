import { loginApi } from "@/libs/api/auth";
import type { LoginPayload } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";
import { KeyRound, Mail } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";

export const LoginForm = () => {
  // set State
  const [agree, setAgree] = useState(false);
  const [loginData, setLoginData] = useState<LoginPayload>({
    email: "",
    password: "",
  });

  // set variable
  const navigate = useNavigate();

  // set function call backend
  const { mutate: loginHadler, isPending } = useMutation({
    mutationFn: loginApi,
    onSuccess: (res) => {
      toast.success(res.message);
      navigate("/dashboard");
    },
    onError: () => {
      toast.error("Invalid Credentail!!");
    },
  });

  // HandleChanges
  const handleAgreeCheckedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAgree(e.target.checked);
  };

  const handleLoginInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  // HandleSubmit
  const hadleSubmitLoginForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      toast.error("All feilds are required");
    }

    if (agree === false) {
      toast.error("Please agree to all terms");
      return;
    }

    loginHadler(loginData);
  };

  return (
    <form onSubmit={hadleSubmitLoginForm} className="card-body">
      <div className="space-y-4 text-sm: md:text-base">
        {/* Email */}
        <div className="flex flex-col gap-2">
          <p>Email</p>
          <label className="input outline-none w-full flex items-center gap-2 hover:input-secondary duration-300">
            <Mail className="size-4" />
            <input
              type="Email"
              name="email"
              required
              value={loginData.email}
              onChange={handleLoginInputChange}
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
              required
              value={loginData.password}
              onChange={handleLoginInputChange}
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
            onChange={handleAgreeCheckedChange}
          />
          <p className="text-xs">I agree to all terms</p>
        </label>

        {/* Submit */}
        <button className="btn btn-outline btn-secondary w-full">
          {isPending ? "Loading..." : "Login"}
        </button>

        {/* Footer Form */}
        <p className="text-sm">
          Don’t have an account?{" "}
          <Link to={"/register"} className="text-secondary">
            Create one
          </Link>
        </p>
      </div>
    </form>
  );
};
