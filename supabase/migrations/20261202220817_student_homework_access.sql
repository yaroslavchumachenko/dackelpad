CREATE POLICY "Student access to homework" on public.homework
    for update
    to authenticated
    using (student_id = auth.uid())
    with check (student_id = auth.uid() and status = 'submitted');

create function student_restriction()
    returns trigger
    language plpgsql
    as $$
    begin
        if (NOT is_teacher() and (new.teacher_comment is distinct from old.teacher_comment or new.student_id is distinct from old.student_id or new.description is distinct from old.description or new.lesson_id is distinct from old.lesson_id)) then
            raise exception 'Ты не учитель';
        end if;
        return new;
    end;
    $$;

create trigger homework_student_restriction
    before update on public.homework
    for each row
    execute function student_restriction();




