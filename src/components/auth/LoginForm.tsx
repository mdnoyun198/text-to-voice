"use client";

import React, { useState } from "react";
import Link from "next/link";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex items-center justify-center py-24 px-6">
      <div className="w-full max-w-md bg-background rounded-2xl  border border-(--theme-border) p-8">
        <h1 className="text-2xl font-semibold mb-1">Welcome back</h1>
        <p className="text-sm text-(--theme-gray) mb-6">
          Sign in to your account
        </p>

        <form className="space-y-4">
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
                autoComplete="current-password"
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
            className="w-full inline-flex justify-center items-center px-4 py-2 rounded-md text-background font-medium cursor-pointer"
          >
            Sign in
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-(--theme-gray)">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            style={{ color: "var(--theme-color)" }}
            className="font-medium"
          >
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;