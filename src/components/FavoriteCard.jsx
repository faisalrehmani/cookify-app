import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const FavoriteCard = ({ recipe, setFavorites }) => {
  const removeFavorite = (idMeal) => {
    let storedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
    storedFavs = storedFavs.filter((fav) => fav.idMeal !== idMeal);
    localStorage.setItem("favorites", JSON.stringify(storedFavs));
    setFavorites(storedFavs);
  };

  return (
    <motion.div
      className="fav-card"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="fav-image">
        <img
          src={
            recipe.strMealThumb
              ? recipe.strMealThumb
              : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcCBHgbS23kyBw2r8Pquu19UtKZnrZmFUx1g&s"
          }
          alt={recipe.strMeal}
        />
      </div>
      <div className="fav-info">
        <h3>{recipe.strMeal}</h3>
        <p className="category">Category : {recipe.strCategory}</p>
        <ul>
          {Object.keys(recipe)
            .filter((key) => key.startsWith("strIngredient") && recipe[key])
            .map((key, index) => (
              <li key={index}>
                {recipe[key]} - {recipe[`strMeasure${index + 1}`]}
              </li>
            ))}
        </ul>
        <div className="fav-btns">
          <Link to={`/recipe/${recipe.idMeal}`} className="detail-btn">
            View Details
          </Link>
          <button
            className="remove-btn"
            onClick={() => removeFavorite(recipe.idMeal)}
          >
            Remove from Favorites
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FavoriteCard;
