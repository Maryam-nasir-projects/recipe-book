import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Filters from "./components/Filters.jsx";
import RecipeForm from "./components/RecipeForm.jsx";
import RecipeList from "./components/RecipeList.jsx";
import { getRecipes, createRecipe, updateRecipe, deleteRecipe } from "./api.js";

const CUISINES = ["All", "Pakistani", "Italian", "Chinese", "Other"];

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [cuisine, setCuisine] = useState("All");
  const [editing, setEditing] = useState(null); // the recipe being edited, or null
  const [tries, setTries] = useState(0);

  // Load recipes whenever the search, the filter or "tries" changes
  useEffect(() => {
    setLoading(true);
    setError("");
    getRecipes(search, cuisine)
      .then((data) => setRecipes(data))
      .catch((err) => setError("Could not load recipes: " + err.message))
      .finally(() => setLoading(false));
  }, [search, cuisine, tries]);

  const reload = () => setTries((t) => t + 1);

  async function handleSave(values) {
    if (editing) await updateRecipe(editing.id, values);
    else await createRecipe(values);
    setEditing(null);
    reload();
  }

  async function handleFavorite(recipe) {
    try {
      await updateRecipe(recipe.id, { isFavorite: !recipe.isFavorite });
      reload();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(recipe) {
    if (!window.confirm('Delete "' + recipe.title + '"?')) return;
    try {
      await deleteRecipe(recipe.id);
      reload();
    } catch (err) {
      setError(err.message);
    }
  }

  const favCount = recipes.filter((r) => r.isFavorite).length;

  return (
    <div className="page">
      <Header favCount={favCount} />
      <RecipeForm
        key={editing ? editing.id : "new"}
        editing={editing}
        cuisines={CUISINES.slice(1)}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />
      <Filters search={search} onSearch={setSearch} cuisine={cuisine} onCuisine={setCuisine} cuisines={CUISINES} />
      {loading && <p className="note">Loading...</p>}
      {error && (
        <p className="error">
          {error} <button onClick={reload}>Try again</button>
        </p>
      )}
      {!loading && !error && recipes.length === 0 && <p className="note">No recipes found.</p>}
      <RecipeList recipes={recipes} onFavorite={handleFavorite} onEdit={setEditing} onDelete={handleDelete} />
    </div>
  );
}