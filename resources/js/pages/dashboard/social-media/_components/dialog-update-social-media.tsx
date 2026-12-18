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
import type { SocialMedia } from '@/types/general';
import { updateSocialMediaSchema } from '@/validations/social-media-validation';
import type { UpdateSocialMediaForm } from '@/validations/social-media-validation';

type Props = {
    open: boolean;
    setOpen: (value: null) => void;
    socialMedia: SocialMedia;
};

export default function DialogUpdateSocialMedia(props: Props) {
    const { open, setOpen, socialMedia } = props;
    const [pending, setPending] = useState(false);

    const { handleSubmit, control, reset, setError } = useForm({
        resolver: zodResolver(updateSocialMediaSchema),
        defaultValues: {
            name: socialMedia.name,
            url: socialMedia.url,
        },
    });

    const onSubmit = (data: UpdateSocialMediaForm) => {
        setPending(true);
        router.post(
            `/contacts/social-media/${socialMedia.id}`,
            {
                ...data,
                _method: 'PUT',
            },
            {
                forceFormData: true,
                onSuccess: () => {
                    toast.success('Social Media added successfully');
                    reset();
                    setOpen(null);
                },
                onError: (errors) => {
                    Object.entries(errors).forEach(([field, message]) =>
                        setError(field as keyof UpdateSocialMediaForm, {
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
                id="update-social-media"
            >
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Update Social Media</DialogTitle>
                        <DialogDescription>
                            Update new social media here. Click save when
                            you&apos;re done.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                        <FieldGroup>
                            <Controller
                                name="name"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="name">
                                            Name
                                        </FieldLabel>
                                        <Input
                                            id="name"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your name here."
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
                                name="url"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="url">
                                            Url
                                        </FieldLabel>
                                        <Input
                                            id="url"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your url here."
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
                            form="update-social-media"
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
