import Link from "next/link";

const DashboardLayout = ({ children }) => {
    return (
        <div className="container mx-auto py-10 grid grid-cols-5 gap-10">
            <ul className="flex flex-col gap-2 col-span-1">
                <Link href="/dashboard" className="bg-gray-100 px-4 py-1 rounded-lg">Dashboard</Link>
                <Link href="/dashboard/accounts" className="bg-gray-100 px-4 py-1 rounded-lg">Accounts</Link>
                <Link href="/dashboard/payments" className="bg-gray-100 px-4 py-1 rounded-lg">Payments</Link>
            </ul>
            <div className="bg-gray-100 col-span-4">
                {children}
            </div>
        </div>
    );
};

export default DashboardLayout;