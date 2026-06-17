function RecipeCard({
  recipe,
}) {
  return (
    <div className="recipe-card">
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
      />

      <h3>
        {recipe.strMeal}
      </h3>

      <p>
        Category:
        {" "}
        {recipe.strCategory}
      </p>

      <p>
        Area:
        {" "}
        {recipe.strArea}
      </p>
    </div>
  );
}

export default RecipeCard;