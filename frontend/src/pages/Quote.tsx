import { useMutation } from '@tanstack/react-query';
import { MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getApiErrorMessage } from '@/api/client';
import { createLead } from '@/api/leads.api';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { TextArea } from '@/components/ui/TextArea';
import { META } from '@/content/meta';
import { SEGMENTS, SERVICES, servicesOf, type ServiceSegment } from '@/content/services';
import { COMPANY } from '@/content/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

// Pedido de orçamento dos serviços de engenharia da TecMatch. Usa a mesma tabela
// de contatos do TecMatch Gerenciado: no /admin aparece na aba "Contatos", com o
// serviço escolhido no começo da mensagem.
const OTHER = 'outro';
const AGRO = 'agro';
const PERICIAS = 'pericias';

export function Quote() {
  // Página de formulário: não precisa aparecer no Google.
  useDocumentMeta({ ...META.quote, noindex: true });

  const [params] = useSearchParams();
  const initial = params.get('servico');
  const initialValue =
    initial === AGRO || initial === PERICIAS || SERVICES.some((service) => service.slug === initial) ? (initial as string) : '';

  const [service, setService] = useState(initialValue);
  const [form, setForm] = useState({ companyName: '', contactName: '', email: '', phone: '', description: '' });
  const [error, setError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: createLead,
    onError: (err) => setError(getApiErrorMessage(err, 'Não foi possível enviar seu pedido. Tente o WhatsApp.')),
  });

  function serviceLabel(value: string) {
    if (value === AGRO) return 'Segurança em unidade de grãos (ainda não sei qual serviço)';
    if (value === PERICIAS) return 'Vistoria, perícia ou assistência técnica pericial';
    if (value === OTHER) return 'Outro serviço de engenharia';
    return SERVICES.find((item) => item.slug === value)?.title ?? 'Não informado';
  }

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    mutation.mutate({
      companyName: form.companyName,
      contactName: form.contactName,
      email: form.email,
      phone: form.phone || undefined,
      description: `[Orçamento: ${serviceLabel(service)}]\n${form.description}`,
    });
  }

  const whatsappHref = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Olá! Gostaria de um orçamento de serviço de engenharia para a minha empresa.',
  )}`;

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="font-display text-4xl font-semibold leading-tight text-ink">Solicitar orçamento</h1>
      <p className="mt-4 text-lg text-ink/70">
        Conte o que a sua empresa precisa. A equipe da {COMPANY.brand} retorna com uma proposta de escopo e prazo, depois de
        entender o seu caso. Não publicamos tabela de preços porque cada unidade é diferente.
      </p>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 rounded border-2 border-moss px-4 py-2 text-sm font-medium text-moss transition-colors hover:bg-moss hover:text-paper"
      >
        <MessageCircle size={16} aria-hidden="true" />
        Prefere falar agora? Chame no WhatsApp
      </a>

      {mutation.isSuccess ? (
        <Card className="mt-8 border-moss/30 bg-moss/5">
          <p className="font-medium text-ink">Recebemos seu pedido.</p>
          <p className="mt-1 text-sm text-ink/70">
            Nossa equipe vai analisar e retornar em breve pelo e-mail informado. Enquanto isso, você pode fazer o{' '}
            <Link to="/diagnostico-seguranca-silos" className="text-blueprint underline underline-offset-2">
              autodiagnóstico gratuito
            </Link>{' '}
            da sua unidade.
          </p>
        </Card>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <Select
            name="service"
            label="Qual serviço você procura?"
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
          >
            <option value="" disabled>
              Selecione
            </option>
            {(Object.keys(SEGMENTS) as ServiceSegment[]).map((segment) => (
              <optgroup key={segment} label={SEGMENTS[segment].label}>
                {servicesOf(segment).map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.title}
                  </option>
                ))}
                {segment === 'agro' && (
                  <option value={AGRO}>Segurança em unidade de grãos: ainda não sei qual serviço</option>
                )}
              </optgroup>
            ))}
            <option value={PERICIAS}>Vistoria, perícia ou assistente técnico</option>
            <option value={OTHER}>Outro serviço de engenharia</option>
          </Select>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              name="companyName"
              label="Empresa ou unidade"
              value={form.companyName}
              onChange={(e) => update('companyName', e.target.value)}
              required
              minLength={2}
              autoComplete="organization"
            />
            <Input
              name="contactName"
              label="Seu nome"
              value={form.contactName}
              onChange={(e) => update('contactName', e.target.value)}
              required
              minLength={2}
              autoComplete="name"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              name="email"
              type="email"
              label="E-mail"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              required
              autoComplete="email"
            />
            <Input
              name="phone"
              type="tel"
              label="WhatsApp ou telefone (opcional)"
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              autoComplete="tel"
            />
          </div>
          <TextArea
            name="description"
            label="Descreva a necessidade"
            rows={5}
            placeholder="Ex: cooperativa em Ponta Grossa/PR, 6 silos e 3 elevadores. Preciso do estudo de classificação de áreas até dezembro."
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
            minLength={10}
            required
          />
          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <Button type="submit" isLoading={mutation.isPending} className="w-fit">
            Enviar pedido
          </Button>
          <p className="text-xs text-ink/50">
            Usamos estes dados apenas para responder ao seu pedido, conforme a{' '}
            <Link to="/privacidade" target="_blank" className="underline underline-offset-2">
              Política de Privacidade
            </Link>
            . Na primeira vez do dia, o envio pode levar até um minuto.
          </p>
        </form>
      )}
    </div>
  );
}
