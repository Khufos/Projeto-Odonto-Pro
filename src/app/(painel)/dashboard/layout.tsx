// Criei este layout dentro do dashboard para que a sidebar seja compartilhada de forma global entre as páginas

export default function DashboardLayout({children,}: {children: React.ReactNode}) {

    return(
        <>
    
        {children}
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