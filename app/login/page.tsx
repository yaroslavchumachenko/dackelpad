"use client"
import { useState } from "react"
import { createClient } from "@/utils/supabase/client"


export default function LoginPage() {

    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [sent, setSent] = useState(false)


    async function handleLogin(e: React.FormEvent){
        e.preventDefault()
        setLoading(true)
        setError(null)

        const supabase = createClient()
        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                shouldCreateUser: false,
                emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
        })

        setLoading(false)
        if (error) {
            setError(error.message)
            return
        }
        setSent(true)
    }



    if (sent) {
        return <p>Проверь почту: мы отправили ссылку для входа</p>
    }

    return (
        <form onSubmit={handleLogin}>
            <input value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   placeholder={"Email"}
                   />
            <button disabled={loading}>
                {loading ? "Вход..." : "Войти"}
            </button>
            {error && <p>{error}</p>}
        </form>
    )
}



