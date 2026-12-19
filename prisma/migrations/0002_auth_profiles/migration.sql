-- Profil pengguna untuk kulinerpedia.
-- Dibuat otomatis dari auth.users Supabase. Pengguna pertama menjadi admin,
-- pendaftar berikutnya menjadi user.

DO $$ BEGIN
    CREATE TYPE "public"."Role" AS ENUM ('admin', 'user');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "public"."profiles" (
    "id" uuid NOT NULL PRIMARY KEY,
    "nama" text NOT NULL,
    "role" "public"."Role" NOT NULL DEFAULT 'user',
    "createdAt" timestamp(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" timestamp(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "profiles_id_fkey" FOREIGN KEY ("id") REFERENCES "auth"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE OR REPLACE FUNCTION "public"."handle_new_user"()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO "public"."profiles" ("id", "nama", "role")
    VALUES (
        NEW.id,
        COALESCE(NULLIF(NEW.raw_user_meta_data->>'nama', ''), split_part(NEW.email, '@', 1)),
        CASE WHEN (SELECT count(*) FROM "public"."profiles") = 0 THEN 'admin' ELSE 'user' END
    )
    ON CONFLICT ("id") DO NOTHING;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS "on_auth_user_created" ON "auth"."users";
CREATE TRIGGER "on_auth_user_created"
    AFTER INSERT ON "auth"."users"
    FOR EACH ROW EXECUTE FUNCTION "public"."handle_new_user"();

ALTER TABLE "public"."profiles" ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_read_own" ON "public"."profiles";
CREATE POLICY "profiles_read_own" ON "public"."profiles"
    FOR SELECT USING (auth.uid() = "id");

DROP POLICY IF EXISTS "profiles_admin_read_all" ON "public"."profiles";
CREATE POLICY "profiles_admin_read_all" ON "public"."profiles"
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM "public"."profiles" p
            WHERE p."id" = auth.uid() AND p."role" = 'admin'
        )
    );

DROP POLICY IF EXISTS "profiles_update_own" ON "public"."profiles";
CREATE POLICY "profiles_update_own" ON "public"."profiles"
    FOR UPDATE USING (auth.uid() = "id") WITH CHECK (auth.uid() = "id");
