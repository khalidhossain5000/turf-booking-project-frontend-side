"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Building2,
  CircleDollarSign,
  Clock3,
  LoaderCircle,
  MapPin,
  Pencil,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useGetTurfDetails, useUpdateTurf } from "@/hooks";
import type { ITurfDetails, IUpdateTurfPayload } from "@/types";
import {
  MAX_TURF_IMAGE_SIZE_BYTES,
  turfValidation,
  type UpdateTurfFormInput,
} from "@/validation/turf.validation";

type UpdateTurfModalProps = {
  turfId: string;
};

const sportOptions = [
  { value: "FOOTBALL", label: "Football" },
  { value: "CRICKET", label: "Cricket" },
  { value: "BADMINTON", label: "Badminton" },
] as const;

const inputClassName =
  "h-11 rounded-xl border-white/10 bg-slate-800/80 text-sm text-slate-100 shadow-none placeholder:text-slate-500 focus-visible:border-primary focus-visible:ring-primary/25";

export default function UpdateTurfModal({ turfId }: UpdateTurfModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsQuery = useGetTurfDetails(turfId, isOpen);
  const turf = detailsQuery.data?.data;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="cursor-pointer"
          >
            <Pencil aria-hidden="true" className="size-4" />
            Update
          </Button>
        }
      />

      <DialogContent className="p-0">
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-7">
          <div>
            <DialogTitle className="text-xl font-bold text-foreground">
              Update turf
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-muted-foreground">
              Edit your turf details and save the changes.
            </DialogDescription>
          </div>
          <DialogClose
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Close update form"
                className="size-9 shrink-0 rounded-full"
              >
                <X aria-hidden="true" className="size-4" />
              </Button>
            }
          />
        </div>

        {detailsQuery.isPending && (
          <div className="flex min-h-56 items-center justify-center gap-3 p-6 text-sm text-muted-foreground">
            <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
            Loading current turf details...
          </div>
        )}

        {detailsQuery.isError && (
          <p role="alert" className="p-6 text-sm text-destructive">
            {detailsQuery.error instanceof Error
              ? detailsQuery.error.message
              : "Could not load turf details."}
          </p>
        )}

        {!detailsQuery.isPending && !detailsQuery.isError && turf && (
          <UpdateTurfForm
            key={`${turf.id}-${detailsQuery.dataUpdatedAt}-${isOpen}`}
            turf={turf}
            onClose={() => setIsOpen(false)}
          />
        )}

        {!detailsQuery.isPending && !detailsQuery.isError && !turf && (
          <p role="alert" className="p-6 text-sm text-destructive">
            Turf details were not returned by the server.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}

function UpdateTurfForm({
  turf,
  onClose,
}: {
  turf: ITurfDetails;
  onClose: () => void;
}) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { mutate: updateTurf, isPending } = useUpdateTurf();

  useEffect(() => {
    if (!imagePreview) {
      return;
    }

    return () => URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  const defaultValues: UpdateTurfFormInput = {
    name: turf.name,
    city: turf.city,
    area: turf.area,
    address: turf.address,
    description: turf.description ?? "",
    sportTypes: turf.sportTypes,
    pricePerHour: String(turf.pricePerHour),
    openHour: String(turf.openHour),
    closeHour: String(turf.closeHour),
    image: undefined,
  };

  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: turfValidation.updateTurfFormSchema,
    },
    onSubmit: ({ value }) => {
      console.log(value,"updete value")
      const { image, ...data } =
        turfValidation.updateTurfFormSchema.parse(value);
      const payload: IUpdateTurfPayload = { data };

      if (image) {
        payload.image = image;
      }
console.log(payload,"payload")
      updateTurf(
        { id: turf.id, payload },
        {
          onSuccess: (response) => {
            toast.success(response.message || "Turf updated successfully.");
            onClose();
          },
          onError: (error) => {
            const turfError = error as {
              data?: { message?: string };
              message?: string;
            };

            toast.error(
              turfError.data?.message ||
                turfError.message ||
                "Failed to update turf.",
            );
          },
        },
      );
    },
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void form.handleSubmit();
      }}
      className="space-y-5 px-5 py-5 sm:px-7 sm:py-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <form.Field name="name">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid} className="gap-2">
                <FieldLabel htmlFor={field.name} className="text-slate-200">
                  Turf name
                </FieldLabel>
                <div className="relative">
                  <Building2
                    aria-hidden="true"
                    className="absolute top-3 left-3 size-4 text-slate-500"
                  />
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.currentTarget.value)
                    }
                    aria-invalid={isInvalid}
                    className={`${inputClassName} pl-10`}
                  />
                </div>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="city">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid} className="gap-2">
                <FieldLabel htmlFor={field.name} className="text-slate-200">
                  City
                </FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) =>
                    field.handleChange(event.currentTarget.value)
                  }
                  aria-invalid={isInvalid}
                  className={inputClassName}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="area">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid} className="gap-2">
                <FieldLabel htmlFor={field.name} className="text-slate-200">
                  Area
                </FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) =>
                    field.handleChange(event.currentTarget.value)
                  }
                  aria-invalid={isInvalid}
                  className={inputClassName}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="address">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field
                data-invalid={isInvalid}
                className="gap-2 sm:col-span-2"
              >
                <FieldLabel htmlFor={field.name} className="text-slate-200">
                  Full address
                </FieldLabel>
                <div className="relative">
                  <MapPin
                    aria-hidden="true"
                    className="absolute top-3 left-3 size-4 text-slate-500"
                  />
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.currentTarget.value)
                    }
                    aria-invalid={isInvalid}
                    className={`${inputClassName} pl-10`}
                  />
                </div>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="description">
          {(field) => (
            <Field className="gap-2 sm:col-span-2">
              <FieldLabel htmlFor={field.name} className="text-slate-200">
                Description
              </FieldLabel>
              <textarea
                id={field.name}
                name={field.name}
                rows={3}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) =>
                  field.handleChange(event.currentTarget.value)
                }
                className="w-full resize-y rounded-xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/25"
              />
            </Field>
          )}
        </form.Field>
      </div>

      <form.Field name="sportTypes">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <Field data-invalid={isInvalid} className="gap-3">
              <FieldLabel className="text-slate-200">
                Sports offered
              </FieldLabel>
              <div className="grid gap-2 sm:grid-cols-3">
                {sportOptions.map((sport) => (
                  <label
                    key={sport.value}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-slate-800/50 px-3 py-3 text-sm text-slate-200 transition-colors hover:border-primary/40 hover:bg-primary/5"
                  >
                    <input
                      type="checkbox"
                      value={sport.value}
                      checked={field.state.value.includes(sport.value)}
                      onBlur={field.handleBlur}
                      onChange={(event) => {
                        const selected = field.state.value;
                        field.handleChange(
                          event.currentTarget.checked
                            ? [...selected, sport.value]
                            : selected.filter((item) => item !== sport.value),
                        );
                      }}
                      aria-invalid={isInvalid}
                      className="size-4 accent-primary"
                    />
                    {sport.label}
                  </label>
                ))}
              </div>
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </form.Field>

      <div className="grid gap-4 sm:grid-cols-3">
        <form.Field name="pricePerHour">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid} className="gap-2">
                <FieldLabel htmlFor={field.name} className="text-slate-200">
                  Price per hour
                </FieldLabel>
                <div className="relative">
                  <CircleDollarSign
                    aria-hidden="true"
                    className="absolute top-3 left-3 size-4 text-slate-500"
                  />
                  <Input
                    id={field.name}
                    name={field.name}
                    type="number"
                    min="0"
                    step="any"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.currentTarget.value)
                    }
                    aria-invalid={isInvalid}
                    className={`${inputClassName} pl-10`}
                  />
                </div>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="openHour">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid} className="gap-2">
                <FieldLabel htmlFor={field.name} className="text-slate-200">
                  Opening hour
                </FieldLabel>
                <div className="relative">
                  <Clock3
                    aria-hidden="true"
                    className="absolute top-3 left-3 size-4 text-slate-500"
                  />
                  <Input
                    id={field.name}
                    name={field.name}
                    type="number"
                    min="0"
                    max="23"
                    step="1"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.currentTarget.value)
                    }
                    aria-invalid={isInvalid}
                    className={`${inputClassName} pl-10`}
                  />
                </div>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="closeHour">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid} className="gap-2">
                <FieldLabel htmlFor={field.name} className="text-slate-200">
                  Closing hour
                </FieldLabel>
                <div className="relative">
                  <Clock3
                    aria-hidden="true"
                    className="absolute top-3 left-3 size-4 text-slate-500"
                  />
                  <Input
                    id={field.name}
                    name={field.name}
                    type="number"
                    min="1"
                    max="24"
                    step="1"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.currentTarget.value)
                    }
                    aria-invalid={isInvalid}
                    className={`${inputClassName} pl-10`}
                  />
                </div>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>
      </div>

      <form.Field name="image">
        {(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          const previewSource = imagePreview ?? turf.imageUrl;

          return (
            <Field data-invalid={isInvalid} className="gap-3">
              <div>
                <FieldLabel htmlFor={field.name} className="text-slate-200">
                  Turf image
                </FieldLabel>
                <p className="mt-1 text-xs text-slate-500">
                  Choose a replacement image or keep the current one. Maximum
                  size: 5 MB.
                </p>
              </div>
              <Input
                id={field.name}
                name={field.name}
                type="file"
                accept="image/*"
                onBlur={field.handleBlur}
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0];
                  event.currentTarget.value = "";

                  if (!file) {
                    return;
                  }

                  if (!file.type.startsWith("image/")) {
                    toast.error("Choose a valid image file.");
                    return;
                  }

                  if (file.size > MAX_TURF_IMAGE_SIZE_BYTES) {
                    toast.error("Image must be 5 MB or smaller.");
                    return;
                  }

                  field.handleChange(file);
                  setImagePreview(URL.createObjectURL(file));
                }}
                aria-invalid={isInvalid}
                className="h-11 cursor-pointer rounded-xl border-white/10 bg-slate-800/80 text-sm text-slate-100 file:mr-3 file:h-7 file:rounded-lg file:border-0 file:bg-primary file:px-3 file:text-xs file:font-semibold file:text-primary-foreground hover:file:bg-primary/90"
              />

              {previewSource && (
                <div className="relative overflow-hidden rounded-xl border border-white/10">
                  <div className="relative aspect-video">
                    <Image
                      src={previewSource}
                      alt="Turf image preview"
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, 700px"
                      className="object-cover"
                    />
                  </div>
                  {field.state.value && (
                    <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-slate-950/70 px-3 py-2">
                      <p className="truncate text-xs text-slate-300">
                        {field.state.value.name}
                      </p>
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        aria-label="Remove replacement image"
                        className="size-8 shrink-0 cursor-pointer rounded-lg"
                        onClick={() => {
                          field.handleChange(undefined);
                          setImagePreview(null);
                        }}
                      >
                        <Trash2 aria-hidden="true" className="size-4" />
                      </Button>
                    </div>
                  )}
                </div>
              )}
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      </form.Field>

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:justify-end">
        <DialogClose
          render={
            <Button
              type="button"
              variant="outline"
              className="h-11 cursor-pointer rounded-xl"
            >
              Cancel
            </Button>
          }
        />
        <Button
          type="submit"
          disabled={isPending}
          className="h-11 cursor-pointer rounded-xl px-5"
        >
          {isPending ? (
            <LoaderCircle
              aria-hidden="true"
              className="size-4 animate-spin"
            />
          ) : (
            <Save aria-hidden="true" className="size-4" />
          )}
          {isPending ? "Saving changes..." : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
