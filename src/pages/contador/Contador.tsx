import { useState } from "react";

function Contador() {

//Hook useState => manipula o estado do Componente 
const [valor, setValor] = useState (0); //Variavel de Estado



 function handleClick(){
  setValor (valor + 1)
  
 }

  return (
   <div>
     <div>Componente Contador</div>
     <p>O valor atual é: {valor}</p>
    <button onClick={handleClick}>Adicionar +1</button>
   </div>
  )
}

export default Contador