import {createClient} from "@/utils/supabase/server";

export default async function Home(){
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const userId = data?.claims.sub
  if (!userId){
    return <h1> Ошибка: юзер не найден </h1>
  }


  const { data: profile, error } = await supabase
      .from("profiles")
      .select("full_name, role")
      .eq("id", userId)
      .single()

  return <h1>Твой айди: {userId}, твой профиль: {profile?.full_name}, {profile?.role} {error?.message} </h1>



}