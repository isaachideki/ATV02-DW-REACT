import {useEffect,useState} from 'react';
import styles from '@/components/HomeContent/HomeContent.module.css';
import PokemonCard from '../PokemonCard';
import PokemonModal from '../PokemonModal';
export default function HomeContent(){const[pokemons,setPokemons]=useState([]);const[selected,setSelected]=useState(null);
useEffect(()=>{async function load(){const res=await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');const data=await res.json();const list=await Promise.all(data.results.map(async(p)=>{const r=await fetch(p.url);const d=await r.json();return {name:d.name,image:d.sprites.other['official-artwork'].front_default}}));setPokemons(list)} load()},[])
async function details(name){const res=await fetch('https://pokeapi.co/api/v2/pokemon/'+name);setSelected(await res.json())}
return <div className={styles.homeContent}><div className={styles.listGamesCard}><div className={styles.title}><h2>Pokedex</h2></div><div className={styles.games}>{pokemons.map(p=><PokemonCard key={p.name} pokemon={p} onClick={details}/>)}</div></div><PokemonModal pokemon={selected} close={()=>setSelected(null)}/></div>}
