import { zodResolver } from '@hookform/resolvers/zod';
import { Head, router, usePage } from '@inertiajs/react';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { format } from 'date-fns';
import {
    BadgeCheckIcon,
    BookMarkedIcon,
    BookmarkIcon,
    ChevronDownIcon,
    Loader2Icon,
    X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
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
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import DashboardLayout from '@/pages/layouts/dashboard-layout';
import { Role, type News } from '@/types/general';
import { updateNewsSchema } from '@/validations/news-validation';
import type { UpdateNewsForm } from '@/validations/news-validation';
import { RichEditor } from '../_components/rich-editor';

export default function Page({ news }: { news: News }) {
    const {
        auth: { user },
    } = usePage().props;

    const { handleSubmit, control, setValue, reset, setError } = useForm({
        resolver: zodResolver(updateNewsSchema),
    });

    useEffect(() => {
        if (news) {
            setValue('title', news.title);
            setValue('date', String(news.date));
            setValue('description', news.description);
            setValue('image', null);
        }
    }, [news, setValue]);

    const [file, setFile] = useState<null | File>(null);

    const imagePreview = useMemo(() => {
        if (file) {
            return URL.createObjectURL(file);
        }

        return `/storage/${news.image_url}`;
    }, [news.image_url, file]);

    const editor = useEditor({
        extensions: [
            StarterKit,
            Underline,
            Link.configure({
                openOnClick: false,
            }),
            Placeholder.configure({
                placeholder: 'Write your description here',
            }),
        ],
        content: '<p>Halo dunia!</p>',
    });

    const [pending, setPending] = useState(false);
    const [open, setOpen] = useState(false);

    const onSubmit = (data: UpdateNewsForm) => {
        setPending(true);
        router.post(
            `/news/${news.id}`,
            {
                ...data,
                _method: 'PUT',
            },
            {
                forceFormData: true,
                onSuccess: () => {
                    toast.success('News updated successfully');
                    reset();
                    router.visit('/news');
                },
                onError: (errors) => {
                    Object.entries(errors).forEach(([field, message]) =>
                        setError(field as keyof UpdateNewsForm, {
                            message,
                        }),
                    );
                },
                onFinish: () => {
                    setPending(false);
                },
            },
        );
    };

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
                    setOpen(false);
                    setPending(false);
                },
            },
        );
    }

    return (
        <>
            <Head title="Edit News" />
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Update News</h1>
                {user.role === Role.admin && (
                    <AlertDialog
                        open={open}
                        onOpenChange={(value) => setOpen(value)}
                    >
                        <AlertDialogTrigger
                            render={
                                <Button variant="default">
                                    {news.is_public ? (
                                        <>
                                            <BookmarkIcon /> Draft
                                        </>
                                    ) : (
                                        <>
                                            <BadgeCheckIcon /> Publish
                                        </>
                                    )}
                                </Button>
                            }
                        />
                        <AlertDialogContent size="sm">
                            <AlertDialogHeader>
                                <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
                                    <BookMarkedIcon />
                                </AlertDialogMedia>
                                <AlertDialogTitle>
                                    Update news?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                    This will change the status to{' '}
                                    {news.is_public ? 'draft' : 'published'}{' '}
                                    {news.title}.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    variant="destructive"
                                    disabled={pending}
                                    onClick={handleChangeStatus}
                                >
                                    {pending ? (
                                        <Loader2Icon className="animate-spin" />
                                    ) : news.is_public ? (
                                        'Draft'
                                    ) : (
                                        'Published'
                                    )}
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                )}
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Form Update News</CardTitle>
                    <CardDescription>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit. Iusto numquam eligendi minima laudantium incidunt
                        nulla ex iure voluptate
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form
                        onSubmit={handleSubmit((data) => onSubmit(data))}
                        id="create-news"
                    >
                        <FieldGroup>
                            <Controller
                                name="date"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="date">
                                            Date
                                        </FieldLabel>
                                        <Popover>
                                            <PopoverTrigger
                                                render={
                                                    <Button
                                                        variant={'outline'}
                                                        data-empty={
                                                            !field.value
                                                        }
                                                        className="w-53 justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
                                                    >
                                                        {field.value ? (
                                                            format(
                                                                field.value,
                                                                'yyyy-MM-dd',
                                                            )
                                                        ) : (
                                                            <span>
                                                                Pick a date
                                                            </span>
                                                        )}
                                                        <ChevronDownIcon data-icon="inline-end" />
                                                    </Button>
                                                }
                                            />
                                            <PopoverContent
                                                className="w-auto p-0"
                                                align="start"
                                            >
                                                <Calendar
                                                    id="date"
                                                    mode="single"
                                                    selected={
                                                        field.value
                                                            ? new Date(
                                                                field.value,
                                                            )
                                                            : undefined
                                                    }
                                                    onSelect={(date) =>
                                                        date
                                                            ? field.onChange(
                                                                format(
                                                                    date,
                                                                    'yyyy-MM-dd',
                                                                ),
                                                            )
                                                            : null
                                                    }
                                                    defaultMonth={new Date()}
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="title"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="title">
                                            Title
                                        </FieldLabel>
                                        <Textarea
                                            placeholder="Your title here."
                                            id="title"
                                            aria-invalid={fieldState.invalid}
                                            autoComplete="off"
                                            {...field}
                                            className="resize-none"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="description"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="description">
                                            Description
                                        </FieldLabel>
                                        <RichEditor
                                            editor={editor}
                                            value={field.value}
                                            onChange={field.onChange}
                                        />
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="image"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <>
                                        <Field
                                            data-invalid={fieldState.invalid}
                                        >
                                            <FieldLabel htmlFor="image">
                                                Image
                                            </FieldLabel>
                                            <Input
                                                placeholder="Your image here."
                                                id="image"
                                                type="file"
                                                accept="image/*"
                                                aria-invalid={
                                                    fieldState.invalid
                                                }
                                                onChange={(e) => {
                                                    const file =
                                                        e.target.files?.[0];

                                                    if (file) {
                                                        field.onChange(file);
                                                        setFile(file);
                                                    }
                                                }}
                                            />
                                            {fieldState.invalid && (
                                                <FieldError
                                                    errors={[fieldState.error]}
                                                />
                                            )}
                                        </Field>
                                        {imagePreview && (
                                            <div className="relative w-fit">
                                                <img
                                                    src={imagePreview}
                                                    className="h-72 rounded-lg"
                                                />
                                                {`/storage/${news.image_url}` !=
                                                    imagePreview && (
                                                        <X
                                                            className="absolute top-1 right-1 rounded-full bg-secondary text-primary"
                                                            onClick={() => {
                                                                setValue(
                                                                    'image',
                                                                    null,
                                                                );
                                                                setFile(null);
                                                            }}
                                                        />
                                                    )}
                                            </div>
                                        )}
                                    </>
                                )}
                            />
                        </FieldGroup>
                    </form>
                </CardContent>
                <CardFooter>
                    <Field orientation="horizontal">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => reset()}
                        >
                            Reset
                        </Button>
                        <Button
                            type="submit"
                            form="create-news"
                            disabled={pending}
                        >
                            {pending ? (
                                <Loader2Icon className="animate-spin" />
                            ) : (
                                'Submit'
                            )}
                        </Button>
                    </Field>
                </CardFooter>
            </Card>
        </>
    );
}

Page.layout = (page: React.ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
