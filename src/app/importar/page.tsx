"use client";
import { useState } from "react";
import { salvarNoBanco } from "./actions";
import Papa from "papaparse";

export default function ImportarAlunos() {
  const [loading, setLoading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);

    // O PapaParse resolve o problema do ";" automaticamente
    Papa.parse(file, {
      encoding: "ISO-8859-1",
      complete: async (results) => {
        const rows = results.data as string[][];

        try {
          await salvarNoBanco(rows);
          alert("Alunos importados com sucesso!");
        } catch (error) {
          console.error(error);
          alert("Erro na importação. Verifique o console.");
        } finally {
          setLoading(false);
        }
      },
      error: (error) => {
        console.error(error);
        setLoading(false);
      },
      skipEmptyLines: true,
    });
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Importar Alunos da Prefeitura</h1>
      <div className="border-2 border-dashed border-gray-300 p-10 rounded-lg text-center">
        <input
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          disabled={loading}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
        {loading && (
          <p className="mt-4 animate-pulse text-blue-600 font-bold">
            Processando lista... aguarde.
          </p>
        )}
      </div>
    </div>
  );
}
