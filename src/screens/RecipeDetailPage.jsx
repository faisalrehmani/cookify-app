import React, { useContext, useEffect, useState } from "react";
import RecipeContext from "../providers/RecipeContext";
import { fetchRecipe } from "../providers/RecipeActions";
import { useParams } from "react-router-dom";

const RecipeDetailPage = () => {
  const { recipe, dispatch, loading } = useContext(RecipeContext);
  const [isFavorite, setIsFavorite] = useState(false);
  const { id } = useParams();


  const getRecipe = async (id) => {
    const data = await fetchRecipe(id);
    dispatch({
      type: "GET_RECIPE",
      payload: data,
    });
  };

  useEffect(() => {
    getRecipe(id);
  }, [id]);

  // check if current recipe is already in favorites
  useEffect(() => {
    if (recipe) {
      const storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
      setIsFavorite(storedFavs.some((fav) => fav.idMeal === recipe.idMeal));
    }
  }, [recipe]);

  // toggle favorite

  const toggleFavorite = () => {
    let storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (isFavorite) {
      storedFavs = storedFavs.filter((fav) => fav.idMeal !== recipe.idMeal);
    } else {
      storedFavs.push(recipe);
    }
    localStorage.setItem("favorites", JSON.stringify(storedFavs));
    setIsFavorite(!isFavorite);
    window.dispatchEvent(new CustomEvent("favorites-updated"));
  };

  if (loading || !recipe) {
    return (
      <h3 className="text-center mt-4 display-4 text-secondary">Loading...</h3>
    );
  }

  return (
    <div className="details-card">
      <div className="details-image">
        <img
          src={
            recipe.strMealThumb
              ? recipe.strMealThumb
              : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcCBHgbS23kyBw2r8Pquu19UtKZnrZmFUx1g&s"
          }
          alt={recipe.strMeal}
        />
      </div>
      <div className="details-info">
        <h2>{recipe.strMeal}</h2>
        <h2>
          <strong>Category : </strong>
          {recipe.strCategory}
        </h2>
        <p>
          <strong>Area : </strong>
          {recipe.strArea}
        </p>
        <h3>Instructions : </h3>
        <p>{recipe.strInstructions}</p>
        <h3>Ingredients : </h3>
        <ul>
          {Object.keys(recipe)
            .filter((key) => key.startsWith("strIngredient") && recipe[key])
            .map((key, index) => (
              <li key={index}>
                {recipe[key]} - {recipe[`strMeasure${index + 1}`]}
              </li>
            ))}
        </ul>
        <button onClick={toggleFavorite} className="fav-btn">
          {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      </div>
    </div>
  );
};

export default RecipeDetailPage;
