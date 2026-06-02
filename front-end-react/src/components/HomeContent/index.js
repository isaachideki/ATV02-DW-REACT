import { useEffect, useState } from "react";
import axios from "axios";
import styles from "@/components/HomeContent/HomeContent.module.css";
import PokemonCard from "@/components/PokemonCard";
import PokemonModal from "@/components/PokemonModal";
import Loading from "@/components/Loading";

const HomeContent = () => {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [selected, setSelected] = useState(null);
  const [search, setSearch]     = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:4000/pokeapi")
      .then((res) => setPokemons(res.data.pokemons))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = pokemons.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className={styles.main}>

      {/* HERO */}
      <header className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={styles.brandRow}>
            <img
              src="/images/maxpokemon_logo.svg"
              alt="Logo Pokémon"
              className={styles.brandIcon}
            />
            <h1 className={styles.brandTitle}>MaxPokemon</h1>
          </div>

          <p className={styles.heroSubtitle}>Conheça o mundo de Pokémon</p>
        </div>
      </header>

      {/* CONTEÚDO */}
      <section className={styles.content}>
        {loading && <Loading />}

        {error && (
          <div className={styles.errorWrap}>
            <p className={styles.errorTitle}>Erro ao carregar</p>
            <p className={styles.errorMsg}>{error}</p>
            <p className={styles.errorHint}>
              Verifique se a API está rodando em <code>http://localhost:4000</code>
            </p>
          </div>
        )}

        {!loading && !error && (
          <div className={styles.pokemonGrid}>
            {filtered.map((p) => (
              <PokemonCard key={p.id} pokemon={p} onClick={setSelected} />
            ))}
            {filtered.length === 0 && (
              <p className={styles.noResults}>
                Nenhum Pokémon encontrado para &quot;{search}&quot;
              </p>
            )}
          </div>
        )}
      </section>

      {/* MODAL */}
      {selected && (
        <PokemonModal pokemon={selected} onClose={() => setSelected(null)} />
      )}

      <footer className={styles.footer}>
        <p>
          Saiba mais em {" "}
          <a href="https://pokeapi.co" target="_blank" rel="noreferrer">PokéAPI</a>
        </p>
      </footer>

    </main>
  );
};

export default HomeContent;
