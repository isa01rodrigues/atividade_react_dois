import { useState } from "react";
import Home from "../home/Home"; 
function Login() {

   const [estaLogado, setEstaLogado] = useState<boolean>(false);

  return (
    <>
            {
                estaLogado ? (
                    <Home
                        titulo="Componente Home"
                        texto="Bem-vindo de Volta!"
                    />
                ) : (
                    <div>
                        <h2>Componente Login</h2>
                        <button onClick={() => setEstaLogado(true)}>Entrar</button>
                    </div>
                )
            }
        </>
  )
}

export default Login