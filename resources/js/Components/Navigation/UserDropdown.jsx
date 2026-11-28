import React from 'react';
import UserDropDownLogo from './UserDropdownLogo';
import Dropdown from '@/Components/Dropdown';
import { usePage } from '@inertiajs/react';
export default function UserDropdown() {
    const user = usePage().props.auth.user;

    return (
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
                                <UserDropDownLogo />
                            </button>
                        </span>
                    </Dropdown.Trigger>

                    <Dropdown.Content>
                        <Dropdown.Link href={route('profile.edit')}>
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
    );
}
