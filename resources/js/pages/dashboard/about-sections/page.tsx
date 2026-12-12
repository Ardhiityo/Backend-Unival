import { Head } from "@inertiajs/react";
import DashboardLayout from "@/pages/layouts/dashboard-layout";
import type { AboutSection } from "@/types/general";
import AboutSectionManagement from "./_components/about-section-management";

type Props = {
    about_sections: {
        current_page: number;
        per_page: number;
        data: AboutSection[];
        total: number;
    };
};

export default function Page(props: Props) {
    return (
        <>
            <Head title="Hero Sections" />
            <h1 className="text-2xl font-semibold">About Sections</h1>
            <AboutSectionManagement props={props.about_sections} />
        </>
    )
}

Page.layout = (page: React.ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
