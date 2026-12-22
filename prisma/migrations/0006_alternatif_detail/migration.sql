-- Detail alternatif dari Tabel 5 jurnal/Excel dan penyimpanan foto toko.

ALTER TABLE "public"."alternatif"
    ADD COLUMN IF NOT EXISTS "hargaRibu" INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS "jumlahMenu" INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS "jarakKm" DOUBLE PRECISION NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS "aspekBersih" INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS "jumlahFasilitas" INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS "aspekBersihDetail" TEXT NOT NULL DEFAULT '',
    ADD COLUMN IF NOT EXISTS "fasilitasDetail" TEXT NOT NULL DEFAULT '',
    ADD COLUMN IF NOT EXISTS "fotoUrl" TEXT;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'alternatif-foto',
    'alternatif-foto',
    true,
    5242880,
    ARRAY['image/jpeg', 'image/png', 'image/webp']::text[]
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "alternatif_foto_public_read" ON storage.objects;
CREATE POLICY "alternatif_foto_public_read" ON storage.objects
    FOR SELECT USING (bucket_id = 'alternatif-foto');

DROP POLICY IF EXISTS "alternatif_foto_admin_insert" ON storage.objects;
CREATE POLICY "alternatif_foto_admin_insert" ON storage.objects
    FOR INSERT TO authenticated
    WITH CHECK (
        bucket_id = 'alternatif-foto'
        AND EXISTS (
            SELECT 1 FROM public.profiles p
            WHERE p.id = auth.uid() AND p.role = 'admin'
        )
    );

DROP POLICY IF EXISTS "alternatif_foto_admin_update" ON storage.objects;
CREATE POLICY "alternatif_foto_admin_update" ON storage.objects
    FOR UPDATE TO authenticated
    USING (
        bucket_id = 'alternatif-foto'
        AND EXISTS (
            SELECT 1 FROM public.profiles p
            WHERE p.id = auth.uid() AND p.role = 'admin'
        )
    );

DROP POLICY IF EXISTS "alternatif_foto_admin_delete" ON storage.objects;
CREATE POLICY "alternatif_foto_admin_delete" ON storage.objects
    FOR DELETE TO authenticated
    USING (
        bucket_id = 'alternatif-foto'
        AND EXISTS (
            SELECT 1 FROM public.profiles p
            WHERE p.id = auth.uid() AND p.role = 'admin'
        )
    );
