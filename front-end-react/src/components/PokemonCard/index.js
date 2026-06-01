"use client";

const TYPE_COLORS = {
  fire: "#FF4136", water: "#0074D9", grass: "#2ECC40",
  electric: "#FFDC00", psychic: "#FF69B4", ice: "#7FDBFF",
  dragon: "#7B68EE", dark: "#555555", fairy: "#FFB7C5",
  fighting: "#C0392B", poison: "#9B59B6", ground: "#D4AC0D",
  rock: "#7F8C8D", bug: "#27AE60", ghost: "#8E44AD",
  steel: "#85929E", normal: "#95A5A6", flying: "#3498DB",
};

import styles from "@/components/PokemonCard/PokemonCard.module.css";

const PokemonCard = ({ pokemon, onClick }) => {
  const accent = TYPE_COLORS[pokemon.types[0]] || "#CC0000";

  return (
    <div className={styles.pokemonCard} onClick={() => onClick(pokemon)}>
      <div className={styles.cardGlow} style={{ "--accent": accent }} />
      <span className={styles.cardNumber}>#{String(pokemon.id).padStart(3, "0")}</span>
      <div className={styles.cardImageWrap}>
        <img
          src={pokemon.image}
          alt={pokemon.name}
          className={styles.cardImage}
          loading="lazy"
        />
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardName}>{pokemon.name}</h3>
        <div className={styles.cardTypes}>
          {pokemon.types.map((type) => (
            <span
              key={type}
              className="type-badge"
              style={{ backgroundColor: TYPE_COLORS[type] || "#CC0000" }}
            >
              {type}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
