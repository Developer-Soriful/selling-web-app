const filters = ["Developer", "Designer", "Student", "Marketing"];

const FilterBar = ({ active, onChange }) => {
    return (
        <div className="flex gap-3 overflow-x-auto pb-2">
            {filters.map((filter) => (
                <button
                    key={filter}
                    onClick={() => onChange(filter)}
                    className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition
            ${active === filter
                            ? "bg-slate-900 text-white"
                            : "bg-white border border-slate-200 hover:bg-slate-100"
                        }`}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;
