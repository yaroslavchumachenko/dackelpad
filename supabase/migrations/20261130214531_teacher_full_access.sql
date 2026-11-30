create policy "full teacher profiles access" on public.profiles
    for all
    to authenticated
    using (public.is_teacher())
    with check (public.is_teacher());

create policy "full teacher lessons access" on public.lessons
    for all
    to authenticated
    using (public.is_teacher())
    with check (public.is_teacher());

create policy "full teacher lesson participants access" on public.lesson_participants
    for all
    to authenticated
    using (public.is_teacher())
    with check (public.is_teacher());

create policy "full teacher payments access" on public.payments
    for all
    to authenticated
    using (public.is_teacher())
    with check (public.is_teacher());

create policy "full teacher homework access" on public.homework
    for all
    to authenticated
    using (public.is_teacher())
    with check (public.is_teacher());



