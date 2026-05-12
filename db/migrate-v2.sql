-- v2: Add user_id column for authenticated users
ALTER TABLE public.quest_state ADD COLUMN IF NOT EXISTS user_id text;
CREATE INDEX IF NOT EXISTS quest_state_user_id_idx ON public.quest_state (user_id);

-- Authenticated users can only access rows that belong to them (by user_id from JWT).
-- This prevents one authenticated user from reading/modifying another user's data.
DROP POLICY IF EXISTS "quest_state auth select" ON public.quest_state;
CREATE POLICY "quest_state auth select"
  ON public.quest_state FOR SELECT
  TO authenticated
  USING (
    user_id = current_setting('request.jwt.claims', true)::json->>'sub'
    OR user_id IS NULL
  );

DROP POLICY IF EXISTS "quest_state auth insert" ON public.quest_state;
CREATE POLICY "quest_state auth insert"
  ON public.quest_state FOR INSERT
  TO authenticated
  WITH CHECK (
    user_id = current_setting('request.jwt.claims', true)::json->>'sub'
    OR user_id IS NULL
  );

DROP POLICY IF EXISTS "quest_state auth update" ON public.quest_state;
CREATE POLICY "quest_state auth update"
  ON public.quest_state FOR UPDATE
  TO authenticated
  USING (
    user_id = current_setting('request.jwt.claims', true)::json->>'sub'
    OR user_id IS NULL
  )
  WITH CHECK (
    user_id = current_setting('request.jwt.claims', true)::json->>'sub'
  );
