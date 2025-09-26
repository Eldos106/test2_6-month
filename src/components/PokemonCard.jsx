import { Card, Button } from "antd";

export default function PokemonCard({ pokemon, onCatch }) {
  return (
    <Card title={pokemon.name} cover={<img src={pokemon.sprites.front_default} alt={pokemon.name} />}>
      <p>HP: {pokemon.stats[0].base_stat}</p>
      <p>Attack: {pokemon.stats[1].base_stat}</p>
      <Button type="primary" onClick={onCatch}>Catch</Button>
    </Card>
  );
}
