import { useEffect, useMemo, useState } from "react";
import customerService from "../../services/customerService";
import complaintService from "../../services/complaintService";


const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

export default function CustomersPage() {
    const [customers, setCustomers] = useState([]);
    const [complaints, setComplaints] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    useEffect(() => {
        loadCustomerData();
    }, []);

    const loadCustomerData = async () => {
        try {
            setLoading(true);
            setError("");

            const [customerData, complaintData] = await Promise.all([
                customerService.getCustomers(),
                complaintService.getAllComplaints(),
            ]);

            setCustomers(customerData);
            setComplaints(complaintData);
        } catch (err) {
            console.error("Customer loading error:", err);
            setError(
                err.response?.data?.detail ||
                "Unable to load customer information."
            );
        } finally {
            setLoading(false);
        }
    };

    const getCustomerName = (customer) =>
        customer.name ||
        customer.full_name ||
        customer.user?.username ||
        "Unnamed Customer";

    const getCustomerEmail = (customer) =>
        customer.email ||
        customer.user?.email ||
        "—";

    const getCustomerComplaints = (customer) =>
        complaints.filter(
            (complaint) => String(complaint.customer) === String(customer.id)
        );

    const filteredCustomers = useMemo(() => {
        const searchText = search.trim().toLowerCase();

        return customers.filter((customer) => {
            const name = getCustomerName(customer).toLowerCase();
            const email = getCustomerEmail(customer).toLowerCase();
            const phone = String(customer.phone || "").toLowerCase();

            return (
                name.includes(searchText) ||
                email.includes(searchText) ||
                phone.includes(searchText)
            );
        });
    }, [customers, search]);

    const customersWithComplaints = new Set(
        complaints.map((complaint) => String(complaint.customer))
    ).size;

    if (loading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <p className="text-sm text-gray-500">Loading customers...</p>
            </div>
        );
    }

    return (
        <div className="w-full min-w-0 space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
                        Customer Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        View customer profiles and their complaint history.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={loadCustomerData}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 sm:w-auto"
                >
                    Refresh
                </button>
            </div>

            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <SummaryCard
                    title="Total Customers"
                    value={customers.length}
                    color="text-indigo-600"
                />

                <SummaryCard
                    title="Total Complaints"
                    value={complaints.length}
                    color="text-blue-600"
                />

                <SummaryCard
                    title="Customers With Complaints"
                    value={customersWithComplaints}
                    color="text-emerald-600"
                />
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Search Customers
                </label>

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name, email or phone..."
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
            </div>

            <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-200 px-4 py-4 sm:px-5">
                    <h2 className="font-semibold text-gray-900">
                        All Customers
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Showing {filteredCustomers.length} of {customers.length} customers
                    </p>
                </div>

                {/* Mobile customer cards */}
                <div className="grid grid-cols-1 gap-3 p-3 md:hidden">
                    {filteredCustomers.map((customer) => {
                        const customerComplaints =
                            getCustomerComplaints(customer);

                        return (
                            <div
                                key={customer.id}
                                className="min-w-0 rounded-xl border border-gray-200 bg-white p-4"
                            >
                                <div className="flex min-w-0 items-start gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-700">
                                        {getCustomerName(customer)
                                            .charAt(0)
                                            .toUpperCase()}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="break-words font-semibold text-gray-900">
                                            {getCustomerName(customer)}
                                        </h3>
                                        <p className="mt-1 break-all text-xs text-gray-500">
                                            {getCustomerEmail(customer)}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-3">
                                    <div className="min-w-0">
                                        <p className="text-xs text-gray-400">
                                            Phone
                                        </p>
                                        <p className="mt-1 break-words text-sm text-gray-700">
                                            {customer.phone || "—"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400">
                                            Complaints
                                        </p>
                                        <span className="mt-1 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                                            {customerComplaints.length}
                                        </span>
                                    </div>

                                    <div className="col-span-2 min-w-0">
                                        <p className="text-xs text-gray-400">
                                            Address
                                        </p>
                                        <p className="mt-1 break-words text-sm text-gray-700">
                                            {customer.address || "—"}
                                        </p>
                                    </div>

                                    <div className="col-span-2">
                                        <p className="text-xs text-gray-400">
                                            Joined
                                        </p>
                                        <p className="mt-1 text-sm text-gray-700">
                                            {formatDate(customer.created_at)}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedCustomer(customer)}
                                    className="mt-4 w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                                >
                                    View Details
                                </button>
                            </div>
                        );
                    })}

                    {filteredCustomers.length === 0 && (
                        <div className="py-10 text-center text-sm text-gray-500">
                            No customers found.
                        </div>
                    )}
                </div>


                <div className="hidden w-full min-w-0 md:block">
                    <table className="w-full table-fixed text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="w-[23%] px-4 py-4">Customer</th>
                                <th className="w-[14%] px-3 py-4">Phone</th>
                                <th className="w-[22%] px-3 py-4">Address</th>
                                <th className="w-[12%] px-3 py-4">Complaints</th>
                                <th className="w-[14%] px-3 py-4">Joined</th>
                                <th className="w-[15%] px-3 py-4">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredCustomers.map((customer) => {
                                const customerComplaints =
                                    getCustomerComplaints(customer);

                                return (
                                    <tr
                                        key={customer.id}
                                        className="transition hover:bg-gray-50"
                                    >
                                        <td className="px-4 py-4">
                                            <p className="break-words font-semibold text-gray-900">
                                                {getCustomerName(customer)}
                                            </p>
                                            <p className="mt-1 break-all text-xs text-gray-500">
                                                {getCustomerEmail(customer)}
                                            </p>
                                        </td>

                                        <td className="break-words px-3 py-4 text-gray-600">
                                            {customer.phone || "—"}
                                        </td>

                                        <td className="px-3 py-4">
                                            <p className="break-words text-gray-600">
                                                {customer.address || "—"}
                                            </p>
                                        </td>

                                        <td className="px-3 py-4">
                                            <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                                                {customerComplaints.length}
                                            </span>
                                        </td>

                                        <td className="px-3 py-4 text-gray-600">
                                            {formatDate(customer.created_at)}
                                        </td>

                                        <td className="px-3 py-4">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setSelectedCustomer(customer)
                                                }
                                                className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                                            >
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}

                            {filteredCustomers.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-5 py-12 text-center text-gray-500"
                                    >
                                        No customers found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {selectedCustomer && (
                <CustomerDetails
                    customer={selectedCustomer}
                    complaints={getCustomerComplaints(selectedCustomer)}
                    customerName={getCustomerName(selectedCustomer)}
                    customerEmail={getCustomerEmail(selectedCustomer)}
                    onClose={() => setSelectedCustomer(null)}
                />
            )}
        </div>
    );
}

function SummaryCard({ title, value, color }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{title}</p>
            <p className={`mt-2 text-3xl font-bold ${color}`}>
                {value}
            </p>
        </div>
    );
}

