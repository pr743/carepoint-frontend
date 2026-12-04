const MIN_BAR_PERCENT = 5;

const WeeklyChart = ({ bars }) => {
    const maximum = Math.max(...bars.map((bar) => bar.value), 1);

    return (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
            <div>
                <h3 className="text-sm font-bold text-slate-900">Complaint activity</h3>
                <p className="mt-1 text-[11px] text-slate-400">
                    Complaints created this week
                </p>
            </div>

            <div className="mt-7 flex h-48 items-end justify-between gap-3 border-b border-slate-100 px-1">
                {bars.map((bar) => (
                    <div
                        key={bar.day}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                        <span className="text-[9px] font-semibold text-slate-400">
                            {bar.value}
                        </span>
                        <div className="flex w-full max-w-[38px] flex-1 items-end">
                            <div
                                className="w-full rounded-t-lg bg-cyan-500 transition-all"
                                style={{
                                    height: bar.value
                                        ? `${Math.max((bar.value / maximum) * 100, MIN_BAR_PERCENT)}%`
                                        : "0%",
                                }}
                            />
                        </div>
                        <span className="text-[10px] font-medium text-slate-400">
                            {bar.day}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WeeklyChart;