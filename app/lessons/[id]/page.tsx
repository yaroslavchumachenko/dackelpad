import {createClient} from "@/utils/supabase/server";
import {Suspense} from "react";


export default async function LessonPage({params} : {params:Promise<{id : string}>}) {

    return <main>
        <h1>  Урок </h1>
        <Suspense fallback={<p> Подождите, идет загрузка... </p>}>
            <LessonDetails params={params} />
        </Suspense>
    </main>
}

async function LessonDetails({ params }: { params: Promise<{id : string}> }) {
    const { id } = await params
    const supabase = await createClient()
    const { data, error } = await supabase.from("lessons").select("*").eq("id", id).single()
    if (error) return <p>{"Ошибка"}</p>
    return <p>
        {data.subject} — {data.starts_at
            ? new Date(data.starts_at).toLocaleString("ru-RU", {
                timeZone: "Europe/Warsaw",
                dateStyle: "medium",
                timeStyle: "short",
            })
            : "время не назначено"}
    </p>
}