import { Head } from "@inertiajs/react";
import DashboardLayout from "@/pages/layouts/dashboard-layout";
import type { User } from "@/types/general";
import UserManagement from "./_components/user-management";

type Props = {
    users: {
        current_page: number;
        per_page: number;
        data: User[];
        total: number;
    };
};

export default function Page(props: Props) {
    return (
        <>
            <Head title="Users" />
            <h1 className="text-2xl font-semibold">Users</h1>
            <UserManagement props={props.users} />
        </>
    )
}

Page.layout = (page: React.ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
