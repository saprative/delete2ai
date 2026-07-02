import * as React from 'react';

export const Button = ({ children, onClick }: { children: React.ReactNode, onClick?: () => void }) => {
    return (
        <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            onClick={onClick}
        >
            {children}
        </button>
    );
};

export const Card = ({ children, title }: { children: React.ReactNode, title?: string }) => {
    return (
        <div className="border rounded-lg shadow-sm p-4 bg-white">
            {title && <h3 className="font-bold mb-2">{title}</h3>}
            <div>{children}</div>
        </div>
    )
}
