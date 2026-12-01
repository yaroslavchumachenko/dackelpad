create policy "read access for students on profiles" on public.profiles
    for select
    to authenticated
    using (id = auth.uid());

create policy "read access for students on lesson participants" on public.lesson_participants
    for select
    to authenticated
    using (student_id = auth.uid());

create policy "read access for students for his lessons" on public.lessons
    for select
    to authenticated
    using (
        exists(
            select 1
            from lesson_participants lp
            where lp.lesson_id = lessons.id
            and lp.student_id = auth.uid()
        )
    );

create policy "read access for students for his homework" on public.homework
    for select
    to authenticated
    using (student_id = auth.uid());