// frontend/src/pages/SheetViewer.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { spreadsheetService } from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';
import SpreadsheetTable from '../components/SpreadsheetTable';
import GoogleConnectIntro from '../components/GoogleConnectIntro';

const SheetViewer = () => {
    const { hasToken, isTokenLoaded } = useAuth();
    const [sheetData, setSheetData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        if (!hasToken) {
            setLoading(false);
            return;
        }

        setLoading(true);
        try {
            const { data } = await spreadsheetService.getSheetData();
            setSheetData(data.rows);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to fetch spreadsheet data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isTokenLoaded) {
            fetchData();
        }
    }, [isTokenLoaded, hasToken]);

    if (!isTokenLoaded) {
        return (
            <div className="loader-container">
                Verifying Google connection...
            </div>
        );
    }

    return (
        <DashboardLayout onSyncComplete={fetchData}>
            <div className="content">
                {!hasToken ? (
                    <GoogleConnectIntro />
                ) : (
                    <SpreadsheetTable
                        rows={sheetData}
                        loading={loading}
                        error={error}
                    />
                )}
            </div>
        </DashboardLayout>
    );
};

export default SheetViewer;
