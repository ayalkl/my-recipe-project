import { useState, useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";
import { useNavigate as useMoving } from "react-router-dom"; 

const AddRecipe = () => {
    const { addItem } = useContext(RecipeContext);
    const move = useMoving(); 

    const [title, setTitle] = useState("");
    const [time, setTime] = useState("");

    function handleSave(e) {
        e.preventDefault();
        addItem({ id: Math.random(), title, time });
        move("/RecipeList");
    }



    return (
        <div className="add-form-page">
            <h1>הוספת מתכון</h1>
            <form onSubmit={handleSave}>
                <div>
                    <label>שם המתכון: </label>
                    <input type="text" onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div>
                    <label>זמן הכנה: </label>
                    <input type="text" onChange={(e) => setTime(e.target.value)} />
                </div>
                <div>
                    <label>סוג: </label>
                    <select onChange={(e) => setType(e.target.value)}>
                        <option value="פרווה">פרווה</option>
                        <option value="בשרי">בשרי</option>
                        <option value="חלבי">חלבי</option>
                    </select>
                </div>
                <div>
                    <label>מצרכים: </label>
                    <textarea onChange={(e) => setIngredients(e.target.value)} />
                </div>
                <button type="submit">שמור מתכון</button>
            </form>
        </div>
    );
};

export default AddRecipe;