/**
 * Conteúdo do site (em português — as traduções ficam em src/i18n).
 * Os caminhos de imagem são relativos a src/assets, sem extensão.
 */

export interface Photo {
  src: string;
  label: string;
  title: string;
  sub: string;
}

/** Todas as fotos da casa ("Ver todas as fotos"). */
export const photos: Photo[] = [
  { label: 'A casa e a piscina', title: 'A casa e a piscina', sub: 'Deck de madeira, redes na varanda e a piscina logo à frente.', src: 'galeria/fachada-piscina' },
  { label: 'Piscina com bar molhado e hidromassagem', title: 'Piscina com bar molhado e hidromassagem', sub: 'Bancos dentro da água, cascata e a hidromassagem aquecida.', src: 'galeria/piscina-bar-molhado' },
  { label: 'Piscina iluminada', title: 'Piscina iluminada', sub: 'À noite, a piscina e a hidromassagem ganham luz própria.', src: 'galeria/piscina-noite' },
  { label: 'Redes no pergolado', title: 'Redes no pergolado', sub: 'Sombra, grama e uma rede para cada um.', src: 'galeria/redes-pergolado' },
  { label: 'Deck e área gourmet', title: 'Deck e área gourmet', sub: 'Da rede para a piscina em poucos passos.', src: 'galeria/deck-area-gourmet' },
  { label: 'Sofás, rede e mesa de centro', title: 'Sofás, rede e mesa de centro', sub: 'Área coberta com sofás de fibra, almofadas e rede.', src: 'galeria/patio-1' },
  { label: 'Rede com vista para a piscina', title: 'Rede com vista para a piscina', sub: 'A rede na varanda e a piscina logo à frente.', src: 'galeria/patio-2' },
  { label: 'Pergolado com redes e espreguiçadeiras', title: 'Pergolado com redes e espreguiçadeiras', sub: 'Deck de madeira, redes no pergolado e espreguiçadeiras ao sol.', src: 'galeria/exterior-1' },
  { label: 'Redes sob o pergolado', title: 'Redes sob o pergolado', sub: 'Gramado, redes e vista para a varanda e a piscina.', src: 'galeria/exterior-2' },
  { label: 'Café da manhã ao ar livre', title: 'Café da manhã ao ar livre', sub: 'Mesa de madeira com bancos ao lado da hidromassagem.', src: 'galeria/exterior-3' },
  { label: 'Pergolado e piscina', title: 'Pergolado e piscina', sub: 'As redes do pergolado com a piscina logo ao lado.', src: 'galeria/exterior-4' },
  { label: 'Piscina e deck à noite', title: 'Piscina e deck à noite', sub: 'Deck de madeira iluminado, gramado e a área gourmet ao fundo.', src: 'galeria/piscina-3' },
  { label: 'Piscina e área gourmet', title: 'Piscina e área gourmet', sub: "Bancos dentro d'água e a cozinha integrada logo ao lado.", src: 'galeria/piscina-4' },
  { label: 'Piscina iluminada e hidromassagem', title: 'Piscina iluminada e hidromassagem', sub: 'À noite, luzes no deck e na piscina, com a hidromassagem elevada.', src: 'galeria/piscina-5' },
  { label: 'Hidromassagem com luz azul', title: 'Hidromassagem com luz azul', sub: 'Hidromassagem iluminada, com TV na parede de pedra.', src: 'galeria/piscina-6' },
  { label: 'Deck com espreguiçadeiras', title: 'Deck com espreguiçadeiras', sub: 'Espreguiçadeiras na beira da piscina e coqueiros ao fundo.', src: 'galeria/deck-espreguicadeiras' },
  { label: 'Cozinha completa', title: 'Cozinha completa', sub: 'Fogão, cooktop de indução, forno, micro-ondas, churrasqueira elétrica, pratos e talheres, taças de vinho e utensílios de cozinha.', src: 'galeria/cozinha-completa' },
  { label: 'Cooktop e panelas', title: 'Cooktop e panelas', sub: 'Cooktop na bancada de pedra, panelas e a TV ao lado.', src: 'galeria/cozinha-cooktop' },
  { label: 'Cozinha vista da piscina', title: 'Cozinha vista da piscina', sub: 'Bancada de madeira com banquetas, TV e a hidromassagem logo à frente.', src: 'galeria/cozinha-vista-piscina' },
  { label: 'Mesa posta', title: 'Mesa posta', sub: 'Mesa de madeira para as refeições ao ar livre.', src: 'galeria/mesa-posta' },
  { label: 'Sala de estar', title: 'Sala de estar', sub: 'Área de convivência e escada para os quartos do primeiro andar.', src: 'galeria/sala-estar' },
  { label: 'Quarto 1 · Cama queen, TV e frigobar', title: 'Cama queen, TV e frigobar', sub: '', src: 'galeria/quarto1-1' },
  { label: 'Quarto 1 · Janela para a varanda', title: 'Janela para a varanda', sub: '', src: 'galeria/quarto1-2' },
  { label: 'Quarto 1 · Camas de solteiro e ar-condicionado', title: 'Camas de solteiro e ar-condicionado', sub: '', src: 'galeria/quarto1-3' },
  { label: 'Quarto 1 · Suíte com banheiro', title: 'Suíte com banheiro', sub: '', src: 'galeria/quarto1-4' },
  { label: 'Quarto 1 · Armários, TV e frigobar', title: 'Armários, TV e frigobar', sub: '', src: 'galeria/quarto1-5' },
  { label: 'Quarto 1 · Banheiro da suíte', title: 'Banheiro da suíte', sub: '', src: 'galeria/quarto1-6' },
  { label: 'Quarto 2 · Cama queen e TV', title: 'Cama queen e TV', sub: '', src: 'galeria/quarto2-1' },
  { label: 'Quarto 2 · Camas e ar-condicionado', title: 'Camas e ar-condicionado', sub: '', src: 'galeria/quarto2-2' },
  { label: 'Quarto 2 · Cortinas blackout e iluminação indireta', title: 'Cortinas blackout e iluminação indireta', sub: '', src: 'galeria/quarto2-3' },
  { label: 'Quarto 2 · Banheiro da suíte', title: 'Banheiro da suíte', sub: '', src: 'galeria/quarto2-4' },
  { label: 'Quarto 3 · Cama de casal e iluminação indireta', title: 'Cama de casal e iluminação indireta', sub: '', src: 'galeria/quarto3-1' },
  { label: 'Quarto 3 · Camas e ar-condicionado', title: 'Camas e ar-condicionado', sub: '', src: 'galeria/quarto3-2' },
  { label: 'Quarto 3 · Cama de casal e cama de solteiro', title: 'Cama de casal e cama de solteiro', sub: '', src: 'galeria/quarto3-3' },
  { label: 'Quarto 3 · Camas de solteiro e TV', title: 'Camas de solteiro e TV', sub: '', src: 'galeria/quarto3-4' },
  { label: 'Quarto 3 · Banheiro da suíte', title: 'Banheiro da suíte', sub: '', src: 'galeria/quarto3-5' },
  { label: 'Quarto 4 · Cama de casal, ar-condicionado e TV', title: 'Cama de casal, ar-condicionado e TV', sub: '', src: 'galeria/quarto4-1' },
  { label: 'Quarto 5 · Camas de solteiro, TV e acesso à área de jantar', title: 'Camas de solteiro, TV e acesso à área de jantar', sub: '', src: 'galeria/quarto5-1' },
  { label: 'Quarto 5 · Camas de solteiro e iluminação indireta', title: 'Camas de solteiro e iluminação indireta', sub: '', src: 'galeria/quarto5-2' },
  { label: 'Quarto 5 · Cama de casal e ar-condicionado', title: 'Cama de casal e ar-condicionado', sub: '', src: 'galeria/quarto5-3' },
  { label: 'Quarto 5 · Camas de solteiro e ar-condicionado', title: 'Camas de solteiro e ar-condicionado', sub: '', src: 'galeria/quarto5-4' },
  { label: 'Banheiro', title: 'Banheiro', sub: 'Box de vidro e bancada em pedra escura.', src: 'galeria/banheiro' },
  { label: 'Banheiro da suíte', title: 'Banheiro da suíte', sub: 'Box de vidro, bancada escura e espelho amplo.', src: 'galeria/banheiro-suite' },
  { label: 'Lavabo da área gourmet', title: 'Lavabo da área gourmet', sub: 'Bancada em pedra e espelho orgânico de madeira.', src: 'galeria/lavabo-area-gourmet' },
];

