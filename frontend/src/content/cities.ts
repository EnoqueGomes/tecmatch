// Principais cidades de cada estado atendido (as 50 de maior população).
//
// ATENÇÃO: confira esta lista na tabela oficial do IBGE (Censo 2022, tabela 4714:
// https://sidra.ibge.gov.br/tabela/4714) antes de divulgar. Santa Catarina foi
// conferida em tabela pública; os demais estados foram montados sem acesso ao
// IBGE e podem ter pequenas diferenças perto da 50ª posição. Para ajustar, basta
// trocar o nome na lista: o site exibe tudo em ordem alfabética.
//
// Só inclua cidades onde a TecMatch realmente consegue atender.

export const CITIES_BY_UF: Record<string, string[]> = {
  PR: [
    'Curitiba', 'Londrina', 'Maringá', 'Ponta Grossa', 'Cascavel', 'São José dos Pinhais', 'Foz do Iguaçu',
    'Colombo', 'Guarapuava', 'Paranaguá', 'Araucária', 'Toledo', 'Apucarana', 'Pinhais', 'Campo Largo',
    'Almirante Tamandaré', 'Umuarama', 'Paranavaí', 'Piraquara', 'Cambé', 'Sarandi', 'Fazenda Rio Grande',
    'Campo Mourão', 'Francisco Beltrão', 'Pato Branco', 'Telêmaco Borba', 'Cianorte', 'Castro', 'Rolândia',
    'Irati', 'União da Vitória', 'Ibiporã', 'Marechal Cândido Rondon', 'Arapongas', 'Medianeira',
    'Prudentópolis', 'Cornélio Procópio', 'Lapa', 'Dois Vizinhos', 'Palotina', 'Assis Chateaubriand',
    'Bandeirantes', 'Ivaiporã', 'Santo Antônio da Platina', 'Jacarezinho', 'Guaíra', 'Goioerê',
    'Nova Esperança', 'Palmas', 'Capanema',
  ],
  SC: [
    'Joinville', 'Florianópolis', 'Blumenau', 'São José', 'Itajaí', 'Chapecó', 'Palhoça', 'Criciúma',
    'Jaraguá do Sul', 'Lages', 'Brusque', 'Balneário Camboriú', 'Tubarão', 'Camboriú', 'Navegantes',
    'São Bento do Sul', 'Concórdia', 'Biguaçu', 'Itapema', 'Caçador', 'Rio do Sul', 'Gaspar', 'Araranguá',
    'Indaial', 'Içara', 'Videira', 'Mafra', 'Canoinhas', 'São Francisco do Sul', 'Imbituba', 'Xanxerê',
    'Tijucas', 'Guaramirim', 'Timbó', 'Barra Velha', 'Araquari', 'São Miguel do Oeste', 'Laguna',
    'Curitibanos', 'Rio Negrinho', 'Campos Novos', 'Pomerode', 'Braço do Norte', 'Penha', 'Fraiburgo',
    'Porto União', 'São João Batista', 'Xaxim', 'Forquilhinha', 'Itapoá',
  ],
  RS: [
    'Porto Alegre', 'Caxias do Sul', 'Canoas', 'Pelotas', 'Santa Maria', 'Gravataí', 'Viamão',
    'Novo Hamburgo', 'São Leopoldo', 'Rio Grande', 'Alvorada', 'Passo Fundo', 'Sapucaia do Sul',
    'Uruguaiana', 'Santa Cruz do Sul', 'Cachoeirinha', 'Bagé', 'Bento Gonçalves', 'Erechim', 'Guaíba',
    'Cachoeira do Sul', 'Santana do Livramento', 'Esteio', 'Ijuí', 'Alegrete', 'Lajeado', 'Santo Ângelo',
    'Farroupilha', 'Venâncio Aires', 'Camaquã', 'Parobé', 'Sapiranga', 'Vacaria', 'Santa Rosa', 'Taquara',
    'Campo Bom', 'Carazinho', 'São Gabriel', 'Montenegro', 'Cruz Alta', 'Estância Velha',
    'Capão da Canoa', 'Santiago', 'Frederico Westphalen', 'Torres', 'Tramandaí', 'Osório', 'Panambi',
    'Palmeira das Missões', 'Canguçu',
  ],
  SP: [
    'São Paulo', 'Guarulhos', 'Campinas', 'São Bernardo do Campo', 'São José dos Campos', 'Santo André',
    'Osasco', 'Ribeirão Preto', 'Sorocaba', 'Mauá', 'São José do Rio Preto', 'Santos', 'Mogi das Cruzes',
    'Diadema', 'Jundiaí', 'Piracicaba', 'Carapicuíba', 'Bauru', 'Itaquaquecetuba', 'São Vicente', 'Franca',
    'Praia Grande', 'Guarujá', 'Taubaté', 'Limeira', 'Suzano', 'Taboão da Serra', 'Sumaré', 'Barueri',
    'Embu das Artes', 'São Carlos', 'Marília', 'Indaiatuba', 'Cotia', 'Americana', 'Araraquara', 'Jacareí',
    'Hortolândia', 'Presidente Prudente', 'Rio Claro', 'Araçatuba', 'Ferraz de Vasconcelos',
    'Santa Bárbara d\'Oeste', 'Francisco Morato', 'Itapevi', 'Itu', 'Bragança Paulista', 'Pindamonhangaba',
    'Franco da Rocha', 'Itapecerica da Serra',
  ],
  MS: [
    'Campo Grande', 'Dourados', 'Três Lagoas', 'Corumbá', 'Ponta Porã', 'Naviraí', 'Nova Andradina',
    'Sidrolândia', 'Maracaju', 'Aquidauana', 'Paranaíba', 'São Gabriel do Oeste', 'Coxim', 'Rio Brilhante',
    'Caarapó', 'Amambai', 'Ivinhema', 'Chapadão do Sul', 'Costa Rica', 'Bela Vista', 'Jardim', 'Bonito',
    'Cassilândia', 'Fátima do Sul', 'Aparecida do Taboado', 'Anastácio', 'Nioaque', 'Itaporã', 'Batayporã',
    'Mundo Novo', 'Iguatemi', 'Eldorado', 'Sete Quedas', 'Deodápolis', 'Bataguassu', 'Camapuã',
    'Água Clara', 'Ribas do Rio Pardo', 'Miranda', 'Paranhos', 'Coronel Sapucaia', 'Aral Moreira',
    'Selvíria', 'Terenos', 'Jaraguari', 'Ladário', 'Anaurilândia', 'Porto Murtinho', 'Glória de Dourados',
    'Guia Lopes da Laguna',
  ],
  MT: [
    'Cuiabá', 'Várzea Grande', 'Rondonópolis', 'Sinop', 'Tangará da Serra', 'Cáceres', 'Sorriso',
    'Lucas do Rio Verde', 'Primavera do Leste', 'Barra do Garças', 'Alta Floresta', 'Pontes e Lacerda',
    'Nova Mutum', 'Campo Verde', 'Juína', 'Campo Novo do Parecis', 'Colíder', 'Guarantã do Norte',
    'Peixoto de Azevedo', 'Matupá', 'Confresa', 'Água Boa', 'Canarana', 'Querência', 'Juara',
    'Barra do Bugres', 'Diamantino', 'Poconé', 'Jaciara', 'Nova Xavantina', 'Sapezal', 'Comodoro',
    'Paranatinga', 'Santo Antônio do Leverger', 'Alto Araguaia', 'Alto Garças', 'Pedra Preta', 'Itiquira',
    'Nobres', 'São José do Rio Claro', 'Tapurah', 'Vera', 'Brasnorte', 'Cláudia', 'Terra Nova do Norte',
    'Mirassol d\'Oeste', 'Nova Olímpia', 'Rosário Oeste', 'Campinápolis', 'Paranaíta',
  ],
};
