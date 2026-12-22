-- Policy Storage disederhanakan agar tidak mereferensi skema public di dalam policy.
-- Hak upload tetap dibatasi oleh server action requireAdmin().

DROP POLICY IF EXISTS "alternatif_foto_admin_insert" ON storage.objects;
CREATE POLICY "alternatif_foto_authenticated_insert" ON storage.objects
    FOR INSERT TO authenticated
    WITH CHECK (bucket_id = 'alternatif-foto');

DROP POLICY IF EXISTS "alternatif_foto_admin_update" ON storage.objects;
CREATE POLICY "alternatif_foto_authenticated_update" ON storage.objects
    FOR UPDATE TO authenticated
    USING (bucket_id = 'alternatif-foto');

DROP POLICY IF EXISTS "alternatif_foto_admin_delete" ON storage.objects;
CREATE POLICY "alternatif_foto_authenticated_delete" ON storage.objects
    FOR DELETE TO authenticated
    USING (bucket_id = 'alternatif-foto');
