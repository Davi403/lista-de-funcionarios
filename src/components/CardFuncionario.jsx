import styles from "./CardFuncionario.module.css";

function CardFuncionario({  foto, nome="funcionario indefinido", cargo="indefinido", dataAdmissao="indefinido" }) {
  return (
    <div className={styles.card}>
      {  <img
        src={foto}
        alt={`Foto de ${nome}`}
        className={styles.foto}
      />
}  
      <h2 className={styles.nome}>{nome}</h2>
      <p className={styles.texto}><strong>Cargo:</strong> {cargo}</p>
      <p className={styles.texto}><strong>Admissão:</strong> {dataAdmissao}</p>

    </div>
  );
}
export default CardFuncionario;
