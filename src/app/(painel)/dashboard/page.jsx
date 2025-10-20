import getSession  from '@/lib/getSession';
import { redirect } from 'next/navigation';

export default async function Dashboard(){

    const session = await getSession();
    // se o session for diferente de nulo ele deixa acessa a rota dasboard , se nao ele não deixar acessar
    if(!session){
        redirect("/")
    }
    // console.log(session?.user?.)

    return(
        <div>
            <h1>Página Dashboard</h1>
            <div className="w-full h-[300px] mb-10 bg-gray-500"></div>
            <div className="w-full h-[300px] mb-10 bg-gray-500"></div>
            <div className="w-full h-[300px] mb-10 bg-gray-500"></div>
            <div className="w-full h-[300px] mb-10 bg-gray-500"></div>
            <div className="w-full h-[300px] mb-10 bg-gray-500"></div>
            <div className="w-full h-[300px] mb-10 bg-gray-500"></div>
            <div className="w-full h-[300px] mb-10 bg-gray-500"></div>
        </div>
    )
}