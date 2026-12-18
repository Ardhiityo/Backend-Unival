import { Head } from "@inertiajs/react";
import DashboardLayout from "@/pages/layouts/dashboard-layout";
import type {  SocialMedia } from '@/types/general';
import SocialMediaManagement from './_components/social-media-management';

type Props = {
    social_media: {
        current_page: number;
        per_page: number;
        data: SocialMedia[];
        total: number;
    };
};

export default function Page(props: Props) {
    return (
        <>
            <Head title="Social Media" />
            <h1 className="text-2xl font-semibold">Social Media</h1>
            <SocialMediaManagement props={props.social_media} />
        </>
    );
}

Page.layout = (page: React.ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
