import './App.css'
import { useEffect, useState } from "react";
import pokeApi from "../../lib/pokeApi";
import pokemon from "../../types/pokeDetail";
import speciesType from '../../types/speciesType';
import PokeCard from './components/PokeCard';
import PokeAbstractCard from './components/PokeAbstractCard';
import axios from 'axios';
import MenuComponent from './components/MenuComponent';

const App = () => {
  const [pokemon, setPokemon] = useState<pokemon | null>(null);
  const [pokeSpecies, setpokeSpecies] = useState<string[]>([]);
  const [pokemons, setPokemons] = useState<pokemon[] | null>([]);
  const [targetArea, setTargetArea] = useState<string>("カントー");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const areaNo = {
    全国: {
      firstNo: 1,
      lastNO: 649
    },
    カントー: {
      firstNo: 1,
      lastNO: 151
    },
    ジョウト: {
      firstNo: 152,
      lastNO: 251
    },
    ホウエン: {
      firstNo: 252,
      lastNO: 386
    },
    シンオウ: {
      firstNo: 387,
      lastNO: 493
    },
    イッシュ: {
      firstNo: 494,
      lastNO: 649
    }
  } as const;

  type AreaNo = keyof typeof areaNo;

  //ポケモン情報取得
  const getInfo = async () => {
    setIsLoading(true);

    //ポケモン情報取得
    try {
      //ポケモン基本情報取得
      let pokePromise = [];
      let pokespeciesPromise = [];

      for (let i = (areaNo[targetArea as AreaNo].firstNo); i <= (areaNo[targetArea as AreaNo].lastNO); i++) {
        pokePromise.push(pokeApi.get<pokemon>("/" + i));
      }

      const pokeResponse = await Promise.all(pokePromise);
      const tempPokemons = pokeResponse.map(poke => poke.data);


      //ポケモン図鑑説明取得
      for (const poke of tempPokemons) {
        pokespeciesPromise.push(axios.get<speciesType>(poke.species.url));
      }

      const responseSpecies = await Promise.all(pokespeciesPromise);
      const responseSpeciesData = responseSpecies.map(specie => specie.data);

      let jpSpecies: string[] = [];
      for (let i = 0; i < responseSpeciesData.length; i++) {
        const jpSpecie: any = responseSpeciesData[i].flavor_text_entries.find((entry) => entry.language.name === "ja");
        jpSpecies.push(jpSpecie.flavor_text);
      }

      setPokemons(tempPokemons);
      setpokeSpecies(jpSpecies);
      setPokemon(tempPokemons[0]);

    } catch (error) {
      console.log((error as Error).message);
      throw new Error(`message is ${error}`)
    }

    setIsLoading(false);
  }


  useEffect(() => {
    document.title = "pokemon Library";
    getInfo();
  }, []);

  //詳細ポケモンの表示変更
  const changeTargetPokemon = (id: number) => {
    setPokemon(pokemons && pokemons[(id - (areaNo[targetArea as AreaNo].firstNo))]);
    window.scroll({ top: 0, behavior: "smooth" });
  }

  //地方の切り替え
  const changeArea = (aeraName: string) => {
    setPokemons([]);
    setpokeSpecies([]);
    setTargetArea(aeraName);
  }

  //選択された地方のポケモン情報取得
  useEffect(() => {
    getInfo();
  }, [targetArea])

  return (
    <>
      <h1 onClick={() => {
        console.log(pokeSpecies);
      }}>Pokemon Library</h1>

      {isLoading && (
        <div className="loading">
          <p style={{ fontSize: 20, fontWeight: "bold" }}>ロード中...</p>
        </div>
      )}

      {!isLoading && <MenuComponent event={changeArea}></MenuComponent>}
      {pokemon && !isLoading && (
        <PokeCard pokemon={pokemon} species={pokeSpecies[(pokemon.id - (areaNo[targetArea as AreaNo].firstNo))]}></PokeCard>
      )}

      <div className='wrapper'>
        {pokemons?.map(poke =>
          <div
            onClick={() => {
              changeTargetPokemon(poke.id)
            }} className='PokeCardWrapper'
            style={{ width: "10%" }}>
            <PokeAbstractCard key={poke.id} pokemon={poke}></PokeAbstractCard>
          </div>
        )}
      </div>
    </>
  )
}

export default App;


//jpSpeciesにはまだ配列として説明文以外のものが入ってる。ここから.flavar_textで説明文だけ抽出したい