import {createClient} from "@/utils/supabase/server";
import {Logout} from "@/components/Logout"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function Home(){
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const userId = data?.claims.sub
  if (!userId){
    redirect("/login")
  }


  const { data: profile, error } = await supabase
      .from("profiles")
      .select("full_name, role")
      .eq("id", userId)
      .single()

  return <main>
    <h1>Твой айди: {userId}, твой профиль: {profile?.full_name}, {profile?.role} {error?.message} </h1>
    <p><Link href="/lessons">Мои уроки</Link></p>
    <p><Link href="/students">Ученики</Link></p>
    <Logout />
  </main>




}