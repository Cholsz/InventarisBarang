
import { useState } from "react";
import { Package, Eye, EyeOff } from "lucide-react";

export default function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (
            email === "admin@stockmate.test" &&
            password === "password123"
        ) {
            onLogin();
        } else {
            setError("Email atau password tidak sesuai.");
        }
    };

    return (
        <div className="min-h-screen bg-[#101410] flex items-center justify-center px-4">
            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-14 h-14 bg-[#C8F169] rounded-2xl flex items-center justify-center mb-4">
                        <Package size={30} className="text-[#172015]" />
                    </div>

                    <h1 className="text-3xl font-bold text-white">
                        Stock<span className="text-[#C8F169]">Mate</span>
                    </h1>

                    <p className="text-gray-400 mt-2 text-sm">
                        Inventory Management System
                    </p>
                </div>

                {/* Login Card */}
                <div className="bg-[#1A211B] border border-[#2B342C] rounded-2xl p-8">
                    <h2 className="text-xl font-semibold text-white">
                        Welcome back
                    </h2>

                    <p className="text-gray-400 text-sm mt-2 mb-6">
                        Masuk untuk mengelola inventaris Anda.
                    </p>

                    <form onSubmit={handleLogin} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Email
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setError("");
                                }}
                                placeholder="admin@stockmate.test"
                                className="w-full bg-[#101410] border border-[#343D35] rounded-xl px-4 py-3 text-white outline-none focus:border-[#C8F169] transition"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        setError("");
                                    }}
                                    placeholder="Masukkan password"
                                    className="w-full bg-[#101410] border border-[#343D35] rounded-xl px-4 py-3 pr-12 text-white outline-none focus:border-[#C8F169] transition"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                                >
                                    {showPassword ? (
                                        <EyeOff size={20} />
                                    ) : (
                                        <Eye size={20} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <p className="text-red-400 text-sm">
                                {error}
                            </p>
                        )}

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full bg-[#C8F169] text-[#172015] font-semibold rounded-xl py-3 hover:bg-[#d5f58a] transition"
                        >
                            Sign In
                        </button>
                    </form>

                    {/* Demo Account */}
                    <div className="mt-6 p-4 rounded-xl bg-[#101410] border border-[#2B342C]">
                        <p className="text-xs text-gray-400 mb-2">
                            Demo account
                        </p>

                        <p className="text-sm text-gray-300">
                            Email: admin@stockmate.test
                        </p>

                        <p className="text-sm text-gray-300">
                            Password: password123
                        </p>
                    </div>
                </div>

                <p className="text-center text-xs text-gray-500 mt-6">
                    © 2026 StockMate. Inventory made simple.
                </p>
            </div>
        </div>
    );
}
