import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
    const { currentUser } = useAuth();

    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    // Check if user is admin (email check as per requirement)
    if (currentUser.email !== 'admin@gmail.com') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-100">
                <div className="bg-white p-8 rounded-lg shadow-lg max-w-md text-center">
                    <h1 className="text-2xl font-bold text-red-600 mb-2">Access Denied</h1>
                    <p className="text-slate-600 mb-6">You do not have permission to view the Admin Dashboard.</p>
                    <Navigate to="/" />
                </div>
            </div>
        );
    }

    return children;
};

export default AdminRoute;
