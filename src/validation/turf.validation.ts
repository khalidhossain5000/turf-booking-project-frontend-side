import { z } from "zod";

export const MAX_TURF_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

const createTurfSchema = z
  .object({
    name: z.string("Turf name is required").min(2, "Turf name is too short"),
    city: z.string("City is required").min(2, "City name is too short"),
    area: z.string("Area is required").min(2, "Area name is too short"),
    address: z
      .string("Address is required")
      .min(5, "Please write the full address"),
    description: z.string().optional(),
    sportTypes: z
      .array(
        z.enum(["FOOTBALL", "CRICKET", "BADMINTON"], "Invalid sport type"),
      )
      .min(1, "Select at least one sport"),
    pricePerHour: z
      .string()
      .trim()
      .min(1, "Price must be a number")
      .transform(Number)
      .pipe(
        z
          .number("Price must be a number")
          .positive("Price must be more than 0"),
      ),
    openHour: z
      .string()
      .trim()
      .min(1, "Opening hour must be a number")
      .transform(Number)
      .pipe(
        z.number("Opening hour must be a number").int().min(0).max(23),
      ),
    closeHour: z
      .string()
      .trim()
      .min(1, "Closing hour must be a number")
      .transform(Number)
      .pipe(
        z.number("Closing hour must be a number").int().min(1).max(24),
      ),
  })
  .refine((turf) => turf.openHour < turf.closeHour, {
    message: "Closing hour must be after opening hour",
    path: ["closeHour"],
  });

const createTurfFormSchema = createTurfSchema.safeExtend({
  image: z
    .file()
    .max(MAX_TURF_IMAGE_SIZE_BYTES, "Image must be 5 MB or smaller")
    .nullable()
    .refine((image): image is File => image !== null, "Choose a turf image"),
});

const updateTurfFormSchema = createTurfSchema.safeExtend({
  image: z
    .file()
    .max(MAX_TURF_IMAGE_SIZE_BYTES, "Image must be 5 MB or smaller")
    .optional(),
});

const updateTurfSchema = z
  .object(createTurfSchema.shape)
  .partial()
  .refine((turf) => Object.keys(turf).length > 0, {
    message: "Provide at least one field to update",
  });

export const turfValidation = {
  createTurfSchema,
  createTurfFormSchema,
  updateTurfFormSchema,
  updateTurfSchema,
};

export type CreateTurfFormInput = z.input<typeof createTurfFormSchema>;
export type UpdateTurfFormInput = z.input<typeof updateTurfFormSchema>;
