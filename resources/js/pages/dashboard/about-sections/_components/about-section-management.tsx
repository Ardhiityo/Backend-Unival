import { Link, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import ActionLabel from '@/components/common/action-label';
import DataTable from '@/components/common/data-table';
import DropwdownAction from '@/components/common/dropdown-action';
import { Button } from '@/components/ui/button';
import { HEADER_TABLE_ABOUT_SECTION } from '@/constants/about-section-constant';
import { useDataTable } from '@/hooks/use-data-table';
import type { AboutSection, AboutSectionManagementState } from '@/types/general';
import DialogDeleteAboutSection from './dialog-delete-about-section';

type Props = {
    current_page: number;
    per_page: number;
    data: AboutSection[];
    total: number;
};

export default function AboutSectionManagement({ props }: { props: Props }) {
    const [selectedAction, setSelectedAction] =
        useState<AboutSectionManagementState>(null);

    const aboutSections = props.data;
    const total = props.total;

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
                <span className='text-wrap'>{item.title}</span>,
                <span className="text-wrap" dangerouslySetInnerHTML={{ __html: item.description }} />,
                <span className='text-wrap'>{item.founder}</span>,
                <p className='text-wrap text-center'>{item.founded_year}</p>,
                <p className='text-wrap text-center'>{item.years_of_service}</p>,
                <p className='text-wrap text-center'>{item.campus_area}</p>,
                <DropwdownAction
                    menus={[
                        {
                            label: <ActionLabel type="edit" />,
                            variant: 'default',
                            type: 'button',
                            action: () => router.visit(`about-sections/${item.id}`)
                        },
                        {
                            label: <ActionLabel type="delete" />,
                            variant: 'destructive',
                            type: 'button',
                            action: () =>
                                setSelectedAction({
                                    action: 'delete',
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
            <section className='flex justify-end gap-4'>
                {total < 1 && (
                    <Button
                        className="w-fit self-end"
                    >
                        <Link href="/about-sections/create">Add About Sections</Link>
                    </Button>
                )}
                {total > 0 && (
                    <>
                        <Button className="w-fit self-end">
                            <Link href="/about-sections/edit-image">Update About Image Sections</Link>
                        </Button>
                        <Button className="w-fit self-end">
                            <Link href="/about-sections/edit-label">Update About Image Label</Link>
                        </Button>
                    </>
                )}
            </section>
            <DataTable
                headers={HEADER_TABLE_ABOUT_SECTION}
                data={data}
                totalPage={totalPage}
                currentPage={currentPage}
                setCurrentPage={onPageChange}
                setCurrentLimit={onLimitChange}
            />
            {selectedAction?.action === 'delete' &&
                selectedAction.aboutSection && (
                    <DialogDeleteAboutSection
                        open={true}
                        setOpen={(value) => setSelectedAction(value)}
                        aboutSection={selectedAction.aboutSection}
                    />
                )}
        </>
    );
}
