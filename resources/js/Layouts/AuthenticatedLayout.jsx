import ResourceBar from '@/Components/ResourceBar';
import DesktopNav from '@/Components/Navigation/DesktopNav';

export default function AuthenticatedLayout({ header, children }) {
    return (
        <div className="bg-gray-100 dark:bg-gray-900 min-h-screen">
            <DesktopNav />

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
