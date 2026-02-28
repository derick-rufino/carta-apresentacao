import "./App.css";
import Banner from "./components/Banner";
import Card from "./components/Card";
import Technologies from "./components/Technologies";

const meusProjetos = [
  {
    nome: "AverageInt",
    descricao:
      "gere numeros aleatórios e calcule a média aritmética mentalmente, você consegue?",
    link: "https://average-int.vercel.app/",
    textoLink: "Acessar website",
  },
  {
    nome: "Estudos de API",
    link: "https://api-study-nine.vercel.app/",
    descricao:
      "um projeto para estudar construção de APIs com Node.js, Express e conceitosa fundamentais",
    textoLink: "Acessar website",
  },
  {
    nome: "API para Amigo Secreto",
    descricao:
      "uma API para organizar seu amigo secreto, com cadastro de participantes, sorteio e envio de emails automáticos",
    link: "https://github.com/derick-rufino/api-amigo-secreto",
    textoLink: "Acessar Repositório",
  },
];

function App() {
  return (
    <>
      <header>
        <h1>Derick's Portfolio</h1>
        <Banner />
      </header>
      <main>
        <section className="introducao">
          <h2>Olá, eu sou o Derick Rufino!</h2>
          <p>
            Sou artista digital autodidata e desenvolvedor em formação, com foco
            em UI, web e sistemas interativos, unindo estética autoral e
            construção técnica consistente
          </p>
        </section>
        <section className="informacoes-pessoais">
          <h3>Informações Pessoais</h3>
          <p>
            <strong>Nome:</strong> Derick Rufino
          </p>
          <p>
            <strong>Idade:</strong> 21 anos
          </p>
          <p>
            <strong>Formação:</strong> Cursando Desenvolvimento de Sistemas
          </p>
          <p>
            <strong>Área de Atuação desejada</strong> Frontend WEB
          </p>
        </section>
        <section className="projetos">
          <h3>Meus Projetos</h3>
          <div className="projetos-wrapper">
            {meusProjetos.map((projeto) => (
              <Card
                key={projeto.nome}
                title={projeto.nome}
                description={projeto.descricao}
                link={projeto.link}
                textoLink={projeto.textoLink}
              />
            ))}
          </div>
        </section>
        <section className="tecnologias">
          <Technologies />
        </section>
      </main>
      <footer>Criado por Derick para aula de Web III</footer>
    </>
  );
}

export default App;
