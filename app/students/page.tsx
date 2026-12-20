import {Suspense} from "react"
import {createClient} from "@/utils/supabase/server";
import {connection} from "next/server";

export default function StudentsPage() {

    return <main>
        <h1> Страница Учеников</h1>
        <Suspense fallback={<p> Подождите, идет загрузка... </p>}>
            <StudentsTable/>
        </Suspense>
    </main>
}

async function StudentsTable(){
    await connection()
    const supabase = await createClient()
    const {data, error} = await supabase.from("profiles").select("id, full_name").eq("role", "student").order("full_name")
    if (error) return <p>{error.message}</p>

    return <ul>
        {data?.map((student) => (
            <li key={student.id}>
                {student.full_name}
            </li>
            ))}
    </ul>
}