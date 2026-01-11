import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Initialize DB with Admin User if not present
    useEffect(() => {
        const users = JSON.parse(localStorage.getItem('userDatabase') || '[]');
        const adminExists = users.find(u => u.email === 'admin@gmail.com');

        if (!adminExists) {
            const adminUser = {
                id: 'admin_001',
                name: 'Admin User',
                email: 'admin@gmail.com',
                password: 'admin123',
                isAdmin: true,
                createdAt: new Date().toISOString()
            };
            users.push(adminUser);
            localStorage.setItem('userDatabase', JSON.stringify(users));
        }
    }, []);

    // Load session on startup
    useEffect(() => {
        const session = localStorage.getItem('currentUser');
        if (session) {
            setCurrentUser(JSON.parse(session));
        }
        setLoading(false);
    }, []);

    // Database Utilities
    const getUsers = () => {
        const users = localStorage.getItem('userDatabase');
        return users ? JSON.parse(users) : [];
    };

    const saveUser = (user) => {
        const users = getUsers();
        users.push(user);
        localStorage.setItem('userDatabase', JSON.stringify(users));
    };

    const updateUserPassword = (email, newPassword) => {
        const users = getUsers();
        const userIndex = users.findIndex(u => u.email === email);
        if (userIndex !== -1) {
            users[userIndex].password = newPassword;
            localStorage.setItem('userDatabase', JSON.stringify(users));
            return true;
        }
        return false;
    };

    const findUser = (email) => {
        const users = getUsers();
        return users.find(u => u.email === email);
    };

    // Actions
    const signup = (name, email, password) => {
        return new Promise((resolve, reject) => {
            if (findUser(email)) {
                reject('User with this email already exists');
                return;
            }

            const newUser = {
                id: Date.now().toString(),
                name,
                email,
                password,
                isAdmin: false,
                createdAt: new Date().toISOString()
            };

            saveUser(newUser);
            setCurrentUser(newUser);
            localStorage.setItem('currentUser', JSON.stringify(newUser));
            resolve(newUser);
        });
    };

    const login = (email, password) => {
        return new Promise((resolve, reject) => {
            const user = findUser(email);
            if (user && user.password === password) {
                setCurrentUser(user);
                localStorage.setItem('currentUser', JSON.stringify(user));
                resolve(user);
            } else {
                reject('Invalid email or password');
            }
        });
    };

    const logout = () => {
        setCurrentUser(null);
        localStorage.removeItem('currentUser');
    };

    const resetPassword = (email, newPassword) => {
        return new Promise((resolve, reject) => {
            const user = findUser(email);
            if (!user) {
                reject('No account found with this email');
                return;
            }
            // Simple update logic
            updateUserPassword(email, newPassword);
            resolve('Password updated successfully');
        });
    };

    return (
        <AuthContext.Provider value={{ currentUser, signup, login, logout, resetPassword, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
