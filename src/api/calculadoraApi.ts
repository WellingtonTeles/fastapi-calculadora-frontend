import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const somar = (a: number, b: number) =>
  api.post("/calc/somar", { a, b });

export const subtrair = (a: number, b: number) =>
  api.post("/calc/subtrair", { a, b });

export const multiplicar = (a: number, b: number) =>
  api.post("/calc/multiplicar", { a, b });

export const dividir = (a: number, b: number) =>
  api.post("/calc/dividir", { a, b });