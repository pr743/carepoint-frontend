import { FileText } from "lucide-react";

import { NAV_ITEMS } from "../constants/navigation";

const SectionPlaceholder = ({ sectionId, onBack }) => {
    const item = NAV_ITEMS.find((nav) => nav.id === sectionId);
    const Icon = item?.icon || FileText;

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
            <div className="mx-auto flex max-w-lg flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                    <Icon size={28} />
                </div>

                <h2 className="mt-5 text-xl font-extrabold text-slate-900">
                    {item?.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item?.subtitle}
                </p>

                <p className="mt-5 rounded-lg bg-amber-50 px-4 py-2 text-xs font-medium text-amber-800">
                    This section will be implemented in the next development stage.
                </p>

                <button
                    type="button"
                    onClick={onBack}
                    className="mt-6 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                    Back to Overview
                </button>
            </div>
        </div>
    );
};

export default SectionPlaceholder;