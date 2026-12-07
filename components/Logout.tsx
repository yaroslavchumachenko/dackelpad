"use client"

import { createClient } from "@/utils/supabase/client"
import {useRouter} from "next/navigation";

export function Logout(){
    const router = useRouter()

    async function handleLogout() {
        const supabase = createClient()
        await supabase.auth.signOut()
        router.push("/login")
    }

    return <button onClick={handleLogout}>Выйти</button>

}