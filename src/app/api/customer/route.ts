
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prismaClient from "@/lib/prisma"

/*Rota aberta para buscar dados de um cliente pelo filtro do campo de e-mail */
export async function GET(request:Request) {
    const { searchParams } = new URL(request.url)
    const customerEmail = searchParams.get("email")

    if(!customerEmail || customerEmail === ""){
        return NextResponse.json({ message: "Customer not found" }, { status: 400 })
    }

    try {
        const customer = await prismaClient.customer.findFirst({
            where: {
                email: customerEmail
            }
        })

        return NextResponse.json(customer)        
    } catch (error) {
        return NextResponse.json({ message: "Customer not found" }, { status: 400 })        
    }       
}

/*Rota protegida para deletar um cliente */
export async function DELETE(request:Request) {
    const session = await getServerSession(authOptions)

    if(!session || !session.user) {
        return NextResponse.json( { error: "Not authorized" }, {status: 401})
    }
           
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if(!id) {
        return NextResponse.json( { error: "Failed delete customer" }, { status: 400 })
    }

    const findTickets = await prismaClient.ticket.findFirst({
        where: {
            customerId: id 
        }
    })

    /*Não deixar eliminar um cliente caso o mesmo tenha chamados relacionados */
    if(findTickets) {
        return NextResponse.json( { error: "Failed delete customer" }, { status: 400 })
    }

    try {
        await prismaClient.customer.delete({
            where: {
                id: id as string
            }
        })       

        return NextResponse.json( { message: "Cliente deletado com sucesso."}, { status: 200  })                     
        
    } catch (error) {
        return NextResponse.json( { error: "Failed delete customer" }, { status: 400 })
    }   
}

/*Rota protegida para cadastrar um novo cliente */
export async function POST(request: Request) {
    const session = await getServerSession(authOptions)
        
    if(!session || !session.user){
        return NextResponse.json( { error: "Not authorized" }, {status: 401})
    }
    
    const {name, phone, email, address, userId} = await request.json();

    try {
        await prismaClient.customer.create({
            data:{
                name,
                phone,
                email,
                address: address ? address : "",
                userId: userId
            }
        })

        return NextResponse.json({ message: "Cliente cadastrado com sucesso!" }, { status: 201})        
    } catch (error) {
        return NextResponse.json( { error: "Failed created new customer" }, { status: 400 })
    }       
}