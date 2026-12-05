-- Postgres does not index foreign-key columns automatically.
-- RLS policies filter these tables by student_id = auth.uid(),
-- so index student_id to avoid full table scans.
-- (lesson_participants' primary key starts with lesson_id, so it does not help here.)

CREATE INDEX IF NOT EXISTS lesson_participants_student_id_idx
    ON public.lesson_participants (student_id);

CREATE INDEX IF NOT EXISTS payments_student_id_idx
    ON public.payments (student_id);

CREATE INDEX IF NOT EXISTS homework_student_id_idx
    ON public.homework (student_id);
