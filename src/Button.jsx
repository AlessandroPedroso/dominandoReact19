import { useFormStatus } from 'react-dom'

export function ButtonSubmit(){
    const {pending} = useFormStatus()
    return (
        <div>
        <button type="submit" disabled={pending}>{pending?"Enviado dados...":"Cadastrar"}</button>
            {pending && <p>Enviando enviando seu formulário, aguarde...</p>}
        </div>
    )
}