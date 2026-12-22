// routes/recipes.js: the five CRUD endpoints
const express = require("express");
const supabase = require("../db");
const { checkRecipe } = require("../validate");

const router = express.Router();

// The table uses snake_case (cook_time); the API speaks camelCase (cookTime).
const toApi = (r) => ({
  id: r.id,
  title: r.title,
  cuisine: r.cuisine,
  cookTime: r.cook_time,
  notes: r.notes,
  isFavorite: r.is_favorite,
  createdAt: r.created_at,
});

function toRow(body) {
  const row = {};
  if (body.title !== undefined) row.title = body.title.trim();
  if (body.cuisine !== undefined) row.cuisine = body.cuisine.trim();
  if (body.cookTime !== undefined) row.cook_time = body.cookTime;
  if (body.notes !== undefined) row.notes = body.notes;
  if (body.isFavorite !== undefined) row.is_favorite = body.isFavorite;
  return row;
}

// ids come from the URL, so they are text. Make sure it is a whole number.
const isId = (v) => /^[0-9]+$/.test(v);

// GET /api/recipes?cuisine=Italian&search=chi  -> 200
router.get("/", async (req, res) => {
  try {
    let query = supabase.from("recipes").select("*").order("id", { ascending: true });
    if (req.query.cuisine) query = query.eq("cuisine", req.query.cuisine);
    if (req.query.search) query = query.ilike("title", "%" + req.query.search + "%");
    const { data, error } = await query;
    if (error) throw error;
    res.status(200).json(data.map(toApi));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/recipes/:id  -> 200, or 404
router.get("/:id", async (req, res) => {
  try {
    if (!isId(req.params.id)) return res.status(404).json({ message: "Recipe not found" });
    const { data, error } = await supabase
      .from("recipes").select("*").eq("id", req.params.id).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: "Recipe not found" });
    res.status(200).json(toApi(data));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/recipes  -> 201, or 400
router.post("/", async (req, res) => {
  try {
    const problem = checkRecipe(req.body, false);
    if (problem) return res.status(400).json({ message: problem });

    const { data, error } = await supabase
      .from("recipes").insert(toRow(req.body)).select().single();
    if (error) throw error;
    res.status(201).json(toApi(data));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// PATCH /api/recipes/:id  -> 200, 400, or 404
router.patch("/:id", async (req, res) => {
  try {
    if (!isId(req.params.id)) return res.status(404).json({ message: "Recipe not found" });
    const problem = checkRecipe(req.body, true);
    if (problem) return res.status(400).json({ message: problem });
    const row = toRow(req.body);
    if (Object.keys(row).length === 0) {
      return res.status(400).json({ message: "Nothing to update" });
    }

    const { data, error } = await supabase
      .from("recipes").update(row).eq("id", req.params.id).select();
    if (error) throw error;
    if (data.length === 0) return res.status(404).json({ message: "Recipe not found" });
    res.status(200).json(toApi(data[0]));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/recipes/:id  -> 200, or 404
router.delete("/:id", async (req, res) => {
  try {
    if (!isId(req.params.id)) return res.status(404).json({ message: "Recipe not found" });
    const { data, error } = await supabase
      .from("recipes").delete().eq("id", req.params.id).select();
    if (error) throw error;
    if (data.length === 0) return res.status(404).json({ message: "Recipe not found" });
    res.status(200).json({ message: "Recipe deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;