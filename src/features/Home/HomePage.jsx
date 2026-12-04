
import { Link } from "react-router-dom";
import {
    Headset,
    ClipboardList,
    ChartNoAxesCombined,
    ShieldCheck,
    ArrowRight,
    CheckCircle2,
    Clock3,
    Users,
    Menu,
    X,
} from "lucide-react";
import { useState } from "react";

const HomePage = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const features = [
        {
            icon: ClipboardList,
            title: "Complaint Submission",
            description:
                "Submit service complaints easily with all the necessary details.",
        },
        {
            icon: Clock3,
            title: "Real-Time Tracking",
            description:
                "Monitor complaint progress and stay informed about status updates.",
        },
        {
            icon: Users,
            title: "Team Management",
            description:
                "Support teams can manage assigned complaints efficiently.",
        },
        {
            icon: ChartNoAxesCombined,
            title: "Performance Insights",
            description:
                "Administrators can monitor complaint activity and resolution progress.",
        },
    ];

    const steps = [
        {
            number: "01",
            title: "Submit",
            description: "Customers submit complaints through their account.",
        },
        {
            number: "02",
            title: "Assign",
            description: "Administrators assign complaints to support staff.",
        },
        {
            number: "03",
            title: "Resolve",
            description: "Support staff investigate and resolve complaints.",
        },
        {
            number: "04",
            title: "Track",
            description: "Customers follow updates until the complaint is closed.",
        },
    ];

    return (
        <main className="min-h-screen bg-white text-slate-800">


            <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
                <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

                    <Link to="/" className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1d4380] text-white shadow-md">
                            <Headset size={23} />
                        </div>

                        <div>
                            <h1 className="text-lg font-bold tracking-tight text-[#17243b]">
                                ComplaintCare
                            </h1>
                            <p className="text-[9px] font-semibold uppercase tracking-[2px] text-slate-400">
                                Customer operations
                            </p>
                        </div>
                    </Link>

                    <div className="hidden items-center gap-8 md:flex">
                        <a href="#home" className="text-sm font-semibold text-[#1d4380]">Home</a>
                        <a href="#about" className="text-sm font-medium text-slate-600 hover:text-blue-700">About</a>
                        <a href="#features" className="text-sm font-medium text-slate-600 hover:text-blue-700">Features</a>
                        <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-blue-700">How It Works</a>
                    </div>

                    <div className="hidden items-center gap-3 md:flex">
                        <Link
                            to="/login"
                            className="rounded-xl px-5 py-2.5 text-sm font-semibold text-[#1d4380] hover:bg-blue-50"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="rounded-xl bg-[#1d4380] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#163568]"
                        >
                            Sign Up
                        </Link>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-lg p-2 text-slate-700 md:hidden"
                        aria-label="Toggle navigation"
                    >
                        {menuOpen ? <X size={23} /> : <Menu size={23} />}
                    </button>
                </nav>

                {menuOpen && (
                    <div className="border-t border-slate-100 bg-white px-5 py-5 md:hidden">
                        <div className="flex flex-col gap-4">
                            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
                            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
                            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How It Works</a>
                            <Link to="/login" className="font-semibold text-blue-700">Login</Link>
                            <Link to="/register" className="font-semibold text-blue-700">Sign Up</Link>
                        </div>
                    </div>
                )}
            </header>


            <section id="home" className="relative overflow-hidden bg-[#111e35]">
                <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -right-16 top-10 h-[350px] w-[350px] rounded-full border border-white/10" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">

                    <div>
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold text-blue-200">
                            <ShieldCheck size={15} />
                            Unified support workspace
                        </div>

                        <h2 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Every Complaint.
                            <span className="mt-2 block text-blue-400">
                                One Clear Solution.
                            </span>
                        </h2>

                        <p className="mt-7 max-w-xl text-base leading-8 text-slate-300">
                            A centralized complaint management platform that
                            connects customers, administrators, and support
                            teams to deliver organized and reliable service
                            resolutions.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                to="/register"
                                className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-blue-600"
                            >
                                Get Started
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/login"
                                className="rounded-xl border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                            >
                                Sign In
                            </Link>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-6 text-xs text-slate-400">
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={15} className="text-emerald-400" />
                                Easy complaint submission
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={15} className="text-emerald-400" />
                                Transparent status tracking
                            </span>
                        </div>
                    </div>


                    <div className="relative">
                        <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur sm:p-8">

                            <div className="flex items-center justify-between border-b border-white/10 pb-5">
                                <div>
                                    <p className="text-sm font-bold text-white">
                                        Complaint Overview
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Management workspace
                                    </p>
                                </div>

                                <div className="rounded-xl bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">
                                    System Active
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <div className="rounded-2xl bg-white/10 p-5">
                                    <ClipboardList className="text-blue-300" size={23} />
                                    <p className="mt-5 text-2xl font-bold text-white">Track</p>
                                    <p className="mt-1 text-xs text-slate-400">Complaints</p>
                                </div>

                                <div className="rounded-2xl bg-white/10 p-5">
                                    <Users className="text-emerald-300" size={23} />
                                    <p className="mt-5 text-2xl font-bold text-white">Manage</p>
                                    <p className="mt-1 text-xs text-slate-400">Support teams</p>
                                </div>

                                <div className="rounded-2xl bg-white/10 p-5">
                                    <Clock3 className="text-amber-300" size={23} />
                                    <p className="mt-5 text-2xl font-bold text-white">Monitor</p>
                                    <p className="mt-1 text-xs text-slate-400">Status updates</p>
                                </div>

                                <div className="rounded-2xl bg-white/10 p-5">
                                    <ShieldCheck className="text-purple-300" size={23} />
                                    <p className="mt-5 text-2xl font-bold text-white">Secure</p>
                                    <p className="mt-1 text-xs text-slate-400">Role-based access</p>
                                </div>
                            </div>

                            <div className="mt-5 rounded-2xl bg-[#1d3150] p-5">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                                        <ActivityIcon />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            Structured complaint workflow
                                        </p>
                                        <p className="mt-1 text-xs text-slate-400">
                                            Submit · Assign · Resolve · Review
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>


            <section id="about" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-xs font-bold uppercase tracking-[2px] text-blue-700">
                        About the platform
                    </p>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#17243b] sm:text-4xl">
                        Simplifying Complaint Management
                    </h2>

                    <p className="mt-6 text-sm leading-8 text-slate-500 sm:text-base">
                        ComplaintCare provides a structured environment for
                        recording, assigning, monitoring, and resolving
                        customer complaints. It improves coordination between
                        customers and support teams while maintaining a clear
                        record of complaint activities.
                    </p>
                </div>
            </section>


            <section id="features" className="bg-[#f5f7fb] py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <div className="text-center">
                        <p className="text-xs font-bold uppercase tracking-[2px] text-blue-700">
                            Platform features
                        </p>

                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#17243b] sm:text-4xl">
                            Everything in One Workspace
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">
                            Tools designed to make complaint handling clear,
                            organized, and efficient.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mt-6 text-base font-bold text-[#17243b]">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-500">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>


            <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
                <div className="text-center">
                    <p className="text-xs font-bold uppercase tracking-[2px] text-blue-700">
                        Simple process
                    </p>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#17243b] sm:text-4xl">
                        How It Works
                    </h2>
                </div>

                <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step) => (
                        <div key={step.number} className="relative text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1d4380] text-lg font-bold text-white shadow-lg">
                                {step.number}
                            </div>

                            <h3 className="mt-6 text-lg font-bold text-[#17243b]">
                                {step.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>


            <section className="bg-[#111e35] px-5 py-20 text-center">
                <div className="mx-auto max-w-3xl">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Ready to Get Started?
                    </h2>

                    <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
                        Create your customer account and manage your service
                        complaints through one organized platform.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Link
                            to="/register"
                            className="rounded-xl bg-blue-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-600"
                        >
                            Create Account
                        </Link>

                        <Link
                            to="/login"
                            className="rounded-xl border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                        >
                            Login
                        </Link>
                    </div>
                </div>
            </section>


            <footer className="bg-[#0c1729] px-5 py-8 text-center">
                <div className="flex items-center justify-center gap-2">
                    <Headset size={19} className="text-blue-400" />
                    <span className="text-sm font-bold text-white">
                        ComplaintCare
                    </span>
                </div>

                <p className="mt-3 text-xs text-slate-400">
                    Customer Complaint Tracking System
                </p>

                <p className="mt-2 text-[10px] text-slate-500">
                    © {new Date().getFullYear()} ComplaintCare. All rights reserved.
                </p>
            </footer>
        </main>
    );
};

const ActivityIcon = () => (
    <ChartNoAxesCombined size={20} />
);

export default HomePage;
