import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { adminReservationSchema } from "@/lib/validation";

/** Adds a reservation taken by phone, WhatsApp or at the reception. */
export async function POST(request: Request) {
  if (!(await getSession())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const parsed = adminReservationSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Données invalides." },
      { status: 422 },
    );
  }

  const { checkIn, checkOut, email, notes, paymentRef, ...data } = parsed.data;
  const reservation = await prisma.reservation.create({
    data: {
      ...data,
      email: email ?? "",
      checkIn: new Date(checkIn),
      checkOut: new Date(checkOut),
      notes: notes || null,
      paymentRef: paymentRef || null,
    },
  });
  return NextResponse.json({ id: reservation.id }, { status: 201 });
}
