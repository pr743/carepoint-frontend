const AdminFooter = () => (
    <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-[10px] text-slate-400">
        <span>© {new Date().getFullYear()} ComplaintCare. All rights reserved.</span>
        <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Admin workspace active
        </span>
    </footer>
);

export default AdminFooter; 