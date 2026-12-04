// Bars and donut are both built from this list.
const buildSegments = ({ resolved, inProgress, open }) => [
    { label: "Resolved", value: resolved, bar: "bg-emerald-500", hex: "#10b981" },
    { label: "In progress", value: inProgress, bar: "bg-blue-500", hex: "#3b82f6" },
    { label: "Open", value: open, bar: "bg-amber-500", hex: "#f59e0b" },
];

const buildGradient = (segments, total) => {
    let start = 0;
    const stops = segments.map(({ hex, value }) => {
        const end = start + (value / total) * 100;
        const stop = `${hex} ${start}% ${end}%`;
        start = end;
        return stop;
    });
    return `conic-gradient(${stops.join(", ")})`;
};

const StatusDistribution = ({ counts }) => {
    const segments = buildSegments(counts);
    const total = counts.total;
    // Segments only cover known statuses, so size the donut from their sum.
    const known = segments.reduce((sum, segment) => sum + segment.value, 0);

    return (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
            <div>
                <h3 className="text-sm font-bold text-slate-900">Complaint distribution</h3>
                <p className="mt-1 text-[11px] text-slate-400">
                    Current database status breakdown
                </p>
            </div>

            <div className="mt-7 flex flex-col items-center gap-7 sm:flex-row">
                <div
                    className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full"
                    style={{ background: known ? buildGradient(segments, known) : "#e2e8f0" }}
                >
                    <div className="flex h-[112px] w-[112px] flex-col items-center justify-center rounded-full bg-white">
                        <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                            {total}
                        </span>
                        <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                            Total cases
                        </span>
                    </div>
                </div>

                <div className="w-full space-y-5">
                    {segments.map((segment) => (
                        <div key={segment.label}>
                            <div className="mb-2 flex items-center justify-between">
                                <span className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                                    <span className={`h-2.5 w-2.5 rounded-full ${segment.bar}`} />
                                    {segment.label}
                                </span>
                                <span className="text-xs font-bold text-slate-900">
                                    {segment.value}
                                </span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                                <div
                                    className={`h-full rounded-full ${segment.bar}`}
                                    style={{ width: `${total ? (segment.value / total) * 100 : 0}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StatusDistribution;