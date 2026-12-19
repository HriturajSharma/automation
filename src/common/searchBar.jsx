import { Search, X } from 'lucide-react';

function SearchBar({
  value = '',
  onChange,
  placeholder = 'Search...',
  className = '',
  onSubmit
}) {
  const handleClear = () => {
    onChange?.('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSubmit?.(value);
    }
  };

  return (
    <div className={`relative flex items-center w-full min-w-0 group ${className}`}>

      <Search
        size={19}
        strokeWidth={1.8}
        className="absolute left-3 text-gray-400 transition-colors duration-300"
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="w-full h-11 rounded-md border border-gray-200 bg-white pl-10 pr-10 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-slate-300 focus:border-slate-400"
      />

      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 text-gray-400 transition-colors hover:text-gray-700"
          aria-label="Clear search"
        >
          <X size={17} />
        </button>
      )}

    </div>
  );
}

export default SearchBar;