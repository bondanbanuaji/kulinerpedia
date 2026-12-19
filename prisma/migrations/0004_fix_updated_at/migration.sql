-- Kolom "updatedAt" pada profiles tidak punya default. Trigger harus mengisinya.

CREATE OR REPLACE FUNCTION "public"."handle_new_user"()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO "public"."profiles" ("id", "nama", "role", "createdAt", "updatedAt")
    VALUES (
        NEW.id,
        COALESCE(NULLIF(NEW.raw_user_meta_data->>'nama', ''), split_part(NEW.email, '@', 1)),
        (CASE WHEN (SELECT count(*) FROM "public"."profiles") = 0 THEN 'admin' ELSE 'user' END)::"Role",
        now(),
        now()
    )
    ON CONFLICT ("id") DO NOTHING;
    RETURN NEW;
END;
$$;
