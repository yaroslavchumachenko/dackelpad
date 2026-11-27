CREATE TABLE IF NOT EXISTS lessons(
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    subject text NOT NULL,
    starts_at timestamptz,
    duration_min int NOT NULL DEFAULT 60 CHECK (duration_min > 0),
    status text NOT NULL CHECK (status in ('scheduled', 'completed', 'cancelled')) DEFAULT 'scheduled',
    created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE lessons enable ROW LEVEL SECURITY;