import { useState } from "react";
import { somar, subtrair, multiplicar, dividir } from "../api/calculadoraApi";

export function useCalculator() {
  const [resultado, setResultado] = useState<number | null>(null);

  async function calcular(operacao: string, a: number, b: number) {
    let response;

    switch (operacao) {
      case "somar":
        response = await somar(a, b);
        break;
      case "subtrair":
        response = await subtrair(a, b);
        break;
      case "multiplicar":
        response = await multiplicar(a, b);
        break;
      case "dividir":
        response = await dividir(a, b);
        break;
      default:
        throw new Error("Operação inválida");
    }

    setResultado(response.data.resultado);
  }

  return { resultado, calcular };
}