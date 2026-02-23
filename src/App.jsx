import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Login from './components/Login';
import EmployeeList from './components/EmployeeList';
import EmployeeDetails from './components/EmployeeDetails';
import PhotoResult from './components/PhotoResult';
import DashboardCharts from './components/DashboardCharts';

const ProtectedRoute = ({ children }) => {
    const { user } = useAppContext();
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/list" element={
                <ProtectedRoute>
                    <EmployeeList />
                </ProtectedRoute>
            } />
            <Route path="/employee/:id" element={
                <ProtectedRoute>
                    <EmployeeDetails />
                </ProtectedRoute>
            } />
            <Route path="/stats" element={
                <ProtectedRoute>
                    <DashboardCharts />
                </ProtectedRoute>
            } />
            <Route path="/photo-result" element={
                <ProtectedRoute>
                    <PhotoResult />
                </ProtectedRoute>
            } />
            <Route path="/" element={<Navigate to="/list" replace />} />
        </Routes>
    );
};

function App() {
    return (
        <AppProvider>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </AppProvider>
    );
}

export default App;
