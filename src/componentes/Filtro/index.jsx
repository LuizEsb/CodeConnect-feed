import "./styles.css";
export default function Filtro() {
  return (
    <>
      <section className="container-filtro">
        <ul>
          <li>Programação</li>
          <li>React</li>
          <li>Acessibilidade</li>
        </ul>

        <button>Limpar tudo</button>
      </section>
      <div className="container-titulo">
        <h3 className="titulo active">Recentes</h3>
        <h3 className="titulo">Recentes</h3>
      </div>
    </>
  );
}
