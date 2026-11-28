import ApplicationLogo from '@/Components/ApplicationLogo';
import { Head, Link } from '@inertiajs/react';

export default function Welcome({ canLogin, canRegister }) {
    return (
        <div className="bg-gray-100 dark:bg-gray-900 flex min-h-screen flex-col">
            <Head title="Welcome" />

            {/* Header with Login & Register buttons at top right */}
            <header className="px-6 py-6 lg:grid-cols-3 grid w-full grid-cols-2 items-center">
                <div className="lg:block hidden"></div>
                <div className="lg:flex hidden justify-center"></div>

                <div className="lg:col-start-3 space-x-1 col-start-2 flex items-center justify-self-end">
                    {canLogin && (
                        <Link
                            href={route('login')}
                            className="px-5 py-2.5 bg-gray-800 dark:bg-gray-200 rounded-md font-semibold text-xs text-white dark:text-gray-800 tracking-widest hover:bg-gray-700 dark:hover:bg-white focus:ring-red-500 dark:focus:ring-offset-gray-900 ease-in-out shadow-md inline-flex items-center border border-transparent uppercase transition duration-150 focus:ring-2 focus:ring-offset-2 focus:outline-none"
                        >
                            Log in
                        </Link>
                    )}
                    {canRegister && (
                        <Link
                            href={route('register')}
                            className="px-5 py-2.5 bg-gray-800 dark:bg-gray-200 rounded-md font-semibold text-xs text-white dark:text-gray-800 tracking-widest hover:bg-gray-700 dark:hover:bg-white focus:ring-red-500 dark:focus:ring-offset-gray-900 ease-in-out shadow-md inline-flex items-center border border-transparent uppercase transition duration-150 focus:ring-2 focus:ring-offset-2 focus:outline-none"
                        >
                            Register
                        </Link>
                    )}
                </div>
            </header>

            {/* Content block moved to the top (removed flex-grow & justify-center) */}
            <div className="px-6 py-12 flex flex-col items-center text-center">
                <ApplicationLogo className="h-20 w-20 text-gray-500 fill-current" />

                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-wider">
                    Outpost Zero
                </h1>
                <h2 className="text-red-800 dark:text-red-500 font-medium mb-8 max-w-xl">
                    Focuses on establishing beachheads, managing resources, and
                    expanding territory outward from a single safe zone.
                </h2>
            </div>
        </div>
    );
}
