-- Teacher: full access to every file in the homework bucket
create policy "teacher full homework files access" on storage.objects
    for all
    to authenticated
    using (bucket_id = 'homework' and public.is_teacher())
    with check (bucket_id = 'homework' and public.is_teacher());

-- Student: can upload only into their own folder: homework/<student_id>/...
create policy "student upload own homework files" on storage.objects
    for insert
    to authenticated
    with check (bucket_id = 'homework' and (storage.foldername(name))[1] = auth.uid()::text);

-- Student: can read (download) only files from their own folder
create policy "student read own homework files" on storage.objects
    for select
    to authenticated
    using (bucket_id = 'homework' and (storage.foldername(name))[1] = auth.uid()::text);