export interface Room {
  name: string;
  files: string[];
  info: string[];
}
export interface GalleryCategory {
  name: string;
  files?: string[];
  rooms?: Room[];
}

/** Categorias do carrossel da galeria. */
export const galleryCategories: GalleryCategory[] = [
  // Ordem do carrossel: as áreas externas abrem a galeria.
  { name: 'Exterior', files: ['fachada-piscina', 'exterior-1', 'exterior-3', 'exterior-4'] },
  { name: 'Piscina', files: ['piscina-bar-molhado', 'piscina-noite', 'deck-area-gourmet', 'piscina-3', 'piscina-4', 'piscina-5', 'piscina-6'] },
  { name: 'Pátio', files: ['patio-1', 'patio-2'] },
  { name: 'Cozinha completa', files: ['cozinha-completa', 'cozinha-cooktop', 'cozinha-vista-piscina'] },
  {
    name: 'Quartos',
    rooms: [
      { name: 'Quarto 1', files: ['quarto1-1', 'quarto1-2', 'quarto1-3', 'quarto1-4', 'quarto1-5', 'quarto1-6'], info: ['Cama queen', '2 camas de solteiro', 'Ar-condicionado', 'Cortinas blackout', 'Local para guardar as roupas', 'Roupas de cama', 'Suíte com banheiro', 'Frigobar', 'TV'] },
      { name: 'Quarto 2', files: ['quarto2-1', 'quarto2-2', 'quarto2-3', 'quarto2-4'], info: ['Cama queen', '2 camas de solteiro', 'Ar-condicionado', 'Cortinas blackout', 'Local para guardar as roupas', 'TV', 'Roupas de cama', 'Suíte com banheiro'] },
      { name: 'Quarto 3', files: ['quarto3-1', 'quarto3-2', 'quarto3-3', 'quarto3-4', 'quarto3-5'], info: ['Cama de casal', '3 camas de solteiro', 'Ar-condicionado', 'Roupas de cama', 'TV', 'Suíte com banheiro'] },
      { name: 'Quarto 4', files: ['quarto4-1'], info: ['Cama de casal', 'Ar-condicionado', 'Roupas de cama', 'TV'] },
      { name: 'Quarto 5', files: ['quarto5-1', 'quarto5-2', 'quarto5-3', 'quarto5-4'], info: ['Cama de casal', '2 camas de solteiro', 'Ligação com o banheiro externo', 'TV', 'Ar-condicionado'] },
    ],
  },
  { name: 'Lavabo', files: ['lavabo-area-gourmet'] },
  { name: 'Sala de estar', files: ['sala-estar'] },
];

