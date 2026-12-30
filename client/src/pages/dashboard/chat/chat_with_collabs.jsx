import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSocket } from '../../../components/Context/SocketProvider';
import { addMessage, setUserStatus } from '../../../components/Store/slices/chatSlice';
import Sidebar from '../../../components/Dashboard/DashboardComponents/Sidebar';
import Navbar from '../../../components/Common/navbar';
import Footer from '../../../components/Common/footer';
import { makeSelectDarkMode } from '../../../components/Store/selectors';
import MessageBar from '../../../components/Dashboard/ChatWithCollabs/MessageBar';

const ChatWithCollabs = () => {
    const dispatch = useDispatch();
    const darkMode = useSelector(makeSelectDarkMode);
    const { socket } = useSocket();
    const { messages, currentChat, users } = useSelector((state) => state.chat);
    const [newMessage, setNewMessage] = useState('');

    useEffect(() => {
        if (socket) {
            socket.on('receiveMessage', (message) => {
                dispatch(addMessage(message));
            });

            socket.on('userStatus', ({ userId, status }) => {
                dispatch(setUserStatus({ userId, status }));
            });

            return () => {
                socket.off('receiveMessage');
                socket.off('userStatus');
            };
        }
    }, [socket, dispatch]);

    const handleSendMessage = () => {
        if (newMessage.trim()) {
            const messageData = {
                sender: 'currentUserId', // Replace with actual user ID from your store or context
                recipient: currentChat,
                content: newMessage.trim(),
            };
            socket.emit('sendMessage', messageData);
            setNewMessage('');
            dispatch(addMessage(messageData));
        }
    };

    return (
        <div data-lenis-prevent className={`min-h-screen flex flex-col lg:flex-row ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-black'} overflow-x-hidden`}>
            {/* Sidebar */}
            <Sidebar />

            <div className={`flex-1 lg:ml-[23vw] xl:ml-[19vw] flex flex-col`}>
                {/* Navbar */}
                <Navbar />

                <main className="flex flex-1 flex-col lg:flex-row ">
                    {/* Chat Window */}
                    <section className="flex-1 lg:w-[calc(100%-20rem)] h-[90vh] p-2 pr-0 flex flex-col bg ">
                        <div className="w-full h-[10vh] bg-gray-200 rounded-full">
                            <center>Chat Details</center>
                        </div>
                        <div className="flex-1 h-[90vh] bg-white my-2 dark:bg-gray-900 p-6 rounded-lg shadow-md overflow-y-auto">
                            {messages.filter(msg => msg.recipient === currentChat || msg.sender === currentChat).map((msg, index) => (
                                <div key={index} className={`mb-4 ${msg.sender === 'currentUserId' ? 'text-right' : 'text-left'}`}>
                                    <p className={`p-2 ${msg.sender === 'currentUserId' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-900'} rounded-lg`}>
                                        {msg.content}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <MessageBar />
                    </section>

                    {/* Collaborators List */}
                    <aside className="w-full lg:w-1/4 p-4 bg-gray-200 dark:bg-gray-800 mt-4 lg:mt-0 lg:ml-4 rounded-lg">
                        <h2 className="text-lg font-semibold mb-4">Collaborators</h2>
                        <ul className="space-y-4">
                            {Object.entries(users).map(([userId, status]) => (
                                <li key={userId} className="flex items-center space-x-4">
                                    <img src="/path-to-profile-picture.jpg" alt="Collaborator" className="w-10 h-10 rounded-full" />
                                    <div>
                                        <p className="font-medium">{userId}</p>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">{status}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </aside>
                </main>


                {/* Footer */}
                <Footer />
            </div>
        </div>
    );
};

export default ChatWithCollabs;
