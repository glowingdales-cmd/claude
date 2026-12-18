"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Loader2, Plus, X } from "lucide-react";
import Field from "@/components/forms/field";
import { inputClass } from "@/components/forms/styles";

/** Collapsible form for reservations taken by phone, WhatsApp or on site. */
export default function NewReservationForm({ rooms }: { rooms: { slug: string; name: string }[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/admin/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, guests: Number(values.guests) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Échec de l'enregistrement.");
        return;
      }
      setOpen(false);
      router.refresh();
    } catch {
      setError("Échec de l'enregistrement. Vérifiez votre connexion.");
    } finally {
      setSaving(false);
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-sm font-semibold text-white"
      >
        <Plus className="h-4 w-4" aria-hidden="true" /> Ajouter une réservation
      </button>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full rounded-sm bg-white p-6 shadow-sm shadow-black/5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-xl font-semibold text-ink">Nouvelle réservation</h2>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Fermer le formulaire"
          className="cursor-pointer rounded-full p-1.5 text-ink/50 hover:text-ink"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Nom complet" htmlFor="new-fullName" required>
          <input id="new-fullName" name="fullName" required minLength={2} className={inputClass} />
        </Field>
        <Field label="Téléphone" htmlFor="new-phone" required>
          <input id="new-phone" name="phone" type="tel" required minLength={8} className={inputClass} />
        </Field>
        <Field label="Email (facultatif)" htmlFor="new-email">
          <input id="new-email" name="email" type="email" className={inputClass} />
        </Field>
        <Field label="Chambre" htmlFor="new-roomType" required>
          <select id="new-roomType" name="roomType" className={inputClass}>
            {rooms.map((room) => (
              <option key={room.slug} value={room.slug}>{room.name}</option>
            ))}
          </select>
        </Field>
        <Field label="Arrivée" htmlFor="new-checkIn" required>
          <input id="new-checkIn" name="checkIn" type="date" required className={inputClass} />
        </Field>
        <Field label="Départ" htmlFor="new-checkOut" required>
          <input id="new-checkOut" name="checkOut" type="date" required className={inputClass} />
        </Field>
        <Field label="Personnes" htmlFor="new-guests" required>
          <input id="new-guests" name="guests" type="number" min={1} max={20} defaultValue={1} required className={inputClass} />
        </Field>
        <Field label="Mode de paiement" htmlFor="new-paymentMethod" required>
          <select id="new-paymentMethod" name="paymentMethod" className={inputClass}>
            <option value="CASH_ON_ARRIVAL">Espèces à l&apos;arrivée</option>
            <option value="ORANGE_MONEY">Orange Money</option>
            <option value="MTN_MOMO">MTN Mobile Money</option>
          </select>
        </Field>
        <Field label="Référence de paiement" htmlFor="new-paymentRef">
          <input id="new-paymentRef" name="paymentRef" maxLength={120} className={inputClass} />
        </Field>
        <Field label="Statut" htmlFor="new-status" required>
          <select id="new-status" name="status" defaultValue="CONFIRMED" className={inputClass}>
            <option value="CONFIRMED">Confirmée</option>
            <option value="PENDING">En attente</option>
          </select>
        </Field>
        <Field label="Paiement" htmlFor="new-paymentStatus" required>
          <select id="new-paymentStatus" name="paymentStatus" className={inputClass}>
            <option value="NONE">Sans dépôt</option>
            <option value="AWAITING_CONFIRMATION">À confirmer</option>
            <option value="CONFIRMED">Payé</option>
          </select>
        </Field>
        <Field label="Notes" htmlFor="new-notes" className="sm:col-span-2 lg:col-span-3">
          <textarea id="new-notes" name="notes" rows={2} maxLength={1000} className={inputClass} />
        </Field>
      </div>

      {error && <p role="alert" className="mt-4 text-sm font-medium text-burgundy">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-burgundy px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
      >
        {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        Enregistrer la réservation
      </button>
    </form>
  );
}
