import { Button } from "@/components/ui/button";
import Image from "next/image";

import doctorImg from '../../../../public/doctor-hero.png';

export default function Hero() {
    return (
        <section className="">
            <div className="container mx-auto px-4 pt-20 pb-4 sm:pb-0 sm:px-6 lg:px-8">
                <main className="flex items-center justify-center">
                    <article className="flex-[2] max-w-3xl space-y-8  flex flex-col justify-center">
                        <h1 className="text-4xl font-bold lg:text-5xl max-w-2xl tracking-tighter">Encontre os melhores Profissionais em um único local </h1>
                        <p className="text-base md:text-lg text-gray-500">
                            Nós somos uma plataforma para profissionais da saúde com foco agilizar seu atendimento
                            de forma simplificada e organizada.
                        </p>
                        <Button className="bg-emerald-500 hover:bg-emerald-400 w-fit px-6 font-semibold">Encontre uma clinica</Button>
                    </article>

                    <div className="hidden lg:block">
                        <Image src={doctorImg} alt="doutor_imagem" width={340} height={400} className="object-contain" quality={100}
                            priority={true} />
                    </div>

                </main>
            </div>
        </section>
    )
}

