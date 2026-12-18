import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PAYMENT_METHODS } from "@/lib/constants";
import { roomsWithContent } from "@/lib/content";
import { getSiteContent } from "@/lib/site-content";
import { countNights, formatStayDate, formatTimestamp, internationalPhone } from "@/lib/admin-format";
import NewReservationForm from "@/components/admin/new-reservation-form";
import StatusBadge from "@/components/admin/status-badge";
import ReservationRowActions from "@/components/admin/reservation-row-actions";

export const metadata: Metadata = { title: "Réservations" };

const FILTERS = [
  { value: "ALL", label: "Toutes" },
  { value: "PENDING", label: "En attente" },
  { value: "CONFIRMED", label: "Confirmées" },
  { value: "CANCELLED", label: "Annulées" },
  { value: "COMPLETED", label: "Terminées" },
];

export default async function AdminReservationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const activeFilter = FILTERS.some((f) => f.value === status) ? status! : "ALL";

  const [reservations, content] = await Promise.all([
    prisma.reservation.findMany({
      where: activeFilter === "ALL" ? {} : { status: activeFilter },
      orderBy: { createdAt: "desc" },
    }),
    getSiteContent(),
  ]);
  const rooms = roomsWithContent(content);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Réservations</h1>
          <p className="mt-1 text-sm text-ink/55">
            {reservations.length} réservation{reservations.length > 1 ? "s" : ""}
          </p>
        </div>
        <NewReservationForm rooms={rooms.map(({ slug, name }) => ({ slug, name }))} />
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link
            key={f.value}
            href={f.value === "ALL" ? "/admin/reservations" : `/admin/reservations?status=${f.value}`}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              activeFilter === f.value ? "bg-ink text-white" : "bg-white text-ink/60 hover:text-ink"
            }`}
          >
            {f.label}
          </Link>
        ))}
      </div>

      <div className="overflow-x-auto rounded-sm bg-white shadow-sm shadow-black/5">
        <table className="w-full min-w-[1020px] text-left text-sm">
          <thead className="border-b border-ink/10 text-xs uppercase tracking-wide text-ink/50">
            <tr>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Chambre</th>
              <th className="px-4 py-3">Séjour</th>
              <th className="px-4 py-3">Invités</th>
              <th className="px-4 py-3">Paiement</th>
              <th className="px-4 py-3">Statut & paiement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/5">
            {reservations.map((r) => {
              const room = rooms.find(({ slug }) => slug === r.roomType);
              const nights = countNights(r.checkIn, r.checkOut);
              const phone = internationalPhone(r.phone);
              return (
                <tr key={r.id} className="align-top">
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink">{r.fullName}</p>
                    {r.email && (
                      <a href={`mailto:${r.email}`} className="block text-xs text-ink/50 hover:text-burgundy">{r.email}</a>
                    )}
                    <p className="text-xs text-ink/50">{r.phone}</p>
                    <div className="mt-1.5 flex gap-3 text-xs font-medium text-burgundy">
                      <a href={`tel:+${phone}`} className="inline-flex items-center gap-1 hover:underline">
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" /> Appeler
                      </a>
                      <a
                        href={`https://wa.me/${phone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> WhatsApp
                      </a>
                    </div>
                    <p className="mt-1.5 text-xs text-ink/45">Reçue le {formatTimestamp(r.createdAt)}</p>
                    {r.notes && (
                      <p className="mt-2 max-w-xs whitespace-pre-line break-words rounded-sm bg-amber-50 px-3 py-2 text-xs text-ink/80">
                        <span className="font-semibold">Message : </span>{r.notes}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3 text-ink/70">{room?.name ?? r.roomType}</td>
                  <td className="px-4 py-3 text-ink/70">
                    <p>{formatStayDate(r.checkIn)} → {formatStayDate(r.checkOut)}</p>
                    <p className="text-xs text-ink/50">{nights} nuit{nights > 1 ? "s" : ""}</p>
                    {room && (
                      <p className="mt-1 font-semibold text-ink" title="Nuits × prix actuel de la chambre">
                        {(nights * room.price).toLocaleString("fr-FR")} FCFA
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3 text-ink/70">{r.guests}</td>
                  <td className="px-4 py-3 text-ink/70">
                    <p>{PAYMENT_METHODS.find((m) => m.id === r.paymentMethod)?.label ?? r.paymentMethod}</p>
                    {r.paymentRef && <p className="text-xs text-ink/45">Réf. {r.paymentRef}</p>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="mb-2 flex gap-1.5">
                      <StatusBadge kind="status" value={r.status} />
                      <StatusBadge kind="payment" value={r.paymentStatus} />
                    </div>
                    <ReservationRowActions id={r.id} status={r.status} paymentStatus={r.paymentStatus} />
                  </td>
                </tr>
              );
            })}
            {reservations.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-ink/45">
                  Aucune réservation dans cette catégorie.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
