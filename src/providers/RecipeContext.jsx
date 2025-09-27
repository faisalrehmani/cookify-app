import { createContext, useReducer } from "react";
import RecipeReducer from "./RecipeReducer";
const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const initialState = {
    recipes: [],
    recipe : [],
    favorites: [],
    loading: false,
    error: false,
  };

  const [state, dispatch] = useReducer(RecipeReducer, initialState);

  return <RecipeContext.Provider value={{...state , dispatch}}>{children}</RecipeContext.Provider>;
};

export default RecipeContext;