export interface CondoPhoto {
  src: string;
  label: string;
  alt: string;
}
/** Áreas de lazer do condomínio (a ordem define a numeração 01–10). */
export const condoPhotos: CondoPhoto[] = [
  { src: 'condominio/quadra-tenis', label: 'Quadra de tênis', alt: 'Quadra de tênis azul cercada por coqueiros' },
  { src: 'condominio-pista', label: 'Pista de corrida e caminhada', alt: 'Pista verde de corrida e caminhada entre o gramado' },
  { src: 'condominio/basquete', label: 'Basquete', alt: 'Tabela de basquete entre árvores' },
  { src: 'condominio/volei-praia', label: 'Vôlei de praia', alt: 'Quadra de vôlei de praia com areia e rede de proteção' },
  { src: 'condominio/sala-jogos', label: 'Sala de jogos', alt: 'Sala de jogos com sinuca e pebolim' },
  { src: 'condominio/futmesa', label: 'Futmesa', alt: 'Mesa de futmesa na área coberta' },
  { src: 'condominio/beach-tennis', label: 'Beach tennis', alt: 'Pessoas jogando beach tennis na quadra de areia' },
  { src: 'condominio/academia-ar-livre', label: 'Academia ao ar livre', alt: 'Aparelhos amarelos da academia ao ar livre' },
  { src: 'condominio/academia', label: 'Academia (somente para proprietários)', alt: 'Academia com esteiras e televisão' },
  { src: 'condominio-club-kids', label: 'Play Kids', alt: 'Play Kids com escorregadores e piscina de bolinhas' },
];

