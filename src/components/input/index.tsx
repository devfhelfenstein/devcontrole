"use client"

import {RegisterOptions, UseFormRegister} from "react-hook-form"

interface InputProps {
    type: string;
    placeholder: string;
    name: string;
    register: UseFormRegister<any>;
    error?: string;
    rules?: RegisterOptions;
}

export function Input({type,name,placeholder,register,error,rules}:InputProps) {
    return(
        <>
            <input 
                className="w-full border-2 outline-0 rounded-md h-11 px-2 bg-white"
                type={type}
                placeholder={placeholder}
                id={name}
                {...register(name, rules)}
            />
            {error && <p className="text-red-500 my-1">{error}</p>}        
        </>
    )
}