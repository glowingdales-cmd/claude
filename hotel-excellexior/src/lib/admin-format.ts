/** Display helpers for the admin. Stay dates are stored at midnight UTC, so
 *  they are formatted in UTC; timestamps are shown in the hotel's time. */
const stayFormat = new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
const timestampFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Douala",
});

export const formatStayDate = (date: Date) => stayFormat.format(date);
export const formatTimestamp = (date: Date) => timestampFormat.format(date);

export function countNights(checkIn: Date, checkOut: Date) {
  return Math.max(0, Math.round((checkOut.getTime() - checkIn.getTime()) / 86_400_000));
}

/** Number in international format without "+", for wa.me and tel: links.
 *  Nine-digit numbers are Cameroonian ones typed without the country code. */
export function internationalPhone(phone: string) {
  const digits = phone.replace(/\D/g, "").replace(/^00/, "");
  return /^[26]\d{8}$/.test(digits) ? `237${digits}` : digits;
}
