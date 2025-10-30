import { useState, useTransition } from 'react'

// usar useTransition para tarefas que sejam assincronas

export function NewUser(){
    const [name,setName] = useState("")
    const [error,setError] = useState("")
    const [user,setUser] = useState("")   
    const[isPending,startTransition] = useTransition()


    async function handleSubmit(){
    startTransition(async()=>{
        try {
            await new Promise((resolve,reject) => setTimeout (()=>{
                resolve()
                //reject("Erro ao cadastrar usuario")
               
           
            }, 2500))
             setUser("Bem Vindo " + name)
        } catch (error) {
            setError(error)
        }
    })

    }

    return (
        <div>
            <h1>Conhecendo useTransition</h1>
            <input type="text" value={name} onChange={(e)=> setName(e.target.value)}   />
            <button disabled={isPending} onClick={handleSubmit}>{isPending ? "Enviando usuario...":"Cadastrando"}</button>
            {user && <p>{user}</p>}
            <br />
            {error && <strong>{error}</strong>}
        </div>
    )
}