function SearchBar({ search, setSearch }) {
  return (
    <div className="relative w-full">
      {/* Search Icon */}
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
        />
      </svg>

      <input
        type="text"
        placeholder="Search mess by name or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          w-full
          pl-12
          pr-4
          py-3
          rounded-xl
          border
          border-gray-300
          bg-white
          shadow-sm
          text-gray-700
          placeholder-gray-400
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          focus:border-blue-500
          transition-all
        "
      />
    </div>
  );
}

export default SearchBar;
