import React from 'react';

const ResultMessage = ({ type, message }) => {
    const getIcon = () => {
        switch (type) {
            case 'success':
                return '';
            case 'error':
                return '';
            case 'warning':
                return '';
            case 'info':
                return '';
            default:
                return '';
        }
    };

    return (
        <div className={`result-message ${type}`}>
            <span className="result-icon">{getIcon()}</span>
            <span className="result-text">{message}</span>
        </div>
    );
};

export default ResultMessage;