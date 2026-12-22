import { useState } from "react";

export default function RecipeForm({ editing, cuisines, onSave, onCancel }) {
  // Pre-fill the form when editing, otherwise start empty
  const [title, setTitle] = useState(editing ? editing.title : "");
  const [cuisine, setCuisine] = useState(editing ? editing.cuisine : cuisines[0]);
  const [cookTime, setCookTime] = useState(editing && editing.cookTime ? String(editing.cookTime) : "");
  const [notes, setNotes] = useState(editing ? editing.notes || "" : "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    // Check BEFORE sending
    if (title.trim() === "") {
      setError("Please enter a title");
      return;
    }
    if (cookTime !== "" && (!Number.isInteger(Number(cookTime)) || Number(cookTime) <= 0)) {
      setError("Cooking time must be a whole number of minutes");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await onSave({ title, cuisine, cookTime: cookTime === "" ? null : Number(cookTime), notes });
      if (!editing) {
        setTitle(""); setCuisine(cuisines[0]); setCookTime(""); setNotes("");
      }
    } catch (err) {
      setError(err.message); // the server's message (e.g. a 400)
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editing ? "Edit recipe" : "Add a recipe"}</h2>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <select value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
        {cuisines.map((c) => <option key={c}>{c}</option>)}
      </select>
      <input placeholder="Cooking time (minutes)" value={cookTime} onChange={(e) => setCookTime(e.target.value)} />
      <input placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <div>
        <button type="submit" disabled={saving}>{saving ? "Saving..." : editing ? "Save changes" : "Add recipe"}</button>
        {editing && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}