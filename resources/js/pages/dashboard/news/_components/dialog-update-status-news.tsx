import { router } from '@inertiajs/react';
import { BookMarkedIcon, Loader2Icon } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import type { News } from '@/types/general';

type Props = {
    open: boolean;
    setOpen: (value: null) => void;
    news: News;
};

export default function DialogUpdateStatusNews({ open, setOpen, news }: Props) {
    const [pending, setPending] = useState(false);

    function handleChangeStatus() {
        setPending(true);
        router.patch(
            `/news/${news.id}/update-status`,
            {
                is_public: news.is_public ? false : true,
            },
            {
                onSuccess: () => toast.success('Success to updated the news'),
                onError: (message) => {
                    if (message.general) {
                        toast.error(message.general);
                    }
                },
                onFinish: () => {
                    setOpen(null);
                    setPending(false);
                },
            },
        );
    }

    return (
        <AlertDialog open={open} onOpenChange={() => setOpen(null)}>
            <AlertDialogContent size="sm">
                <AlertDialogHeader>
                    <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                        <BookMarkedIcon />
                    </AlertDialogMedia>
                    <AlertDialogTitle>Update news?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will change the status to{' '}
                        {news.is_public ? 'draft' : 'published'} {news.title}.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel variant="outline">
                        Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                        variant="destructive"
                        disabled={pending}
                        onClick={handleChangeStatus}
                    >
                        {pending ? (
                            <Loader2Icon className="animate-spin" />
                        ) : (
                            news.is_public ? 'Draft' : 'Published'
                        )}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
