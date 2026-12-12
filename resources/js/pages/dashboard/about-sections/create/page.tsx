import { zodResolver } from "@hookform/resolvers/zod";
import { Head, router } from '@inertiajs/react';
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Loader2Icon } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { INITIAL_CREATE_ABOUT_SECTION } from "@/constants/about-section-constant";
import DashboardLayout from "@/pages/layouts/dashboard-layout";
import type { CreateAboutSectionForm } from "@/validations/about-section-validation";
import { createAboutSectionSchema } from "@/validations/about-section-validation";
import { RichEditor } from "../_components/rich-editor";

export default function Page() {
    const { handleSubmit, control, reset, setError } = useForm({
        resolver: zodResolver(createAboutSectionSchema),
        defaultValues: INITIAL_CREATE_ABOUT_SECTION
    })

    const [pending, setPending] = useState(false);

    const onSubmit = (data: CreateAboutSectionForm) => {
        setPending(true);
        router.post('/about-sections', data, {
            forceFormData: true,
            onSuccess: () => {
                toast.success('About section added successfully');
                reset();
                router.visit('/about-sections');
            },
            onError: (errors) => {
                Object.entries(errors).forEach(([field, message]) =>
                    setError(field as keyof CreateAboutSectionForm, {
                        message,
                    }),
                );
            },
            onFinish: () => {
                setPending(false);
            },
        });
    }

    const editor = useEditor({
        extensions: [
            StarterKit,
            Underline,
            Link.configure({
                openOnClick: false,
            }),
            Placeholder.configure({
                placeholder: "Write your description here",
            }),
        ],
        content: "<p>Halo dunia!</p>",
    });

    return (
        <>
            <Head title="Create About Section" />
            <h1 className="text-2xl font-semibold">Create About Section</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Form Create About Section</CardTitle>
                    <CardDescription>
                        Create the about section content here, submit the form to save the edited about section
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(data => onSubmit(data))} id="create-about-section">
                        <FieldGroup>
                            <Controller
                                name="title"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="title">Title</FieldLabel>
                                        <Textarea placeholder="Your title here."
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
                                name="founder"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="founder">
                                            Founder
                                        </FieldLabel>
                                        <Input
                                            id="founder"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your founder here."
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
                                name="founded_year"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="founded_year">
                                            Founded Year
                                        </FieldLabel>
                                        <Input
                                            id="founded_year"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your founded year here."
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
                                name="years_of_service"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="years_of_service">
                                            Years of Service
                                        </FieldLabel>
                                        <Input
                                            id="years_of_service"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your years of service here."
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
                                name="campus_area"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="campus_area">
                                            Campus Area <span>(m<sup>2</sup>)</span>
                                        </FieldLabel>
                                        <Input
                                            id="campus_area"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your campus area here."
                                        />
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                        </FieldGroup>
                    </form>
                </CardContent>
                <CardFooter>
                    <Field orientation="horizontal">
                        <Button type="button" variant="outline" onClick={() => reset()}>
                            Reset
                        </Button>
                        <Button type="submit" form="create-about-section" disabled={pending}>
                            {pending ? <Loader2Icon className="animate-spin" /> : "Submit"}
                        </Button>
                    </Field>
                </CardFooter>
            </Card>
        </>
    )
}

Page.layout = (page: React.ReactNode) => (
    <DashboardLayout>{page}</DashboardLayout>
);
