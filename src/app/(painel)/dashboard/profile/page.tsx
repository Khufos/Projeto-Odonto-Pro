import  getSession  from "@/lib/getSession"
import { redirect } from 'next/navigation';
import getUserdata from "./data-access/get-info-user";

export default async function Profile(){

    // DAL DATE ACESS LAYER
    const session = await getSession();
    // se o session for diferente de nulo ele deixa acessa a rota dasboard , se nao ele não deixar acessar
    if(!session){
        redirect("/")
    }
    const user = await getUserdata({userId:session.user?.id});
    console.log("aasdsadsadsa",user)
    return(
        <section>
            <p>Página profile</p>
        </section>
    )
}
