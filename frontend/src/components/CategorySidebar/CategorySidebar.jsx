function CategorySidebar({ categories, selected, onChange }) {
  return (
    <aside className="category-sidebar">
      <h2 className="category-sidebar__title">Shop by Department</h2>
      <button
        className={`category-sidebar__item ${selected ? "" : "is-active"}`}
        onClick={() => onChange("")}
        type="button"
      >
        All Categories
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          className={`category-sidebar__item ${
            selected === category.slug ? "is-active" : ""
          }`}
          onClick={() => onChange(category.slug)}
          type="button"
        >
          {category.name}
        </button>
      ))}
    </aside>
  );
}

export default CategorySidebar;
