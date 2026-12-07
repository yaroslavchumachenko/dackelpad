import {NextRequest, NextResponse} from "next/server";
import {createClient} from "@/utils/supabase/server";

export async function GET(request: NextRequest){
    const code = request.nextUrl.searchParams.get("code")
    const supabase = await createClient()
        if (code){
            await supabase.auth.exchangeCodeForSession(code)
        }
    return NextResponse.redirect(new URL("/", request.url))
}