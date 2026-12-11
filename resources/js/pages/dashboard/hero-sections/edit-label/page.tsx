import { Head, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import ActionLabel from '@/components/common/action-label';
import DataTable from '@/components/common/data-table';
import DropwdownAction from '@/components/common/dropdown-action';
import { HEADER_TABLE_HERO_SECTION_LABEL } from '@/constants/hero-section-constant';
import { useDataTable } from '@/hooks/use-data-table';
import DashboardLayout from '@/pages/layouts/dashboard-layout';
import type { HeroSection, HeroSectionManagementState } from '@/types/general';
import DialogUpdateLabelHeroSection from '../_components/dialog-update-label-hero-section';

type Props = {
    hero_sections: {
        current_page: number;
        per_page: number;
        data: HeroSection[];
        total: number;
    };
};

export default function Page(props: Props) {
    const [selectedAction, setSelectedAction] =
        useState<HeroSectionManagementState>(null);

    const heroSections = props.hero_sections.data;
    const total = props.hero_sections.total;

    const { currentPage, currentLimit, handleSetLimit, setCurrentPage } =
        useDataTable();

    const totalPage = useMemo(
        () => Math.ceil(total / currentLimit),
        [total, currentLimit],
    );

    const data = useMemo(() => {
        return heroSections.map((item, index) => {
            return [
                currentLimit * (currentPage - 1) + index + 1,
                <span className="text-wrap">
                    {item.title_label_top_image ?? '-'}
                </span>,
                <span className="text-wrap">
                    {item.description_label_top_image ?? '-'}
                </span>,
                <span className="text-wrap">
                    {item.title_label_bottom_image ?? '-'}
                </span>,
                <span className="text-wrap">
                    {item.description_label_bottom_image ?? '-'}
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
                                    heroSection: item,
                                }),
                        },
                    ]}
                />,
            ];
        });
    }, [heroSections, currentLimit, currentPage]);

    const onLimitChange = (limit: number) => {
        handleSetLimit(limit);
        router.get(
            '/hero-sections',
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
            '/hero-sections',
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
            <h1 className="text-2xl font-semibold">Hero Label Sections</h1>
            <DataTable
                headers={HEADER_TABLE_HERO_SECTION_LABEL}
                data={data}
                totalPage={totalPage}
                currentPage={currentPage}
                setCurrentPage={onPageChange}
                setCurrentLimit={onLimitChange}
            />
            {selectedAction?.action === 'edit' &&
                selectedAction.heroSection && (
                    <DialogUpdateLabelHeroSection
                        open={true}
                        setOpen={(value) => setSelectedAction(value)}
                        heroSection={selectedAction.heroSection}
                    />
                )}
        </>
    );
}

Page.layout = (page: React.ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
