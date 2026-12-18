import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Starting photos for each album, from the hotel's official set bundled in
// /public/photos. Only inserted into an empty Photo table, so re-running the
// seed never overwrites what the admin has changed in /admin/photos.
const DEFAULT_PHOTOS = {
  "room:confort": [
    ["/photos/chambre-standard.webp", "Chambre Confort"],
    ["/photos/salle-de-bain-serviettes.webp", "Salle de bain privée"],
    ["/photos/salle-de-bain-miroir.webp", "Lavabo et miroir"],
  ],
  "room:prestige": [
    ["/photos/chambre-deluxe.webp", "Chambre Prestige"],
    ["/photos/chambre-equipee.webp", "Chambre Prestige avec vélo d'exercice"],
    ["/photos/salle-de-bain-douche.webp", "Salle de bain"],
  ],
  "room:excelle": [
    ["/photos/suite-presidentielle.webp", "Chambre Excelle"],
    ["/photos/suite-executive.webp", "Fauteuil de la chambre Excelle"],
    ["/photos/lit-dresse.webp", "Literie"],
    ["/photos/salle-de-bain-lavabo.webp", "Salle de bain"],
  ],
  gallery: [
    ["/photos/cour-nuit.webp", "La cour intérieure de nuit"],
    ["/photos/facade-jour.webp", "Façade de l'hôtel"],
    ["/photos/chambre-deluxe.webp", "Chambre"],
    ["/photos/salle-conference.webp", "Salle de réunion"],
    ["/photos/table-reception.webp", "Table de réception"],
    ["/photos/salle-banquet.webp", "Restaurant"],
    ["/photos/buffet.webp", "Service buffet"],
    ["/photos/batiment-chambres.webp", "Galeries des chambres"],
    ["/photos/cour-interieure.webp", "Cour intérieure"],
  ],
};

async function seedPhotos() {
  if ((await prisma.photo.count()) > 0) return;
  const data = Object.entries(DEFAULT_PHOTOS).flatMap(([album, photos]) =>
    photos.map(([url, alt], position) => ({ album, url, alt, position })),
  );
  await prisma.photo.createMany({ data });
  console.log(`${data.length} photos ajoutees`);
}

async function main() {
  await seedPhotos();

  const email = process.env.ADMIN_EMAIL ?? "admin@hotelexcellexior.cm";
  const password = process.env.ADMIN_PASSWORD ?? "ChangeMoi123!";
  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash, name: "Administrateur Excellexior" },
  });

  console.log(`Compte admin pret : ${email}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
