import {Suspense} from "react"
import {createClient} from "@/utils/supabase/server";
import {connection} from "next/server";
import Link from "next/link";

export default function StudentsPage() {

    return <main>
        <Link href="/">← На главную</Link>
        <h1> Страница Учеников</h1>
        <Suspense fallback={<p> Подождите, идет загрузка... </p>}>
            <StudentsTable/>
        </Suspense>
    </main>
}

async function StudentsTable(){
    await connection()
    const supabase = await createClient()
    const {data, error} = await supabase.from("student_balances")
        .select("id, full_name, balance");
    if (error) return <p>{error.message}</p>

    return <ul>
        {data?.map((student) => (
            <li key={student.id}>
                {student.full_name} -
                Баланс: {student.balance}zł
            </li>
            ))}
    </ul>
}