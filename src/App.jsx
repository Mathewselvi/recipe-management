import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes, deleteRecipe } from "./redux/recipeSlice";
import RecipeForm from "./components/RecipeForm";
import RecipeCard from "./components/RecipeCard";
import "./App.css";

function App() {
  const dispatch = useDispatch();
  const { recipes, loading, error } = useSelector((state) => state.recipeReducer);

  const [search, setSearch] = useState("");
  const [editRecipe, setEditRecipe] = useState(null);

  // fetch recipes on page load
  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  // search by cuisine or recipe name (client side)
  const searchText = search.trim().toLowerCase();

  const filteredRecipes = recipes.filter(
    (item) =>
      item.cuisine.toLowerCase().includes(searchText) ||
      item.name.toLowerCase().includes(searchText)
  );

  const handleEdit = (recipe) => {
    setEditRecipe(recipe);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    dispatch(deleteRecipe(id));

    // if the deleted recipe was in edit mode, clear the form
    if (editRecipe && editRecipe.id === id) {
      setEditRecipe(null);
    }
  };

  return (
    <>
      <nav className="navbar bg-dark">
        <div className="container">
          <span className="navbar-brand text-white fw-bold">Recipe Manager</span>
          <span className="text-white-50">Total Recipes : {recipes.length}</span>
        </div>
      </nav>

      <div className="container my-4">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="form-box">
              <RecipeForm editRecipe={editRecipe} setEditRecipe={setEditRecipe} />
            </div>
          </div>

          <div className="col-lg-8">
            <input
              type="text"
              className="form-control mb-4"
              placeholder="Search by cuisine or recipe name (eg: Italian, Pizza)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {loading && (
              <div className="text-center my-5">
                <div className="spinner-border text-success"></div>
                <p className="mt-2">Loading recipes...</p>
              </div>
            )}

            {error && <div className="alert alert-danger">Something went wrong : {error}</div>}

            {!loading && !error && filteredRecipes.length === 0 && (
              <p className="text-center text-muted my-5">No recipes found</p>
            )}

            <div className="row g-3">
              {filteredRecipes.map((recipe) => (
                <div className="col-sm-6 col-xl-4" key={recipe.id}>
                  <RecipeCard recipe={recipe} handleEdit={handleEdit} handleDelete={handleDelete} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
