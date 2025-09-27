const RecipeReducer = (state, action) => {
  switch (action.type) {
    case "GET_RECIPES":
      return {
        ...state,
        recipes: action.payload,
      };

    case "GET_RECIPE":
      return {
        ...state,
        loading : false,
        recipe: action.payload,
      };
  }
};

export default RecipeReducer;
