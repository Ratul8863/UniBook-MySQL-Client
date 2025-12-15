import React from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import { useLocation, useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { signin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const onSubmit = (data) => {
    signin(data.email, data.password)
      .then((res) => {
        alert("Login Successful!");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        console.error("Login error:", error);
        if (error.code === "auth/invalid-credential") {
          alert("Invalid email or password!");
        } else {
          alert(error.message);
        }
      });
  };

  return (
    <div className="p-2 ">
      <form onSubmit={handleSubmit(onSubmit)} className="  max-w-2xl mx-auto">
        
        <h2 className="text-3xl font-semibold mb-6 text-center">Login</h2>

        <div className="grid gap-4">

          {/* EMAIL */}
          <div className="form-control">
            <label className="label text-gray-700">Email</label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              className="text-black border border-black p-2 rounded w-full"
              placeholder="email@example.com"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="form-control">
            <label className="label text-gray-700">Password</label>
            <input
              type="password"
              {...register("password", { required: "Password required", minLength: 6 })}
              className="text-black border border-black p-2 rounded w-full"
              placeholder="******"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          <div className="flex justify-end">
            <a className="text-sm underline cursor-pointer">Forgot password?</a>
          </div>

          <button type="submit" className="btn btn-primary w-full py-3 text-lg">
            Login
          </button>
        </div>

        <p className="text-gray-700 mt-4 text-center">
          Don’t have an account?
          <Link to="/register" className="underline ml-1">
            Create one
          </Link>
        </p>
      </form>
    </div>
  );
}
