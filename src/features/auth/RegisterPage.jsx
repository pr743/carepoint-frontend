
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Headset,
    UserRound,
    Mail,
    Phone,
    MapPin,
    LockKeyhole,
    ArrowRight,
    ShieldCheck,
    CheckCircle2,
} from "lucide-react";
import authService from "../../services/authService";

const RegisterPage = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        address: "",
        password: "",
        confirm_password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (formData.password !== formData.confirm_password) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            await authService.register(formData);

            setSuccess("Registration successful! You can now log in.");

            setFormData({
                name: "",
                username: "",
                email: "",
                phone: "",
                address: "",
                password: "",
                confirm_password: "",
            });

            setTimeout(() => {
                navigate("/login", {
                    state: {
                        registrationSuccess: true,
                    },
                });
            }, 1500);

        } catch (err) {
            const data = err.response?.data;

            if (data && typeof data === "object") {
                const messages = Object.entries(data).map(
                    ([field, value]) => {
                        const message = Array.isArray(value)
                            ? value.join(" ")
                            : String(value);

                        return `${field.replaceAll("_", " ")}: ${message}`;
                    }
                );

                setError(messages.join(" "));
            } else {
                setError("Registration failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:opacity-60";

    return (
        <main className="min-h-screen bg-[#f5f7fb] lg:grid lg:grid-cols-[42%_58%]">

            <section className="relative hidden min-h-screen overflow-hidden bg-[#111e35] px-10 py-9 text-white lg:flex lg:flex-col xl:px-14 2xl:px-20">

                <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full border border-white/[0.07]" />
                <div className="pointer-events-none absolute -bottom-40 -left-32 h-[480px] w-[480px] rounded-full bg-blue-500/10 blur-3xl" />

                <Link to="/" className="relative z-10 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500 text-white">
                        <Headset size={23} />
                    </div>

                    <div>
                        <h1 className="text-lg font-bold">ComplaintCare</h1>
                        <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[2.5px] text-slate-400">
                            Customer operations
                        </p>
                    </div>
                </Link>

                <div className="relative z-10 my-auto max-w-xl py-16">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-3.5 py-2">
                        <CheckCircle2 size={15} className="text-emerald-400" />
                        <span className="text-[10px] font-semibold uppercase tracking-[1.5px] text-blue-200">
                            Join ComplaintCare
                        </span>
                    </div>

                    <h2 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
                        Your concerns.
                        <span className="mt-2 block text-blue-400">
                            Our priority.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">
                        Create your customer account to submit service
                        complaints, monitor progress, and receive
                        transparent updates throughout the resolution process.
                    </p>

                    <div className="mt-10 space-y-5">
                        {[
                            "Submit complaints online",
                            "Track complaint status",
                            "View complaint activity history",
                            "Stay informed about resolutions",
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-3">
                                <CheckCircle2 size={18} className="text-emerald-400" />
                                <span className="text-sm text-slate-300">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 border-t border-white/10 pt-6">
                    <p className="text-[11px] font-semibold text-slate-300">
                        Customer Complaint Tracking System
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                        Secure customer registration
                    </p>
                </div>
            </section>


            <section className="flex min-h-screen min-w-0 flex-col">

                <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-6 py-4 lg:hidden">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#172b4d] text-blue-300">
                        <Headset size={22} />
                    </div>
                    <div>
                        <h1 className="text-base font-bold text-slate-900">
                            ComplaintCare
                        </h1>
                        <p className="text-[9px] uppercase tracking-widest text-slate-400">
                            Customer operations
                        </p>
                    </div>
                </header>

                <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
                    <div className="w-full max-w-[520px]">

                        <div className="mb-7">
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-700 shadow-sm">
                                <UserRound size={25} />
                            </div>

                            <p className="text-[10px] font-bold uppercase tracking-[2px] text-blue-700">
                                Customer registration
                            </p>

                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#17243b]">
                                Create your account
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-500">
                                Enter your details to register as a customer.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(15,23,42,0.18)] sm:p-8">

                            {error && (
                                <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs leading-5 text-emerald-700">
                                    {success}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-700">
                                        Full Name
                                    </label>
                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        className={inputClass}
                                        required
                                        maxLength={150}
                                        disabled={loading}
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-700">
                                        Username
                                    </label>
                                    <div className="relative">
                                        <UserRound size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            name="username"
                                            value={formData.username}
                                            onChange={handleChange}
                                            placeholder="Choose a username"
                                            className={`${inputClass} pl-10`}
                                            required
                                            maxLength={150}
                                            disabled={loading}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-700">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            className={`${inputClass} pl-10`}
                                            required
                                            disabled={loading}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-700">
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <Phone size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Enter your phone number"
                                            className={`${inputClass} pl-10`}
                                            required
                                            maxLength={20}
                                            disabled={loading}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-700">
                                        Address <span className="font-normal text-slate-400">(Optional)</span>
                                    </label>
                                    <div className="relative">
                                        <MapPin size={17} className="absolute left-3.5 top-4 text-slate-400" />
                                        <textarea
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            placeholder="Enter your address"
                                            rows={2}
                                            className={`${inputClass} h-auto min-h-20 resize-y py-3 pl-10`}
                                            disabled={loading}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-700">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <LockKeyhole size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Minimum 8 characters"
                                            className={`${inputClass} pl-10`}
                                            required
                                            minLength={8}
                                            disabled={loading}
                                            autoComplete="new-password"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-semibold text-slate-700">
                                        Confirm Password
                                    </label>
                                    <div className="relative">
                                        <LockKeyhole size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="password"
                                            name="confirm_password"
                                            value={formData.confirm_password}
                                            onChange={handleChange}
                                            placeholder="Re-enter your password"
                                            className={`${inputClass} pl-10`}
                                            required
                                            disabled={loading}
                                            autoComplete="new-password"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1d4380] px-5 text-sm font-bold text-white shadow-md transition hover:bg-[#163568] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? "Creating Account..." : "Create Account"}
                                    {!loading && <ArrowRight size={17} />}
                                </button>
                            </form>

                            <div className="mt-6 border-t border-slate-100 pt-5 text-center">
                                <p className="text-xs text-slate-500">
                                    Already have an account?{" "}
                                    <Link to="/login" className="font-bold text-blue-700 hover:underline">
                                        Sign In
                                    </Link>
                                </p>
                            </div>

                            <div className="mt-5 flex items-start gap-2 border-t border-slate-100 pt-4">
                                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                                <p className="text-[10px] leading-5 text-slate-500">
                                    Registration creates a customer account.
                                    Administrative and support access is restricted.
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 text-center">
                            <Link to="/" className="text-xs font-medium text-slate-500 hover:text-blue-700">
                                ← Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default RegisterPage;
