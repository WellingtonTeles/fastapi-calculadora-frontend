import { CalculatorForm } from "../components/CalculatorForm";
import { ResultBox } from "../components/ResultBox";
import { useCalculator } from "../hooks/useCalculator";

export function Home() {
  const { resultado, calcular } = useCalculator();

  return (
    <div className="container">
      <h1>Calculadora FastAPI + React</h1>

      <CalculatorForm onCalcular={calcular} />

      <ResultBox resultado={resultado} />
    </div>
  );
}