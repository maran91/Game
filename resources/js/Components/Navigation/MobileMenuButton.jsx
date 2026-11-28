import React from 'react';

export default function MobileMenuButton({
    setShowingNavigationDropdown,
    showingNavigationDropdown,
}) {
    return (
        <div className="-me-2 sm:hidden flex items-center">
            <button
                onClick={() =>
                    setShowingNavigationDropdown(
                        (previousState) => !previousState,
                    )
                }
                className="rounded-md p-2 text-gray-400 ease-in-out hover:bg-gray-100 hover:text-gray-500 focus:bg-gray-100 focus:text-gray-500 dark:text-gray-500 dark:hover:bg-gray-900 dark:hover:text-gray-400 dark:focus:bg-gray-900 dark:focus:text-gray-400 inline-flex items-center justify-center transition duration-150 focus:outline-none"
            >
                <svg
                    className="h-6 w-6"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <path
                        className={
                            !showingNavigationDropdown
                                ? 'inline-flex'
                                : 'hidden'
                        }
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 6h16M4 12h16M4 18h16"
                    />
                    <path
                        className={
                            showingNavigationDropdown ? 'inline-flex' : 'hidden'
                        }
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                    />
                </svg>
            </button>
        </div>
    );
}
