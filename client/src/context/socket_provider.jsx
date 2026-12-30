import { io } from "socket.io-client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

import { BACKEND_SERVER_URL } from "../utils";
import { makeSelectUser } from "../store/selectors";

const SocketContext = createContext(null);

export const useSocket = () => {
    return useContext(SocketContext);
};

export const SocketProvider = ({ children }) => {
    const socket = useRef(null);
    const user = useSelector(makeSelectUser)
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        if (user?._id) {
            socket.current = io(BACKEND_SERVER_URL, {
                withCredentials: true,
                query: { userId: user._id }
            });

            socket.current.on("connect", () => {
                console.log("Connected to socket server.");
                setIsConnected(true);
            });

            const handleReceiveMessage = (message) => {
                // CODE FOR HANDLING RECIEVE MESSAGE
            };

            socket.current.on('receiveMessage', handleReceiveMessage);

            return () => {
                socket.current?.disconnect();
                setIsConnected(false);
            };
        }
    }, [user]);

    return (
        <SocketContext.Provider value={{ socket: socket.current, isConnected }}>
            {children}
        </SocketContext.Provider>
    );
};