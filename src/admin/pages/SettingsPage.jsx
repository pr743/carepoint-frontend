
import { useEffect, useState } from "react";
import api from "../../services/api";

const STORAGE_KEY = "complaintcare_admin_preferences";

const DEFAULT_PREFERENCES = {
    emailNotifications: true,
    complaintAlerts: true,
    assignmentAlerts: true,
    statusAlerts: true,
    compactView: false,
};

export default function SettingsPage() {
    const [admin, setAdmin] = useState(null);
    const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);
    const [loading, setLoading] = useState(true);
    const [profileError, setProfileError] = useState("");
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const loadSettings = async () => {
            try {
                const stored = localStorage.getItem(STORAGE_KEY);

                if (stored) {
                    setPreferences({
                        ...DEFAULT_PREFERENCES,
                        ...JSON.parse(stored),
                    });
                }
            } catch (error) {
                console.error("Preference loading error:", error);
            }

            try {
                const response = await api.get("auth/me/");
                setAdmin(response.data);
            } catch (error) {
                console.error("Admin profile loading error:", error);
                setProfileError("Unable to load admin profile information.");
            } finally {
                setLoading(false);
            }
        };

        loadSettings();
    }, []);

    const updatePreference = (key, value) => {
        setPreferences((previous) => ({
            ...previous,
            [key]: value,
        }));

        setSaved(false);
    };

    const savePreferences = () => {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(preferences)
            );

            setSaved(true);
        } catch (error) {
            console.error("Preference saving error:", error);
            alert("Unable to save preferences in this browser.");
        }
    };

    const resetPreferences = () => {
        setPreferences(DEFAULT_PREFERENCES);
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(DEFAULT_PREFERENCES)
        );
        setSaved(true);
    };

    const preferenceItems = [
        {
            key: "emailNotifications",
            title: "Email Notifications",
            description: "Preference for receiving email updates.",
        },
        {
            key: "complaintAlerts",
            title: "New Complaint Alerts",
            description: "Show preference for new complaint notifications.",
        },
        {
            key: "assignmentAlerts",
            title: "Assignment Alerts",
            description: "Show preference for complaint assignment updates.",
        },
        {
            key: "statusAlerts",
            title: "Status Update Alerts",
            description: "Show preference for complaint status changes.",
        },
        {
            key: "compactView",
            title: "Compact Display",
            description: "Save your preference for a more compact workspace view.",
        },
    ];

    if (loading) {
        return (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                Loading admin settings...
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    Admin Settings
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Configure your ComplaintCare workspace.
                </p>
            </div>


            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-800">
                    Workspace Information
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Your application workspace details.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <p className="text-xs font-medium uppercase text-slate-400">
                            Workspace Name
                        </p>
                        <p className="mt-2 font-semibold text-slate-800">
                            ComplaintCare
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase text-slate-400">
                            Application
                        </p>
                        <p className="mt-2 font-semibold text-slate-800">
                            Customer Complaint Tracking System
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase text-slate-400">
                            Account Role
                        </p>
                        <p className="mt-2 font-semibold text-slate-800">
                            Administrator
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase text-slate-400">
                            Workspace Status
                        </p>
                        <span className="mt-2 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                            Active
                        </span>
                    </div>
                </div>
            </section>


            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-800">
                    Administrator Profile
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Information from your authenticated account.
                </p>

                {profileError && (
                    <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                        {profileError}
                    </p>
                )}

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <p className="text-xs font-medium uppercase text-slate-400">
                            Username
                        </p>
                        <p className="mt-2 font-medium text-slate-800">
                            {admin?.username || "Unavailable"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase text-slate-400">
                            Email Address
                        </p>
                        <p className="mt-2 font-medium text-slate-800">
                            {admin?.email || "Unavailable"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase text-slate-400">
                            Account Role
                        </p>
                        <p className="mt-2 font-medium text-slate-800">
                            {admin?.role || "ADMIN"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase text-slate-400">
                            Account ID
                        </p>
                        <p className="mt-2 break-all font-medium text-slate-800">
                            {admin?.id || "Unavailable"}
                        </p>
                    </div>
                </div>
            </section>


            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-800">
                    Workspace Preferences
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Manage locally saved display and notification preferences.
                </p>

                <div className="mt-5 divide-y divide-slate-100">
                    {preferenceItems.map((item) => (
                        <div
                            key={item.key}
                            className="flex items-center justify-between gap-4 py-4"
                        >
                            <div>
                                <p className="font-medium text-slate-800">
                                    {item.title}
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    {item.description}
                                </p>
                            </div>

                            <button
                                type="button"
                                role="switch"
                                aria-checked={preferences[item.key]}
                                onClick={() =>
                                    updatePreference(
                                        item.key,
                                        !preferences[item.key]
                                    )
                                }
                                className={`relative h-6 w-11 shrink-0 rounded-full transition ${preferences[item.key]
                                    ? "bg-blue-600"
                                    : "bg-slate-300"
                                    }`}
                            >
                                <span
                                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${preferences[item.key]
                                        ? "left-6"
                                        : "left-1"
                                        }`}
                                />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                    <button
                        onClick={savePreferences}
                        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                        Save Preferences
                    </button>

                    <button
                        onClick={resetPreferences}
                        className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                    >
                        Reset Defaults
                    </button>

                    {saved && (
                        <span className="text-sm font-medium text-emerald-600">
                            Preferences saved successfully.
                        </span>
                    )}
                </div>
            </section>


            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-800">
                    Security & Account
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Your account is protected by the existing Django authentication system.
                </p>

                <p className="mt-3 text-sm text-slate-500">
                    Password changes and account security management are not
                    configured on this page.
                </p>
            </section>
        </div>
    );
}
