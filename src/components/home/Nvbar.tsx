"use client";

import Link from "next/link";
import { ArrowRight } from 'lucide-react'

const Navbar = () => {
    return (
        <header className="w-full border-b border-gray-200/70 bg-white/90 backdrop-blur-md sticky top-0 z-5">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <nav className="flex items-center justify-between h-16">

                    {/* Brand Logo Text & Nav Links */}
                    <div className="flex items-center gap-6">
                        <Link
                            href="/"
                            className="inline-flex items-center text-xl font-bold"
                        >
                            PromptToVoice
                        </Link>

                        <div className="flex items-center space-x-6 ml-4">
                            <Link
                                href="#features"
                                className=" text-(--theme-gray) cursor-pointer">
                                Features
                            </Link>

                            <Link
                                href="#pricing"
                                className="text-(--theme-gray) cursor-pointer">
                                Pricing
                            </Link>

                        </div>
                    </div>


                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center gap-3 sm:gap-4 ">
                        <Link
                            href='/signup'
                            type="button"
                            className="text-(--theme-gray)  duration-200 px-4 py-2 rounded-2xl"
                        >
                            Sign in
                        </Link>

                        <Link
                            href='/login'
                            type="button"
                            className="py-3 px-4 rounded-xl bg-(--theme-color) text-white flex flex-row gap-1 justify-center items-center cursor-pointer">

                            <span className="relative">Get Started</span>
                            <ArrowRight />
                        </Link>
                    </div>


                </nav>

                {/* Mobile Quick Anchor Links */}
                <div className="flex md:hidden items-center gap-5 p-2 border-t border-gray-100 text-sm">
                    <Link
                        href='/signup'
                        type="button"
                        className="text-(--theme-gray)  duration-200 px-4 py-2 rounded-2xl"
                    >
                        Sign in
                    </Link>

                    <Link
                        href='/login'
                        type="button"
                        className="py-3 px-4 rounded-xl bg-(--theme-color) text-white flex flex-row gap-1 justify-center items-center cursor-pointer">

                        <span className="relative">Get Started</span>
                        <ArrowRight />
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;