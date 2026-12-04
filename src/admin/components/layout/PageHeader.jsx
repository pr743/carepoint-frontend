const PageHeader = ({ sectionId, title, subtitle, action }) => (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-cyan-700">
                Administration / {sectionId}
            </p>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[30px]">
                {title}
            </h1>
            <p className="mt-1.5 text-xs text-slate-500 sm:text-sm">{subtitle}</p>
        </div>

        {action}
    </div>
);

export default PageHeader;