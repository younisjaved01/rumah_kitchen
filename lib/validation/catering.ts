import { z } from "zod";

export const cateringEnquiryTypes = [
  "Workplace lunch",
  "Family gathering",
  "Community event",
  "Group order",
  "Other",
] as const;

export const cateringSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(6, "Please enter a contact phone number."),
  eventDate: z.string().trim().min(1, "Please select an event date."),
  guestCount: z.coerce
    .number({ message: "Please enter the number of guests." })
    .int("Please enter a whole number.")
    .positive("Please enter a number greater than 0."),
  enquiryType: z.enum(cateringEnquiryTypes, { message: "Please select an enquiry type." }),
  dietaryRequirements: z.string().trim().optional(),
  message: z.string().trim().min(10, "Please tell us a little about your event."),
  company: z.string().max(0).optional(),
});

/** Raw values as they come out of the form inputs, before Zod coercion. */
export type CateringFormInput = z.input<typeof cateringSchema>;
/** Values after Zod coercion/validation (e.g. guestCount as a number). */
export type CateringFormValues = z.output<typeof cateringSchema>;
