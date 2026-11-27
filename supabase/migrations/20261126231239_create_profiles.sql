CREATE TABLE IF NOT EXISTS profiles(
    id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name text NOT NULL,
    role text NOT NULL DEFAULT 'student' CHECK (role in ('student', 'teacher')),
    created_at timestamptz DEFAULT now()
);
alter table profiles enable row level security;

