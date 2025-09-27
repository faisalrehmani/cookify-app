import React, { useContext, useEffect, useState } from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import { motion } from "framer-motion";
import RecipeContext from "../providers/RecipeContext";
import { fetchRecipes, searchRecipes } from "../providers/RecipeActions";
import RecipeCard from "../components/RecipeCard";

const HomePage = () => {
  const { dispatch, recipes } = useContext(RecipeContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(4);

  const getRecipes = async () => {
    const data = await fetchRecipes();
    dispatch({
      type: "GET_RECIPES",
      payload: data,
    });
    setVisibleCount(4);
  };

  useEffect(() => {
    getRecipes();
  }, []);

 

  const handleSearch = async(e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if(value.trim() === ""){
      getRecipes();
    }else{
      const data = await searchRecipes(value);
      dispatch({type : "GET_RECIPES", payload : data});
      setVisibleCount(4);
    }
  };



  const visibleRecipes = recipes.slice(0, visibleCount);

  return (
    <div className="home">
      <h2 className="text-center my-3">All Recipes</h2>
      <input
        type="text"
        placeholder="Search Recipe..."
        onChange={handleSearch}
        value={searchTerm}
        className="search-input"
      />

      <div className="grid">
        {visibleRecipes.length > 0 ? (
            visibleRecipes?.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))
        ) : (
          <div id="no-recipe" className="my-3 text-center">
            <h2>No Recipes Found</h2>
          </div>
        )}
        
      </div>

      {visibleCount < recipes.length && (
        <motion.div className="loading"
        initial={{x : -80}}
        animate={{x :0}}
        transition={{duration : 1}}
        >
          <button
          onClick={() => setVisibleCount((prev) => prev + 4)}
          className="load-btn"
        >
          Load More <FaLongArrowAltRight />
        </button>
        </motion.div>
      )}
    </div>
  );
};

export default HomePage;
