-- Tabel profiles yang sudah ada lebih dulu mungkin belum punya foreign key ke auth.users.
-- Tambahkan bila belum ada agar profil yatim ikut terhapus saat user dihapus.

DO $$ BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'profiles_id_fkey'
          AND conrelid = 'public.profiles'::regclass
    ) THEN
        ALTER TABLE "public"."profiles"
            ADD CONSTRAINT "profiles_id_fkey"
            FOREIGN KEY ("id") REFERENCES "auth"."users"("id")
            ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
END $$;
