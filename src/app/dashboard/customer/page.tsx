import { Container } from "@/components/container"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { CardCustomer } from "./components/card"
import  prismaClient  from "@/lib/prisma"



export default async function Customer() {
    const session = await getServerSession(authOptions)

    {/**rotas privadas caso não estiver logado redireciona para a página HOME */}
    if(!session || !session.user){
        redirect("/")
    }

    {/**Este componente é do tipo ServerComponent , então podemos utilizar o prismaClient para obter os dados de clientes do usuário logado para depois renderizar no componente de Card de Clientes */}
    const customers = await prismaClient.customer.findMany({
        where: {
            userId: session.user.id
        }
    })  

    return(
        <Container>
            <main className="mt-9 mb-2">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Meus Clientes</h1>                    
                    
                    <Link href="/dashboard/customer/new" className="bg-blue-500 px-4 py-1 rounded text-white">
                        Novo cliente
                    </Link>                    
                </div>

                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-2">
                    {customers.length > 0 && customers.map((customer) => (
                        <CardCustomer
                            key={customer.id}
                            customer={customer}
                        />
                    ))}
                </section>

                {customers.length === 0 && (
                    <h1 className="text-gray-600">Você não possui nenhum cliente cadastrado.</h1>
                )}
                
            </main>
        </Container>
    )
}