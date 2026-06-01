import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import axios from "axios";



// Importando as rotas (endpoints) de Usuários
import userRoutes from './routes/userRoutes.js'

const app = express();
app.use(cors());

// Configurações do Express
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use('/', userRoutes);



const LISTA_POKEMONS = [
  { id: 1,   name: "bulbasaur"  },
  { id: 2,   name: "ivysaur"    },
  { id: 3,   name: "venusaur"   },
  { id: 4,   name: "charmander" },
  { id: 5,   name: "charmeleon" },
  { id: 6,   name: "charizard"  },
  { id: 7,   name: "squirtle"   },
  { id: 8,   name: "wartortle"  },
  { id: 9,   name: "blastoise"  },
  { id: 25,  name: "pikachu"    },
  { id: 39,  name: "jigglypuff" },
  { id: 52,  name: "meowth"     },
  { id: 54,  name: "psyduck"    },
  { id: 66,  name: "machop"     },
  { id: 94,  name: "gengar"     },
  { id: 133, name: "eevee"      },
  { id: 143, name: "snorlax"    },
  { id: 150, name: "mewtwo"     },
  { id: 152, name: "chikorita"  },
  { id: 155, name: "cyndaquil"  },
];

async function fetchPokemonData(name) {
  const { data } = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);

  return {
    id:              data.id,
    name:            data.name,
    image:           data.sprites.other["official-artwork"].front_default || data.sprites.front_default,
    types:           data.types.map((t) => t.type.name),
    height:          data.height / 10,       // em metros
    weight:          data.weight / 10,       // em kg
    base_experience: data.base_experience,
    abilities:       data.abilities.map((a) => ({
                       name:      a.ability.name,
                       is_hidden: a.is_hidden,
                     })),
    stats:           data.stats.map((s) => ({
                       name:  s.stat.name,
                       value: s.base_stat,
                     })),
    moves:           data.moves.slice(0, 6).map((m) => m.move.name),
  };
}


app.get("/pokeapi", async (req, res) => {
  try {
    const pokemons = await Promise.all(
      LISTA_POKEMONS.map((p) => fetchPokemonData(p.name))
    );
    res.status(200).json({ pokemons });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erro ao buscar pokémons da PokéAPI.", details: error.message });
  }
});

app.get("/pokeapi/:name", async (req, res) => {
  try {
    const pokemon = await fetchPokemonData(req.params.name.toLowerCase());
    res.status(200).json({ pokemon });
  } catch (error) {
    console.log(error);
    res.status(404).json({ error: `Pokémon '${req.params.name}' não encontrado.` });
  }
});



// Iniciando o servidor
const port = 4000;
app.listen(port, (error) => {
  if (error) {
    console.log(error);
  } else {
    console.log(`API rodando em http://localhost:${port}.`);
    console.log(`PokéAPI disponível em http://localhost:${port}/pokeapi`);
  }
});
