import styles from "@/components/Loading/Loading.module.css";

const Loading = () => {
  return (
    <div className={styles.loading}>
      <div className={styles.pokeballSpin}>
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="none" stroke="#CC0000" strokeWidth="4"/>
          <path d="M2 50 h96" stroke="#CC0000" strokeWidth="4"/>
          <circle cx="50" cy="50" r="14" fill="#111" stroke="#CC0000" strokeWidth="4"/>
          <circle cx="50" cy="50" r="7" fill="#CC0000"/>
        </svg>
      </div>
      <p className={styles.loadingText}>Carregando Pokémons...</p>
    </div>
  );
};

export default Loading;
