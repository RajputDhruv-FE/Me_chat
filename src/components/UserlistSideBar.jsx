import React, { useEffect, useState } from "react";
import { listenToAllUsers } from "../utils/getUsers.js";
import { useSelector } from 'react-redux';
import { HiUser, HiStatusOnline } from 'react-icons/hi';

function UserlistSideBar({ isOpen, onClose, onSelectUser, selectedUser }) {
    const [users, setUsers] = useState([]);
    const currentUser = useSelector((state) => state.auth.user);

    useEffect(() => {
        const unsubscribe = listenToAllUsers((newUsers) => {
            newUsers = newUsers.filter(user => user.uid !== currentUser?.uid);
            console.log("Filtered Users:", newUsers);
            setUsers(newUsers);
        });
        return () => unsubscribe();
    }, [currentUser?.uid]);

    const handleUserClick = (user) => {
        onSelectUser(user);
        if (window.innerWidth < 768) {
            onClose();
        }
    };

    return (
        <>
            {/* Overlay only shows when sidebar is explicitly opened on mobile with active chat */}
            {selectedUser && (
                <div 
                    className={`fixed inset-0 bg-black bg-opacity-50 z-20 transition-opacity duration-300 md:hidden
                        ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                    onClick={onClose}
                />
            )}

            <div className={`w-full md:w-80 h-screen fixed left-0 top-0 bg-white border-r border-gray-200 
                overflow-y-auto z-30 transition-transform duration-300
                ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Active Users
                    </h2>
                </div>
                <div className="p-4">
                    {users.map(user => (
                        <div
                            key={user.uid}
                            onClick={() => handleUserClick(user)}
                            className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer mb-2 
                                transition-all duration-200 
                                ${selectedUser?.uid === user.uid ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                        >
                            <div className="relative">
                                {user.photoURL ? (
                                    <img
                                        src={user.photoURL}
                                        alt=""
                                        className="w-12 h-12 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-100">
                                        <HiUser className="w-6 h-6 text-gray-600" />
                                    </div>
                                )}
                                <div className="absolute -bottom-1 -right-1">
                                    <HiStatusOnline className="w-5 h-5 text-green-500" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-medium text-gray-800">
                                    {user.name}
                                </span>
                                <span className="text-sm text-gray-500">
                                    Click to chat
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default UserlistSideBar;
