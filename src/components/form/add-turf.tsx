"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  CircleDollarSign,
  Clock3,
  ImagePlus,
  LoaderCircle,
  MapPin,
  Save,
  Trash2,
} from "lucide-react";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  MAX_TURF_IMAGE_SIZE_BYTES,
  turfValidation,
  type CreateTurfFormInput,
} from "@/validation/turf.validation";
import { useAddTurf } from "@/hooks";

const sportOptions = [
  { value: "FOOTBALL", label: "Football" },
  { value: "CRICKET", label: "Cricket" },
  { value: "BADMINTON", label: "Badminton" },
] as const;


const inputClassName =
  "h-11 rounded-xl border-white/10 bg-slate-800/80 text-sm text-slate-100 shadow-none placeholder:text-slate-500 focus-visible:border-primary focus-visible:ring-primary/25";

const defaultValues: CreateTurfFormInput = {
  name: "",
  city: "",
  area: "",
  address: "",
  description: "",
  sportTypes: [],
  pricePerHour: "",
  openHour: "",
  closeHour: "",
  image: null,
};

export default function AddTurfForm() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState("");
  const imageInputRef = useRef<HTMLInputElement>(null);

  const { mutate: addTurf, isPending } = useAddTurf();

  useEffect(() => {
    if (!imagePreview) {
      return;
    }

    return () => URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: turfValidation.createTurfFormSchema,
    },
    onSubmit: ({ value }) => {
  
        const data ={
            name:value.name,
            address:value.address,
            city:value.city,
            pricePerHour:Number(value.pricePerHour),
            description:value.description,
            openHour:Number(value.openHour),
            closeHour:Number(value.closeHour),
            sportTypes:value.sportTypes,
            area:value.area
        }
        const image=value.image as File 
      console.log("Add turf form data:", value);

      addTurf(
        { data, image },
        {
          onSuccess: (res) => {
            form.reset();
            setImagePreview(null);
            setImageError("");

            if (imageInputRef.current) {
              imageInputRef.current.value = "";
            }
console.log(res,"turf res")
            toast.success(res.message || "Turf added successfully.");
          },
          onError: (error) => {
            const turfError = error as {
              data?: { message?: string };
              message?: string;
            };

            toast.error(
              turfError.data?.message ||
                turfError.message ||
                "Failed to add turf.",
            );
          },
        },
      );
    },
  });

  return (
    <section className="mx-auto w-full max-w-4xl rounded-3xl border border-white/10 bg-slate-900/80 p-4 shadow-2xl shadow-black/20 backdrop-blur sm:p-6 lg:p-8">
      <header className="mb-6">
        <p className="mb-2 text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
          Turf management
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Add a turf
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Add your venue details, available sports, and hourly pricing.
        </p>
      </header>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void form.handleSubmit();
        }}
        className="space-y-6"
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
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.currentTarget.value)
                    }
                    placeholder="e.g. KickSlot Arena"
                    aria-invalid={isInvalid}
                    aria-describedby={
                      isInvalid ? `${field.name}-error` : undefined
                    }
                    className={inputClassName}
                  />
                  {isInvalid && (
                    <FieldError
                      id={`${field.name}-error`}
                      errors={field.state.meta.errors}
                    />
                  )}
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
                    placeholder="e.g. Dhaka"
                    aria-invalid={isInvalid}
                    aria-describedby={
                      isInvalid ? `${field.name}-error` : undefined
                    }
                    className={inputClassName}
                  />
                  {isInvalid && (
                    <FieldError
                      id={`${field.name}-error`}
                      errors={field.state.meta.errors}
                    />
                  )}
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
                    placeholder="e.g. Banani"
                    aria-invalid={isInvalid}
                    aria-describedby={
                      isInvalid ? `${field.name}-error` : undefined
                    }
                    className={inputClassName}
                  />
                  {isInvalid && (
                    <FieldError
                      id={`${field.name}-error`}
                      errors={field.state.meta.errors}
                    />
                  )}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="address">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid} className="gap-2 sm:col-span-2">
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
                      placeholder="Street, building, and nearby landmark"
                      aria-invalid={isInvalid}
                      aria-describedby={
                        isInvalid ? `${field.name}-error` : undefined
                      }
                      className={`${inputClassName} pl-10`}
                    />
                  </div>
                  {isInvalid && (
                    <FieldError
                      id={`${field.name}-error`}
                      errors={field.state.meta.errors}
                    />
                  )}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="description">
            {(field) => (
              <Field className="gap-2 sm:col-span-2">
                <FieldLabel htmlFor={field.name} className="text-slate-200">
                  Description <span className="text-slate-500">(optional)</span>
                </FieldLabel>
                <textarea
                  id={field.name}
                  name={field.name}
                  rows={4}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) =>
                    field.handleChange(event.currentTarget.value)
                  }
                  placeholder="Share useful details about your turf."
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
                <div>
                  <FieldLabel className="text-slate-200">
                    Sports offered
                  </FieldLabel>
                  <p className="mt-1 text-xs text-slate-500">
                    Select all sports available at this turf.
                  </p>
                </div>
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
                          const selectedSports = field.state.value;
                          field.handleChange(
                            event.currentTarget.checked
                              ? [...selectedSports, sport.value]
                              : selectedSports.filter(
                                  (value) => value !== sport.value,
                                ),
                          );
                        }}
                        aria-invalid={isInvalid}
                        className="size-4 accent-primary"
                      />
                      {sport.label}
                    </label>
                  ))}
                </div>
                {isInvalid && (
                  <FieldError errors={field.state.meta.errors} />
                )}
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
                      placeholder="e.g. 1500"
                      aria-invalid={isInvalid}
                      aria-describedby={
                        isInvalid ? `${field.name}-error` : undefined
                      }
                      className={`${inputClassName} pl-10`}
                    />
                  </div>
                  {isInvalid && (
                    <FieldError
                      id={`${field.name}-error`}
                      errors={field.state.meta.errors}
                    />
                  )}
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
                      placeholder="0-23"
                      aria-invalid={isInvalid}
                      aria-describedby={
                        isInvalid ? `${field.name}-error` : undefined
                      }
                      className={`${inputClassName} pl-10`}
                    />
                  </div>
                  {isInvalid && (
                    <FieldError
                      id={`${field.name}-error`}
                      errors={field.state.meta.errors}
                    />
                  )}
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
                      placeholder="1-24"
                      aria-invalid={isInvalid}
                      aria-describedby={
                        isInvalid ? `${field.name}-error` : undefined
                      }
                      className={`${inputClassName} pl-10`}
                    />
                  </div>
                  {isInvalid && (
                    <FieldError
                      id={`${field.name}-error`}
                      errors={field.state.meta.errors}
                    />
                  )}
                </Field>
              );
            }}
          </form.Field>
        </div>

        <form.Field name="image">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field
                data-invalid={isInvalid}
                className="space-y-3 rounded-2xl border border-white/10 bg-slate-800/30 p-4"
              >
                <div>
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-semibold text-slate-100"
                  >
                    Turf image <span className="text-destructive">*</span>
                  </FieldLabel>
                  <p className="mt-1 text-xs text-slate-500">
                    Upload one image. Maximum file size is 5 MB.
                  </p>
                </div>

                {!field.state.value && (
                  <label
                    htmlFor={field.name}
                    className="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-slate-950/30 px-4 py-6 text-center transition-colors hover:border-primary/50 hover:bg-primary/5"
                  >
                    <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <ImagePlus aria-hidden="true" className="size-5" />
                    </span>
                    <span className="text-sm font-medium text-slate-200">
                      Choose an image
                    </span>
                    <span className="text-xs text-slate-500">
                      Image files only, up to 5 MB
                    </span>
                    <input
                      ref={imageInputRef}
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
                          setImageError("Choose a valid image file.");
                          toast.error("Choose a valid image file.");
                          return;
                        }

                        if (file.size > MAX_TURF_IMAGE_SIZE_BYTES) {
                          setImageError("Image must be 5 MB or smaller.");
                          toast.error("Image must be 5 MB or smaller.");
                          return;
                        }

                        setImageError("");
                        field.handleChange(file);
                        setImagePreview(URL.createObjectURL(file));
                      }}
                      aria-invalid={isInvalid}
                      className="sr-only"
                    />
                  </label>
                )}

                {field.state.value && imagePreview && (
                  <div className="relative overflow-hidden rounded-xl border border-white/10">
                    <Image
                      src={imagePreview}
                      alt={`Preview of ${field.state.value.name}`}
                      width={960}
                      height={540}
                      unoptimized
                      className="aspect-video w-full object-cover"
                    />
                    <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-slate-950/70 px-3 py-2">
                      <p className="truncate text-xs text-slate-300">
                        {field.state.value.name}
                      </p>
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        aria-label="Remove turf image"
                        className="size-8 shrink-0 cursor-pointer rounded-lg"
                        onClick={() => {
                          field.handleChange(null);
                          setImagePreview(null);
                          setImageError("");
                        }}
                      >
                        <Trash2 aria-hidden="true" className="size-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {imageError && (
                  <p role="alert" className="text-sm text-destructive">
                    {imageError}
                  </p>
                )}

                {isInvalid && (
                  <FieldError errors={field.state.meta.errors} />
                )}
              </Field>
            );
          }}
        </form.Field>

        <Button
          type="submit"
          disabled={isPending}
          className="h-12 w-full cursor-pointer rounded-xl font-semibold"
        >
          {isPending ? (
            <LoaderCircle
              aria-hidden="true"
              className="size-4 animate-spin"
            />
          ) : (
            <Save aria-hidden="true" className="size-4" />
          )}
          {isPending ? "Adding turf..." : "Save turf details"}
        </Button>
      </form>
    </section>
  );
}
