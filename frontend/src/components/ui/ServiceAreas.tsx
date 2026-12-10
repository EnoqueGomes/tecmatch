import { CITIES_BY_UF } from '@/content/cities';
import { COMPANY, REGIONS, REGIONS_TEXT } from '@/content/site';

interface ServiceAreasProps {
  /** Complemento da frase "prestamos ... em [estados]", ex: "vistorias e perícias". */
  topic: string;
}

const byName = (a: string, b: string) => a.localeCompare(b, 'pt-BR');

// "Onde atendemos": estados e principais cidades. Usa <details>, que funciona sem
// JavaScript e deixa os nomes no HTML gerado no build (o Google lê o conteúdo).
export function ServiceAreas({ topic }: ServiceAreasProps) {
  return (
    <section className="mt-10" aria-labelledby="onde-atendemos-title">
      <h2 id="onde-atendemos-title" className="font-display text-2xl font-semibold text-ink">
        Onde atendemos
      </h2>
      <p className="mt-3 leading-relaxed text-ink/80">
        A sede é em {COMPANY.city}/{COMPANY.state} e prestamos {topic} em {REGIONS_TEXT}, nas principais cidades de cada
        estado e em outras localidades sob consulta. Abra o seu estado para ver as cidades.
      </p>
      <div className="mt-5 flex flex-col gap-3">
        {REGIONS.map((region) => {
          const cities = [...(CITIES_BY_UF[region.uf] ?? [])].sort(byName);
          if (cities.length === 0) return null;
          return (
            <details key={region.uf} className="group rounded border-2 border-ink/10 bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-medium text-ink [&::-webkit-details-marker]:hidden">
                <span>
                  {region.name} <span className="font-normal text-ink/50">({region.uf})</span>
                </span>
                <span className="text-sm font-normal text-ink/50 group-open:hidden">{cities.length} cidades</span>
                <span className="hidden text-sm font-normal text-ink/50 group-open:inline">fechar</span>
              </summary>
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5 border-t-2 border-ink/10 px-4 py-4 text-sm text-ink/80">
                {cities.map((city) => (
                  <li key={city}>{city}</li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-ink/60">
        Não encontrou a sua cidade? Fale com a equipe: confirmamos o atendimento para o seu caso.
      </p>
    </section>
  );
}
