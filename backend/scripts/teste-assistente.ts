// Teste do assistente com a API da Anthropic simulada (não gasta créditos).
// Uso (pasta backend): DATABASE_URL=x JWT_SECRET=x npx tsx scripts/teste-assistente.ts
process.env.ANTHROPIC_API_KEY = 'sk-test';
const respostas: any[] = [];
const enviados: any[] = [];
globalThis.fetch = (async (_url: any, init: any) => {
  enviados.push(JSON.parse(init.body));
  return new Response(JSON.stringify(respostas.shift()), { status: 200, headers: { 'content-type': 'application/json', 'request-id': 'req_1' } });
}) as any;
const base = { id: 'msg_1', type: 'message', role: 'assistant', model: 'claude-haiku-5-5', stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } };
(async () => {
  const { chat } = await import('../src/modules/assistant/assistant.service');
  respostas.push({ ...base, stop_reason: 'tool_use', content: [ { type: 'thinking', thinking: '', signature: 'x' }, { type: 'text', text: 'Pode seguir pelo WhatsApp.' }, { type: 'tool_use', id: 't1', name: 'encaminhar_whatsapp', input: { resumo: 'Sou Ana, preciso de eletricista em Curitiba.' } } ] });
  const r1 = await chat({ messages: [{ role: 'assistant', content: 'Olá!' }, { role: 'user', content: 'Preciso de eletricista' }] });
  respostas.push({ ...base, stop_reason: 'refusal', content: [] });
  const r2 = await chat({ messages: [{ role: 'user', content: 'x' }] });
  const b = enviados[0];
  const ok = [
    ['resposta em texto', r1.reply === 'Pode seguir pelo WhatsApp.'],
    ['encaminhamento com resumo', r1.handoff?.summary === 'Sou Ana, preciso de eletricista em Curitiba.'],
    ['recusa vira WhatsApp', r2.handoff === null && r2.reply.includes('WhatsApp')],
    ['modelo claude-haiku-5-5', b.model === 'claude-haiku-5-5'],
    ['esforço low', b.output_config?.effort === 'low'],
    ['conversa começa pelo usuário', b.messages[0].role === 'user'],
    ['cache das instruções', b.tools[0].cache_control?.type === 'ephemeral'],
  ];
  ok.forEach(([nome, passou]) => console.log((passou ? 'ok    ' : 'FALHA ') + nome));
  process.exit(ok.every(([, passou]) => passou) ? 0 : 1);
})();
