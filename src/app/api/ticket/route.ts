
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prismaClient from "@/lib/prisma"

/*Rota protegida para atualizar a situação do chamado para fechado */
export async function PATCH(request:Request) {
    const session = await getServerSession(authOptions)

    if(!session || !session.user) {
        return NextResponse.json( { error: "Not authorized"}, {status: 401})
    }

    const { id } = await request.json()

    const ticket = await prismaClient.ticket.findFirst({
        where: {
            id: id as string
        }
    })
            
    if(!ticket) {
        return NextResponse.json( { error: "Failed update ticket"}, { status: 400})
    }

    try {
        await prismaClient.ticket.update({
            where: {
                id: id as string
            },
            data:{
                status: "FECHADO"
            }            
        })

        return NextResponse.json({ message: "Ticket atualizado com sucesso!"})
        
    } catch (error) {
        return NextResponse.json( { error: "Failed update ticket"}, { status: 400})
    }  
         
}

/**Rota aberta para registrar novo ticket sem usuário autenticado */
export async function POST(request:Request) {
    const {customerId, name, description} = await request.json()

    if(!customerId || !name || !description){
        return NextResponse.json({ error: "Failed create new ticket!"}, {status: 400})
    }

    try {
        await prismaClient.ticket.create({
            data: {
                name: name,
                description: description,
                customerId: customerId,
                status: "ABERTO",
            }
        })

        return NextResponse.json( { message: "Chamado registrado com sucesso!"}, { status: 201})        
    } catch (error) {
        return NextResponse.json({ error: "Failed create new ticket!"}, {status: 400})
    }

    

    
    
}