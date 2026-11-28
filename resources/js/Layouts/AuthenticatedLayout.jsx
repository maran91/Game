import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import ResourceBar from '@/Components/ResourceBar';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const pages = [
        { id: 1, name: 'Dashboard', route: 'dashboard' },
        { id: 2, name: 'Army', route: 'army' },
        { id: 3, name: 'WorldMap', route: 'worldMap' },
        { id: 4, name: 'Expeditions', route: 'expeditions' },
    ];
    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    return (
        <div className="bg-gray-100 dark:bg-gray-900 min-h-screen">
            <nav className="border-gray-100 bg-white dark:border-gray-700 dark:bg-gray-800 border-b">
                <div className="max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto">
                    <div className="h-16 flex justify-between">
                        <div className="flex">
                            <div className="flex shrink-0 items-center">
                                <Link href="/">
                                    <ApplicationLogo className="h-9 text-gray-800 dark:text-gray-200 block w-auto fill-current" />
                                </Link>
                            </div>
                            {pages.map((page) => (
                                <div
                                    key={page.id}
                                    className="space-x-8 sm:-my-px sm:ms-10 sm:flex hidden"
                                >
                                    <NavLink
                                        href={route(page.route)}
                                        active={route().current(page.route)}
                                    >
                                        {page.name}
                                    </NavLink>
                                </div>
                            ))}
                        </div>

                        <div className="sm:ms-6 sm:flex sm:items-center hidden">
                            <div className="ms-3 relative">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <span className="rounded-md inline-flex">
                                            <button
                                                type="button"
                                                className="rounded-md bg-white px-3 py-2 text-sm font-medium leading-4 text-gray-500 ease-in-out hover:text-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:text-gray-300 inline-flex items-center border border-transparent transition duration-150 focus:outline-none"
                                            >
                                                {user.name}

                                                <svg
                                                    className="-me-0.5 ms-2 h-4 w-4"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </span>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content>
                                        <Dropdown.Link
                                            href={route('profile.edit')}
                                        >
                                            Profile
                                        </Dropdown.Link>
                                        <Dropdown.Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                        >
                                            Log Out
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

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
                                            showingNavigationDropdown
                                                ? 'inline-flex'
                                                : 'hidden'
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div
                    className={
                        (showingNavigationDropdown ? 'block' : 'hidden') +
                        ' sm:hidden'
                    }
                >
                    <div className="space-y-1 pb-3 pt-2">
                        <ResponsiveNavLink
                            href={route('dashboard')}
                            active={route().current('dashboard')}
                        >
                            Dashboard
                        </ResponsiveNavLink>
                    </div>
                    <div className="space-y-1 pb-3 pt-2">
                        <ResponsiveNavLink
                            href={route('army')}
                            active={route().current('army')}
                        >
                            Army
                        </ResponsiveNavLink>
                    </div>

                    <div className="border-gray-200 pb-1 pt-4 dark:border-gray-600 border-t">
                        <div className="px-4">
                            <div className="text-base font-medium text-gray-800 dark:text-gray-200">
                                {user.name}
                            </div>
                            <div className="text-sm font-medium text-gray-500">
                                {user.email}
                            </div>
                        </div>

                        <div className="mt-3 space-y-1">
                            <ResponsiveNavLink href={route('profile.edit')}>
                                Profile
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                method="post"
                                href={route('logout')}
                                as="button"
                            >
                                Log Out
                            </ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>
            <ResourceBar money={100} />
            {header && (
                <header className="bg-white shadow dark:bg-gray-800">
                    <div className="max-w-7xl px-4 py-6 sm:px-6 lg:px-8 mx-auto">
                        {header}
                    </div>
                </header>
            )}

            <main>{children}</main>
        </div>
    );
}
