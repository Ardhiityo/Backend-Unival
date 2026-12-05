import { Link, router, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { BadgeCheckIcon, BookmarkIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import ActionLabel from '@/components/common/action-label';
import DataTable from '@/components/common/data-table';
import DropwdownAction from '@/components/common/dropdown-action';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { HEADER_TABLE_NEWS } from '@/constants/news-constant';
import { useDataTable } from '@/hooks/use-data-table';
import { Role } from '@/types/general';
import type { News, NewsManagementState } from '@/types/general';
import DialogDeleteNews from './dialog-delete-news';
import DialogUpdateStatusNews from './dialog-update-status-news';

type Props = {
    current_page: number;
    per_page: number;
    data: News[];
    total: number;
};

export default function NewsManagement({ props }: { props: Props }) {
    const {
        auth: { user },
    } = usePage().props;

    const [selectedAction, setSelectedAction] =
        useState<NewsManagementState>(null);

    const news = props.data;
    const total = props.total;

    const {
        currentPage,
        currentLimit,
        handleSetLimit,
        setCurrentPage,
        handleSearchInput,
    } = useDataTable();

    const totalPage = useMemo(
        () => Math.ceil(total / currentLimit),
        [total, currentLimit],
    );

    const data = useMemo(() => {
        return news.map((item, index) => {
            return [
                currentLimit * (currentPage - 1) + index + 1,
                <span className="text-wrap">{item.title}</span>,
                format(item.date, 'yyyy-MM-d'),
                item.is_public ? (
                    <Badge variant="secondary">
                        <BadgeCheckIcon data-icon="inline-start" />
                        Published
                    </Badge>
                ) : (
                    <Badge variant="secondary">
                        <BookmarkIcon data-icon="inline-end" />
                        Draft
                    </Badge>
                ),
                <DropwdownAction
                    menus={
                        user.role === Role.admin
                            ? [
                                {
                                    label: <ActionLabel type="edit" />,
                                    variant: 'default',
                                    type: 'button',
                                    action: () =>
                                        router.visit(`/news/${item.id}`),
                                },
                                item.is_public
                                    ? {
                                        label: <ActionLabel type="draft" />,
                                        variant: 'default',
                                        type: 'button',
                                        action: () =>
                                            setSelectedAction({
                                                action: 'draft',
                                                news: item,
                                            }),
                                    }
                                    : {
                                        label: (
                                            <ActionLabel type="publish" />
                                        ),
                                        variant: 'default',
                                        type: 'button',
                                        action: () =>
                                            setSelectedAction({
                                                action: 'publish',
                                                news: item,
                                            }),
                                    },
                                {
                                    label: <ActionLabel type="delete" />,
                                    variant: 'destructive',
                                    type: 'button',
                                    action: () =>
                                        setSelectedAction({
                                            action: 'delete',
                                            news: item,
                                        }),
                                },
                            ]
                            : [
                                {
                                    label: <ActionLabel type="edit" />,
                                    variant: 'default',
                                    type: 'button',
                                    action: () =>
                                        router.visit(`/news/${item.id}`),
                                },
                            ]
                    }
                />,
            ];
        });
    }, [news, currentLimit, currentPage, user.role]);

    const onLimitChange = (limit: number) => {
        handleSetLimit(limit);
        router.get(
            '/news',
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
            '/news',
            {
                page: page,
                limit: currentLimit,
            },
            {
                preserveState: true,
            },
        );
    };

    const onSearchInputChange = (input: string) => {
        handleSearchInput(input);
        router.get(
            '/news',
            {
                search: input,
                page: 1,
                limit: currentLimit,
            },
            {
                preserveState: true,
            },
        );
    };

    return (
        <>
            <div className="flex flex-col gap-5">
                <Button className="w-fit self-end">
                    <Link href="/news/create">Add News</Link>
                </Button>
                <div>
                    <Field orientation="horizontal">
                        <Input
                            type="search"
                            placeholder="Search Title..."
                            onChange={(e) => onSearchInputChange(e.target.value)}
                        />
                    </Field>
                </div>
            </div>
            <DataTable
                headers={HEADER_TABLE_NEWS}
                data={data}
                totalPage={totalPage}
                currentPage={currentPage}
                setCurrentPage={onPageChange}
                setCurrentLimit={onLimitChange}
            />
            {selectedAction?.action === 'delete' && selectedAction.news && (
                <DialogDeleteNews
                    open={true}
                    news={selectedAction.news}
                    setOpen={(value) => setSelectedAction(value)}
                />
            )}
            {(selectedAction?.action === 'draft' ||
                selectedAction?.action === 'publish') &&
                selectedAction.news && (
                    <DialogUpdateStatusNews
                        open={true}
                        news={selectedAction.news}
                        setOpen={(value) => setSelectedAction(value)}
                    />
                )}
        </>
    );
}
