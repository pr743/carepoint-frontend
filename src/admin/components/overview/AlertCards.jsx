/* eslint-disable no-unused-vars */
import { AlertTriangle, CircleCheck, Timer } from "lucide-react";


const TONES = {
    rose: {
        card: "border-rose-100 bg-rose-50/70",
        icon: "bg-rose-100 text-rose-600",
        title: "text-rose-900",
        text: "text-rose-700",
    },
    amber: {
        card: "border-amber-100 bg-amber-50/70",
        icon: "bg-amber-100 text-amber-600",
        title: "text-amber-900",
        text: "text-amber-700",
    },
    emerald: {
        card: "border-emerald-100 bg-emerald-50/70",
        icon: "bg-emerald-100 text-emerald-600",
        title: "text-emerald-900",
        text: "text-emerald-700",
    },
};

const AlertCards = ({ unassigned, customerCount }) => {
    const cards = [
        {
            tone: "rose",
            icon: AlertTriangle,
            title: "Unassigned complaints",
            text: `${unassigned} cases need staff assignment`,
        },
        {
            tone: "amber",
            icon: Timer,
            title: "Response time",
            text: "Not available from current API data",
        },
        {
            tone: "emerald",
            icon: CircleCheck,
            title: "Customers",
            text: `${customerCount} customer records`,
        },
    ];

    return (
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {cards.map(({ tone, icon: Icon, title, text }) => (
                <div
                    key={title}
                    className={`flex items-center gap-3 rounded-2xl border p-5 ${TONES[tone].card}`}
                >
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${TONES[tone].icon}`}>
                        <Icon size={19} />
                    </div>
                    <div>
                        <p className={`text-xs font-bold ${TONES[tone].title}`}>{title}</p>
                        <p className={`mt-1 text-[10px] ${TONES[tone].text}`}>{text}</p>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default AlertCards;