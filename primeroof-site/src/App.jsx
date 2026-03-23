export default function PrimeRoofSite() {
  const services = [
    {
      title: "Limpeza Profunda",
      desc: "Remoção de sujidade, musgo e resíduos para devolver um aspeto limpo e valorizado ao telhado.",
      icon: "💧",
    },
    {
      title: "Impermeabilização",
      desc: "Aplicação de proteção para reduzir infiltrações, humidade e desgaste causado pelo tempo.",
      icon: "🛡️",
    },
    {
      title: "Reparação",
      desc: "Correção de falhas, substituição de peças danificadas e manutenção preventiva com acabamento profissional.",
      icon: "🛠️",
    },
  ];

  const benefits = [
    "Elimina infiltrações e humidade",
    "Ajuda a prevenir danos estruturais",
    "Prolonga a vida útil do telhado",
    "Acabamento profissional e duradouro",
    "Atendimento rápido e especializado",
  ];

  const portfolio = [
    "Limpeza completa de telhado cerâmico",
    "Impermeabilização em moradia residencial",
    "Reparação de telhas e acabamento final",
    "Tratamento preventivo contra infiltrações",
    "Manutenção periódica em cobertura",
    "Serviço técnico com segurança em altura",
  ];

  const steps = [
    {
      title: "Contacto",
      desc: "O cliente entra em contacto pelo WhatsApp e explica o que precisa.",
    },
    {
      title: "Análise",
      desc: "Avaliamos o serviço ideal para o seu telhado de forma rápida e clara.",
    },
    {
      title: "Orçamento",
      desc: "Enviamos uma proposta simples, objetiva e sem compromisso.",
    },
    {
      title: "Execução",
      desc: "Agendamos o serviço e realizamos o trabalho com qualidade e segurança.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-700 text-2xl shadow-lg shadow-sky-500/20">
              💧
            </div>
            <div>
              <div className="text-2xl font-black tracking-tight">
                Prime<span className="text-orange-400">Roof</span>
              </div>
              <div className="text-xs uppercase tracking-[0.25em] text-white/65">
                Limpeza e Impermeabilização
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-white/80 md:flex">
            <a href="#inicio" className="transition hover:text-orange-400">Início</a>
            <a href="#servicos" className="transition hover:text-orange-400">Serviços</a>
            <a href="#trabalhos" className="transition hover:text-orange-400">Trabalhos</a>
            <a href="#sobre" className="transition hover:text-orange-400">Sobre</a>
            <a href="#contacto" className="transition hover:text-orange-400">Contacto</a>
          </nav>

          <a
            href="https://wa.me/351000000000"
            className="rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/30 transition hover:scale-105 hover:bg-orange-400"
          >
            Pedir Orçamento
          </a>
        </div>
      </header>

      <main>
        <section
          id="inicio"
          className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.22),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(249,115,22,0.18),_transparent_25%),linear-gradient(120deg,_#020617_0%,_#0f172a_45%,_#1e293b_100%)]"
        >
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:34px_34px]" />

          <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
            <div className="flex flex-col justify-center">
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-200">
                Proteção total para o seu telhado
              </div>

              <h1 className="max-w-xl text-5xl font-black leading-none tracking-tight md:text-7xl">
                Mais proteção, <span className="text-orange-400">menos infiltrações</span>.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
                Soluções profissionais em limpeza, impermeabilização e reparação de telhados, com foco em durabilidade, segurança e excelente acabamento.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="https://wa.me/351000000000"
                  className="rounded-full bg-orange-500 px-7 py-4 text-center font-bold shadow-xl shadow-orange-500/30 transition hover:scale-105 hover:bg-orange-400"
                >
                  Pedir orçamento grátis no WhatsApp
                </a>
                <a
                  href="#trabalhos"
                  className="rounded-full border border-white/20 bg-white/5 px-7 py-4 text-center font-semibold text-white/90 transition hover:bg-white/10"
                >
                  Ver trabalhos realizados
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {services.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                    <div className="mb-3 text-2xl">{item.icon}</div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/65">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="absolute -left-10 top-10 h-32 w-32 rounded-full bg-sky-400/20 blur-3xl" />
              <div className="absolute bottom-6 right-6 h-40 w-40 rounded-full bg-orange-400/20 blur-3xl" />

              <div className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-2xl shadow-slate-950/70">
                <div className="aspect-[4/5] bg-[linear-gradient(160deg,rgba(2,6,23,0.1),rgba(2,6,23,0.6)),url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-6">
                  <div className="mb-3 inline-flex rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-orange-300">
                    Serviço profissional
                  </div>
                  <h2 className="text-2xl font-bold">Limpeza, proteção e manutenção com foco em resultado</h2>
                  <p className="mt-3 text-sm leading-6 text-white/70">
                    Um visual forte, moderno e confiável para apresentar a empresa e transformar visitas em pedidos de orçamento.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">Serviços</p>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Soluções completas para o seu telhado</h2>
            <p className="mt-4 text-lg leading-8 text-white/70">
              Trabalhamos com serviços focados em conservação, valorização e proteção da cobertura da sua casa ou empresa.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 shadow-xl transition hover:-translate-y-1 hover:border-orange-400/40 hover:bg-white/[0.05]"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-orange-500/20 text-3xl backdrop-blur">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold">{service.title}</h3>
                <p className="mt-4 leading-7 text-white/70">{service.desc}</p>
                <div className="mt-6 text-sm font-semibold text-orange-400">Atendimento personalizado</div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.03]">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">Benefícios</p>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Mais segurança e durabilidade para a sua cobertura</h2>
              <div className="mt-8 grid gap-4">
                {benefits.map((item) => (
                  <div key={item} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                    <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 font-black text-white">
                      ✓
                    </div>
                    <p className="text-lg text-white/85">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-800 p-8 shadow-2xl">
              <div className="mb-6 inline-flex rounded-full border border-orange-400/20 bg-orange-400/10 px-4 py-2 text-sm font-semibold text-orange-300">
                Pedido rápido
              </div>
              <h3 className="text-3xl font-black">Peça já o seu orçamento</h3>
              <p className="mt-4 leading-7 text-white/70">
                Fale connosco pelo WhatsApp e receba um atendimento rápido, direto e sem complicações.
              </p>
              <div className="mt-8 space-y-4">
                <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none placeholder:text-white/35" placeholder="Nome" />
                <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none placeholder:text-white/35" placeholder="Telefone / WhatsApp" />
                <input className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none placeholder:text-white/35" placeholder="Tipo de serviço" />
                <textarea className="min-h-32 w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none placeholder:text-white/35" placeholder="Descreva o que precisa" />
              </div>
              <a
                href="https://wa.me/351000000000"
                className="mt-6 inline-block w-full rounded-full bg-orange-500 px-6 py-4 text-center text-lg font-bold shadow-lg shadow-orange-500/30 transition hover:bg-orange-400"
              >
                Falar agora no WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section id="trabalhos" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">Portefólio</p>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Trabalhos realizados</h2>
              <p className="mt-4 text-lg leading-8 text-white/70">
                Espaço ideal para apresentar serviços concluídos, imagens de antes e depois e exemplos reais para gerar confiança.
              </p>
            </div>
            <a href="https://wa.me/351000000000" className="text-sm font-semibold text-sky-300 transition hover:text-orange-400">
              Pedir avaliação do meu telhado →
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.map((item, index) => (
              <div key={item} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
                <div className={`aspect-[4/3] bg-cover bg-center ${
                  index % 3 === 0
                    ? "bg-[url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80')]"
                    : index % 3 === 1
                    ? "bg-[url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80')]"
                    : "bg-[url('https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80')]"
                }`} />
                <div className="p-6">
                  <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-orange-300">Projeto {index + 1}</div>
                  <h3 className="text-xl font-bold">{item}</h3>
                  <p className="mt-3 leading-7 text-white/65">
                    Área pronta para inserir fotos reais dos serviços prestados e reforçar a credibilidade da empresa.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-white/10 bg-[linear-gradient(180deg,rgba(2,6,23,0.9),rgba(15,23,42,0.95))]">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">Como funciona</p>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Um processo simples e direto</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-4">
              {steps.map((step, index) => (
                <div key={step.title} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-sky-400/15 text-lg font-black text-sky-300">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-white/70">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre" className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">Sobre a empresa</p>
            <h2 className="text-4xl font-black tracking-tight md:text-5xl">Profissionalismo, segurança e foco no cliente</h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              Este site foi pensado para transmitir confiança, destacar a qualidade dos serviços e facilitar o contacto com novos clientes. O objetivo é posicionar a empresa como uma referência em limpeza, impermeabilização e reparação de telhados.
            </p>
            <p className="mt-5 text-lg leading-8 text-white/70">
              A estrutura visual segue um estilo premium e comercial, com forte apelo para gerar conversões através do WhatsApp e valorizar a apresentação dos trabalhos realizados.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-sky-500/10 via-slate-900 to-orange-500/10 p-8 shadow-2xl">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-3xl font-black text-orange-400">+100%</div>
                <p className="mt-2 text-white/70">Visual mais profissional para captar clientes.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-3xl font-black text-sky-300">WhatsApp</div>
                <p className="mt-2 text-white/70">Canal principal para pedido de orçamento.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-5 sm:col-span-2">
                <div className="text-2xl font-black">SEO local e estrutura comercial</div>
                <p className="mt-2 text-white/70">
                  Pronto para adaptar com cidade, área de atuação, contactos reais e imagens próprias da empresa.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contacto" className="mx-auto max-w-7xl px-6 pb-24">
          <div className="overflow-hidden rounded-[2.2rem] border border-orange-400/20 bg-[linear-gradient(135deg,rgba(249,115,22,0.18),rgba(14,165,233,0.12),rgba(2,6,23,1))] p-10 shadow-2xl shadow-slate-950/60 md:p-14">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-orange-300">Orçamento grátis</p>
              <h2 className="text-4xl font-black tracking-tight md:text-6xl">Precisa de ajuda com o seu telhado?</h2>
              <p className="mt-5 text-lg leading-8 text-white/80">
                Fale agora pelo WhatsApp e receba um atendimento rápido, profissional e focado na melhor solução para o seu caso.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://wa.me/351000000000"
                className="rounded-full bg-orange-500 px-8 py-4 text-center font-bold text-white shadow-lg shadow-orange-500/30 transition hover:scale-105 hover:bg-orange-400"
              >
                Pedir orçamento no WhatsApp
              </a>
              <a
                href="#trabalhos"
                className="rounded-full border border-white/20 bg-white/10 px-8 py-4 text-center font-semibold text-white transition hover:bg-white/15"
              >
                Ver serviços realizados
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="text-3xl font-black tracking-tight">
              Prime<span className="text-orange-400">Roof</span>
            </div>
            <p className="mt-4 max-w-md leading-7 text-white/65">
              Site institucional com foco em apresentação profissional, prova visual dos trabalhos e geração de orçamentos via WhatsApp.
            </p>
          </div>
          <div>
            <h3 className="font-bold">Serviços</h3>
            <ul className="mt-4 space-y-3 text-white/65">
              <li>Limpeza de Telhados</li>
              <li>Impermeabilização</li>
              <li>Reparação</li>
              <li>Manutenção</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold">Contacto</h3>
            <ul className="mt-4 space-y-3 text-white/65">
              <li>WhatsApp: +351 000 000 000</li>
              <li>Facebook / Instagram</li>
              <li>Atendimento em Portugal</li>
            </ul>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/351000000000"
        className="fixed bottom-5 right-5 rounded-full bg-green-500 px-6 py-4 font-bold text-white shadow-2xl shadow-green-500/30 transition hover:scale-105"
      >
        WhatsApp
      </a>
    </div>
  );
}
