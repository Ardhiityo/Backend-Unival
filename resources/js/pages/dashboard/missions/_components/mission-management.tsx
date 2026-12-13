import { router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import ActionLabel from '@/components/common/action-label';
import DataTable from '@/components/common/data-table';
import DropwdownAction from '@/components/common/dropdown-action';
import { Button } from '@/components/ui/button';
import { HEADER_TABLE_MISSION } from '@/constants/mission-constant';
import { useDataTable } from '@/hooks/use-data-table';
import type { Mission, MissionManagementState } from '@/types/general';
import DialogCreateMission from './dialog-create-mission';
import DialogDeleteMission from './dialog-delete-mission';
import DialogUpdateMission from './dialog-update-mission';

type Props = {
    current_page: number;
    per_page: number;
    data: Mission[];
    total: number;
};

export default function MissionManagement({ props }: { props: Props }) {
    const [selectedAction, setSelectedAction] =
        useState<MissionManagementState>(null);

    const missions = props.data;
    const total = props.total;

    const { currentPage, currentLimit, handleSetLimit, setCurrentPage } =
        useDataTable();

    const totalPage = useMemo(
        () => Math.ceil(total / currentLimit),
        [total, currentLimit],
    );

    const data = useMemo(() => {
        return missions.map((item, index) => {
            return [
                currentLimit * (currentPage - 1) + index + 1,
                <span className="text-wrap">{item.title}</span>,
                <span className="text-wrap">{item.description}</span>,
                <p className="text-center text-wrap">{item.sort_order}</p>,
                <DropwdownAction
                    menus={[
                        {
                            label: <ActionLabel type="edit" />,
                            variant: 'default',
                            type: 'button',
                            action: () =>
                                setSelectedAction({
                                    action: 'edit',
                                    mission: item,
                                }),
                        },
                        {
                            label: <ActionLabel type="delete" />,
                            variant: 'destructive',
                            type: 'button',
                            action: () =>
                                setSelectedAction({
                                    action: 'delete',
                                    mission: item,
                                }),
                        },
                    ]}
                />,
            ];
        });
    }, [missions, currentLimit, currentPage]);

    const onLimitChange = (limit: number) => {
        handleSetLimit(limit);
        router.get(
            '/missions',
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
            '/missions',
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
            {total < 6 && (
                <Button
                    className="w-fit self-end"
                    onClick={() => setSelectedAction({ action: 'create' })}
                >
                    Add Missions
                </Button>
            )}
            <DataTable
                headers={HEADER_TABLE_MISSION}
                data={data}
                totalPage={totalPage}
                currentPage={currentPage}
                setCurrentPage={onPageChange}
                setCurrentLimit={onLimitChange}
            />
            {selectedAction?.action === "create" &&
                <DialogCreateMission
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                />
            }
            {selectedAction?.action === "edit" &&
                <DialogUpdateMission
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                    mission={selectedAction.mission}
                />
            }
            {selectedAction?.action === 'delete' && selectedAction.mission && (
                <DialogDeleteMission
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                    mission={selectedAction.mission}
                />
            )}
        </>
    );
}
