import { router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import ActionLabel from '@/components/common/action-label';
import DataTable from '@/components/common/data-table';
import DropwdownAction from '@/components/common/dropdown-action';
import { Button } from '@/components/ui/button';
import { HEADER_TABLE_USERS } from '@/constants/user-constant';
import { useDataTable } from '@/hooks/use-data-table';
import type { User, UserManagementState } from '@/types/general';
import DialogCreateUser from './dialog-create-user';
import DialogDeleteUser from './dialog-delete-user';
import DialogUpdateUser from './dialog-update-user';

type Props = {
    current_page: number;
    per_page: number;
    data: User[];
    total: number;
};

export default function UserManagement({ props }: { props: Props }) {
    const [selectedAction, setSelectedAction] =
        useState<UserManagementState>(null);

    const users = props.data;
    const total = props.total;

    const { currentPage, currentLimit, handleSetLimit, setCurrentPage } =
        useDataTable();

    const totalPage = useMemo(
        () => Math.ceil(total / currentLimit),
        [total, currentLimit],
    );

    const data = useMemo(() => {
        return users.map((item, index) => {
            return [
                currentLimit * (currentPage - 1) + index + 1,
                <span className="text-wrap">{item.name}</span>,
                <span className="text-wrap">{item.email}</span>,
                <span className="text-wrap">
                    {item.role.charAt(0).toUpperCase() + item.role.slice(1)}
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
                                    user: item,
                                }),
                        },
                        {
                            label: <ActionLabel type="delete" />,
                            variant: 'destructive',
                            type: 'button',
                            action: () =>
                                setSelectedAction({
                                    action: 'delete',
                                    user: item,
                                }),
                        },
                    ]}
                />,
            ];
        });
    }, [users, currentLimit, currentPage]);

    const onLimitChange = (limit: number) => {
        handleSetLimit(limit);
        router.get(
            '/users',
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
            '/users',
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
            <Button
                className="w-fit self-end"
                onClick={() => setSelectedAction({ action: 'create' })}
            >
                Add User
            </Button>
            <DataTable
                headers={HEADER_TABLE_USERS}
                data={data}
                totalPage={totalPage}
                currentPage={currentPage}
                setCurrentPage={onPageChange}
                setCurrentLimit={onLimitChange}
            />
            {selectedAction?.action === 'create' && (
                <DialogCreateUser
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                />
            )}
            {selectedAction?.action === 'edit' && selectedAction.user && (
                <DialogUpdateUser
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                    user={selectedAction.user}
                />
            )}
            {selectedAction?.action === 'delete' && selectedAction.user && (
                <DialogDeleteUser
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                    user={selectedAction.user}
                />
            )}
        </>
    );
}