function CustomerDetails({
    customer,
    complaints,
    customerName,
    customerEmail,
    onClose,
}) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
            onClick={onClose}
        >
            <div
                className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-4 sm:px-6">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                            Customer Details
                        </h2>
                        <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                            Customer profile and complaint history
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                    >
                        ✕
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:gap-4 sm:p-6">
                    <InfoCard label="Customer Name" value={customerName} />
                    <InfoCard label="Email Address" value={customerEmail} />
                    <InfoCard label="Phone Number" value={customer.phone || "—"} />
                    <InfoCard label="Address" value={customer.address || "—"} />

                    <InfoCard
                        label="Joined Date"
                        value={formatDate(customer.created_at)}
                    />

                    <InfoCard
                        label="Total Complaints"
                        value={complaints.length}
                    />
                </div>

                <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
                    <h3 className="font-semibold text-gray-900">
                        Complaint History
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        All complaints submitted by this customer.
                    </p>

                    <div className="mt-4 space-y-3">
                        {complaints.length > 0 ? (
                            complaints.map((complaint) => (
                                <div
                                    key={complaint.id}
                                    className="min-w-0 rounded-xl border border-gray-200 p-4"
                                >
                                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                                        <h4 className="break-words font-semibold text-gray-900">
                                            {complaint.title}
                                        </h4>

                                        <span className="w-fit shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                                            {complaint.status?.replace("_", " ")}
                                        </span>
                                    </div>

                                    <p className="mt-2 break-words text-sm text-gray-600">
                                        {complaint.description}
                                    </p>

                                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
                                        <span>
                                            Priority: {complaint.priority || "—"}
                                        </span>
                                        <span>
                                            Category: {complaint.category || "—"}
                                        </span>
                                        <span>
                                            Date: {formatDate(complaint.created_at)}
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
                                This customer has not submitted any complaints.
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex justify-end border-t border-gray-200 px-4 py-4 sm:px-6">
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800 sm:w-auto"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

function InfoCard({ label, value }) {
    return (
        <div className="min-w-0 rounded-xl bg-gray-50 p-4">
            <p className="text-xs font-medium uppercase text-gray-500">
                {label}
            </p>
            <p className="mt-2 break-words text-sm font-semibold text-gray-900">
                {value}
            </p>
        </div>
    );
}
