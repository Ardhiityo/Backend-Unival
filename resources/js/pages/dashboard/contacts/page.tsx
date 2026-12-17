import { Head } from "@inertiajs/react";
import DashboardLayout from "@/pages/layouts/dashboard-layout";
import type { Contact } from "@/types/general";
import ContactManagement from "./_components/contact-management";

type Props = {
    contacts: {
        current_page: number;
        per_page: number;
        data: Contact[];
        total: number;
    };
};

export default function Page(props: Props) {
    return (
        <>
            <Head title="Services" />
            <h1 className="text-2xl font-semibold">Services</h1>
            <ContactManagement props={props.contacts} />
        </>
    )
}

Page.layout = (page: React.ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
