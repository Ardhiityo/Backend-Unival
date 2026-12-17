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
import { Textarea } from '@/components/ui/textarea';
import { INITIAL_CREATE_CONTACT } from '@/constants/contact-constant';
import { createContactSchema } from '@/validations/contact-validation';
import type { CreateContactForm } from '@/validations/contact-validation';

type Props = {
    open: boolean;
    setOpen: (value: null) => void;
};

export default function DialogCreateContact(props: Props) {
    const { open, setOpen } = props;
    const [pending, setPending] = useState(false);

    const { handleSubmit, control, reset, setError } = useForm({
        resolver: zodResolver(createContactSchema),
        defaultValues: INITIAL_CREATE_CONTACT,
    });

    const onSubmit = (data: CreateContactForm) => {
        setPending(true);
        router.post('/contacts', data, {
            forceFormData: true,
            onSuccess: () => {
                toast.success('Contacts added successfully');
                reset();
                setOpen(null);
            },
            onError: (errors) => {
                Object.entries(errors).forEach(([field, message]) =>
                    setError(field as keyof CreateContactForm, {
                        message,
                    }),
                );
            },
            onFinish: () => {
                setPending(false);
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={() => setOpen(null)}>
            <form
                onSubmit={handleSubmit((data) => onSubmit(data))}
                id="create-contact"
            >
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Create Contact</DialogTitle>
                        <DialogDescription>
                            Create new contact here. Click save when you&apos;re
                            done.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                        <FieldGroup>
                            <Controller
                                name="email"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="email">
                                            Email
                                        </FieldLabel>
                                        <Input
                                            id="email"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your email here."
                                            type="email"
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
                                name="phone"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="phone">
                                            Phone
                                        </FieldLabel>
                                        <Input
                                            placeholder="Your phone here."
                                            id="phone"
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
                                name="address"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="address">
                                            Address
                                        </FieldLabel>
                                        <Textarea
                                            id="address"
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your address here."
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
                        </FieldGroup>
                    </div>
                    <DialogFooter>
                        <DialogClose
                            render={<Button variant="outline">Cancel</Button>}
                        />
                        <Button
                            type="submit"
                            form="create-contact"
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
