import React from 'react';
import ApplicationLogo from '../ApplicationLogo';
import UserDropdown from '@/Components/Navigation/UserDropdown.jsx';
import { Link } from '@inertiajs/react';
import MobileMenuButton from '@/Components/Navigation/MobileMenu';
import NavLink from '@/Components/NavLink';
import MobileMenu from '@/Components/Navigation/MobileMenu';
import pages from '@/Components/Navigation/navigation.js';
import { useState } from 'react';

export default function DesktopNav() {
    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    return (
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
                    <UserDropdown />
                    <MobileMenuButton
                        showingNavigationDropdown={showingNavigationDropdown}
                        setShowingNavigationDropdown={
                            setShowingNavigationDropdown
                        }
                    />
                </div>
            </div>

            <div
                className={
                    (showingNavigationDropdown ? 'block' : 'hidden') +
                    ' sm:hidden'
                }
            >
                <MobileMenu />
            </div>
        </nav>
    );
}
