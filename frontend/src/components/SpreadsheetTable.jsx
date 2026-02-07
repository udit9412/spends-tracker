// frontend/src/components/SpreadsheetTable.jsx
import React from 'react';
import { spreadsheetService } from '../services/api';

const SpreadsheetTable = ({ rows, loading, error }) => {
    if (loading) return <div className="loader">Loading transaction data...</div>;
    if (error) return <div className="error-msg">{error}</div>;
    if (!rows || rows.length === 0) return <div className="empty-state">No transactions found. Start by clicking Sync Now!</div>;

    const [headers, ...data] = rows;

    return (
        <div className="table-wrapper card">
            <h2>Recent Transactions</h2>
            <div className="scroll-container">
                <table>
                    <thead>
                        <tr>
                            {headers.map((h, i) => <th key={i}>{h}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, i) => (
                            <tr key={i}>
                                {row.map((cell, j) => <td key={j}>{cell}</td>)}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SpreadsheetTable;
