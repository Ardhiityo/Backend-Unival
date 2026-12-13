import { Head } from "@inertiajs/react";
import DashboardLayout from "@/pages/layouts/dashboard-layout";
import type { Vision } from "@/types/general";
import VisionManagement from "./_components/vision-management";

type Props = {
    visions: {
        current_page: number;
        per_page: number;
        data: Vision[];
        total: number;
    };
};

export default function Page(props: Props) {
    return (
        <>
            <Head title="Vision" />
            <h1 className="text-2xl font-semibold">Vision</h1>
            <VisionManagement props={props.visions} />
        </>
    )
}

Page.layout = (page: React.ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
