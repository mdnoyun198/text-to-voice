"use client";

import React, { useState } from "react";
import Link from "next/link";

function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen sm:min-h-0 flex items-stretch sm:items-center justify-center sm:py-24 px-0 sm:px-6 bg-(--background)">
      <div className="w-full sm:max-w-md bg-(--background) sm:rounded-2xl sm:shadow-lg border-0 sm:border sm:border-gray-100 p-6 sm:p-8 flex flex-col justify-center">
        <h1 className="text-2xl font-semibold mb-1">Create your account</h1>
        <p className="text-sm text-(--theme-gray) mb-6">
          Start generating AI voices in seconds
        </p>

        <form className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-(--theme-gray) mb-2"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your full name"
              className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-(--theme-gray) mb-2"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-md border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-(--theme-gray) mb-2"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                placeholder="Password"
                className="w-full rounded-md border border-gray-200 px-3 py-2 pr-12 outline-none focus:ring-2 focus:ring-indigo-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-xs text-(--theme-gray) cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            style={{ backgroundColor: "var(--theme-color)" }}
            className="w-full inline-flex justify-center items-center px-4 py-2 rounded-md text-(--background) font-medium cursor-pointer"
          >
            Sign up
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-(--theme-gray)">
          Already have an account?{" "}
          <Link
            href="/login"
            style={{ color: "var(--theme-color)" }}
            className="font-medium"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SignupForm;