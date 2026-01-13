import { createContext, useState } from "react";
export const ValueContext = createContext();
export const ValueProvider = ({ children }) => {
    const [val,setVal]=useState(0)
//   let x = 100;
  return <ValueContext.Provider value={{val,setVal}}>{children}</ValueContext.Provider>;
};



// Global Storage