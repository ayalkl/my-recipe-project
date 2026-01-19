import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RecipeProvider } from './context/RecipeContext'; 
import Home from './pages/Home';
import AppBar from './components/AppBar';
import RecipeList from './pages/RecipeList'; 
import RecipeDetail from './pages/RecipeDetail';      
import AddRecipe from './components/AddRecipe';    

function App() {
  return (
    <RecipeProvider> 
      <BrowserRouter>
        <AppBar /> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/all" element={<RecipeList />} /> 
          <Route path="/add" element={<AddRecipe />} />
          <Route path="/view/:id" element={<RecipeDetail />} />
          <Route path="/login" element={<div>התחברות</div>} />
        </Routes>
      </BrowserRouter>
    </RecipeProvider>
  );
}

export default App;