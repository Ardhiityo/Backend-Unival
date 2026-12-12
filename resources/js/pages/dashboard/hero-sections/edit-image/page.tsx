import { zodResolver } from '@hookform/resolvers/zod';
import { Head, router } from '@inertiajs/react';
import {
    Loader2Icon,
    X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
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
import type { HeroSection } from '@/types/general';
import { updateHeroImageSchema } from '@/validations/hero-section-validation';
import type { UpdateHeroImageForm } from '@/validations/hero-section-validation';

export default function Page({ hero_section }: { hero_section: HeroSection }) {
    const { handleSubmit, control, setValue, reset, setError } = useForm({
        resolver: zodResolver(updateHeroImageSchema),
    });

    useEffect(() => {
        if (hero_section?.image_url) {
            setValue('image', null);
        }
    }, [hero_section, setValue]);

    const [file, setFile] = useState<null | File>(null);

    const imagePreview = useMemo(() => {
        if (file) {
            return URL.createObjectURL(file);
        } else if (hero_section.image_url) {
            return `/storage/${hero_section?.image_url}`;
        }

        return null;
    }, [hero_section?.image_url, file]);

    const [pending, setPending] = useState(false);

    const onSubmit = (data: UpdateHeroImageForm) => {
        setPending(true);
        router.post(
            `/hero-sections/${hero_section?.id}/edit-image`,
            {
                ...data,
                _method: 'PATCH',
            },
            {
                forceFormData: true,
                onSuccess: () => {
                    toast.success('Hero Image updated successfully');
                    reset();
                    router.visit('/hero-sections');
                },
                onError: (errors) => {
                    Object.entries(errors).forEach(([field, message]) =>
                        setError(field as keyof UpdateHeroImageForm, {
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
            <Head title="Edit Hero Image" />
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Update Hero Image</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Form Update Hero Image</CardTitle>
                    <CardDescription>
                        Update the hero image content here, submit this form to save the edited hero image
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form
                        onSubmit={handleSubmit((data) => onSubmit(data))}
                        id="create-news"
                    >
                        <FieldGroup>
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
                                                {`/storage/${hero_section.image_url}` !=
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
