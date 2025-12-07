import Link from "next/link";

const sections = [
  { id: "problema", label: "Problema" },
  { id: "solucao", label: "Solução" },
  { id: "features", label: "Features" },
  { id: "beneficios", label: "Benefícios" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-semibold tracking-tight">
              One Million NFT Panel
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-foreground/70 transition hover:text-foreground"
              >
                {section.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/app"
              className="rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background shadow-sm transition hover:opacity-90"
            >
              Entrar no Grid
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20 pt-16">
        {/* Hero */}
        <section className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/60">
              Web3 • NFTs • Arte Digital
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              O mural de 1 milhão de NFTs na blockchain.
            </h1>
            <p className="max-w-xl text-balance text-base leading-relaxed text-foreground/70 sm:text-lg">
              Garanta um espaço único no grid, faça upload da sua arte e
              transforme seu pixel em um NFT ERC-721 negociável em mercados
              como a OpenSea. A clássica Million Dollar Homepage reimaginada
              para a era Web3.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/app"
                className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background shadow-lg shadow-foreground/20 transition hover:opacity-90"
              >
                Escolher meu espaço
              </Link>
              <a
                href="#como-funciona"
                className="text-sm font-medium text-foreground/80 underline-offset-4 hover:underline"
              >
                Ver como funciona
              </a>
            </div>
            <p className="text-xs text-foreground/60">
              Supply máximo: 1.000.000 de espaços no grid. Cada posição é um
              NFT único na blockchain.
            </p>
          </div>

          <div className="relative h-[260px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-4 shadow-xl sm:h-[320px]">
            <div className="mb-3 flex items-center justify-between text-xs text-zinc-400">
              <span>Preview do Grid</span>
              <span>Zoom out • Visão geral</span>
            </div>
            <div className="relative h-full w-full overflow-hidden rounded-2xl bg-black/80">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#10b981_0,_transparent_55%),radial-gradient(circle_at_bottom,_#3b82f6_0,_transparent_55%)] opacity-40" />
              <div className="relative flex h-full w-full items-center justify-center">
                <div className="grid h-[210px] w-[210px] grid-cols-20 grid-rows-20 overflow-hidden rounded-xl border border-white/10 bg-black/80">
                  {Array.from({ length: 400 }).map((_, i) => (
                    <div
                      key={i}
                      className="border border-white/5 bg-zinc-900/80 [box-shadow:0_0_0_1px_rgba(24,24,27,0.6)]"
                    />
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-x-8 top-8 rounded-full border border-emerald-400/60 bg-black/40 px-3 py-1 text-[11px] font-medium text-emerald-200 shadow-[0_0_40px_rgba(16,185,129,0.5)]">
                  Conecte sua carteira, escolha um bloco e minte seu NFT.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problema */}
        <section
          id="problema"
          className="mt-24 scroll-mt-24 space-y-8 border-t border-white/5 pt-16"
        >
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              O problema: atenção digital é volátil, propriedade não.
            </h2>
            <p className="text-sm text-foreground/70 sm:text-base">
              Marcas e criadores gastam tempo e dinheiro para aparecer por
              alguns segundos em feeds, stories e anúncios que somem rápido.
              Não existe um espaço icônico, coletivo e permanente onde essa
              atenção vira um ativo seu.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-rose-500/15 text-rose-300">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-current" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold">Visibilidade que evapora</h3>
                <p className="text-xs text-foreground/70">
                  A maior parte da atenção é comprada em formatos que duram
                  minutos ou horas e depois desaparecem para sempre.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/15 text-amber-300">
                <span className="inline-flex h-4 w-4 items-center justify-center border-b-2 border-l-2 border-current [transform:rotate(-45deg)]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold">Sem valor de revenda</h3>
                <p className="text-xs text-foreground/70">
                  Quando a campanha acaba, não existe um ativo negociável. O
                  investimento vira só custo histórico.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/15 text-sky-300">
                <span className="inline-flex h-4 w-4 items-center justify-center border border-current [box-shadow:2px_2px_0_0_currentColor]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold">Falta um mural icônico</h3>
                <p className="text-xs text-foreground/70">
                  A Million Dollar Homepage mostrou o poder de um mural
                  coletivo, mas sem blockchain, sem liquidez e sem padrões Web3.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Solução (Como funciona) */}
        <section
          id="solucao"
          className="mt-24 scroll-mt-24 space-y-8 border-t border-white/5 pt-16"
        >
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              A solução: um mural de 1M de NFTs com liquidez.
            </h2>
            <p className="text-sm text-foreground/70 sm:text-base">
              Um grid 1000×1000 onde cada bloco é um NFT único, negociável e
              programável. Você não só compra atenção: você se torna dono de
              um espaço permanente em um mural on-chain.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-sm border border-current [background:repeating-linear-gradient(90deg,transparent,transparent_3px,currentColor_3px,currentColor_4px)]" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                Passo 1
              </span>
              <h3 className="text-base font-semibold">Escolha seu espaço</h3>
              <p className="text-sm text-foreground/70">
                Navegue pelo grid com zoom e pan, encontre um bloco livre no
                mural de 1.000.000 de posições e clique para reservá-lo.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-300">
                <span className="inline-flex h-5 w-5 flex-col justify-between rounded-sm border border-current p-[2px]">
                  <span className="block h-[2px] w-full bg-current" />
                  <span className="block h-[2px] w-2/3 bg-current" />
                  <span className="block h-[2px] w-1/2 bg-current" />
                </span>
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                Passo 2
              </span>
              <h3 className="text-base font-semibold">Minte seu NFT</h3>
              <p className="text-sm text-foreground/70">
                Faça upload da sua imagem, conecte sua carteira (ex: MetaMask)
                e pague o valor do espaço. O contrato cria um NFT ERC-721 para
                aquele bloco.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fuchsia-500/15 text-fuchsia-300">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current [box-shadow:inset_0_0_0_1px_currentColor]" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                Passo 3
              </span>
              <h3 className="text-base font-semibold">Negocie e exponha</h3>
              <p className="text-sm text-foreground/70">
                Seu bloco agora é um NFT único: ele aparece no mural, na sua
                carteira e em marketplaces compatíveis, onde pode ser revendido
                ou alugado.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="mt-24 scroll-mt-24 space-y-8 border-t border-white/5 pt-16"
        >
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Features principais da plataforma
            </h2>
            <p className="text-sm text-foreground/70 sm:text-base">
              Tudo que você precisa para transformar pixels em ativos digitais
              que vivem além de qualquer campanha.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-sm border border-current [background:linear-gradient(to_bottom,currentColor_33%,transparent_33%,transparent_66%,currentColor_66%)]" />
              </div>
              <h3 className="text-base font-semibold">Grid de 1M de blocos</h3>
              <p className="text-sm text-foreground/70">
                Cada posição é um tokenId único, mapeado em uma matriz 1000×1000
                com zoom e navegação fluidos.
              </p>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-sky-500/15 text-sky-300">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-sm border border-current [box-shadow:0_2px_0_0_currentColor]" />
              </div>
              <h3 className="text-base font-semibold">Integração com carteiras</h3>
              <p className="text-sm text-foreground/70">
                Conecte MetaMask ou outras carteiras compatíveis e faça mint em
                poucos cliques, sem fricção técnica.
              </p>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-violet-500/15 text-violet-300">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-current [box-shadow:2px_0_0_0_currentColor]" />
              </div>
              <h3 className="text-base font-semibold">Metadata compatível com marketplaces</h3>
              <p className="text-sm text-foreground/70">
                Metadados em padrão ERC-721, prontos para serem indexados por
                plataformas como a OpenSea.
              </p>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/15 text-amber-300">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-current [background:conic-gradient(from_0deg,currentColor_0deg,currentColor_90deg,transparent_90deg,transparent_360deg)]" />
              </div>
              <h3 className="text-base font-semibold">Indexação inteligente</h3>
              <p className="text-sm text-foreground/70">
                Uso de indexadores como The Graph para ler rapidamente quais
                blocos estão ocupados, sem travar o navegador.
              </p>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-fuchsia-500/15 text-fuchsia-300">
                <span className="inline-flex h-4 w-4 items-end justify-center rounded-sm border border-current">
                  <span className="mb-[1px] h-2 w-2 rounded-[2px] bg-current" />
                </span>
              </div>
              <h3 className="text-base font-semibold">Lançamento em testnet primeiro</h3>
              <p className="text-sm text-foreground/70">
                Experimente e teste a experiência em redes de teste antes do
                lançamento oficial em mainnet ou L2.
              </p>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-300">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-current [box-shadow:inset_0_0_0_1px_currentColor]" />
              </div>
              <h3 className="text-base font-semibold">API própria para uploads</h3>
              <p className="text-sm text-foreground/70">
                Backend dedicado para upload de imagens e geração de metadata
                em IPFS, abstraindo a complexidade Web3.
              </p>
            </div>
          </div>
        </section>

        {/* Benefícios */}
        <section
          id="beneficios"
          className="mt-24 scroll-mt-24 space-y-8 border-t border-white/5 pt-16"
        >
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Por que esse mural é especial?
            </h2>
            <p className="text-sm text-foreground/70 sm:text-base">
              Inspirado na Million Dollar Homepage, mas com propriedade digital
              real, liquidez e registro imutável na blockchain.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                <span className="inline-flex h-4 w-3 items-center justify-center rounded-sm border-2 border-current [box-shadow:0_-2px_0_0_currentColor]" />
              </div>
              <h3 className="text-base font-semibold">Propriedade garantida</h3>
              <p className="text-sm text-foreground/70">
                Cada espaço é um NFT ERC-721 com metadados públicos. A
                propriedade é sua, registrada on-chain.
              </p>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-sky-500/15 text-sky-300">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-current [box-shadow:-2px_0_0_0_currentColor,2px_0_0_0_currentColor]" />
              </div>
              <h3 className="text-base font-semibold">Liquidez em mercados</h3>
              <p className="text-sm text-foreground/70">
                Como qualquer NFT padrão, seus blocos podem ser listados e
                negociados em marketplaces compatíveis.
              </p>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/15 text-amber-300">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] border border-current [box-shadow:2px_2px_0_0_currentColor]" />
              </div>
              <h3 className="text-base font-semibold">Escassez programada</h3>
              <p className="text-sm text-foreground/70">
                Apenas 1.000.000 de posições existem. Quando o grid estiver
                cheio, a única forma de entrar será comprando de outro
                participante.
              </p>
            </div>
          </div>
        </section>

        {/* Prova social */}
        <section
          id="prova-social"
          className="mt-24 scroll-mt-24 space-y-8 border-t border-white/5 pt-16"
        >
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Prova social e tração esperada
            </h2>
            <p className="text-sm text-foreground/70 sm:text-base">
              A Million Dollar Homepage arrecadou 1 milhão de dólares em 2005
              vendendo pixels estáticos. Agora, com blockchain e liquidez, o
              potencial de narrativa e especulação é ainda maior.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm">
              <p className="text-3xl font-semibold text-emerald-300">1M</p>
              <p className="text-foreground/70">
                Pixels vendidos na Million Dollar Homepage, prova de que o
                conceito de mural coletivo gera buzz.
              </p>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm">
              <p className="text-3xl font-semibold text-sky-300">∞</p>
              <p className="text-foreground/70">
                Possibilidades de colaborações, campanhas e ativações com
                marcas, comunidades e coleções NFT.
              </p>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm">
              <p className="text-3xl font-semibold text-violet-300">Web3</p>
              <p className="text-foreground/70">
                Ecossistema pronto para receber ativos negociáveis, com
                marketplace, carteiras e ferramentas já consolidadas.
              </p>
            </div>
          </div>
        </section>

        {/* Demonstração */}
        <section
          id="demonstracao"
          className="mt-24 scroll-mt-24 space-y-8 border-t border-white/5 pt-16"
        >
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Demonstração da experiência
            </h2>
            <p className="text-sm text-foreground/70 sm:text-base">
              Uma prévia de como o usuário explora o mural, seleciona um
              espaço e acompanha seus NFTs.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
            <div className="relative h-[260px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-4 shadow-xl sm:h-[320px]">
              <div className="mb-3 flex items-center justify-between text-xs text-zinc-400">
                <span>Preview do Grid</span>
                <span>Zoom out • Visão geral</span>
              </div>
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-black/80">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#10b981_0,_transparent_55%),radial-gradient(circle_at_bottom,_#3b82f6_0,_transparent_55%)] opacity-40" />
                <div className="relative flex h-full w-full items-center justify-center">
                  <div className="grid h-[210px] w-[210px] grid-cols-20 grid-rows-20 overflow-hidden rounded-xl border border-white/10 bg-black/80">
                    {Array.from({ length: 400 }).map((_, i) => (
                      <div
                        key={i}
                        className="border border-white/5 bg-zinc-900/80 [box-shadow:0_0_0_1px_rgba(24,24,27,0.6)]"
                      />
                    ))}
                  </div>
                  <div className="pointer-events-none absolute inset-x-8 top-8 rounded-full border border-emerald-400/60 bg-black/40 px-3 py-1 text-[11px] font-medium text-emerald-200 shadow-[0_0_40px_rgba(16,185,129,0.5)]">
                    Conecte sua carteira, escolha um bloco e minte seu NFT.
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4 text-sm text-foreground/80">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                  <span className="text-base">1</span>
                </div>
                <div>
                  <h3 className="font-semibold">Exploração do mural</h3>
                  <p className="mt-1 text-xs text-foreground/70">
                    Zoom suave e navegação fluida em um grid massivo, com
                    blocos livres e ocupados destacados visualmente.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/15 text-sky-300">
                  <span className="text-base">2</span>
                </div>
                <div>
                  <h3 className="font-semibold">Seleção e upload</h3>
                  <p className="mt-1 text-xs text-foreground/70">
                    Ao clicar em um bloco livre, um modal guia o usuário pelo
                    upload da arte e confirmação da transação.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-violet-500/15 text-violet-300">
                  <span className="text-base">3</span>
                </div>
                <div>
                  <h3 className="font-semibold">Acompanhamento on-chain</h3>
                  <p className="mt-1 text-xs text-foreground/70">
                    Depois do mint, o bloco é atualizado no mural e o NFT pode
                    ser visualizado em carteiras e marketplaces.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="mt-24 scroll-mt-24 space-y-8 border-t border-white/5 pt-16"
        >
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Pricing simples e transparente
            </h2>
            <p className="text-sm text-foreground/70 sm:text-base">
              Um modelo direto: preço fixo por bloco no lançamento, com
              liberdade total para revender no mercado secundário.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-end">
            <div className="rounded-3xl border border-emerald-400/40 bg-emerald-500/10 p-6 shadow-[0_0_40px_rgba(16,185,129,0.25)]">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Lote inicial
              </p>
              <h3 className="mt-2 text-xl font-semibold">Preço por bloco</h3>
              <p className="mt-1 text-sm text-emerald-100/80">
                Defina aqui o preço em MATIC/ETH conforme sua estratégia.
              </p>
              <p className="mt-4 text-4xl font-semibold text-emerald-200">
                0,0X
                <span className="ml-1 text-base font-normal text-emerald-200/70">
                  token
                </span>
              </p>
              <p className="mt-2 text-xs text-emerald-100/70">
                Sem mensalidade, sem taxa de plataforma recorrente. O usuário
                paga apenas o mint on-chain + gas.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-emerald-50/80">
                <li>• 1 NFT único por posição</li>
                <li>• Direito de revenda em marketplaces</li>
                <li>• Aparição permanente no mural</li>
              </ul>
              <Link
                href="/app"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-300"
              >
                Reservar meus blocos no grid
              </Link>
            </div>
            <div className="space-y-3 text-xs text-foreground/70">
              <p className="font-medium text-foreground/80">
                Como fundador(a), você controla o pricing inicial.
              </p>
              <p>
                Você pode ajustar o preço por bloco no contrato (função
                administradora) de acordo com a demanda e o estágio do projeto,
                mantendo o modelo simples para o usuário final.
              </p>
              <p>
                Depois do mint, a dinâmica de preço passa a ser de mercado:
                quem quiser entrar em áreas disputadas precisará negociar com
                quem já é dono dos blocos.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="mt-24 scroll-mt-24 space-y-8 border-t border-white/5 pt-16"
        >
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Perguntas frequentes
            </h2>
            <p className="text-sm text-foreground/70 sm:text-base">
              Dúvidas comuns de quem está chegando agora no mural.
            </p>
          </div>
          <div className="space-y-6 text-sm text-foreground/80">
            <div>
              <h3 className="font-medium">
                Em qual rede o projeto será lançado?
              </h3>
              <p className="mt-1 text-foreground/70">
                A ideia é utilizar uma Layer 2 compatível com EVM (como
                Polygon ou Arbitrum) para manter taxas baixas e boa
                compatibilidade com marketplaces.
              </p>
            </div>
            <div>
              <h3 className="font-medium">Preciso entender de Web3 para usar?</h3>
              <p className="mt-1 text-foreground/70">
                Você só precisa de uma carteira como a MetaMask e algum saldo
                na rede escolhida. A interface cuida do restante: upload,
                metadata e transação de mint.
              </p>
            </div>
            <div>
              <h3 className="font-medium">
                O que acontece quando todos os blocos forem ocupados?
              </h3>
              <p className="mt-1 text-foreground/70">
                O supply é fixo em 1.000.000 de posições. Depois disso, novos
                participantes só entram comprando blocos de quem já é dono via
                mercado secundário.
              </p>
            </div>
            <div>
              <h3 className="font-medium">
                Meu NFT vai aparecer na OpenSea?
              </h3>
              <p className="mt-1 text-foreground/70">
                Sim, desde que a rede seja suportada e os metadados sigam o
                padrão ERC-721, cada bloco é um NFT individual que pode ser
                listado e negociado.
              </p>
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="mt-24 scroll-mt-24 space-y-6 border-t border-white/5 pt-16 text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Pronto para lançar o seu próprio mural Web3?
          </h2>
          <p className="mx-auto max-w-xl text-sm text-foreground/70 sm:text-base">
            Estruture o smart contract, conecte o grid e comece a convidar
            marcas, comunidades e criadores para ocuparem seus blocos no mural
            de 1 milhão de NFTs.
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/app"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background shadow-lg shadow-foreground/25 transition hover:opacity-90"
            >
              Entrar no app e ver o grid
            </Link>
            <a
              href="#features"
              className="text-sm font-medium text-foreground/80 underline-offset-4 hover:underline"
            >
              Revisar as features técnicas
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-foreground/60 md:flex-row">
          <p>
            © {new Date().getFullYear()} One Million NFT Panel. Todos os
            direitos reservados.
          </p>
          <p>
            Conceito inspirado na Million Dollar Homepage, reimaginado para a
            era Web3.
          </p>
        </div>
      </footer>
    </div>
  );
}
