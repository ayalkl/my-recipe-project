import { useContext } from "react"; 
import { useParams } from "react-router-dom";
import { RecipeContext } from "../context/RecipeContext";
import { useNavigate as useMoving } from "react-router-dom"; 

const RecipeDetail = () => {
    const { id } = useParams();
    
    const { data } = useContext(RecipeContext);
    
    const move = useMoving();

    const recipe = data.find(item => item.id === parseInt(id) || item.id === parseFloat(id));

    // אם לא נמצא המתכון 
    if (!recipe) {
        return (
            <div style={{ padding: "20px", textAlign: "center" }}>
                <h2>המתכון לא נמצא...</h2>
                <button onClick={() => move("/RecipeList")}>חזרה לרשימה</button>
            </div>
        );
    }

    return (
        <div className="recipe-detail-page" style={{ padding: "20px" }}>
            <h1>{recipe.title}</h1>
            <p><strong>זמן הכנה:</strong> {recipe.time}</p>
            <p><strong>סוג מנה:</strong> {recipe.type}</p>
            
            <div style={{ marginTop: "20px" }}>
                <h3>מה צריך?</h3>
                <p>{recipe.ingredients}</p>
            </div>

            <button 
                onClick={() => move("/RecipeList")} 
                style={{ marginTop: "30px", cursor: "pointer" }}
            >
                חזור לרשימה
            </button>
        </div>
    );
};

export default RecipeDetail;