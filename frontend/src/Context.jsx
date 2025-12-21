import { createContext, useContext } from "react";

const ServerContext = createContext();

export const ServerProvider = ({ children }) => {
    // This logic automatically switches the URL based on where the app is running
    const server = window.location.hostname === "localhost" 
        ? "http://localhost:5000" 
        : "https://billing-software-backend-41r1.onrender.com";

    return (
        <ServerContext.Provider value={server}>
            {children}
        </ServerContext.Provider>
    );
};

export const useServer = () => useContext(ServerContext);