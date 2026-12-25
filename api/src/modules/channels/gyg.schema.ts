import { z } from 'zod';

/** What GetYourGuide sends. Fields we do not use are let through, since they add new ones without a warning. */
const text = z.string().max(5000);
const id = z.string().min(1).max(255);
const moment = z.string().refine((value) => !Number.isNaN(Date.parse(value)), 'Not a date and time');

const item = z.object({
  category: z.string().max(40),
  count: z.number().int().min(1).max(999),
  retailPrice: z.number().int().min(0).optional(),
});
export type GygItem = z.infer<typeof item>;
const items = z.array(item).min(1).max(20);

const traveler = z.object({
  firstName: text.default(''),
  lastName: text.default(''),
  email: text.optional(),
  phoneNumber: text.optional(),
});

export const availabilityQuery = z.object({ productId: id, fromDateTime: moment, toDateTime: moment });

export const reserveBody = z.object({
  data: z.object({ productId: id, dateTime: moment, bookingItems: items, gygBookingReference: id }),
});

export const cancelReservationBody = z.object({
  data: z.object({ gygBookingReference: id, reservationReference: id }),
});

export const bookBody = z.object({
  data: z.object({
    productId: id,
    reservationReference: id,
    gygBookingReference: id,
    currency: z.string().max(3).optional(),
    dateTime: moment,
    bookingItems: items,
    travelers: z.array(traveler).default([]),
    comment: text.nullish(),
    language: z.string().max(20).nullish(),
    travelerHotel: text.nullish(),
  }),
});
export type GygBooking = z.infer<typeof bookBody>['data'];

export const cancelBookingBody = z.object({ data: z.object({ bookingReference: id, gygBookingReference: id }) });

export const notifyBody = z.object({
  data: z.object({
    notificationType: z.string().max(80),
    productDetails: z.object({ productId: z.string().max(255).optional() }).optional(),
    notificationDetails: z.object({ errorType: z.string().max(80).nullish() }).optional(),
  }),
});
