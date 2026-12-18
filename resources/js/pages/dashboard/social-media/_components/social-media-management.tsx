import { router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import ActionLabel from '@/components/common/action-label';
import DataTable from '@/components/common/data-table';
import DropdownAction from '@/components/common/dropdown-action';
import { Button } from '@/components/ui/button';
import { HEADER_TABLE_SOCIAL_MEDIA } from '@/constants/social-media-constant';
import { useDataTable } from '@/hooks/use-data-table';
import type { SocialMedia, SocialMediaManagementState } from '@/types/general';
import DialogCreateSocialMedia from './dialog-create-social-media';
import DialogDeleteSocialMedia from './dialog-delete-social-media';
import DialogUpdateSocialMedia from './dialog-update-social-media';

type Props = {
    current_page: number;
    per_page: number;
    data: SocialMedia[];
    total: number;
};

export default function SocialMediaManagement({ props }: { props: Props }) {
    const [selectedAction, setSelectedAction] =
        useState<SocialMediaManagementState>(null);

    const socialMedia = props.data;
    const total = props.total;

    const { currentPage, currentLimit, handleSetLimit, setCurrentPage } =
        useDataTable();

    const totalPage = useMemo(
        () => Math.ceil(total / currentLimit),
        [total, currentLimit],
    );

    const data = useMemo(() => {
        return socialMedia.map((item, index) => {
            return [
                currentLimit * (currentPage - 1) + index + 1,
                <span className="text-wrap">{item.name}</span>,
                <span className="text-wrap">{item.url}</span>,
                <DropdownAction
                    menus={[
                        {
                            label: <ActionLabel type="edit" />,
                            variant: 'default',
                            type: 'button',
                            action: () =>
                                setSelectedAction({
                                    action: 'edit',
                                    socialMedia: item,
                                }),
                        },
                        {
                            label: <ActionLabel type="delete" />,
                            variant: 'destructive',
                            type: 'button',
                            action: () =>
                                setSelectedAction({
                                    action: 'delete',
                                    socialMedia: item,
                                }),
                        },
                    ]}
                />,
            ];
        });
    }, [socialMedia, currentLimit, currentPage]);

    const onLimitChange = (limit: number) => {
        handleSetLimit(limit);
        router.get(
            '/contacts/social-media',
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
            '/contacts/social-media',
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
            {total < 3 && (
                <Button
                    className="w-fit self-end"
                    onClick={() => setSelectedAction({ action: 'create' })}
                >
                    Add Social Media
                </Button>
            )}
            <DataTable
                headers={HEADER_TABLE_SOCIAL_MEDIA}
                data={data}
                totalPage={totalPage}
                currentPage={currentPage}
                setCurrentPage={onPageChange}
                setCurrentLimit={onLimitChange}
            />
            {selectedAction?.action === 'create' && (
                <DialogCreateSocialMedia
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                />
            )}
            {selectedAction?.action === 'edit' && (
                <DialogUpdateSocialMedia
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                    socialMedia={selectedAction.socialMedia}
                />
            )}
            {selectedAction?.action === 'delete' && selectedAction.socialMedia && (
                <DialogDeleteSocialMedia
                    open={true}
                    setOpen={(value) => setSelectedAction(value)}
                    socialMedia={selectedAction.socialMedia}
                />
            )}
        </>
    );
}
