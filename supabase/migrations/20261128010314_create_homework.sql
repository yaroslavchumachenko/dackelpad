CREATE TABLE IF NOT EXISTS homework (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id uuid NOT NULL,
    student_id uuid NOT NULL,
    description text NOT NULL,
    file_path text,
    status text CHECK ( status in ('assigned','submitted', 'checked', 'needs_rework')) NOT NULL DEFAULT 'assigned',
    teacher_comment text,
    created_at timestamptz NOT NULL DEFAULT now(),
    FOREIGN KEY (lesson_id, student_id) REFERENCES lesson_participants(lesson_id, student_id)
);

ALTER TABLE homework ENABLE ROW LEVEL SECURITY;