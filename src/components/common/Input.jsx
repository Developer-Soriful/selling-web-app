const Input = ({ label, className, ...props }) => {
    return (
        <div className="space-y-1">
            {label && (
                <label className="text-sm font-medium text-slate-700">
                    {label}
                </label>
            )}
            <input
                className={`w-full rounded-xl border border-slate-300 px-4 py-2 text-sm focus:border-slate-900 focus:ring-2 focus:ring-slate-900 ${className}`}
                {...props}
            />
        </div>
    );
};

export default Input;
