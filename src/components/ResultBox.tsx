interface Props {
  resultado: number | null;
}

export function ResultBox({ resultado }: Props) {
  if (resultado === null) return null;

  return (
    <div className="result-box">
      <h2>Resultado: {resultado}</h2>
    </div>
  );
}