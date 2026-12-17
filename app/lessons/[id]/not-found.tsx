import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
    return (
        <main>
            <h1>Такого урока нет</h1>
            <Link href={"/lessons"}> Назад к списку уроков </Link>
            <Image src={"/dackelpad-mascot.png"} width={200} height={200} alt={"Dackel"} />
        </main>
    );
}