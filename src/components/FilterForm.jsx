export default function FilterForm({ filter, onFilterChange }) {
  return (
    <form className="filter" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="post-search">Search by title</label>
      <input
        id="post-search"
        type="search"
        value={filter}
        onChange={(event) => onFilterChange(event.target.value)}
        placeholder="Start typing a word..."
      />
    </form>
  );
}
