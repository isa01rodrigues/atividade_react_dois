

// Define um contrato (interface) para as propriedades do componente Home
interface HomeProps {
  // Título que será recebido como texto (string)
  titulo: string;

  // Texto/conteúdo que será recebido como texto (string)
  texto: string;
}

function Home( {titulo, texto}: HomeProps) {

  return (
    <div>
      <h1>{titulo}</h1>
      <p>{texto}</p>
    </div>
  )
}

export default Home;
