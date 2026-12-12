import { zodResolver } from '@hookform/resolvers/zod';
import { Head, router } from '@inertiajs/react';
import { Loader2Icon, X } from 'lucide-react';
import { useMemo, useState } from 'react';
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
import { Input } from '@/components/ui/input';
import DashboardLayout from '@/pages/layouts/dashboard-layout';
import type { AboutSection } from '@/types/general';
import type { UpdateAboutSectionImageForm } from '@/validations/about-section-validation';
import { updateAboutSectionImageSchema } from '@/validations/about-section-validation';

export default function Page({ about }: { about: AboutSection }) {
    const { handleSubmit, control, setValue, reset, setError } = useForm({
        resolver: zodResolver(updateAboutSectionImageSchema),
        defaultValues: {
            video_profile_url: about.video_profile_url ?? '',
            founder_image_url: null
        },
    });

    const [file, setFile] = useState<null | File>(null);

    const imagePreview = useMemo(() => {
        if (file) {
            return URL.createObjectURL(file);
        } else if (about.founder_image_url) {
            return `/storage/${about.founder_image_url}`;
        }

        return null;
    }, [about.founder_image_url, file]);

    const [pending, setPending] = useState(false);

    const onSubmit = (data: UpdateAboutSectionImageForm) => {
        setPending(true);
        router.post(
            `/about-sections/${about.id}/edit-image`,
            {
                ...data,
                _method: 'PATCH',
            },
            {
                forceFormData: true,
                onSuccess: () => {
                    toast.success('About Image updated successfully');
                    reset();
                },
                onError: (errors) => {
                    Object.entries(errors).forEach(([field, message]) =>
                        setError(field as keyof UpdateAboutSectionImageForm, {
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

    return (
        <>
            <Head title="Edit About Image" />
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Update About Image</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Form Update About Image</CardTitle>
                    <CardDescription>
                        Update the about image content here, submit the form to
                        save the edited about image
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form
                        onSubmit={handleSubmit((data) => onSubmit(data))}
                        id="update-about-image"
                    >
                        <FieldGroup>
                            <Controller
                                name="video_profile_url"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="label">
                                            Video Profile Url
                                        </FieldLabel>
                                        <Input
                                            id="video_profile_url"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your video profile url here."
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
                                name="founder_image_url"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <>
                                        <Field
                                            data-invalid={fieldState.invalid}
                                        >
                                            <FieldLabel htmlFor="founder_image_url">
                                                Founder Image
                                            </FieldLabel>
                                            <Input
                                                placeholder="Your founder image here."
                                                id="founder_image_url"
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
                                                {`/storage/${about.founder_image_url}` !=
                                                    imagePreview && (
                                                        <X
                                                            className="absolute top-1 right-1 rounded-full bg-secondary text-primary"
                                                            onClick={() => {
                                                                setValue(
                                                                    'founder_image_url',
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
                            form="update-about-image"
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
