// frontend/src/layouts/DashboardLayout.jsx
import React from 'react';
import Header from '../components/Header';

const DashboardLayout = ({ children, onSyncComplete }) => {
    return (
        <div className="dashboard-layout">
            <Header onSyncComplete={onSyncComplete} />
            <main className="dashboard-content">
                {children}
            </main>
        </div>
    );
};

export default DashboardLayout;
