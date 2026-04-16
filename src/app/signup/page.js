"use client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";

function SignUpPage() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const router = useRouter();

  // Watch password to compare with confirm password
  const password = watch("password", "");

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/signup",
        data,
      );

      if (response.data.success) {
        toast.success(response.data.message || "Account created successfully!");
        router.push("/login"); // Redirect to login after successful signup
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  useEffect(() => {
    toast.success("Join CoderWing today!");
  }, []);

  return (
    <div className=" text-white bg-[url('https://images.unsplash.com/photo-1510519138101-570d1dca3d66?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGFyayUyMGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D')] bg-cover bg-bottom">
      <div className="h-screen w-full flex justify-center items-center">
        <main className="max-w-2xl w-full backdrop-blur-3xl p-6 border border-gray-600 rounded-lg shadow-2xl">
          <h1 className="text-6xl p-2 flex justify-center gap-2 bg-linear-to-b from-white to-zinc-300 bg-clip-text text-transparent text-center font-bold">
            <img src="https://coderwing.com/static/media/CoderWingLogo%20Black%20.5b36f4cc51f709fda00ce31ee8fb22e2.svg" alt="" /> - Sign Up
          </h1>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex  flex-col gap-3 w-full mt-4"
          >
            {/* Username Field */}
            <div className="text-white flex flex-col gap-1">
              <label htmlFor="username" className="font-bold">
                Username
              </label>
              <input
                className="border-2 focus:outline-blue-500 focus:rounded-2xl border-gray-400 hover:scale-101 hover:border-green-500 duration-300 rounded-md p-2"
                {...register("username", {
                  required: "Username is required",
                  minLength: {
                    value: 4,
                    message: "Username must be at least 4 characters",
                  },
                })}
                type="text"
                placeholder="Choose a username"
              />
              {errors.username && (
                <p className="text-red-500 text-sm">
                  {errors.username.message}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="font-bold">
                Email
              </label>
              <input
                className="border-2 focus:outline-blue-500 focus:rounded-2xl border-gray-400 hover:scale-101 hover:border-green-500 duration-300 rounded-md p-2"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: "Invalid email address",
                  },
                })}
                type="email"
                placeholder="yourname@example.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-1">
              <label htmlFor="password">Password</label>
              <input
                className="border-2 focus:outline-blue-500 focus:rounded-2xl border-gray-400 hover:scale-101 duration-300 hover:border-green-500 rounded-md p-2"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                type="password"
                placeholder="Create a password"
              />
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="flex flex-col gap-1">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                className="border-2 focus:outline-blue-500 focus:rounded-2xl border-gray-400 hover:scale-101 duration-300 hover:border-green-500 rounded-md p-2"
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
                type="password"
                placeholder="Confirm your password"
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="bg-linear-to-r from-green-700 w-full to-teal-800 rounded-2xl hover:scale-101 duration-300 p-2 mx-auto mt-4 text-white font-bold"
            >
              Create Account
            </button>

            <Link
              className="text-blue-600 hover:underline text-center hover:scale-101 hover:text-blue-500 duration-300 mt-2"
              href="/"
            >
              Already have an account? Login
            </Link>
          </form>
        </main>
      </div>
    </div>
  );
}

export default SignUpPage;
