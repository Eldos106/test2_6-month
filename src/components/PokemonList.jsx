import { List, Button, Spin } from "antd";
import { useInfiniteQuery } from "@tanstack/react-query";
import InfiniteScroll from "react-infinite-scroll-component";
import { fetchPokemons } from "../api/pokemonApi";
import { usePokemonStore } from "../store/usePokemonStore";
import PokemonCard from "./PokemonCard";

export default function PokemonList() {
  const catchPokemon = usePokemonStore((state) => state.catchPokemon);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery(
    ["pokemons"],
    ({ pageParam = 0 }) => fetchPokemons(pageParam, 20),
    {
      getNextPageParam: (lastPage, pages) => (lastPage.length ? pages.length * 20 : undefined),
    }
  );

  return (
    <InfiniteScroll
      dataLength={data?.pages.flat().length || 0}
      next={fetchNextPage}
      hasMore={!!hasNextPage}
      loader={<Spin />}
    >
      <List
        grid={{ gutter: 16, column: 4 }}
        dataSource={data?.pages.flat()}
        renderItem={(pokemon) => (
          <List.Item>
            <PokemonCard
              pokemon={pokemon}
              onCatch={() => catchPokemon(pokemon)}
            />
          </List.Item>
        )}
      />
    </InfiniteScroll>
  );
}
