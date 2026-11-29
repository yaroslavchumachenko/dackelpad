CREATE OR REPLACE FUNCTION is_teacher()
returns boolean
    language sql
    security definer
    set search_path = public
as $$
SELECT exists(
    SELECT 1
    FROM profiles
    WHERE id = auth.uid() AND role = 'teacher');
$$;




CREATE POLICY  "students see own payments"
ON payments
FOR select
TO authenticated
USING (student_id = auth.uid());

