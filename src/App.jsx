
import { useState } from "react"
import { ActionState } from "./ActionState.jsx"
import { ButtonSubmit } from "./Button.jsx"
import { NewUser } from "./Transition.jsx"

function App() {
  const [message,setMessage] = useState('')

  function handleSubmit(e){
    e.preventDefault()
    console.log('enviou o form', name)
  }

 async function handleRegister(formData){

    //FAKE DELAY
    await new Promise(resolve => setTimeout (resolve, 2500))

    const nome = formData.get('nome')
    const tarefa = formData.get('tarefa')

    console.log('Nome:', nome)
    console.log('Tarefa:', tarefa)

    setMessage(`Tarefa ${tarefa} cadastrada com sucesso para o usuário ${nome}`)
  }

  return (
    <div>
      <h1>Form + Action</h1>

      <form action={handleRegister}>
        <input type="text" 
          name="nome"
          required
          placeholder="Digite seu nome"
        />

        <br />
        
        <input type="text" 
          name="tarefa"
          required
          placeholder="Digite a tarefa"
        />
        <br />
        <ButtonSubmit />
      </form>

      <h2>{message}</h2>

      {/* usando form submit */}
      {/* <form onSubmit={handleSubmit}>
        <input type="text" 
        value={name} 
        onChange={(e)=>setName(e.target.value)} 
        />
        <button type="submit">cadastrar</button>
      </form> */}

      <hr />
      <NewUser/>
      <hr />

      <ActionState />
    </div>
  )
}

export default App
