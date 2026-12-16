import { Clock, Layers, MapPin, Wallet } from 'lucide-react';

// Diferencial da rede: profissional perto da obra = menos deslocamento e mais agilidade.
// Os nomes dos profissionais não aparecem no site; a TecMatch apresenta quem vai atender
// quando o serviço é contratado.
const POINTS = [
  {
    icon: MapPin,
    title: 'Profissional perto da sua unidade',
    text: 'A rede tem engenheiros e técnicos em várias cidades do PR, SC, RS, SP, MS e MT. Indicamos quem está mais perto.',
  },
  {
    icon: Wallet,
    title: 'Menos custo de deslocamento',
    text: 'Viagens curtas reduzem passagens, quilometragem, hospedagem e diárias, que costumam pesar no orçamento de serviços técnicos.',
  },
  {
    icon: Clock,
    title: 'Mais agilidade',
    text: 'Quem está na região chega antes para a visita técnica e volta com facilidade quando o serviço pede mais de uma ida.',
  },
  {
    icon: Layers,
    title: 'Várias especialidades',
    text: 'Elétrica, mecânica, segurança do trabalho, civil, acústica e outras áreas, com registro no conselho conferido pela equipe.',
  },
];

export function RegionalNetwork({ className = '' }: { className?: string }) {
  return (
    <section className={`rounded-3xl bg-white p-8 md:p-10 ${className}`} aria-labelledby="rede-regional-title">
      <p className="text-sm font-medium text-signal-dark">Nosso diferencial</p>
      <h2
        id="rede-regional-title"
        className="mt-2 max-w-3xl font-display text-3xl font-bold leading-tight text-ink md:text-4xl"
      >
        Uma rede regional de profissionais, para atender mais rápido e gastando menos
      </h2>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {POINTS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex flex-col gap-3 rounded-2xl bg-paper p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink">
              <Icon size={22} className="text-[#F2A65A]" aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
            <p className="text-sm leading-relaxed text-ink/70">{text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm leading-relaxed text-ink/60">
        Para proteger a rede, o site não mostra o nome dos profissionais. Ao contratar pela TecMatch, você sabe quem vai
        atender, e a TecMatch acompanha o trabalho até a entrega.
      </p>
    </section>
  );
}
