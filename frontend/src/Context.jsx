import { createContext,useContext } from "react";

const ServerContext=createContext();

export const ServerProvider=({children})=>{
    const server='http://localhost:5000';


    return(
        <ServerContext.Provider value={server} >
            {children}
        </ServerContext.Provider>
    )
}


export const useServer = () => useContext(ServerContext);