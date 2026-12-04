export const LoadingMessage = ({ children }) => (
    <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs text-blue-700">
        {children}
    </div>
);

export const ErrorMessage = ({ message, onRetry }) => (
    <div role="alert" className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-xs text-rose-700">
        <p>{message}</p>
        <button
            type="button"
            onClick={onRetry}
            className="mt-2 rounded-lg bg-rose-600 px-3 py-1.5 font-semibold text-white hover:bg-rose-700"
        >
            Try again
        </button>
    </div>
);