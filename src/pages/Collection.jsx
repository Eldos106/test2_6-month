import { usePokemonStore } from "../store/usePokemonStore";
import { List } from "antd";
import PokemonCard from "../components/PokemonCard";

export default function Collection() {
  const collection = usePokemonStore((state) => state.collection);

  return (
    <List
      grid={{ gutter: 16, column: 4 }}
      dataSource={collection}
      renderItem={(pokemon) => (
        <List.Item>
          <PokemonCard pokemon={pokemon} onCatch={() => {}} />
        </List.Item>
      )}
    />
  );
}
