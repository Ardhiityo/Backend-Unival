import { Link, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import ActionLabel from '@/components/common/action-label';
import DataTable from '@/components/common/data-table';
import DropwdownAction from '@/components/common/dropdown-action';
import { Button } from '@/components/ui/button';
import { HEADER_TABLE_VISION } from '@/constants/vision-constant';
import { useDataTable } from '@/hooks/use-data-table';
import type { Vision, VisionManagementState } from '@/types/general';
import DialogDeleteVision from './dialog-delete-vision';

type Props = {
    current_page: number;
    per_page: number;
    data: Vision[];
    total: number;
};

export default function VisionManagement({ props }: { props: Props }) {
    const [selectedAction, setSelectedAction] =
        useState<VisionManagementState>(null);

    const visions = props.data;
    const total = props.total;

    const { currentPage, currentLimit, handleSetLimit, setCurrentPage } =
        useDataTable();

    const totalPage = useMemo(
        () => Math.ceil(total / currentLimit),
        [total, currentLimit],
    );

    const data = useMemo(() => {
        return visions.map((item, index) => {
            return [
                currentLimit * (currentPage - 1) + index + 1,
                <span
                    className="text-wrap"
                    dangerouslySetInnerHTML={{ __html: item.description }}
                />,
                <span className="text-wrap">{item.sub_description}</span>,
                <DropwdownAction
                    menus={[
                        {
                            label: <ActionLabel type="edit" />,
                            variant: 'default',
                            type: 'button',
                            action: () => router.visit(`/vision/${item.id}`),
                        },
                        {
                            label: <ActionLabel type="delete" />,
                            variant: 'destructive',
                            type: 'button',
                            action: () =>
                                setSelectedAction({
                                    action: 'delete',
                                    vision: item,
                                }),
                        },
                    ]}
                />,
            ];
        });
    }, [visions, currentLimit, currentPage]);

    const onLimitChange = (limit: number) => {
        handleSetLimit(limit);
        router.get(
            '/vision',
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
            '/vision',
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
            {total < 1 && (
                <Button className="w-fit self-end">
                    <Link href={'/vision/create'}>Add Vision</Link>
                </Button>
            )}
            {total > 0 && (
                <Button className="w-fit self-end">
                    <Link href={'/vision/missions'}>Missions</Link>
                </Button>
            )}
            <DataTable
                headers={HEADER_TABLE_VISION}
                data={data}
                totalPage={totalPage}
                currentPage={currentPage}
                setCurrentPage={onPageChange}
                setCurrentLimit={onLimitChange}
            />
            {selectedAction?.action === 'delete' && selectedAction.vision && (
                <DialogDeleteVision
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                    vision={selectedAction.vision}
                />
            )}
        </>
    );
}
