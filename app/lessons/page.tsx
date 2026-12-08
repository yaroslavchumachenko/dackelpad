import {createClient} from "@/utils/supabase/server";
import {connection} from "next/server";
import {Suspense} from "react"

export default function LessonsPage() {

    return <main>
        <h1> Страница уроков</h1>
        <Suspense fallback={<p> Подождите, идет загрузка... </p>}>
            <LessonsTable/>
        </Suspense>
    </main>
}

async function LessonsTable() {
    await connection()
    const supabase = await createClient()
    const {data, error} = await supabase.from("lessons").select("*").order("starts_at")
    if (error) return <p>{error.message}</p>

    return <ul>
        {data?.map((lesson) => (

            <li key={lesson.id}>
                {lesson.subject} - {new Date(lesson.starts_at).toLocaleString("ru-RU", {
                timeZone: "Europe/Warsaw",
                dateStyle: "medium",
                timeStyle: "short",
            })}


            </li>

        ))}

    </ul>

}