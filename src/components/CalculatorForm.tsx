import { useState } from "react";

interface Props {
  onCalcular: (operacao: string, a: number, b: number) => void;
}

export function CalculatorForm({ onCalcular }: Props) {
  const [a, setA] = useState<number>(0);
  const [b, setB] = useState<number>(0);
  const [operacao, setOperacao] = useState<string>("somar");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onCalcular(operacao, a, b);
  }

  return (
    <form onSubmit={handleSubmit} className="calc-form">
      <input
        type="number"
        value={a}
        onChange={(e) => setA(Number(e.target.value))}
        placeholder="Valor A"
      />

      <input
        type="number"
        value={b}
        onChange={(e) => setB(Number(e.target.value))}
        placeholder="Valor B"
      />

      <select value={operacao} onChange={(e) => setOperacao(e.target.value)}>
        <option value="somar">Somar</option>
        <option value="subtrair">Subtrair</option>
        <option value="multiplicar">Multiplicar</option>
        <option value="dividir">Dividir</option>
      </select>

      <button type="submit">Calcular</button>
    </form>
  );
}