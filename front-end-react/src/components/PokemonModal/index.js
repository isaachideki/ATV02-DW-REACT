import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import styles from "@/components/PokemonModal/PokemonModal.module.css";

const TYPE_COLORS = {
  fire: "#FF4136", water: "#0074D9", grass: "#2ECC40",
  electric: "#FFDC00", psychic: "#FF69B4", ice: "#7FDBFF",
  dragon: "#7B68EE", dark: "#555555", fairy: "#FFB7C5",
  fighting: "#C0392B", poison: "#9B59B6", ground: "#D4AC0D",
  rock: "#7F8C8D", bug: "#27AE60", ghost: "#8E44AD",
  steel: "#85929E", normal: "#95A5A6", flying: "#3498DB",
};

const STAT_LABELS = {
  hp: "HP", attack: "ATK", defense: "DEF",
  "special-attack": "SP.ATK", "special-defense": "SP.DEF", speed: "SPD",
};

const PokemonModal = ({ pokemon, onClose }) => {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!pokemon) return null;

  const accent = TYPE_COLORS[pokemon.types[0]] || "#CC0000";

  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div
        className={styles.modalPanel}
        style={{ "--accent": accent }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.modalClose} onClick={onClose} aria-label="Fechar">
          <IoClose size={18} />
        </button>

        <div className={styles.modalHeader}>
          <span className={styles.modalId}>#{String(pokemon.id).padStart(3, "0")}</span>
          <h2 className={styles.modalName}>{pokemon.name}</h2>
          <div className={styles.modalTypes}>
            {pokemon.types.map((t) => (
              <span
                key={t}
                className="type-badge"
                style={{ backgroundColor: TYPE_COLORS[t] || "#CC0000" }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.modalImageWrap}>
          <div
            className={styles.modalImageBg}
            style={{ background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)` }}
          />
          <img src={pokemon.image} alt={pokemon.name} className={styles.modalImage} />
        </div>

        <div className={styles.modalInfoGrid}>
          <div className={styles.infoCard}>
            <span className={styles.infoLabel}>Altura</span>
            <span className={styles.infoValue}>{pokemon.height} m</span>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.infoLabel}>Peso</span>
            <span className={styles.infoValue}>{pokemon.weight} kg</span>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.infoLabel}>XP Base</span>
            <span className={styles.infoValue}>{pokemon.base_experience}</span>
          </div>
        </div>

        <div className={styles.modalSection}>
          <h4 className={styles.sectionTitle}>Habilidades</h4>
          <div className={styles.abilitiesList}>
            {pokemon.abilities.map((a) => (
              <span
                key={a.name}
                className={`${styles.abilityTag}${a.is_hidden ? " " + styles.hiddenAbility : ""}`}
              >
                {a.name}{a.is_hidden && <em> (oculta)</em>}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.modalSection}>
          <h4 className={styles.sectionTitle}>Estatísticas Base</h4>
          <div className={styles.statsList}>
            {pokemon.stats.map((s) => (
              <div key={s.name} className={styles.statRow}>
                <span className={styles.statLabel}>{STAT_LABELS[s.name] || s.name}</span>
                <div className={styles.statBarBg}>
                  <div
                    className={styles.statBarFill}
                    style={{
                      width: `${Math.min((s.value / 255) * 100, 100)}%`,
                      backgroundColor: accent,
                    }}
                  />
                </div>
                <span className={styles.statValue}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.modalSection}>
          <h4 className={styles.sectionTitle}>Movimentos</h4>
          <div className={styles.movesList}>
            {pokemon.moves.map((m) => (
              <span key={m} className={styles.moveTag}>{m}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonModal;
