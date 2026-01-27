import { createContext,useContext } from "react";


const ApiContext=createContext();


export const ApiProvider=({ children })=>{
    const BASE_URL="https://billing-software-ihqp.onrender.com";

   return (
    <ApiContext.Provider  value={{BASE_URL}}>
        {children}
    </ApiContext.Provider>
   )
}


export const useServer=()=>useContext(ApiContext);