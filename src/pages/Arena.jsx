import { usePokemonStore } from "../store/usePokemonStore";
import { Select, Button, Card } from "antd";
import { useState } from "react";

export default function Arena() {
  const collection = usePokemonStore((state) => state.collection);
  const [first, setFirst] = useState(null);
  const [second, setSecond] = useState(null);
  const [winner, setWinner] = useState(null);

  const fight = () => {
    if (!first || !second) return;
    const total1 = first.stats[0].base_stat + first.stats[1].base_stat;
    const total2 = second.stats[0].base_stat + second.stats[1].base_stat;
    setWinner(total1 >= total2 ? first : second);
  };

  return (
    <div>
      <Select style={{ width: 200, marginRight: 20 }} placeholder="Select Pokemon" onChange={(id) => setFirst(collection.find(p => p.id === id))}>
        {collection.map(p => <Select.Option key={p.id} value={p.id}>{p.name}</Select.Option>)}
      </Select>

      <Select style={{ width: 200, marginRight: 20 }} placeholder="Select Pokemon" onChange={(id) => setSecond(collection.find(p => p.id === id))}>
        {collection.map(p => <Select.Option key={p.id} value={p.id}>{p.name}</Select.Option>)}
      </Select>

      <Button type="primary" onClick={fight}>Fight!</Button>

      {winner && (
        <Card title="Winner" style={{ marginTop: 20 }}>
          <p>{winner.name}</p>
          <img src={winner.sprites.front_default} alt={winner.name} />
        </Card>
      )}
    </div>
  );
}
