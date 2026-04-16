"use client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";

function page() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const router = useRouter();
  const onSubmit = async (e) => {
    if (errors) {
      console.log(errors);
    }
    try {
      const response = await axios.post("http://localhost:3000/api/login", e);
      console.log(response);
      if (response.data.success) {
        toast.success(response.data.message);
        router.push("/home");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Login failed");
    }
  };
  useEffect(() => {
    toast.success("Welcome to CoderWing");
  }, []);
  return (
    <div className="bg-[url('https://img.freepik.com/free-photo/workplace-office-with-laptop-coffee-dark-room-night_169016-47422.jpg')] bg-cover bg-no-repeat bg-center ">
      <div className="h-screen text-white w-full flex justify-center items-center">
        <main className="max-w-2xl  w-full backdrop-blur-3xl p-4 border border-gray-400 rounded-xl shadow-stone-500 shadow-2xl">
          <div className="bg-stone-500/40 mb-8">
            <h1 className="text-6xl gap-2 p-2 flex justify-center   bg-linear-to-b from-white to-zinc-300 bg-clip-text text-transparent text-center font-bold">
              <img
                src="https://coderwing.com/static/media/CoderWingLogo%20Black%20.5b36f4cc51f709fda00ce31ee8fb22e2.svg"
                alt=""
              />{" "}
              - Login
            </h1>
          </div>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-2 w-full "
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="username" className="font-bold">
                Username
              </label>
              <input
                className="border-2 focus:outline-blue-500 focus:rounded-2xl border-gray-400 hover:scale-101 hover:border-green-500 duration-300  rounded-md p-2 "
                {...register("username", {
                  required: "Username is required",
                  minLength: {
                    value: 4,
                    message: "Username must be at least 4 characters long",
                  },
                })}
                type="text"
                placeholder="name -> admin"
              />
              {errors.username && (
                <p className="text-red-500">{errors.username.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="password">Password</label>
              <input
                className="border-2 focus:outline-blue-500 focus:rounded-2xl border-gray-400 hover:scale-101 duration-300 hover:border-green-500  rounded-md p-2 "
                {...register("password")}
                type="password"
                placeholder="pass -> admin"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 4,
                    message: "Password must be at least 4 characters long",
                  },
                })}
              />
              {errors.password && (
                <p className="text-red-500">{errors.password.message}</p>
              )}
            </div>
            <Link
              href="/forgot-password"
              className="text-blue-600 hover:underline hover:scale-101 hover:text-blue-500 duration-300 text-end"
            >
              Forgot password ?
            </Link>

            <button
              type="submit"
              className="bg-linear-to-r from-green-700 w-full to-teal-800 rounded-2xl hover:scale-101 duration-300 p-2 mx-auto"
            >
              Login
            </button>
            <Link
              className="text-blue-600 hover:underline text-center hover:scale-101 hover:text-blue-500 duration-300"
              href="/signup"
            >
              Don't have an account ?
            </Link>
          </form>
        </main>
      </div>
    </div>
  );
}

export default page;
