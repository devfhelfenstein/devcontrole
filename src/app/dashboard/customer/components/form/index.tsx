"use client"

import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/components/input"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

const schema = z.object({
    name: z.string().min(1,"O campo nome é obrigatório."),
    email: z.string().email("Digite um email válido.").min(1,"O campo email é obrigatório."),
    phone: z.string().refine( (value) => {        
        return /^(?:\(\d{2}\)\s?)?\d{9}$/.test(value) || /^\d{2}\s\d{9}$/.test(value) || /^\d{11}$/.test(value)  // validar telefone com regex
    },{
        message: "O número do telefone deve estar (DD) 999999999"
    }),
    address: z.string(),
})

type FormData = z.infer<typeof schema>

export function NewCustomerForm({userId}: {userId: string}){
    
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema)
    })

    const router = useRouter()

    const handleRegisterCustomer = async (data:FormData) => {
        await api.post("/api/customer",{
            name: data.name,
            phone: data.phone,
            email: data.email,
            address: data.address,
            userId: userId,
        })
        
        // Este método garante que caso tenha cache e não faça uma requisição para o backend que isso sejá feito , pode acontecer de o Next ás vezes não renderizar com os novos dados cadastrados
        router.refresh()

        router.replace("/dashboard/customer")
    }

    return(
        <form className="flex flex-col mt-6" onSubmit={handleSubmit(handleRegisterCustomer)}>
            <label className="mb-1 text-lg font-medium">Nome completo</label>
            <Input
                type="text"
                placeholder="Digite o nome completo..."
                name="name"
                error={errors.name?.message}
                register={register}            
            />

            <section className="flex gap-2 my-2 flex-col sm:flex-row">
                <div className="flex-1">
                    <label className="mb-1 text-lg font-medium">Telefone</label>
                    <Input
                        type="text"
                        placeholder="Exemplo (DD)9 99999999"
                        name="phone"
                        error={errors.phone?.message}
                        register={register}            
                    />                    
                </div>
                <div className="flex-1">
                    <label className="mb-1 text-lg font-medium">Email</label>
                    <Input
                        type="email"
                        placeholder="Digite o email..."
                        name="email"
                        error={errors.email?.message}
                        register={register}            
                    />                    
                </div>
            </section>

            <label className="mb-1 text-lg font-medium">Endereço completo</label>
            <Input
                type="text"
                placeholder="Digite o endereço do cliente..."
                name="address"
                error={errors.address?.message}
                register={register}            
            />

            <button 
                type="submit"
                className="bg-blue-500 text-white font-bold my-4 px-2 h-11 rounded cursor-pointer">
                Cadastrar
            </button>

        </form>
    )
}