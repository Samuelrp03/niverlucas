export default function Home() {
  const messages = [
    {
      author: "Luiz Fernando",
      text: "Parabéns Lucas, que Deus abençoe e ilumine sua trajetória, que você continue sendo essa pessoa agradável que é, muitos anos de vida e felicidade!!",
    },
    {
      author: "Samuel",
      text: "Parabéns Lucas! Que seu dia seja tão incrível quanto as melhores cenas de Breaking Bad. Saúde e sucesso sempre!",
    },
    {
      author: "Jean",
      text: "Eaaaaae meu parceiro da carburação, fumas e bebes, alcoolismo crônico feliz aniversario"
    },
    {
      author: "Sunshine",
      text: "Feliz aniversário Lucas, tudo de bom na sua vida, muita saúde, paz e sucesso.",
    },
    {
      author: "Igor",
      text: "Feliz aniversário, miguin. Você é um cara de muita resiliência e maturidade, parabéns por isso. Te desejo muita felicidade e sucesso na sua jornada ❣️",
    },
    {
      author: "Raissa",
      text: "Oii Lucas, parabéns pelo seu grande dia, te desejo todas as coisas boas que o mundo tem a oferecer e também muito sucesso. Que você seja imensamente feliz, sempre corajoso e alegre, felizz aniversário",
    },
    {
      author: "Nelson",
      text: "Parabéns 👏🥳👏 meu parceiro Lucas, que Deus continue te abençoando ricamente nessa sua jornada e que essa data se repita por muitos anos vc é uma pessoa excepcional gostei muito de fazer uma amizade com vc e vamos marcar pra nx tomar umas geladas blz.... Tamos juntos"
    },
    {
      author: "Lucas Gomes",
      text: "Parabéns xará, te desejo muita paz, saúde e sucesso pra você. Feliz aniversário meu brother, tmj 🎂🥳🎊",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-emerald-900 to-black text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(123,255,196,0.18),_transparent_40%),radial-gradient(circle_at_bottom,_rgba(0,128,90,0.25),_transparent_45%)]" />

      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-12 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-900/40 px-4 py-1 text-sm uppercase tracking-[0.2em] text-emerald-100 shadow-[0_0_0_1px_rgba(16,185,129,0.25)]">
              Laboratório do Lucas
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_0_4px_rgba(16,185,129,0.12)]" />
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-emerald-50 sm:text-5xl lg:text-6xl">
              Feliz aniversário, Jesse Pinkman da fiufiu!
            </h1>
            <p className="text-lg text-emerald-100/80 sm:text-xl">
              Hoje o laboratório é só festa. Entre frascos e Bunsen, celebramos
              o assistente que transforma química em momentos épicos — com a
              mesma intensidade das melhores temporadas.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-emerald-100/90">
              <span className="rounded-full bg-emerald-800/70 px-4 py-2">
                Inspiração: Breaking Bad vibes
              </span>
              <span className="rounded-full bg-emerald-800/70 px-4 py-2">
                Especialidade: bebida fiufiu
              </span>
              <span className="rounded-full bg-emerald-800/70 px-4 py-2">
                Missão: criar memórias explosivas
              </span>
            </div>
          </div>

          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-emerald-400/20 bg-emerald-950/70 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur">
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-emerald-400/20 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-amber-300/10 blur-3xl" />
            <div className="relative space-y-4">
              <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/70">
                Experimento do dia
              </p>
              <h2 className="text-3xl font-semibold text-emerald-50">
                Batch especial: Aniversário do Lucas
              </h2>
              <div className="grid grid-cols-2 gap-4 text-sm text-emerald-100/90">
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-900/50 p-4">
                  <p className="text-emerald-200/80">Temperatura do hype</p>
                  <p className="text-2xl font-semibold text-amber-200">
                    98.7ºC
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-900/50 p-4">
                  <p className="text-emerald-200/80">Pureza da alegria</p>
                  <p className="text-2xl font-semibold text-emerald-200">
                    99.1%
                  </p>
                </div>
                <div className="col-span-2 rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-900/70 via-emerald-800/50 to-emerald-900/70 p-4">
                  <p className="text-emerald-200/80">Nota do laboratório</p>
                  <p className="text-base text-emerald-50">
                    Segurança garantida: só entrar, desejar felicidades e
                    brindar com a lendária fiufiu.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-emerald-400/20 bg-emerald-950/70 p-8 shadow-lg backdrop-blur">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-emerald-200/70">
                  Quadro de recados
                </p>
                <h3 className="text-2xl font-semibold text-emerald-50">
                  Mensagens para o Lucas
                </h3>
              </div>
              <span className="rounded-full bg-amber-200/20 px-3 py-1 text-xs text-amber-100">
                Aberto
              </span>
            </div>

            <p className="mt-6 text-sm text-emerald-200/80">
              Mensagens enviadas pela galera do laboratório e fãs da série.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {messages.map((message) => (
                <article
                  key={message.author}
                  className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-emerald-900/60 p-5"
                >
                  <div className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-emerald-400/10 blur-2xl" />
                  <p className="text-sm text-emerald-50">{message.text}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.15em] text-emerald-200/70">
                    {message.author}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-emerald-400/20 bg-emerald-950/70 p-6 shadow-lg backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-2xl bg-emerald-400/20 text-center text-2xl leading-10">
                  ⚗️
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-emerald-200/70">
                    Receita oficial
                  </p>
                  <h3 className="text-xl font-semibold text-emerald-50">
                    Bebida fiufiu edição festa
                  </h3>
                </div>
              </div>
              <ul className="mt-4 space-y-3 text-emerald-100/90">
                <li className="rounded-2xl border border-emerald-500/20 bg-emerald-900/50 px-4 py-3">
                  2 partes de alegria + 1 parte de aventura
                </li>
                <li className="rounded-2xl border border-emerald-500/20 bg-emerald-900/50 px-4 py-3">
                  Misturar com as melhores trilhas de Breaking Bad
                </li>
                <li className="rounded-2xl border border-emerald-500/20 bg-emerald-900/50 px-4 py-3">
                  Servir gelado com amigos do laboratório
                </li>
              </ul>
              <p className="mt-4 text-sm text-emerald-200/80">
                Lembrete: a pura vibe de aniversário é o catalisador perfeito.
              </p>
            </div>

            <div className="rounded-3xl border border-emerald-400/20 bg-gradient-to-r from-emerald-950/80 via-emerald-800/50 to-emerald-900/70 p-6 shadow-lg backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-amber-200/20 px-3 py-1 text-xs text-amber-100">
                  Som da festa
                </span>
                <p className="text-sm text-emerald-200/80">Sertanejo no lab</p>
              </div>
              <p className="mt-3 text-2xl font-semibold text-emerald-50">
                Modas prontas para cantar alto
              </p>
              <p className="mt-2 text-sm text-emerald-200/80">
                Da raiz ao universitário, só hit pra soltar a voz enquanto a
                fiufiu gira no gelo.
              </p>
            </div>

            <div className="rounded-3xl border border-emerald-400/20 bg-gradient-to-r from-emerald-900/80 via-emerald-800/50 to-emerald-900/80 p-6 shadow-lg backdrop-blur">
              <h3 className="text-xl font-semibold text-emerald-50">
                Manifesto de aniversário
              </h3>
              <p className="mt-3 text-emerald-100/80">
                Hoje o experimento é celebrar a vida com a mesma precisão que um
                cristal azul perfeito. Que os próximos capítulos sejam de
                ciência, risadas e novas receitas fiufiu.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm text-emerald-100/80">
                <span className="rounded-full bg-emerald-400/20 px-3 py-1">
                  #SayMyNameLucas
                </span>
                <span className="rounded-full bg-emerald-400/20 px-3 py-1">
                  #FiufiuLab
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
