import { zodResolver } from '@hookform/resolvers/zod';
import { router } from '@inertiajs/react';
import { Loader2Icon } from 'lucide-react';
import { useEffect, useState } from 'react';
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
import type { HeroSection } from '@/types/general';
import { updateHeroSectionLabelSchema } from '@/validations/hero-section-validation';
import type {
    UpdateHeroSectionLabelForm,
} from '@/validations/hero-section-validation';

type Props = {
    open: boolean;
    setOpen: (value: null) => void;
    heroSection: HeroSection;
};

export default function DialogUpdateLabelHeroSection(props: Props) {
    const { open, setOpen, heroSection } = props;
    const [pending, setPending] = useState(false);

    const { handleSubmit, control, setValue, reset, setError } = useForm({
        resolver: zodResolver(updateHeroSectionLabelSchema),
    });

    const onSubmit = (data: UpdateHeroSectionLabelForm) => {
        setPending(true);
        router.post(
            `/hero-sections/${heroSection.id}/edit-label`,
            {
                ...data,
                _method: 'PATCH',
            },
            {
                forceFormData: true,
                onSuccess: () => {
                    toast.success('Hero section label updated successfully');
                    reset();
                    setOpen(null);
                },
                onError: (errors) => {
                    Object.entries(errors).forEach(([field, message]) =>
                        setError(field as keyof UpdateHeroSectionLabelForm, {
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

    useEffect(() => {
        if (heroSection) {
            setValue(
                'title_label_top_image',
                heroSection.title_label_top_image ?? '',
            );
            setValue(
                'description_label_top_image',
                heroSection.description_label_top_image ?? '',
            );
            setValue(
                'title_label_bottom_image',
                heroSection.title_label_bottom_image ?? '',
            );
            setValue(
                'description_label_bottom_image',
                heroSection.description_label_bottom_image ?? '',
            );
        }
    }, [heroSection, setValue]);

    return (
        <Dialog open={open} onOpenChange={() => setOpen(null)}>
            <form
                onSubmit={handleSubmit((data) => onSubmit(data))}
                id="update-hero-label-section"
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
                                name="title_label_top_image"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="label">
                                            Title label top image
                                        </FieldLabel>
                                        <Input
                                            id="title_label_top_image"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your title label top image here."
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
                                name="description_label_top_image"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="description_label_top_image">
                                            Description label top image
                                        </FieldLabel>
                                        <Input
                                            id="title"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your description label top image here."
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
                                name="title_label_bottom_image"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="title_label_bottom_image">
                                            Title label bottom image
                                        </FieldLabel>
                                        <Input
                                            placeholder="Your title label bottom image here."
                                            id="title_label_bottom_image"
                                            aria-invalid={fieldState.invalid}
                                            autoComplete="off"
                                            {...field}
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
                                name="description_label_bottom_image"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="description_label_bottom_image">
                                            Description label bottom image
                                        </FieldLabel>
                                        <Input
                                            placeholder="Your description label bottom image here."
                                            id="description label bottom_image"
                                            aria-invalid={fieldState.invalid}
                                            autoComplete="off"
                                            {...field}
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
                            form="update-hero-label-section"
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
