import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/authSlice';
import UserlistSideBar from './UserlistSideBar';
import { HiLogout, HiPaperAirplane, HiArrowLeft } from 'react-icons/hi'; // Update import
import { listenToMessages } from '../utils/Message/listenMessages';
import { sendMessage } from '../utils/Message/sendMessage';

function Chat() {
    const dispatch = useDispatch();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const currentUser = useSelector((state) => state.auth.user);
    
    useEffect(() => {
          if (!currentUser?.uid || !selectedUser?.uid) return;
    const unsubscribe = listenToMessages(
      currentUser.uid,
      selectedUser.uid,
      setMessages
    );
    return () => unsubscribe();
  }, [currentUser?.uid, selectedUser?.uid]);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (isMobile) {
            setIsSidebarOpen(true);
        }
    }, [isMobile]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const message = {
            text: newMessage,
            senderId: currentUser.uid,
            timestamp: new Date().getTime(),
        };

        setMessages(prev => [...prev, message]);
        setNewMessage('');
        // Here you would typically also save the message to your database
        sendMessage(currentUser.uid, selectedUser.uid, newMessage)
    };

    const renderMessage = (message) => {
        const isCurrentUser = message.senderId === currentUser.uid;
        return (
            <div key={message.timestamp} 
                className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-4`}>
                <div className={`rounded-lg px-4 py-2 max-w-[70%] break-words
                    ${isCurrentUser ? 
                        'bg-blue-500 text-white ml-auto' : 
                        'bg-gray-100 text-gray-800'}`}>
                    <p>{message.text}</p>
                    <span className={`text-xs ${isCurrentUser ? 'text-blue-100' : 'text-gray-500'}`}>
                        {/* {new Date(message.timestamp).toLocaleTimeString()} */}
                        {/* {message.timestamp?.toDate().toLocaleString()} */}
                    </span>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Mobile Header with Back and Logout */}
            {isMobile && selectedUser && (
                <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
                    <button 
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors flex items-center gap-2"
                    >
                        <HiArrowLeft className="w-6 h-6" />
                    </button>
                    <span className="font-semibold text-gray-800">
                        {selectedUser.name}
                    </span>
                    <button
                        onClick={() => dispatch(logout())}
                        className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                    >
                        <HiLogout className="w-6 h-6" />
                    </button>
                </div>
            )}

            {/* Modified sidebar visibility logic */}
            <div className={`${isMobile ? (
                selectedUser && !isSidebarOpen ? 'hidden' : 'block'
            ) : 'block'}`}>
                <UserlistSideBar 
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                    onSelectUser={(user) => {
                        setSelectedUser(user);
                        if (isMobile) {
                            setIsSidebarOpen(false);
                        }
                    }}
                    selectedUser={selectedUser}
                />
            </div>

            {/* Modified chat area visibility */}
            <div className={`${isMobile ? (
                selectedUser ? 'block pt-16' : 'hidden'
            ) : 'md:ml-80'} p-4 md:p-6 transition-all duration-300`}>
                {/* Desktop header - only show on non-mobile */}
                {!isMobile && (
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between 
                        mb-6 bg-white p-4 md:p-6 rounded-xl shadow-sm">
                        <div className="mb-4 md:mb-0">
                            <h1 className="text-xl md:text-2xl font-bold text-gray-800">
                                {selectedUser ? `Chat with ${selectedUser.name}` : `Welcome, ${currentUser?.name}!`}
                            </h1>
                            <p className="mt-1 text-gray-600">
                                {selectedUser ? 'Start sending messages' : 'Select a user from the sidebar to start chatting'}
                            </p>
                        </div>
                        <button
                            onClick={() => dispatch(logout())}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500 text-white 
                                hover:bg-red-600 transition-colors w-full md:w-auto justify-center"
                        >
                            <HiLogout className="w-5 h-5" />
                            Logout
                        </button>
                    </div>
                )}

                <div className="bg-white rounded-xl shadow-sm h-[calc(100vh-8rem)] flex flex-col my-6">
                    <div className="flex-1 p-4 md:p-6 overflow-y-auto">
                        {selectedUser ? (
                            messages.length > 0 ? (
                                messages.map(renderMessage)
                            ) : (
                                <p className="text-center text-gray-500">
                                    No messages yet. Start the conversation!
                                </p>
                            )
                        ) : (
                            <p className="text-center text-gray-500">
                                Select a user to start chatting!
                            </p>
                        )}
                    </div>
                    
                    {selectedUser && (
                        <div className="p-4 border-t border-gray-100">
                            <form onSubmit={handleSendMessage} className="flex gap-4">
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type your message..."
                                    className="flex-1 px-4 py-2 rounded-lg border border-gray-200 
                                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 
                                        transition-colors flex items-center gap-2"
                                >
                                    <HiPaperAirplane className="w-5 h-5" />
                                    <span className="hidden md:inline">Send</span>
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Chat;
