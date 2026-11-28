CREATE TABLE IF NOT EXISTS payments (
    id uuid PRIMARY KEY default gen_random_uuid(),
    student_id uuid NOT NULL REFERENCES profiles(id),
    amount int NOT NULL CHECK ( amount > 0),
    created_at timestamptz NOT NULL DEFAULT now(),
    paid_at timestamptz NOT NULL DEFAULT now(),
    note text
);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;