import { useEffect, useState } from "react";

function Tarefa() {
  //Variavel
  const [tarefa, setTarefa] = useState("");
  const [completado, setCompletado] = useState(false);

  // Hook useEffect

  useEffect(() => {
    if (completado){
      setTarefa('Parabéns! você concluiu a taerfa!')
    }
  }, [completado]);

  return (
    <div>
      <h2>Componente Tarefa</h2>
      <h3>{tarefa}</h3>
      <p>Conclua a tarefa</p>
      <button onClick={() => setCompletado(true)}>Concluir Tarefa</button>
    </div>
  );
}

export default Tarefa;
