import { useActionState, useState } from "react"

export function ActionState() {

  const [estadoAnterior,setEstadoAnterior] = useState()

  async function handleSubmit(prevState,formData){
    await new Promise((resolve,reject) => setTimeout (()=> resolve(), 2500))

    const nome = formData.get('nome')
    console.log(prevState)
    setEstadoAnterior(prevState)

    if(nome.length < 4){
      return {text:"Digite um nome maior!"}
    }

    return {text:`${nome}`}
  }
  // const [state,formAction] = useActionState(handleSubmit,{text:"Sem nenhum nome..."})
  const [state,formAction,pending] = useActionState(handleSubmit,null)


  return (
    <div>
      <h1>useActionState</h1>

      <form action={formAction} >

      <input type="text" placeholder="Digite seu nome" name="nome" />

      <button type="submit" disabled={pending}>{pending?"Enviando...":"Cadastrar"}</button>

      </form>

      {estadoAnterior && <h2>Nome Anterior: {estadoAnterior.text}</h2>}
      {state && <h1>Bem vindo {state.text}</h1>}


    </div>
  )
}


