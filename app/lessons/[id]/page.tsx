import {createClient} from "@/utils/supabase/server";
import {Suspense} from "react";
import {connection} from "next/server";
import {notFound} from "next/navigation";
import Link from "next/link";


export default function LessonPage({params}: { params: Promise<{ id: string }> }) {
    return <main>
        <Link href="/lessons">← Назад к урокам</Link>
        <h1> Урок </h1>
        <Suspense fallback={<p> Подождите, идет загрузка... </p>}>
            <LessonDetails params={params}/>
        </Suspense>
    </main>
}

async function LessonDetails({params}: { params: Promise<{ id: string }> }) {
    await connection();
    const {id} = await params
    const supabase = await createClient()
    const {
        data,
        error
    } = await supabase.from("lessons").select("*, lesson_participants(price, profiles(full_name, id))").eq("id", id).single()
    if (error || !data) {
        notFound()
    }
    return <div>
        <p>

            {data.subject} — {data.starts_at
            ? new Date(data.starts_at).toLocaleString("ru-RU", {
                timeZone: "Europe/Warsaw",
                dateStyle: "medium",
                timeStyle: "short",
            })
            : "время не назначено"}
        </p>
        <ul>
            {data.lesson_participants.map((p) => (
                <li key={p.profiles?.id}>{p.profiles?.full_name}: {p.price} zł</li>
            ))}
        </ul>
    </div>
}