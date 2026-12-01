import prisma from "@/lib/prisma";

/**
 * Keep-alive untuk Supabase Free Plan.
 *
 * Supabase dapat meng-pause project Free yang tidak memiliki aktivitas
 * database selama ~7 hari. Endpoint ini menjalankan satu query ringan
 * sehingga project tetap dianggap aktif. Dipanggil oleh:
 *  - Vercel Cron (sekali sehari)
 *  - GitHub Actions Workflow (tiap 6 jam)
 *
 * Akses dilindungi dengan CRON_SECRET. Vercel mengirimkannya sebagai
 * header `Authorization: Bearer <CRON_SECRET>` saat memanggil cron.
 */
export async function GET(request: Request) {
  const authorization = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authorization !== `Bearer ${cronSecret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }

  try {
    const jumlahAlternatif = await prisma.alternatif.count();

    return Response.json({
      ok: true,
      jumlahAlternatif,
      checkedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("keep-alive: gagal menghubungi database", error);

    return Response.json({ ok: false }, { status: 500 });
  }
}
