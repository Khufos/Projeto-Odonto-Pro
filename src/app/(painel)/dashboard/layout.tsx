// Criei este layout dentro do dashboard para que a sidebar seja compartilhada de forma global entre as páginas

import { SidebarDashBoard } from "./_components/sidebar";



export default function DashboardLayout({ children, }: { children: React.ReactNode }) {

    return (
        <>
            <SidebarDashBoard>
                {children}
            </SidebarDashBoard>
        </>

    )

}


// export  function DashboardLayout({ children,}: { children: React.ReactNode }) {

//     return (
//         <>
//             {children}
//         </>
//     )
// }
