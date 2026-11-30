import React from "react";
import { AreaConhecimento } from "../tipos";
import { Search, Bookmark, X } from "lucide-react";

interface FiltroEventosProps {
  areaSelecionada: AreaConhecimento | "Todos";
  aoSelecionarArea: (area: AreaConhecimento | "Todos") => void;
  termoBusca: string;
  aoAlterarTermoBusca: (termo: string) => void;
  apenasMinhaAgenda?: boolean;
  aoAlternarApenasMinhaAgenda?: () => void;
  totalFavoritos?: number;
  totalEncontrados: number;
}

const AREAS_CONHECIMENTO: AreaConhecimento[] = [
  "Tecnologia",
  "Gestão",
  "Licenciaturas",
  "Indústria",
  "Saúde",
  "Cultura",
  "Outro",
];

const CLASSES_CHIP_BASE =
  "inline-flex items-center gap-1 px-2.5 py-1 rounded-md border font-semibold whitespace-nowrap transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F9E41] focus-visible:ring-offset-1";

const CLASSES_CHIP_ATIVO = "bg-[#27A344] border-[#27A344] text-white";

const CLASSES_CHIP_INATIVO =
  "bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300";

interface ChipFiltroProps {
  ativo: boolean;
  aoClicar: () => void;
  rotuloRemover: string;
  children: React.ReactNode;
}

const ChipFiltro: React.FC<ChipFiltroProps> = ({
  ativo,
  aoClicar,
  rotuloRemover,
  children,
}) => (
  <button
    type="button"
    onClick={aoClicar}
    aria-pressed={ativo}
    title={ativo ? rotuloRemover : undefined}
    className={`${CLASSES_CHIP_BASE} ${
      ativo ? CLASSES_CHIP_ATIVO : CLASSES_CHIP_INATIVO
    }`}
  >
    {children}
    {ativo && (
      <span
        className="ml-0.5 -mr-1 flex items-center justify-center w-4 h-4 rounded-full bg-white/20"
        aria-hidden="true"
      >
        <X className="w-3 h-3" strokeWidth={3} />
      </span>
    )}
    {ativo && <span className="sr-only">({rotuloRemover})</span>}
  </button>
);

export const FiltroEventos: React.FC<FiltroEventosProps> = ({
  areaSelecionada,
  aoSelecionarArea,
  termoBusca,
  aoAlterarTermoBusca,
  apenasMinhaAgenda = false,
  aoAlternarApenasMinhaAgenda,
  totalFavoritos = 0,
  totalEncontrados,
}) => {
  const alternarArea = (area: AreaConhecimento) => {
    aoSelecionarArea(areaSelecionada === area ? "Todos" : area);
  };

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-xl p-3 mb-4 shadow-2xs space-y-3">
      {/* Campo de busca */}
      <div className="relative">
        <Search
          className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={termoBusca}
          onChange={(e) => aoAlterarTermoBusca(e.target.value)}
          placeholder="Buscar por título, local ou tema..."
          aria-label="Buscar eventos"
          className="w-full pl-9 pr-9 py-2 bg-[#F8FAFC] border border-gray-200 rounded-lg text-xs text-[#1F2937] placeholder-gray-400 focus:outline-none focus:border-[#2F9E41] focus:bg-white transition-colors [&::-webkit-search-cancel-button]:hidden"
        />
        {termoBusca && (
          <button
            type="button"
            onClick={() => aoAlterarTermoBusca("")}
            aria-label="Limpar busca"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Áreas do conhecimento */}
      <div>
        <span
          id="rotulo-filtro-area"
          className="block mb-1.5 text-[11px] font-semibold text-gray-500"
        >
          Área do conhecimento
        </span>
        <div
          role="group"
          aria-labelledby="rotulo-filtro-area"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px]"
        >
          {AREAS_CONHECIMENTO.map((area) => (
            <ChipFiltro
              key={area}
              ativo={areaSelecionada === area}
              aoClicar={() => alternarArea(area)}
              rotuloRemover={`Remover filtro ${area}`}
            >
              {area}
            </ChipFiltro>
          ))}
        </div>
      </div>

      {/* Agenda pessoal e total de resultados */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2.5 border-t border-gray-100 text-[11px]">
        {aoAlternarApenasMinhaAgenda ? (
          <ChipFiltro
            ativo={apenasMinhaAgenda}
            aoClicar={aoAlternarApenasMinhaAgenda}
            rotuloRemover="Remover filtro Minha Agenda"
          >
            <Bookmark
              className={`w-3 h-3 ${apenasMinhaAgenda ? "fill-current" : ""}`}
              aria-hidden="true"
            />
            Minha Agenda
            {totalFavoritos > 0 && (
              <span
                className={`ml-0.5 px-1.5 rounded-full text-[10px] ${
                  apenasMinhaAgenda
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {totalFavoritos}
              </span>
            )}
          </ChipFiltro>
        ) : (
          <span />
        )}

        <span className="text-gray-500 font-medium" aria-live="polite">
          {totalEncontrados} {totalEncontrados === 1 ? "evento" : "eventos"}
        </span>
      </div>
    </div>
  );
};
