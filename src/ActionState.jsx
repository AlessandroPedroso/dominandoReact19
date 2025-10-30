import { useActionState } from "react"

export function ActionState() {

  function handleSubmit(prevState,formData){
    const nome = formData.get('nome')
    console.log(prevState)

    if(nome.length < 4){
      return {text:"Digite um nome maior!"}
    }

    return {text:`Bem Vindo ${nome}`}
  }
  const [state,formAction] = useActionState(handleSubmit,null)


  return (
    <div>
      <h1>useActionState</h1>

      <form action={formAction} >

      <input type="text" placeholder="Digite seu nome" name="nome" />

      <button type="submit">Cadastrar</button>

      </form>

      {state && <h1>{state.text}</h1>}

    </div>
  )
}


