export default function Filters({ search, onSearch, cuisine, onCuisine, cuisines }) {
  return (
    <div className="filters">
      <input
        placeholder="Search by title..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      {cuisines.map((c) => (
        <button key={c} className={cuisine === c ? "chip on" : "chip"} onClick={() => onCuisine(c)}>
          {c}
        </button>
      ))}
    </div>
  );
}