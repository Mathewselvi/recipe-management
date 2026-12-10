function RecipeCard({ recipe, handleEdit, handleDelete }) {
  return (
    <div className="card h-100 shadow-sm recipe-card">
      <img src={recipe.image} className="card-img-top recipe-img" alt={recipe.name} />

      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{recipe.name}</h6>
        <p className="mb-3">
          <span className="badge bg-info text-dark">{recipe.cuisine}</span>
        </p>

        <div className="d-flex gap-2 mt-auto">
          <button className="btn btn-outline-primary btn-sm w-50" onClick={() => handleEdit(recipe)}>
            Edit
          </button>
          <button className="btn btn-outline-danger btn-sm w-50" onClick={() => handleDelete(recipe.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
