import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { ALTERNATIF, KRITERIA } from "../src/lib/constants";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  for (const kriteria of KRITERIA) {
    await prisma.kriteria.upsert({
      where: { kode: kriteria.kode },
      update: {
        nama: kriteria.nama,
        bobot: kriteria.bobot,
        jenis: kriteria.jenis,
      },
      create: {
        id: Number(kriteria.kode.slice(1)),
        kode: kriteria.kode,
        nama: kriteria.nama,
        bobot: kriteria.bobot,
        jenis: kriteria.jenis,
      },
    });
  }

  for (const alternatif of ALTERNATIF) {
    const data = {
      c1: alternatif.c1,
      c2: alternatif.c2,
      c3: alternatif.c3,
      c4: alternatif.c4,
      c5: alternatif.c5,
      hargaRibu: alternatif.hargaRibu,
      jumlahMenu: alternatif.jumlahMenu,
      jarakKm: alternatif.jarakKm,
      aspekBersih: alternatif.aspekBersih,
      jumlahFasilitas: alternatif.jumlahFasilitas,
      aspekBersihDetail: alternatif.aspekBersihDetail,
      fasilitasDetail: alternatif.fasilitasDetail,
      fotoUrl: alternatif.fotoUrl,
    };

    const existing = await prisma.alternatif.findFirst({
      where: { nama: alternatif.nama },
    });

    if (existing) {
      await prisma.alternatif.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await prisma.alternatif.create({
        data: { nama: alternatif.nama, ...data },
      });
    }
  }

  console.log(
    `Seed selesai: ${KRITERIA.length} kriteria dan ${ALTERNATIF.length} alternatif.`,
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
