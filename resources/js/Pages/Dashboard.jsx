import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ resources }) {
    const resourceTypes = [
        { key: 'gold', label: 'Gold' },
        { key: 'land', label: 'Land' },
        { key: 'stone', label: 'Stone' },
        { key: 'wood', label: 'Wood' },
        { key: 'iron', label: 'Iron' },
    ];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl sm:px-6 lg:px-8 mx-auto">
                    <div className="bg-white shadow-sm sm:rounded-lg dark:bg-gray-800 overflow-hidden">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            You're logged in!
                        </div>
                    </div>
                    <section className="mt-6 bg-white shadow-sm sm:rounded-lg dark:bg-gray-800 overflow-hidden">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <h3 className="text-lg font-medium">
                                Player resources
                            </h3>
                            {resources ? (
                                <dl className="mt-4 gap-4 sm:grid-cols-3 lg:grid-cols-5 grid grid-cols-2">
                                    {resourceTypes.map(({ key, label }) => (
                                        <div
                                            key={key}
                                            className="rounded-lg bg-gray-50 p-4 dark:bg-gray-700"
                                        >
                                            <dt className="text-sm text-gray-600 dark:text-gray-300">
                                                {label}
                                            </dt>
                                            <dd className="mt-1 text-xl font-semibold">
                                                {resources[key]}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            ) : (
                                <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                                    Resource data has not been created for this
                                    player yet.
                                </p>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
