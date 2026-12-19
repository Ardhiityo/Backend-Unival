import { Link, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import ActionLabel from '@/components/common/action-label';
import DataTable from '@/components/common/data-table';
import DropdownAction from '@/components/common/dropdown-action';
import { Button } from '@/components/ui/button';
import { HEADER_TABLE_CONTACTS } from '@/constants/contact-constant';
import { useDataTable } from '@/hooks/use-data-table';
import type { Contact, ContactManagementState } from '@/types/general';
import DialogCreateContact from './dialog-create-contact';
import DialogDeleteContact from './dialog-delete-contact';
import DialogUpdateContact from './dialog-update-contact';

type Props = {
    current_page: number;
    per_page: number;
    data: Contact[];
    total: number;
};

export default function ContactManagement({ props }: { props: Props }) {
    const [selectedAction, setSelectedAction] =
        useState<ContactManagementState>(null);

    const contacts = props.data;
    const total = props.total;

    const { currentPage, currentLimit, handleSetLimit, setCurrentPage } =
        useDataTable();

    const totalPage = useMemo(
        () => Math.ceil(total / currentLimit),
        [total, currentLimit],
    );

    const data = useMemo(() => {
        return contacts.map((item, index) => {
            return [
                currentLimit * (currentPage - 1) + index + 1,
                <span className="text-wrap">{item.email}</span>,
                <span className="text-wrap">{item.phone}</span>,
                <span className="text-wrap">{item.address}</span>,
                <DropdownAction
                    menus={[
                        {
                            label: <ActionLabel type="edit" />,
                            variant: 'default',
                            type: 'button',
                            action: () =>
                                setSelectedAction({
                                    action: 'edit',
                                    contact: item,
                                }),
                        },
                        {
                            label: <ActionLabel type="delete" />,
                            variant: 'destructive',
                            type: 'button',
                            action: () =>
                                setSelectedAction({
                                    action: 'delete',
                                    contact: item,
                                }),
                        },
                    ]}
                />,
            ];
        });
    }, [contacts, currentLimit, currentPage]);

    const onLimitChange = (limit: number) => {
        handleSetLimit(limit);
        router.get(
            '/contacts',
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
            '/contacts',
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
            <section className="flex gap-4 justify-end">
                {total < 1 && (
                    <Button
                        className="w-fit self-end"
                        onClick={() => setSelectedAction({ action: 'create' })}
                    >
                        Add Contact
                    </Button>
                )}
                <Button className="w-fit self-end">
                    <Link href={'/contacts/social-media'}>Social Media</Link>
                </Button>
            </section>

            <DataTable
                headers={HEADER_TABLE_CONTACTS}
                data={data}
                totalPage={totalPage}
                currentPage={currentPage}
                setCurrentPage={onPageChange}
                setCurrentLimit={onLimitChange}
            />
            {selectedAction?.action === 'create' && (
                <DialogCreateContact
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                />
            )}
            {selectedAction?.action === 'edit' && selectedAction.contact && (
                <DialogUpdateContact
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                    contact={selectedAction.contact}
                />
            )}
            {selectedAction?.action === 'delete' && selectedAction.contact && (
                <DialogDeleteContact
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                    contact={selectedAction.contact}
                />
            )}
        </>
    );
}
