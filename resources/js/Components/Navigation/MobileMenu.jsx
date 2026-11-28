import React from 'react';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { usePage } from '@inertiajs/react';
import pages from '@/Components/Navigation/navigation';

export default function MobileMenu() {
    const { auth } = usePage().props;
    const user = auth.user;

    return (
        <>
            {pages.map((page) => (
                <div className="space-y-1 pb-3 pt-2" key={page.id}>
                    <ResponsiveNavLink href={page.route}>
                        {page.name}
                    </ResponsiveNavLink>
                </div>
            ))}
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
        </>
    );
}
