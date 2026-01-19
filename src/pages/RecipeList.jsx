import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";
import { useNavigate as useMoving } from "react-router-dom";

const RecipeList = () => {
    const { data } = useContext(RecipeContext); 
    const move = useMoving();

    return (
        <div>
            {data.map(item => (
                <div key={item.id}>
                    <h3>{item.title}</h3>
                    <button onClick={() => move(`/RecipeList/${item.id}`)}>לראות</button>
                </div>
            ))}
        </div>
    );
};