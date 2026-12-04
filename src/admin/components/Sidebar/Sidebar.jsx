
import { useEffect } from "react";

import { DEFAULT_ADMIN } from "../../constants/admin";
import SidebarContent from "./SidebarContent";

const Sidebar = ({
    user: userProp,
    activeSection,
    badges = {},
    mobileOpen = false,
    onNavigate,
    onLogout,
    onCloseMobile,
}) => {
    const user = userProp ?? DEFAULT_ADMIN;

    useEffect(() => {
        if (!mobileOpen) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onCloseMobile?.();
            }
        };

        const previousOverflow = document.body.style.overflow;

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [mobileOpen, onCloseMobile]);

    const handleNavigate = (id) => {
        onNavigate(id);
        onCloseMobile?.();
    };

    return (
        <>
            {mobileOpen && (
                <button
                    type="button"
                    aria-label="Close navigation overlay"
                    onClick={onCloseMobile}
                    className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm md:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 h-screen w-[264px] transform overflow-hidden transition-transform duration-300 ${mobileOpen
                    ? "translate-x-0"
                    : "-translate-x-full"
                    } md:translate-x-0`}
            >
                <SidebarContent
                    user={user}
                    activeSection={activeSection}
                    badges={badges}
                    onNavigate={handleNavigate}
                    onLogout={onLogout}
                    onClose={onCloseMobile}
                />
            </aside>
        </>
    );
};

export default Sidebar;
