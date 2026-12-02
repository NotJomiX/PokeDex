function TypeFilter({ types, selectedType, setSelectedType }) {
  return (
    <div className="type-filters">
      <button
        className={selectedType === "all" ? "active" : ""}
        onClick={() => setSelectedType("all")}
      >
        All
      </button>

      {types.map((type) => (
        <button
          key={type}
          className={selectedType === type ? "active" : ""}
          onClick={() => setSelectedType(type)}
        >
          {type}
        </button>
      ))}
    </div>
  );
}

export default TypeFilter;
