import React from 'react';
import { usePage } from '@inertiajs/react';
const ResourceBar = () => {
    const { auth } = usePage().props;
    const gold = auth.user.player_resource?.gold;
    const iron = auth.user.player_resource?.iron;
    const land = auth.user.player_resource?.land;
    const population = auth.user.player_resource?.population;
    const stone = auth.user.player_resource?.stone;
    const wood = auth.user.player_resource?.wood;

    return (
        <div
            aria-label="Player resources"
            className="border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50 border-b"
        >
            <div className="gap-6 max-w-7xl px-4 py-2 sm:px-6 lg:px-8 mx-auto flex items-center justify-center">
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Gold: {gold}
                </span>
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Iron: {iron}
                </span>
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Land: {land}
                </span>
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Population: {population}
                </span>{' '}
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Stone: {stone}
                </span>
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Wood: {wood}
                </span>
            </div>
        </div>
    );
};
export default ResourceBar;