export type SpotCat = 'bares' | 'clubes' | 'restaurantes';
export interface Spot {
  name: string;
  img: string;
  pos: string;
  cats: SpotCat[];
  desc: string;
  addr: string;
  tel: string;
  ig: string;
  delivery?: boolean;
}
export const spots: Spot[] = [
  { name: 'Praêro Beach Club', img: 'sabores/praero', pos: '50% 35%', cats: ['clubes'], desc: '', addr: 'Av. Leonita Cavalcante, s/n – Centro, Barra de São Miguel', tel: '(82) 99802-1572', ig: '@praerobeachclub' },
  { name: 'Stella Marina & Restaurante', img: 'sabores/stella-marina', pos: '50% 62%', cats: ['bares', 'restaurantes'], desc: '', addr: 'Rua Manoel Rodrigues Gouveia, 239 – Saquarema, Barra de São Miguel', tel: '(82) 98188-3770', ig: '@stellamarina.bsm' },
  { name: 'Engenho da Barra', img: 'sabores/engenho-da-barra', pos: '50% 60%', cats: ['bares'], desc: '', addr: 'R. Luís de França, 30 – Centro, Barra de São Miguel', tel: '(82) 98894-9187', ig: '@engenhodabarra.al' },
  { name: 'Village Barra Hotel', img: 'sabores/village-barra-hotel', pos: '50% 55%', cats: ['restaurantes'], desc: 'O restaurante do hotel é aberto ao público.', addr: 'R. Sen. Arnon de Mello, 65 – Praia do Niquim, Barra de São Miguel', tel: '(82) 3272-1000', ig: '@villagebarranorte' },
  { name: 'La Rue', img: 'sabores/la-rue', pos: '50% 45%', cats: ['bares', 'restaurantes'], desc: 'Rua fechada com várias opções de restaurantes, bares e lanchonetes.', addr: 'Praia do Francês', tel: '', ig: '' },
  { name: 'Valenttinos Burguer', img: 'sabores/valenttinos', pos: '50% 55%', cats: ['restaurantes'], desc: '', addr: 'Av. Leonita Cavalcante – Niquim, Barra de São Miguel – AL, 57180-000', tel: '(82) 99329-9832', ig: '@valenttinosburguer', delivery: true },
  { name: 'Macuipe Restaurante', img: 'sabores/macuipe', pos: '50% 40%', cats: ['restaurantes'], desc: '', addr: 'R. Gen. Mario C. Lima, 2-188 – Porto de Vacas, Barra de São Miguel – AL, 57180-000', tel: '(82) 99355-2779', ig: '@macuipe_comedoria', delivery: true },
  { name: 'Villa Niquin', img: 'sabores/villa-niquin', pos: '40% 50%', cats: ['bares', 'restaurantes'], desc: 'Gastronomia, moda, música e lazer no mesmo lugar.', addr: 'R. Cel. Mário C. Lima, 2 – Porto de Vacas, Barra de São Miguel', tel: '(82) 99624-1643', ig: '@villaniquin' },
];

export const places = [
  { name: 'Praia da Barra de São Miguel', dist: '500m', text: 'Mar calmo protegido por arrecifes, ótimo para crianças.', img: 'regiao-praia-barra' },
  { name: 'Praia do Gunga', dist: '15 min de carro', text: 'Coqueiral, falésias e passeio de buggy até o mirante.', img: 'regiao-praia-gunga' },
  { name: 'Passeio de barco', dist: 'saída na Barra', text: 'Lagoa do Roteiro e piscinas naturais na maré baixa.', img: 'regiao-passeio-barco' },
  { name: 'Maceió', dist: '45 min de carro', text: 'Orla de Pajuçara, restaurantes e o artesanato do Pontal.', img: 'regiao-maceio' },
];

