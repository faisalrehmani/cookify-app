import React, { useEffect, useState } from "react";
import NoFavorite from "../assets/no-favorite.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import FavoriteCard from "../components/FavoriteCard";

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);

  const loadFavs = () => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  };

  useEffect(() => {
    loadFavs();
    window.addEventListener("storage", loadFavs);
    return () => window.removeEventListener("storage", loadFavs);
  }, []);

  return (
    <div className="favorites-page">
      {favorites.length === 0 ? (
        <motion.div
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7 }}
          className="no-favorite text-center"
        >
          <img src={NoFavorite} alt="no favorite yet" />
          <Link to={"/"}>Go Back</Link>
        </motion.div>
      ) : (
        <>
          <h3 className="text-center mt-3">❤️Your Favorite Recipes</h3>
          <div className="recipes-grid">
            {favorites.map((recipe) => (
              <div key={recipe.idMeal}>
                <FavoriteCard recipe={recipe} setFavorites={setFavorites} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default FavoritesPage;
