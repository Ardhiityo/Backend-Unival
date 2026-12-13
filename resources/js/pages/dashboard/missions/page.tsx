import { Head } from "@inertiajs/react";
import DashboardLayout from "@/pages/layouts/dashboard-layout";
import type { Mission } from "@/types/general";
import MissionManagement from "./_components/mission-management";

type Props = {
    missions: {
        current_page: number;
        per_page: number;
        data: Mission[];
        total: number;
    };
};

export default function Page(props: Props) {
    return (
        <>
            <Head title="Missions" />
            <h1 className="text-2xl font-semibold">Missions</h1>
            <MissionManagement props={props.missions} />
        </>
    )
}

Page.layout = (page: React.ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