export interface GuideTopic {
  title: string;
  intro: string;
  outro?: string;
  items: { h: string; t: string }[];
}
export const guideTopics: GuideTopic[] = [
  {
    title: 'Regras da casa',
    intro: 'Querido(a) hóspede, fique atento(a) às regras da nossa hospedagem. Elas foram criadas para que todos aproveitem o espaço com tranquilidade e segurança.',
    outro: 'Muito obrigado por cuidar da casa como se fosse sua. Boa estadia!',
    items: [
      { h: 'Som', t: 'Permitido som ambiente. Não é permitido som alto, principalmente entre 22:00 e 8:00.' },
      { h: 'Lixo', t: 'Evite retirar o lixo à noite. O lixo na rua pode atrair animais, como gatos e cassacos. O condomínio recolhe o lixo durante o dia.' },
      { h: 'Vizinhos', t: 'Respeite a paz e a privacidade dos vizinhos, evitando problemas com o condomínio.' },
      { h: 'Visitantes', t: 'Não convide mais pessoas sem permissão prévia.' },
      { h: 'Aparelhos e piscina', t: 'Siga as instruções ao manusear os aparelhos elétricos. A manutenção da piscina é feita pelo caseiro. Não entre na casa de máquinas.' },
      { h: 'Problemas ou danos', t: 'Relate imediatamente qualquer problema ou dano que ocorra durante sua estadia.' },
      { h: 'Ao sair', t: 'Desligue todos os equipamentos elétricos ao sair, principalmente a bomba da piscina no disjuntor e os ares-condicionados.' },
      { h: 'Animais', t: 'Não traga pet de grande porte e/ou agressivo.' },
      { h: 'Cuidados', t: 'Não fume nos quartos, nem passe roupa em cima dos lençóis: use a tábua de passar. Evite acidentes!' },
    ],
  },
  {
    title: 'Instruções',
    intro: '',
    items: [
      { h: 'Check-in: a partir das 15h', t: 'Respeite o horário do check-in. Caso deseje chegar mais cedo, entre em contato conosco e faremos o possível para atendê-lo.' },
      { h: 'Acesso à casa', t: 'As chaves ficam em um cofre ao lado da porta da frente. O código para abrir o cofre será enviado por mensagem pelo Airbnb ou WhatsApp.' },
      { h: 'Estacionamento', t: 'Você pode estacionar na rua, em frente à casa, sempre do lado esquerdo (lado contrário à casa). Recomendamos não estacionar embaixo dos coqueiros quando estiverem carregados.\nSe preferir estacionar dentro da casa, no gramado, há espaço para 1 ou 2 carros.' },
      { h: 'Check-out: até as 12h', t: 'Caso queira sair depois desse horário, entre em contato com a gente para ver a possibilidade.' },
    ],
  },
  {
    title: 'Estabelecimentos locais',
    intro: 'O que você encontra na Barra de São Miguel, perto da casa.',
    items: [
      { h: 'Banco / caixa eletrônico', t: 'Na cidade tem lotérica e caixa eletrônico no supermercado.' },
      { h: 'Farmácia', t: 'RM Farma, ao lado do Unicompra.\nDelivery das 8h às 20h; aos domingos, até as 19h.\nTel.: (82) 98896-6329' },
      { h: 'Igreja', t: 'Paróquia de Nossa Senhora de Guadalupe, perto da casa.\nMissa aos domingos, às 19h30.' },
      { h: 'Posto de gasolina', t: 'Na entrada da cidade.' },
      { h: 'Correios', t: 'Próximo à policlínica.\nTel.: (82) 3272-1848' },
    ],
  },
  {
    title: 'Compras',
    intro: 'Mercados, delivery e onde comprar o que faltar durante a estadia.',
    items: [
      { h: 'Mercado e Açougue Boca da Barra', t: 'Aberto todos os dias, das 8h às 20h.\nDelivery: (82) 98878-9985' },
      { h: 'Grande supermercado: Unicompra', t: 'Aberto todos os dias, das 8h às 22h.' },
      { h: 'Barra Bebidas', t: 'Aberto todos os dias, das 8h às 18h; aos domingos, fecha às 16h.\nDelivery: (82) 98127-2002' },
      { h: 'Peixaria', t: '(82) 99111-0317\n(82) 99912-9189' },
      { h: 'Pizzaria', t: '(82) 99178-3199\n(82) 98867-1592' },
      { h: 'Pastel e salgados', t: '(82) 99107-6415\n(82) 98872-6744' },
      { h: 'Padaria', t: '(82) 98754-7315' },
      { h: 'Valenttinos Burguer', t: 'Delivery: (82) 99329-9832' },
      { h: 'Macuipe Restaurante', t: 'Delivery: (82) 99355-2779' },
    ],
  },
  {
    title: 'Contatos de emergência',
    intro: 'Telefones e endereços úteis em caso de emergência.',
    items: [
      { h: 'Emergência 24h', t: 'SAMU: 192\nPolícia: 190\nBombeiros: 193' },
      { h: 'Delegacia de polícia', t: 'R. José Vieira de Andrade, 226 – Praia das Conchas, Barra de São Miguel\nTel.: (82) 3272-1438' },
      { h: 'Policlínica', t: 'R. Luís de França, 02 – Centro, Barra de São Miguel\nTel.: (82) 98713-9618' },
      { h: 'Farmácia', t: 'RM Farma, ao lado do Unicompra.\nTel.: (82) 98896-6329' },
      { h: 'Táxi local', t: '(82) 99960-7133\n(82) 99130-9129\n(82) 99900-6976\n(82) 99981-5142' },
    ],
  },
  {
    title: 'Antes de ir',
    intro: 'O check-out é até as 12h. Antes de sair, confira:',
    items: [
      { h: 'Reúna suas coisas', t: 'Certifique-se de que não esqueceu nada.' },
      { h: 'Verifique os aparelhos', t: 'Desligue as luzes e os aparelhos elétricos.' },
      { h: 'Esvazie o lixo', t: 'Descarte todo o lixo antes de sair.' },
      { h: 'Feche portas e janelas', t: 'Proteja a casa antes de sair.' },
      { h: 'Deixe as chaves', t: 'Coloque as chaves de volta no cofre.' },
      { h: 'Roupas usadas', t: 'Deixe as toalhas molhadas penduradas no varal.' },
      { h: 'Limpeza final', t: 'Certifique-se de que não deixou comida exposta na cozinha.' },
    ],
  },
  {
    title: 'Contato',
    intro: 'Caros viajantes, estarei sempre disponível para ajudar no que for preciso e tornar a sua viagem o mais agradável e tranquila possível. Se encontrarem algum problema ou tiverem alguma dúvida, não hesitem em entrar em contato comigo por telefone ou WhatsApp.',
    items: [
      { h: 'Telefone e WhatsApp', t: '(82) 98825-9470' },
      { h: 'Instagram', t: '@casabelga_barradesaomiguel' },
    ],
  },
];

