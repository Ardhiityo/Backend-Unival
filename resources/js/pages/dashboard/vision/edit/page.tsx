import { zodResolver } from '@hookform/resolvers/zod';
import { Head, router } from '@inertiajs/react';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Loader2Icon } from 'lucide-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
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
import { Textarea } from '@/components/ui/textarea';
import DashboardLayout from '@/pages/layouts/dashboard-layout';
import type { Vision } from '@/types/general';
import type { UpdateVisionForm } from '@/validations/vision-validation';
import { updateVisionSchema } from '@/validations/vision-validation';
import { RichEditor } from '../_components/rich-editor';

export default function Page({ vision }: { vision: Vision }) {
    const { handleSubmit, control, reset, setError } = useForm({
        resolver: zodResolver(updateVisionSchema),
        defaultValues: {
            description: vision.description,
            sub_description: vision.sub_description
        },
    });

    const [pending, setPending] = useState(false);

    const onSubmit = (data: UpdateVisionForm) => {
        setPending(true);
        router.post(
            `/vision/${vision.id}/edit`,
            {
                ...data,
                _method: 'PUT',
            },
            {
                forceFormData: true,
                onSuccess: () => {
                    toast.success('Vision updated successfully');
                    reset();
                    router.visit('/vision');
                },
                onError: (errors) => {
                    Object.entries(errors).forEach(([field, message]) =>
                        setError(field as keyof UpdateVisionForm, {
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

    return (
        <>
            <Head title="Create Vision" />
            <h1 className="text-2xl font-semibold">Update Vision</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Form Update Vision</CardTitle>
                    <CardDescription>
                        Update the vision content here, submit the form to save
                        the updated vision
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form
                        onSubmit={handleSubmit((data) => onSubmit(data))}
                        id="update-vision"
                    >
                        <FieldGroup>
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
                                name="sub_description"
                                control={control}
                                render={({ field, fieldState }) =>
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="sub_description">Sub Description</FieldLabel>
                                        <Textarea
                                            id="sub_description"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your sub description here."
                                            className="resize-none"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                }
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
                            form="update-vision"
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
