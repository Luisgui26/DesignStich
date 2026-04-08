import Image from 'next/image';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const heroImage = 'https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?auto=format&fit=crop&w=1400&q=80';
const projectImage = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80';
const testimonialImage = 'https://images.unsplash.com/photo-1499714608240-22fc6ad53fb2?auto=format&fit=crop&w=1000&q=80';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/20 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
          <span className="text-sm uppercase tracking-[0.35em] font-bold text-white/80">Digital Atelier</span>
          <div className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.35em] text-white/70">
            <a className="transition hover:text-primary" href="#about">Sobre</a>
            <a className="transition hover:text-primary" href="#work">Portfólio</a>
            <a className="transition hover:text-primary" href="#services">Serviços</a>
            <a className="transition hover:text-primary" href="#contact">Contato</a>
          </div>
          <Button variant="outline" size="sm" className="hidden md:inline-flex">Fale conosco</Button>
        </div>
      </nav>

      <section className="relative overflow-hidden pt-28">
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-10 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-end">
            <div className="grid gap-4 border-y border-white/10 py-8 lg:border-y-0 lg:border-r lg:pr-10 lg:py-0">
              <div className="text-[10px] uppercase tracking-[0.35em] text-white/50">Especialidade</div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white">Estúdio de Web Design</p>
              <div className="text-[10px] uppercase tracking-[0.35em] text-white/50">Disponibilidade</div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white">Atendimento imediato</p>
              <div className="text-[10px] uppercase tracking-[0.35em] text-white/50">Experiência</div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white">08+ Anos</p>
              <div className="text-[10px] uppercase tracking-[0.35em] text-right text-white/50">Base</div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white text-right">Remoto / Global</p>
            </div>

            <div className="space-y-10">
              <div className="space-y-6 max-w-3xl">
                <h1 className="text-[clamp(3.5rem,8vw,8rem)] leading-[0.9] font-headline uppercase tracking-tight text-white">
                  presença
                  <br />
                  digital que vende
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-white/70">
                  Criamos sites modernos e elegantes que mostram o valor da sua marca e ajudam sua empresa a conquistar mais clientes.
                </p>
              </div>

              <div className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5 shadow-glow transition-all duration-700 hover:border-primary/50 hover:shadow-[0_40px_120px_rgba(212,175,55,0.14)]">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/10 to-black/40 opacity-90 transition-opacity group-hover:opacity-70" />
                <Image
                  src={heroImage}
                  alt="Hero visual"
                  width={1400}
                  height={840}
                  className="h-[380px] w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 px-8 pb-8">
                  <div className="inline-flex rounded-full bg-black/70 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/80 backdrop-blur-sm">
                    Direção de marca • Storytelling digital
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-white/10 bg-surface-container/80 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-primary">Sobre</span>
            </div>
            <div>
              <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                A presença digital é fundamental para qualquer negócio crescer com confiança.
              </h2>
              <p className="mt-8 max-w-2xl text-base leading-8 text-white/70">
                Sites bonitos e funcionais ajudam a transformar visitantes em clientes. Por isso, criamos experiências online que passam profissionalismo, destacam seu valor e facilitam a decisão de compra.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary">Projetos</span>
            <a className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-white/70 transition hover:text-primary" href="#">
              Ver todos <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-center">
            <div className="space-y-8">
              <span className="text-[9rem] font-headline uppercase tracking-[-0.05em] text-transparent [text-shadow:0_0_1px_rgba(255,255,255,0.14)] sm:text-[11rem]">02</span>
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-[0.35em] text-primary">Identidade Visual</span>
                <h3 className="text-4xl font-bold uppercase tracking-tight text-white">Design Dinâmico</h3>
              </div>
            </div>
            <a className="group block overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-glow transition hover:border-primary/40 hover:-translate-y-1 hover:bg-white/10">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={projectImage}
                  alt="Amostra de projeto"
                  fill
                  className="object-cover transition duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 transition group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                  <div className="inline-flex rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs uppercase tracking-[0.35em]">Ver projeto</div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="border-t border-white/10 bg-surface-container/80 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary">Serviços</span>
            <a className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-white/70 transition hover:text-primary" href="#">
              Ver todos <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-glow">
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-primary/20 to-transparent" />
              <div className="space-y-10">
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-primary">Serviço em destaque</p>
                  <h3 className="text-5xl font-bold uppercase tracking-tight text-white">Sites</h3>
                </div>
                <p className="max-w-xl text-sm leading-7 text-white/70">
                  Desenvolvemos sites modernos e elegantes, com navegação clara e foco em conversão, para que sua empresa se destaque e venda mais.
                </p>
              </div>
            </div>
            <div className="grid gap-8">
              {['Design de Apps', 'UI/UX', 'Branding', 'Animação'].map((label) => (
                <button
                  key={label}
                  className="group w-full rounded-[1.5rem] border border-white/10 bg-white/5 px-8 py-8 text-left transition hover:border-primary/40 hover:bg-white/10"
                >
                  <h4 className="text-4xl font-bold uppercase tracking-tight text-white transition group-hover:text-primary">
                    {label}
                  </h4>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary">Depoimentos</span>
            <div className="flex gap-3">
              <button className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition hover:bg-white hover:text-black">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition hover:bg-white hover:text-black">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-[350px_minmax(0,1fr)] lg:items-center">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
              <div className="relative aspect-[4/3]">
                <Image src={testimonialImage} alt="Projeto de cliente" fill className="object-cover" />
              </div>
            </div>

            <div className="space-y-10">
              <p className="text-2xl leading-10 text-white/80 sm:text-3xl">
                “O site que desenvolveram deixou nossa marca muito mais profissional. As páginas ficaram claras, rápidas e com uma presença visual que estreitou a confiança dos clientes.”
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-white/10" />
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-white/80">Thais Oliveira</p>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-on-surface-variant">Diretora de Marketing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden border-t border-white/10 bg-black py-24">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-12">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-[clamp(3.5rem,7vw,7rem)] leading-[0.9] font-headline uppercase tracking-tight text-white">
              Estamos prontos para ajudar sua marca a crescer online.
            </h2>
            <div className="mt-16 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
              <Button variant="default">Fale agora</Button>
              <a className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.4em] text-primary transition hover:text-white" href="#">
                Saiba mais sobre o processo <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[320px_minmax(0,1fr)]">
            <div className="space-y-8">
              <h3 className="text-3xl font-bold uppercase tracking-tight text-white">Digital Atelier</h3>
              <p className="max-w-xs text-sm leading-7 text-white/70 uppercase tracking-[0.2em]">
                Criamos experiências digitais que fortalecem marcas e ajudam você a se comunicar melhor com clientes reais.
              </p>
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.4em] text-primary">Inscreva-se para novidades</p>
                <div className="relative max-w-xs">
                  <input
                    type="email"
                    aria-label="Endereço de e-mail"
                    placeholder="Seu e-mail"
                    className="w-full rounded-full border border-white/10 bg-white/5 px-5 py-4 text-xs uppercase tracking-[0.25em] text-white outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-primary px-3 py-2 text-black transition hover:bg-primary/90">
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'Principais',
                  links: ['Início', 'Sobre', 'Projetos', 'Blog'],
                },
                {
                  title: 'Páginas Internas',
                  links: ['Projeto', 'Serviços', 'Blog', 'Preços'],
                },
                {
                  title: 'Auxiliares',
                  links: ['Guia de estilo', 'Licenças', 'Atualizações', '404'],
                },
              ].map((column) => (
                <div key={column.title} className="space-y-4">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-on-surface-variant">{column.title}</p>
                  <div className="space-y-2 text-xs uppercase tracking-[0.25em] text-white/70">
                    {column.links.map((link) => (
                      <a key={link} className="block transition hover:text-primary" href="#">
                        {link}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-8 text-[10px] uppercase tracking-[0.25em] text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-4">
              {['Facebook', 'Instagram', 'LinkedIn', 'X'].map((label) => (
                <a key={label} className="inline-flex items-center gap-1 transition hover:text-primary" href="#">
                  {label} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
            <p>© COPYRIGHT 2026 | DESIGNED & DEVELOPED BY DIGITAL ATELIER | POWERED BY CREATIVITY</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
