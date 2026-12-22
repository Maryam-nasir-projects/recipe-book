export default function RecipeCard({ recipe, onFavorite, onEdit, onDelete }) {
  return (
    <div className="card">
      <div>
        <h3>
          {recipe.isFavorite && <span className="star">★ </span>}
          {recipe.title}
        </h3>
        {recipe.notes && <p>{recipe.notes}</p>}
        <small>
          {recipe.cuisine}
          {recipe.cookTime && " | " + recipe.cookTime + " min"}
        </small>
      </div>
      <div className="actions">
        <button onClick={() => onFavorite(recipe)}>
          {recipe.isFavorite ? "Unfavourite" : "Favourite"}
        </button>
        <button className="ghost" onClick={() => onEdit(recipe)}>Edit</button>
        <button className="danger" onClick={() => onDelete(recipe)}>Delete</button>
      </div>
    </div>
  );
}