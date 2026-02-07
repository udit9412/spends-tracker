// frontend/src/components/Header.jsx
import React, { useState } from 'react';
import { RefreshCw, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { spreadsheetService } from '../services/api';

const Header = ({ onSyncComplete }) => {
    const { user, logout } = useAuth();
    const [isSyncing, setIsSyncing] = useState(false);

    const handleSync = async () => {
        setIsSyncing(true);
        try {
            await spreadsheetService.triggerSync();
            if (onSyncComplete) onSyncComplete();
        } catch (err) {
            alert('Sync failed');
        } finally {
            setIsSyncing(false);
        }
    };

    return (
        <header className="app-header">
            <div className="logo">Gmail Reader</div>

            <div className="header-actions">
                <button className="sync-btn" onClick={handleSync} disabled={isSyncing}>
                    <RefreshCw size={18} className={isSyncing ? 'spinning' : ''} />
                    {isSyncing ? 'Syncing...' : 'Sync Now'}
                </button>

                <div className="user-profile">
                    {user?.profilePicture ? (
                        <img src={user.profilePicture} alt={user.name} className="avatar" />
                    ) : (
                        <User size={24} />
                    )}
                    <span className="user-name">{user?.name}</span>
                    <button className="logout-btn" onClick={logout}>
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
