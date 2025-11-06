import { createContext, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [shoppingList, setShoppingList] = useState([]);
  const [themeColor, setThemeColor] = useState('#6bcf7f'); // Default green

  return (
    <DataContext.Provider value={{ 
      tasks, 
      setTasks, 
      shoppingList, 
      setShoppingList,
      themeColor,
      setThemeColor,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
