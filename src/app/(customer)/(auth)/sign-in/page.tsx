"use client";

import { ActionResult } from "@/types";
import React, { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { signIn } from "../lib/actions";
import Link from "next/link";

import Image from "next/image";

const initialFormState: ActionResult = {
  error: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <>
      {pending && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-5 shadow-lg">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#0D5CD7] border-t-transparent" />
            <p className="text-sm font-medium text-slate-700">Signing in...</p>
          </div>
        </div>
      )}

      <button
        disabled={pending}
        type="submit"
        className="p-[12px_24px] bg-[#0D5CD7] rounded-full text-center font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? "Loading..." : "Sign In to My Account"}
      </button>
    </>
  );
}

export default function SignInPage() {
  const [state, formAction] = useFormState(signIn, initialFormState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      id="signin"
      className="bg-[#EFF3FA] min-h-screen pt-[30px] pb-[50px] flex flex-col"
    >
      <div className="container max-w-[1130px] mx-auto flex flex-1 items-center justify-center py-5">
        <form
          action={formAction}
          className="w-[500px] bg-white p-[50px_30px] flex flex-col gap-5 rounded-3xl border border-[#E5E5E5]"
        >
          <div className="flex justify-center">
            <img src="./assets/logos/logo-black.svg" alt="logo" />
          </div>
          <h1 className="font-bold text-2xl leading-[34px]">Sign In</h1>

          {state.error !== "" && (
            <div className="border border-red-300 text-red-500 p-3 rounded">
              <h4 className="font-semibold">Error</h4>
              <p className="text-sm">{state.error}</p>
            </div>
          )}

          <div className="flex items-center gap-[10px] rounded-full border border-[#E5E5E5] p-[12px_20px] focus-within:ring-2 focus-within:ring-[#FFC736] transition-all duration-300">
            <div className="flex shrink-0">
              <img src="./assets/icons/sms.svg" alt="icon" />
            </div>
            <input
              type="email"
              id="email"
              name="email"
              className="appearance-none outline-none w-full placeholder:text-[#616369] placeholder:font-normal font-semibold text-black"
              placeholder="Write your email address"
            />
          </div>
          <div className="flex flex-col gap-[10px]">
            <div className="flex items-center gap-[10px] rounded-full border border-[#E5E5E5] p-[12px_20px] focus-within:ring-2 focus-within:ring-[#FFC736] transition-all duration-300">
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className="flex shrink-0"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <img src="./assets/icons/lock.svg" alt="icon" />
              </button>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                className="appearance-none outline-none w-full placeholder:text-[#616369] placeholder:font-normal font-semibold text-black"
                placeholder="Write your password"
              />
            </div>
            {/* <a href="" className="text-sm text-[#616369] underline w-fit mr-0 ml-auto">Forgot Password</a> */}
          </div>
          <div className="flex flex-col gap-3">
            <SubmitButton />
            <Link
              href="/sign-up"
              className="p-[12px_24px] bg-white rounded-full text-center font-semibold border border-[#E5E5E5]"
            >
              Sign Up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
