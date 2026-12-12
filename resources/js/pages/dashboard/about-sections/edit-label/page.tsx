import { Head, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import ActionLabel from '@/components/common/action-label';
import DataTable from '@/components/common/data-table';
import DropwdownAction from '@/components/common/dropdown-action';
import { HEADER_TABLE_ABOUT_SECTION_LABEL } from '@/constants/about-section-constant';
import { useDataTable } from '@/hooks/use-data-table';
import DashboardLayout from '@/pages/layouts/dashboard-layout';
import type { AboutSection, AboutSectionManagementState } from '@/types/general';
import DialogUpdateLabelAboutSection from '../_components/dialog-update-label-about-section';

type Props = {
    about_sections: {
        current_page: number;
        per_page: number;
        data: AboutSection[];
        total: number;
    };
};

export default function Page(props: Props) {
    const [selectedAction, setSelectedAction] =
        useState<AboutSectionManagementState>(null);

    const aboutSections = props.about_sections.data;
    const total = props.about_sections.total;

    const { currentPage, currentLimit, handleSetLimit, setCurrentPage } =
        useDataTable();

    const totalPage = useMemo(
        () => Math.ceil(total / currentLimit),
        [total, currentLimit],
    );

    const data = useMemo(() => {
        return aboutSections.map((item, index) => {
            return [
                currentLimit * (currentPage - 1) + index + 1,
                <span className="text-wrap">
                    {item.founder_label_title ?? '-'}
                </span>,
                <span className="text-wrap">
                    {item.founder_label_description ?? '-'}
                </span>,
                <DropwdownAction
                    menus={[
                        {
                            label: <ActionLabel type="edit" />,
                            variant: 'default',
                            type: 'button',
                            action: () =>
                                setSelectedAction({
                                    action: 'edit',
                                    aboutSection: item,
                                }),
                        },
                    ]}
                />,
            ];
        });
    }, [aboutSections, currentLimit, currentPage]);

    const onLimitChange = (limit: number) => {
        handleSetLimit(limit);
        router.get(
            '/about-sections',
            {
                page: 1,
                limit,
            },
            {
                preserveState: true,
            },
        );
    };

    const onPageChange = (page: number) => {
        setCurrentPage(page);
        router.get(
            '/about-sections',
            {
                page: page,
                limit: currentLimit,
            },
            {
                preserveState: true,
            },
        );
    };

    return (
        <>
            <Head title="Edit Hero Image Label" />
            <h1 className="text-2xl font-semibold">About Label Sections</h1>
            <DataTable
                headers={HEADER_TABLE_ABOUT_SECTION_LABEL}
                data={data}
                totalPage={totalPage}
                currentPage={currentPage}
                setCurrentPage={onPageChange}
                setCurrentLimit={onLimitChange}
            />
            {selectedAction?.action === 'edit' &&
                selectedAction.aboutSection && (
                    <DialogUpdateLabelAboutSection
                        open={true}
                        setOpen={(value) => setSelectedAction(value)}
                        aboutSection={selectedAction.aboutSection}
                    />
                )}
        </>
    );
}

Page.layout = (page: React.ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
