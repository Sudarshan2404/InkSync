"use client";
import React, { useRef, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { motion } from "motion/react";
import Eye from "./components/eye";
import Hide from "./components/Hide";
import axios, { isAxiosError } from "axios";

interface LoginFormProps {
  onLoginSuccess: () => void;
}

export function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const [passVisible, setVisible] = useState(false);
  const setPassVisibility = () => {
    setVisible((prev) => !prev);
  };

  const passwordRef = useRef<HTMLInputElement | null>(null);
  const usernameRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!usernameRef.current?.value && !passwordRef.current?.value) {
      toast.error("Username & Password cannot be empty", {
        position: "top-right",
        toastId: "upToast",
      });
      return;
    }
    if (!usernameRef.current?.value) {
      toast.error("Username cannot be empty", {
        position: "top-right",
      });
      return;
    }
    if (!passwordRef.current?.value) {
      toast.error("password cannot be empty", {
        position: "top-right",
      });
      return;
    }
    if (passwordRef?.current?.value.length < 6) {
      toast.error("Invalid Password", {
        position: "top-right",
      });
      return;
    }
    if (usernameRef?.current?.value.length < 6) {
      toast.error("Invalid Username", {
        position: "top-right",
      });
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/signin",
        {
          username: usernameRef?.current?.value,
          password: passwordRef?.current?.value,
        },
        {
          withCredentials: true,
        },
      );
      console.log(res);
      if (res.status == 200) {
        toast.success("user signed in successfully");
        onLoginSuccess();
      }
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error?.response?.data.message);
      } else {
        console.log(error);
      }
    }

    setLoading(false);
  };

  const placeholde = () => {
    console.log(usernameRef?.current?.value, " ", passwordRef?.current?.value);
  };
  return (
    <div>
      {loading && (
        <div className="ui:absolute ui:w-full ui:bg-black ui:h-screen ui:opacity-25"></div>
      )}
      <div className="ui:w-screen ui:flex">
        <div className="right ui:hidden ui:md:flex ui:w-[50%] ui:bg-amber-300 ui:min-h-screen"></div>
        <div className="ui:w-screen left ui:flex ui:md:w-[50%] ui:min-h-screen">
          <div className="ui:w-full ui:h-full ui:flex ui:items-center ui:justify-center">
            <div className="ui:w-[90%] ui:bg-[] ui:rounded-xl ui:md:w-[90%] ui:lg:w-[80%] ui:md:h-[70%] ui:lg:h-[90%] ui:flex ui:justify-center ui:items-center ui:flex-col ui:border-2 ui:border-black">
              <h1 className="LazyArie ui:text-4xl ui:font-semibold">
                Welcome To
              </h1>
              <h1 className="LazyArie ui:text-3xl ui:font-semibold ui:mr-auto ui:ml-auto ui:mb-9">
                InkSync
              </h1>
              <input
                type="text"
                onChange={placeholde}
                ref={usernameRef}
                className="ui:w-[90%] ui:h-fit ui:p-3 ui:mt-6 ui:rounded-[20%] ui:border-2 ui:border-black ui:outline-none"
                name="username"
                id="uname"
                placeholder="john@doe"
              />
              <div className="ui:relative ui:w-full ui:flex ui:items-center ui:justify-center">
                <input
                  type={passVisible ? "text" : "password"}
                  onChange={placeholde}
                  ref={passwordRef}
                  className="ui:relative ui:w-[90%] ui:h-fit ui:p-3 ui:mt-6 ui:rounded-[20%] ui:border-2 ui:border-black ui:outline-none"
                  name="password"
                  id="pwd"
                  placeholder="Enter Your Password"
                />
                <button
                  onClick={setPassVisibility}
                  className="ui:absolute ui:items-center ui:bottom-3 ui:right-10 ui:cursor-pointer ui:z-10"
                >
                  {passVisible ? <Hide /> : <Eye />}
                </button>
              </div>

              <button className="ui:w-full ui:flex ui:justify-end ui:mr-12 ui:mt-2 ui:cursor-pointer">
                Forgot Password?
              </button>
              <div className="ui:flex ui:w-[90%] ui:h-fit ui:p-3 ui:mt-6 ui:rounded-[20%] ui:border-2 ui:border-black ui:cursor-pointer">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleLogin();
                  }}
                  className="ui:w-full  ui:h-full ui:cursor-pointer"
                >
                  SignIn
                </button>
                {loading && (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="ui:rounded-full ui:w-8 ui:h-8  ui:border-t-2 ui:border-b-2 ui:border-black"
                  ></motion.div>
                )}
              </div>
              <div className="ui:flex ui:justify-between ui:mt-5">
                <p>New Here?</p>
                <button className="ui:ml-1 ui:cursor-pointer">
                  Create an Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer className="ui:w-[50px]" />
    </div>
  );
}
