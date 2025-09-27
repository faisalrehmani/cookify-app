import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const RecipeCard = ({ recipe }) => {
  return (
    <motion.div
      className="card"
      initial={{ x: 90 }}
      animate={{ x: 0 }}
      whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}
      transition={{ duration: 1 }}
    >
      <img
        src={
          recipe.strMealThumb
            ? recipe.strMealThumb
            : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcCBHgbS23kyBw2r8Pquu19UtKZnrZmFUx1g&s"
        }
        alt={recipe.strMeal}
      />
      <h3>{recipe.strMeal}</h3>
      <p className="category">{recipe.strCategory}</p>
      <Link to={`/recipe/${recipe.idMeal}`} className="detail-btn">
        View Details
      </Link>
    </motion.div>
  );
};

export default RecipeCard;
