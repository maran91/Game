import React from 'react';

const ResourceBar = ({ money }) => {
    return (
        <div
            aria-label="Player resources"
            className="border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50 border-b"
        >
            <div className="gap-6 max-w-7xl px-4 py-2 sm:px-6 lg:px-8 mx-auto flex items-center justify-center">
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Money: {money}
                </span>
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Soldiers: {money}
                </span>
            </div>
        </div>
    );
};
export default ResourceBar;
