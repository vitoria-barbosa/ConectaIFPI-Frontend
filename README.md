# ConectaIFPI — Frontend (Campus Teresina Central)

MVP de uma plataforma unificada para divulgação, descoberta e acompanhamento de eventos acadêmicos, científicos e de extensão do **Instituto Federal do Piauí (IFPI) — Campus Teresina Central**.

O **ConectaIFPI** funciona como uma vitrine interativa para a comunidade acadêmica e externa: facilita a navegação pela programação dos eventos, centraliza avisos e encaminha o usuário ao SUAP oficial para inscrição e certificados.

_Trabalho final da disciplina Tópicos Especiais em Programação (TEC-1053), IFPI, 2026/2. Tema: software verificável com apoio de IA._

| Documento | Onde está |
| --- | --- |
| Especificação completa (RF, histórias de usuário, critérios de aceitação e cenários BDD) | [`ESPECIFICACAO.md`](./ESPECIFICACAO.md) |
| Instruções de contexto para agentes de IA | [`AGENTS.md`](./AGENTS.md) |
| API (Express + Supabase) | [ConectaIFPI-Backend](https://github.com/vitoria-barbosa/ConectaIFPI-Backend) |
| Registro de uso de IA | [Seção neste README](#-registro-de-uso-de-ia) |

---

## 🧭 Especificação resumida

### Problema

O campus tem muitas atividades espalhadas entre auditórios, praças e blocos acadêmicos, e a divulgação fica fragmentada em vários canais. Quem está no campus não consegue ver com facilidade o que está acontecendo, onde e quando.

### Público

- **Estudantes** (e-mail `@aluno.ifpi.edu.br`): participantes e possíveis coorganizadores.
- **Servidores** (e-mail `@ifpi.edu.br`): criam e organizam eventos.
- **Público externo**: consulta a vitrine e pode se cadastrar com e-mail pessoal.

### Escopo

**Dentro do MVP**

- Vitrine pública com busca e filtros por área do conhecimento.
- Seção "Acontecendo Agora" (fuso `America/Fortaleza`).
- Priorização de eventos com inscrições abertas ou que ocorrem no dia.
- Página de detalhes do evento.
- Agenda pessoal (favoritos) para usuários autenticados.
- Cadastro e gestão de eventos por servidores, com delegação de coorganizadores.
- Mural da comunidade: comunicados oficiais e dúvidas com resposta da organização.
- Links para o SUAP (inscrição, página do evento e certificado).

**Fora do MVP**

- Inscrição, matrícula ou controle de vagas (responsabilidade do SUAP).
- Emissão de certificados (responsabilidade do SUAP).
- Programação interna de cada evento, como atividades e trilhas (RF10).
- Integração automática com a API do SUAP: os links são cadastrados manualmente.

### Fluxo principal e critérios de aceitação

**Entrada:** o visitante abre a página inicial e escolhe uma área ou digita uma busca.
**Regra de negócio:** o filtro restringe a lista por área. Eventos com inscrições abertas ou que acontecem hoje vão para o topo, e eventos em andamento aparecem em "Acontecendo Agora".
**Resultado observável:** lista filtrada e ordenada, com cartões de evento, e o destaque "Acontecendo Agora".

| Critério | Origem | Como verificar |
| --- | --- | --- |
| A vitrine abre sem autenticação | HU01, critério 1 | Abrir a página inicial em aba anônima |
| O filtro por área mostra apenas eventos da área escolhida | HU01, cenário 1 | Selecionar "Tecnologia" e conferir os cartões |
| Eventos com inscrições abertas ou do dia aparecem no topo | HU01, cenário 2 | Comparar a ordem com as datas dos eventos cadastrados |
| Evento em andamento aparece em "Acontecendo Agora" com local e término | HU02, cenário 1 | Cadastrar um evento cujo horário inclua o momento atual |
| Sem eventos em andamento, a seção informa isso | HU02, cenário 2 | Consultar a seção quando nenhum evento estiver em andamento |

Os demais critérios (HU03 a HU07) estão em [`ESPECIFICACAO.md`](./ESPECIFICACAO.md).

---

## ✨ Funcionalidades

| Requisito | Funcionalidade | Descrição |
| --- | --- | --- |
| **RF01 / HU01** | **Vitrine de Eventos** | Catálogo público com busca e filtros por área (Tecnologia, Gestão, Licenciaturas, Indústria, Saúde e Cultura). |
| **RF02 / HU02** | **Acontecendo Agora** | Destaque das atividades em andamento, no fuso horário local. |
| **RF03** | **Priorização** | Eventos com inscrições abertas ou com atividades no dia ficam no topo. |
| **RF04 / HU04** | **Página Detalhada** | Local, carga horária, público-alvo, capa e organizadores do evento. |
| **RF06 / HU05** | **Agenda Pessoal** | Favoritar eventos e montar uma grade pessoal de participação. |
| **RF07 / HU03** | **Gestão de Papéis** | Servidores (criadores), estudantes (participantes ou coorganizadores com e-mail institucional) e público externo. |
| **RF08 / HU06** | **Mural da Comunidade** | Comunicados oficiais e perguntas respondidas pela organização. |
| **RF09 / HU07** | **Links Oficiais SUAP** | Redirecionamento seguro para inscrição e emissão de certificados. |

### 🔗 Integração institucional (SUAP)

> O ConectaIFPI **não** substitui o SUAP.

- Não processa inscrições nem aloca vagas.
- Não emite certificados; a certificação oficial continua exclusiva do SUAP.
- Os botões levam às páginas do SUAP com `target="_blank" rel="noopener noreferrer"`.

---

## 🛠️ Tecnologias

- **React 19** + **TypeScript**, empacotados com **Vite**.
- **Tailwind CSS 4** para estilização.
- **Lucide** (ícones) e **Motion** (animações).
- **Supabase JS**: usado no cliente apenas para autenticação (Supabase Auth).
- Os dados de eventos, comunidade e agenda vêm da API Express do [backend](https://github.com/vitoria-barbosa/ConectaIFPI-Backend), pelo caminho relativo `/api`. O frontend não acessa diretamente as tabelas do Supabase.

## 📁 Estrutura do repositório

```
ConectaIFPI-Frontend/
├── src/
│   ├── api/            # Chamadas HTTP à API (eventos, comunidade, agenda)
│   ├── componentes/    # Componentes reutilizáveis
│   ├── config/         # Cliente Supabase (autenticação)
│   ├── contextos/      # Contextos globais, como autenticação
│   ├── paginas/        # Catálogo, detalhes do evento e gestão de eventos
│   └── tipos/          # Tipos usados pelo frontend
├── AGENTS.md           # Regras para agentes de IA
├── ESPECIFICACAO.md    # Requisitos, histórias e cenários BDD
├── .env.example        # Exemplo de configuração, sem segredos
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts      # Inclui o proxy /api do ambiente de desenvolvimento
```

---

## 🚀 Como executar

### Pré-requisitos

- Node.js 20.19 ou superior e npm
- Git
- Um projeto no Supabase com o script [`BD.sql`](https://github.com/vitoria-barbosa/ConectaIFPI-Backend/blob/main/BD.sql) aplicado (veja o README do backend)
- A API em execução: a hospedada (`https://conectaifpi-backend.onrender.com`) ou uma cópia local do backend

### Configuração

Copie o exemplo e preencha com as chaves **públicas** do seu projeto Supabase:

```bash
cp .env.example .env.local
```

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-publica-do-supabase

# Build de produção: URL pública da API. Em desenvolvimento, deixe vazio para usar o proxy do Vite.
# VITE_API_URL=https://conectaifpi-backend.onrender.com

# Desenvolvimento: destino do proxy /api (padrão: API hospedada).
# API_PROXY_TARGET=http://localhost:3000
```

Nunca versione o `.env.local`. O repositório traz apenas o `.env.example`, sem segredos.

### Execução

```bash
npm install
npm run dev
```

A aplicação abre em `http://localhost:5173`. Para usar o backend local, inicie a API (porta 3000) e defina `API_PROXY_TARGET=http://localhost:3000` no `.env.local`.

### Build de produção

```bash
npm run build     # verifica os tipos e gera dist/
npm run preview   # serve o build localmente
```

Em produção, configure `VITE_API_URL` com a URL da API e, no backend, `FRONTEND_URL` com a origem do frontend.

---

## 🤖 Registro de uso de IA

As regras usadas para orientar os agentes estão em [`AGENTS.md`](./AGENTS.md).

| Ferramenta / modelo | Tarefa |
| --- | --- |
| **Google AI Studio** | Geração inicial do backend e do frontend a partir da especificação ([`ESPECIFICACAO.md`](./ESPECIFICACAO.md)). |
| **Agente do VS Code** (normalmente com o modelo GPT Luna) | Desenvolvimento e ajustes ao longo do projeto. |
| **Claude** | Refatorações na fase final e redação do README. |

Todas as decisões e alterações sugeridas pelas ferramentas de IA foram revisadas pela equipe.

---

## 🔒 Diretrizes de segurança

- **Links externos:** todo link externo (especialmente SUAP) usa `target="_blank" rel="noopener noreferrer"` contra _tabnabbing_.
- **XSS:** o conteúdo do mural é exibido com a interpolação padrão do React, sem `dangerouslySetInnerHTML`.
- **Permissões:** regras de acesso validadas nos middlewares do Express e nas políticas de RLS do Supabase.
- **E-mail institucional:** servidores e coorganizadores precisam de domínio `@ifpi.edu.br` ou `@aluno.ifpi.edu.br`.
- **Credenciais:** nenhuma credencial é versionada; o cliente usa apenas a chave pública (anon) do Supabase.

## 🎨 Identidade visual

| Elemento | Token / Hex | Aplicação |
| --- | --- | --- |
| **Verde IFPI (primário)** | `#2F9E41` | Ações principais, botões de destaque, badges positivos |
| **Vermelho IFPI (alerta)** | `#CD191E` | Comunicados urgentes, botões críticos, avisos |
| **Fundo neutro / cards** | `#FFFFFF` / `#F4F6F8` | Planos de fundo e cards |
| **Texto principal** | `#1F2937` | Tipografia de alto contraste |
| **Tipografia** | **Open Sans** | Toda a interface |