export const faq: [string, string][] = [
  ['Como funciona a reserva?', 'Escolha as datas na agenda e envie pelo WhatsApp. Responderemos com o valor e as condições de pagamento.'],
  ['A casa aceita pets?', 'Sim, de pequeno porte.'],
  ['Tem ar-condicionado?', 'Sim, todos os quartos têm ar-condicionado. As áreas sociais são bem ventiladas.'],
  ['Posso fazer festas ou eventos?', 'Sim. Festas e eventos de pequeno porte, aniversários, encontros de família e confraternizações são bem-vindos. Só pedimos atenção ao som: entre 22:00 e 08:00 só é permitido som ambiente, evite o som alto.'],
  ['A cozinha é equipada?', 'Sim: geladeira, freezer, fogão de indução, forno, micro-ondas, airfryer, liquidificador, sanduicheira e utensílios de cozinha para até 20 pessoas.'],
  ['Qual a distância até a praia?', 'São cerca de 15 minutos a pé até a praia da Barra de São Miguel.'],
  ['Qual o horário de check-in e check-out?', 'O check-in é às 12:00 e o check-out às 14:00, mas esses horários podem variar conforme a época do ano e a disponibilidade.'],
  ['O que está incluído no pacote?', 'Taxa de limpeza, piscineiro e energia até 50kw/dia. Para estimular o consumo consciente da energia, só cobramos quando ultrapassa essa média estabelecida.'],
];

/** Avaliações reais do Airbnb (texto original em português). */
export const reviews = [
  {
    name: 'Kelly',
    quote:
      'A casa é maravilhosa, condiz com as fotos, fomos em um grupo de 15 pessoas e todas ficaram bem acomodadas, as crianças amaram os espaços kids do condomínio, e os vários brinquedos pra jogar em família disponíveis na casa. Da pra ir a pé para praia, perto de mercado e farmácias, a praia em frente é bem tranquila e sem assédio de barracas e cadeiras. A casa dispõe de cooler e cadeiras de praia.\nAnfitriã Karina muito atenciosa e prestativa.\nDistante da orla de Pajuçara, ponta verde e Jatiuca, porém da pra ir de boa, uns 30 minutos de carro.',
  },
  {
    name: 'Álvaro',
    quote:
      'Gostaríamos de registrar nosso agradecimento pela excelente recepção na casa de Karyna. Desde a nossa chegada, fomos muito bem acolhidos, sempre com atenção, cordialidade e total disponibilidade para ajudar.\nDurante toda a hospedagem, recebemos um suporte excepcional, com informações úteis, orientações sobre a região, indicações de passeios, restaurantes e demais contatos que facilitaram muito nossa estadia. Todo esse cuidado fez com que nos sentíssemos seguros, confortáveis e verdadeiramente bem-vindos.\nSem dúvida, a hospitalidade, a organização e a dedicação fizeram toda a diferença na nossa experiência. Recomendamos com tranquilidade e esperamos ter a oportunidade de retornar em breve. Muito obrigado por todo o carinho e atenção!',
  },
  {
    name: 'Wallisson',
    quote:
      'Ficamos dez dias na casa, e nos atendeu perfeitamente, ótima localização, fácil acesso, ótima área de lazer, gostamos muito e se tiver uma nova oportunidade voltaremos.',
  },
];
