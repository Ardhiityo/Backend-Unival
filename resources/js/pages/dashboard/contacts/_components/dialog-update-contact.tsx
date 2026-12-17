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
import { Textarea } from '@/components/ui/textarea';
import type { Contact } from '@/types/general';
import { updateContactSchema } from '@/validations/contact-validation';
import type { UpdateContactForm } from '@/validations/contact-validation';

type Props = {
    open: boolean;
    setOpen: (value: null) => void;
    contact: Contact;
};

export default function DialogUpdateContact(props: Props) {
    const { open, setOpen, contact } = props;
    const [pending, setPending] = useState(false);

    const { handleSubmit, control, setValue, reset, setError } = useForm({
        resolver: zodResolver(updateContactSchema),
    });

    const onSubmit = (data: UpdateContactForm) => {
        setPending(true);
        router.post(
            `/contacts/${contact.id}`,
            {
                ...data,
                _method: 'PATCH',
            },
            {
                forceFormData: true,
                onSuccess: () => {
                    toast.success('Contact updated successfully');
                    reset();
                    setOpen(null);
                },
                onError: (errors) => {
                    Object.entries(errors).forEach(([field, message]) =>
                        setError(field as keyof UpdateContactForm, {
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
        if (contact) {
            setValue('email', contact.email);
            setValue('phone', contact.phone);
            setValue('address', contact.address);
        }
    }, [contact, setValue]);

    return (
        <Dialog open={open} onOpenChange={() => setOpen(null)}>
            <form
                onSubmit={handleSubmit((data) => onSubmit(data))}
                id="update-contact"
            >
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Update Contact</DialogTitle>
                        <DialogDescription>
                            Make change contact here. Click save when
                            you&apos;re done.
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
                            form="update-contact"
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
