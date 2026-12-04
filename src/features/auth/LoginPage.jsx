
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    Eye,
    EyeOff,
    LockKeyhole,
    UserRound,
    ShieldCheck,
    Headset,
    ArrowRight,
    CheckCircle2,
    Activity,
    ChartNoAxesCombined,
    ClipboardList,
    Clock3,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";

const LoginPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await login(username, password);
            const role = response.user.role;

            if (role === "ADMIN") {
                navigate(
                    location.state?.from?.pathname || "/admin/dashboard",
                    { replace: true }
                );
            } else if (role === "SUPPORT") {
                navigate(
                    location.state?.from?.pathname || "/support/dashboard",
                    { replace: true }
                );
            } else if (role === "CUSTOMER") {
                navigate("/customer/dashboard", { replace: true });

            } else if (role === "OWNER") {
                navigate("/owner/dashboard", { replace: true });

            } else {
                setError("Your account does not have an authorized role.");
            }
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to log in. Please check your credentials."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#f5f7fb] lg:grid lg:grid-cols-[46%_54%]">


            <section className="relative hidden min-h-screen overflow-hidden bg-[#111e35] px-10 py-9 text-white lg:flex lg:flex-col xl:px-14 2xl:px-20">


                <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full border border-white/[0.07]" />
                <div className="pointer-events-none absolute -right-24 top-36 h-[340px] w-[340px] rounded-full border border-white/[0.07]" />
                <div className="pointer-events-none absolute -bottom-40 -left-32 h-[480px] w-[480px] rounded-full bg-blue-500/10 blur-3xl" />
                <div className="pointer-events-none absolute right-0 top-0 h-full w-1 bg-gradient-to-b from-blue-400/0 via-blue-400/40 to-blue-400/0" />


                <div className="relative z-10 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500 text-white shadow-lg shadow-blue-950/30">
                        <Headset size={23} strokeWidth={2.2} />
                    </div>

                    <div>
                        <h1 className="text-lg font-bold tracking-tight">
                            ComplaintCare
                        </h1>
                        <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[2.5px] text-slate-400">
                            Customer operations
                        </p>
                    </div>
                </div>


                <div className="relative z-10 my-auto max-w-xl py-16">

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-3.5 py-2">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>

                        <span className="text-[10px] font-semibold uppercase tracking-[1.5px] text-blue-200">
                            Unified support workspace
                        </span>
                    </div>

                    <h2 className="max-w-lg text-4xl font-bold leading-[1.2] tracking-tight xl:text-5xl 2xl:text-[56px]">
                        Every complaint.
                        <span className="mt-1 block text-blue-400">
                            One clear solution.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-md text-sm leading-7 text-slate-300 xl:text-base">
                        A centralized workspace for managing customer
                        complaints, coordinating support teams, and
                        delivering consistent service resolutions.
                    </p>


                    <div className="mt-11 grid max-w-lg grid-cols-2 gap-3">

                        <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                            <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-400/15 text-blue-300">
                                <ClipboardList size={19} />
                            </div>
                            <p className="text-sm font-semibold text-white">
                                Complaint tracking
                            </p>
                            <p className="mt-1.5 text-[11px] leading-5 text-slate-400">
                                Organized case management
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                            <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                                <ChartNoAxesCombined size={19} />
                            </div>
                            <p className="text-sm font-semibold text-white">
                                Performance insights
                            </p>
                            <p className="mt-1.5 text-[11px] leading-5 text-slate-400">
                                Monitor resolution progress
                            </p>
                        </div>
                    </div>


                    <div className="mt-7 flex max-w-lg items-center gap-3 rounded-2xl border border-white/10 bg-[#1a2a45] px-4 py-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                            <Activity size={20} />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs font-semibold text-white">
                                Structured complaint workflow
                            </p>
                            <p className="mt-1 text-[10px] text-slate-400">
                                Receive · Assign · Resolve · Review
                            </p>
                        </div>

                        <ArrowRight
                            size={17}
                            className="ml-auto shrink-0 text-slate-500"
                        />
                    </div>
                </div>


                <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6">
                    <div>
                        <p className="text-[11px] font-semibold text-slate-300">
                            Customer Complaint Tracking System
                        </p>
                        <p className="mt-1 text-[10px] text-slate-500">
                            Internal management portal
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] text-slate-400">
                        <ShieldCheck size={15} className="text-emerald-400" />
                        Secure access
                    </div>
                </div>
            </section>


            <section className="flex min-h-screen min-w-0 flex-col bg-[#f5f7fb]">


                <header className="flex items-center gap-3 border-b border-slate-200/80 bg-white px-6 py-5 lg:hidden">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#172b4d] text-blue-300">
                        <Headset size={22} />
                    </div>

                    <div>
                        <h1 className="text-base font-bold text-slate-900">
                            ComplaintCare
                        </h1>
                        <p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-slate-400">
                            Customer operations
                        </p>
                    </div>
                </header>


                <div className="flex flex-1 items-center justify-center px-5 py-12 sm:px-10 lg:px-12 xl:px-20">

                    <div className="w-full max-w-[430px]">


                        <div className="mb-9">
                            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-700 shadow-sm">
                                <LockKeyhole size={25} />
                            </div>

                            <p className="text-[10px] font-bold uppercase tracking-[2px] text-blue-700">
                                Account authentication
                            </p>

                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#17243b] sm:text-[34px]">
                                Welcome back
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-500">
                                Enter your login details to continue to
                                your management workspace.
                            </p>
                        </div>


                        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_-20px_rgba(15,23,42,0.18)] sm:p-8">

                            <div className="mb-7 flex items-center justify-between">
                                <div>
                                    <h3 className="text-sm font-bold text-slate-800">
                                        Sign in to your account
                                    </h3>
                                    <p className="mt-1 text-[11px] text-slate-400">
                                        Authorized personnel only
                                    </p>
                                </div>

                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
                                    <UserRound size={18} />
                                </div>
                            </div>


                            {error && (
                                <div
                                    role="alert"
                                    className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700"
                                >
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5">


                                <div>
                                    <label
                                        htmlFor="username"
                                        className="mb-2 block text-xs font-semibold text-slate-700"
                                    >
                                        Username
                                    </label>

                                    <div className="relative">
                                        <UserRound
                                            size={17}
                                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            id="username"
                                            type="text"
                                            value={username}
                                            onChange={(event) =>
                                                setUsername(event.target.value)
                                            }
                                            placeholder="Enter your username"
                                            autoComplete="username"
                                            required
                                            disabled={loading}
                                            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:opacity-60"
                                        />
                                    </div>
                                </div>


                                <div>
                                    <label
                                        htmlFor="password"
                                        className="mb-2 block text-xs font-semibold text-slate-700"
                                    >
                                        Password
                                    </label>

                                    <div className="relative">
                                        <LockKeyhole
                                            size={17}
                                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(event) =>
                                                setPassword(event.target.value)
                                            }
                                            placeholder="Enter your password"
                                            autoComplete="current-password"
                                            required
                                            disabled={loading}
                                            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:opacity-60"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword((previous) => !previous)
                                            }
                                            disabled={loading}
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                                        >
                                            {showPassword ? (
                                                <EyeOff size={17} />
                                            ) : (
                                                <Eye size={17} />
                                            )}
                                        </button>
                                    </div>
                                </div>


                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1d4380] px-5 text-sm font-bold text-white shadow-md shadow-blue-900/10 transition hover:bg-[#163568] focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? (
                                        <>
                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                            Signing in...
                                        </>
                                    ) : (
                                        <>
                                            Sign in
                                            <ArrowRight size={17} />
                                        </>
                                    )}
                                </button>
                            </form>


                            <div className="mt-6 flex items-start gap-2.5 border-t border-slate-100 pt-5">
                                <ShieldCheck
                                    size={17}
                                    className="mt-0.5 shrink-0 text-emerald-600"
                                />
                                <p className="text-[10px] leading-5 text-slate-500">
                                    Your account is protected. Access is
                                    limited to authorized administrators
                                    and support staff.
                                </p>
                            </div>



                            <div className="mt-5 text-center">
                                <p className="text-xs text-slate-500">
                                    Don't have an account?{" "}
                                    <Link
                                        to="/register"
                                        className="font-bold text-blue-700 hover:underline"
                                    >
                                        Create Account
                                    </Link>
                                </p>
                            </div>
                        </div>


                        <div className="mt-7 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
                            <p className="text-[10px] text-slate-400">
                                © Customer Complaint Tracking System
                            </p>

                            <div className="flex items-center gap-2 text-[10px] font-medium text-slate-400">
                                <Clock3 size={13} />
                                Internal staff portal
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default LoginPage;
