import { Link } from 'react-router-dom';
import './AppBar.css';

const AppBar = () => {
    return (
        <nav className="AppBar">
            <div className="nav-links">
                <Link to="/">דף הבית</Link>
                <Link to="/RecipeList">מתכונים</Link>
                <Link to="/login">התחברות</Link>
                <Link to="/add-recipe">הוספת מתכון</Link>
            </div>
        </nav>
    );
};

export default AppBar;