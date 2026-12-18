export const SITE = {
  name: "Hotel Excellexior",
  tagline: "L'excellence hôtelière au cœur de Yaoundé",
  city: "Yaoundé",
  country: "Cameroun",
  address: "Yaoundé IV, Rue de Kondengui, N° 4.072, en face de la salle des fêtes El Pachenko",
  // What Google Maps is asked for: the full postal address does not geocode.
  mapQuery: "Hotel Excellexior, Kondengui, Yaoundé, Cameroun",
  // Voice calls only; messages go to the WhatsApp number below.
  phones: [
    { operator: "MTN", label: "672 55 89 53", href: "tel:+237672558953" },
    { operator: "Orange", label: "695 93 46 51", href: "tel:+237695934651" },
  ],
  whatsappNumber: "237671694226",
  whatsappLabel: "671 69 42 26",
  email: "contact@hotelexcellexior.com",
  reservationEmail: "reservation@hotelexcellexior.com",
  facebook: "https://www.facebook.com/Hotelexcellexior",
  merchantName: "HOTEL EXCELLE-XIOR",
} as const;

// `size` is in m²; 0 means "not communicated" and hides it on the site.
export const ROOM_TYPES = [
  {
    slug: "confort",
    name: "Chambre Confort",
    price: 17500,
    capacity: 2,
    size: 0,
    description:
      "L'essentiel du confort pour un voyage d'affaires ou un court séjour à Yaoundé.",
    amenities: ["Climatisation", "Wi-Fi haut débit", "Salle de bain privée", "Équipements sportifs"],
  },
  {
    slug: "prestige",
    name: "Chambre Prestige",
    price: 22500,
    capacity: 2,
    size: 0,
    description:
      "Un cran de confort supplémentaire, pensé pour les séjours professionnels comme pour la détente.",
    amenities: ["Climatisation", "Wi-Fi haut débit", "Salle de bain privée", "Équipements sportifs", "Room service"],
  },
  {
    slug: "excelle",
    name: "Chambre Excelle",
    price: 26500,
    capacity: 2,
    size: 0,
    description:
      "Notre catégorie la plus haute, pour profiter pleinement de votre séjour à l'Hôtel Excellexior.",
    amenities: ["Climatisation", "Wi-Fi haut débit", "Salle de bain privée", "Équipements sportifs", "Room service"],
  },
] as const;

export type RoomSlug = (typeof ROOM_TYPES)[number]["slug"];

export const GALLERY_ALBUM = "gallery";
export const roomAlbum = (slug: RoomSlug) => `room:${slug}`;

// Photo albums editable from /admin/photos, with the maximum number of
// photos each one accepts.
export const PHOTO_ALBUMS = [
  ...ROOM_TYPES.map((room) => ({ id: roomAlbum(room.slug), label: room.name, max: 5 })),
  { id: GALLERY_ALBUM, label: "Galerie de la page d'accueil", max: 12 },
];

export const MEETING_SPACES = [
  {
    name: "Salle de réunion",
    photo: "/photos/salle-conference.webp",
    capacity: "20 places assises maximum",
    bestFor: "Réunions professionnelles, formations, entretiens",
    features: ["Vidéoprojecteur & écran", "Wi-Fi", "Climatisation", "Pause-café & restauration sur demande"],
  },
  {
    name: "Restaurant & Traiteur",
    photo: "/photos/salle-banquet.webp",
    capacity: "80 personnes maximum",
    bestFor: "Dîners entre amis, afterworks et réceptions professionnelles",
    features: ["Service traiteur & buffet", "Bar", "Climatisation"],
  },
] as const;

// Merchant codes only: the hotel does not want its Mobile Money phone numbers
// published. `dial` is the USSD code the customer types.
export const PAYMENT_METHODS = [
  { id: "ORANGE_MONEY", label: "Orange Money", merchantCode: "782653", dial: "#150*47#" },
  { id: "MTN_MOMO", label: "MTN Mobile Money", merchantCode: "916326", dial: "*126*4*916326*Montant#" },
  { id: "CASH_ON_ARRIVAL", label: "Paiement à l'arrivée (cash)", merchantCode: null, dial: null },
] as const;

export type ReservationStatusValue = "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
export type PaymentStatusValue = "NONE" | "AWAITING_CONFIRMATION" | "CONFIRMED" | "FAILED";
export type MessageStatusValue = "NEW" | "READ" | "REPLIED";
