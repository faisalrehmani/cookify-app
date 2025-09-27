import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; import { ToastContainer, toast } from 'react-toastify';
import Navbar from "./components/Navbar";
import HomePage from "./screens/HomePage";
import FavoritesPage from "./screens/FavoritesPage";
import { RecipeProvider } from "./providers/RecipeContext";
import RecipeDetailPage from "./screens/RecipeDetailPage";
import PageNotFound from "./screens/PageNotFound";

const App = () => {
  return (
    <>
  

    
    <RecipeProvider>
      <Router>
        <Navbar />
 
        <div className="page-container">
          <Routes>
          <Route path="*" element={<PageNotFound />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/recipe/:id" element={<RecipeDetailPage />} />
        </Routes>
       
        </div>
      </Router>
    </RecipeProvider>
   
    </>
    
  );
};

export default App;
