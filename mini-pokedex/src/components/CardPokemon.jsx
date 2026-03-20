import styles from "./CardPokemon.module.css"

function CardPokemon({ nome, poder, tipo, foto}) {
    return (
        <>
            <div className={styles.card}>
                <img src={foto} className={styles.foto}/>
                <h2 className={styles.nome}>{nome}</h2>
                <p className={styles.texto}>{tipo}</p>
                <p className={styles.texto}>{poder}</p>
            </div>
        </>
    )
}

export default CardPokemon