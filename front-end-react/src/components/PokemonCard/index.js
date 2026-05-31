import styles from './PokemonCard.module.css'
export default function PokemonCard({pokemon,onClick}){return(<div className={styles.card} onClick={()=>onClick(pokemon.name)}><img src={pokemon.image}/><h3>{pokemon.name}</h3></div>)}
