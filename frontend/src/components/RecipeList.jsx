import RecipeCard from "./RecipeCard.jsx";

export default function RecipeList({ recipes, onFavorite, onEdit, onDelete }) {
  return (
    <div className="list">
      {recipes.map((r) => (
        <RecipeCard key={r.id} recipe={r} onFavorite={onFavorite} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}