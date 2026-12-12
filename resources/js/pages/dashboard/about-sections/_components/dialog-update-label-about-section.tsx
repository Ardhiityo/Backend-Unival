import { zodResolver } from '@hookform/resolvers/zod';
import { router } from '@inertiajs/react';
import { Loader2Icon } from 'lucide-react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import type { AboutSection } from '@/types/general';
import type { UpdateAboutSectionLabelForm } from '@/validations/about-section-validation';
import { updateAboutSectionLabelSchema } from '@/validations/about-section-validation';

type Props = {
    open: boolean;
    setOpen: (value: null) => void;
    aboutSection: AboutSection;
};

export default function DialogUpdateLabelAboutSection(props: Props) {
    const { open, setOpen, aboutSection } = props;
    const [pending, setPending] = useState(false);

    const { handleSubmit, control, reset, setError } = useForm({
        resolver: zodResolver(updateAboutSectionLabelSchema),
        defaultValues: {
            founder_label_title: aboutSection.founder_label_title ?? '',
            founder_label_description: aboutSection.founder_label_description ?? ''
        }
    });

    const onSubmit = (data: UpdateAboutSectionLabelForm) => {
        setPending(true);
        router.post(
            `/about-sections/${aboutSection.id}/edit-label`,
            {
                ...data,
                _method: 'PATCH',
            },
            {
                forceFormData: true,
                onSuccess: () => {
                    toast.success('About section label updated successfully');
                    reset();
                    setOpen(null);
                },
                onError: (errors) => {
                    Object.entries(errors).forEach(([field, message]) =>
                        setError(field as keyof UpdateAboutSectionLabelForm, {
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
        <Dialog open={open} onOpenChange={() => setOpen(null)}>
            <form
                onSubmit={handleSubmit((data) => onSubmit(data))}
                id="update-about-label-section"
            >
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Update Hero Label Section</DialogTitle>
                        <DialogDescription>
                            Make change hero section label here. Click save when
                            you&apos;re done.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                        <FieldGroup>
                            <Controller
                                name="founder_label_title"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="founder_label_title">
                                            Founder Label Title
                                        </FieldLabel>
                                        <Input
                                            id="founder_label_title"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your founder label title here."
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
                                name="founder_label_description"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="founder_label_description">
                                            Founder Label Description
                                        </FieldLabel>
                                        <Input
                                            id="founder_label_description"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your founder label description here."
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
                    </div>
                    <DialogFooter>
                        <DialogClose
                            render={<Button variant="outline">Cancel</Button>}
                        />
                        <Button
                            type="submit"
                            form="update-about-label-section"
                            disabled={pending}
                        >
                            {pending ? (
                                <Loader2Icon className="animate-spin" />
                            ) : (
                                'Save changes'
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
}
