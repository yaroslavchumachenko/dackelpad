import {createClient} from "@/utils/supabase/server";
import Link from "next/link";
import {connection} from "next/server";
import {Suspense} from "react"

export default function LessonsPage() {

    return <main>
        <Link href="/">← На главную</Link>
        <h1> Страница уроков</h1>
        <Suspense fallback={<p> Подождите, идет загрузка... </p>}>
            <LessonsTable/>
        </Suspense>
    </main>
}

async function LessonsTable() {
    await connection()
    const supabase = await createClient()
    const {data, error} = await supabase.from("lessons").select("*, lesson_participants(profiles(full_name))").order("starts_at")
    if (error) return <p>{error.message}</p>

    return <ul>
        {data?.map((lesson) => (

            <li key={lesson.id}><Link href={'/lessons/' + lesson.id}>
                {lesson.subject} - {lesson.starts_at
                ? new Date(lesson.starts_at).toLocaleString("ru-RU", {
                timeZone: "Europe/Warsaw",
                dateStyle: "medium",
                timeStyle: "short",
            })  : "время не назначено" }  — {lesson.lesson_participants.map((p) => p.profiles?.full_name).join(", ")}
            </Link>
            </li>

        ))}

    </ul>

}