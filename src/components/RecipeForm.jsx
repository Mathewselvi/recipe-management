import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addRecipe, updateRecipe } from "../redux/recipeSlice";

function RecipeForm({ editRecipe, setEditRecipe }) {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [cuisine, setCuisine] = useState("");

  // when edit button is clicked, fill the form with that recipe
  useEffect(() => {
    if (editRecipe) {
      setName(editRecipe.name);
      setImage(editRecipe.image);
      setCuisine(editRecipe.cuisine);
    } else {
      setName("");
      setImage("");
      setCuisine("");
    }
  }, [editRecipe]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "" || image.trim() === "" || cuisine.trim() === "") {
      alert("Please fill all the fields");
      return;
    }

    if (editRecipe) {
      dispatch(
        updateRecipe({
          id: editRecipe.id,
          name: name.trim(),
          image: image.trim(),
          cuisine: cuisine.trim(),
        })
      );
      setEditRecipe(null);
    } else {
      dispatch(
        addRecipe({
          id: Date.now(),
          name: name.trim(),
          image: image.trim(),
          cuisine: cuisine.trim(),
        })
      );
      setName("");
      setImage("");
      setCuisine("");
    }
  };

  return (
    <div className="card shadow-sm p-3">
      <h5 className="mb-3">{editRecipe ? "Update Recipe" : "Add New Recipe"}</h5>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Recipe Name</label>
          <input
            type="text"
            id="name"
            className="form-control"
            placeholder="eg: Chicken Biryani"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="image" className="form-label">Image URL</label>
          <input
            type="text"
            id="image"
            className="form-control"
            placeholder="Paste image link here"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="cuisine" className="form-label">Cuisine</label>
          <input
            type="text"
            id="cuisine"
            className="form-control"
            placeholder="eg: Indian"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
          />
        </div>

        <button type="submit" className={editRecipe ? "btn btn-warning w-100" : "btn btn-success w-100"}>
          {editRecipe ? "Update Recipe" : "Add Recipe"}
        </button>

        {editRecipe && (
          <button type="button" className="btn btn-secondary w-100 mt-2" onClick={() => setEditRecipe(null)}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default RecipeForm;
