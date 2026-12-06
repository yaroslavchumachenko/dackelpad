create function public.handle_new_user()
returns trigger
    language plpgsql
    security definer
    set search_path = ''
as $$
    begin
        insert into public.profiles (id, full_name)
        values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email));
        return new;
    end;
    $$;


create trigger handle_new_user after insert on auth.users
    for each row execute function handle_new_user();