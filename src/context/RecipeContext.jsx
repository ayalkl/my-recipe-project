import React, { createContext, useState } from 'react';

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
    const [data, setData] = useState([
        { id: 1, title: 'מרק עדשים', time: 'שעה', ingredients: 'עדשים, בצל', type: 'פרווה' }
    ]);

    function addItem(newItem) {
        setData([...data, newItem]);
    }

    return (
        <RecipeContext.Provider value={{ data, addItem }}>
            {children}
        </RecipeContext.Provider>
    );
};