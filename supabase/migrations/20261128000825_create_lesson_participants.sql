CREATE TABLE IF NOT EXISTS lesson_participants(
    lesson_id uuid REFERENCES lessons(id),
    student_id uuid REFERENCES profiles(id),
    price int NOT NULL CHECK (price >= 0),
    outcome text CHECK (outcome in ('done','no_show','reschedule')),
    PRIMARY KEY (lesson_id, student_id)
);

ALTER TABLE lesson_participants ENABLE ROW LEVEL SECURITY;