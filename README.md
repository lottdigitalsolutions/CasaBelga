# CasaBelga — site oficial

Site da CasaBelga (casa de temporada na Barra de São Miguel, AL), feito em **Astro** e hospedado na **Vercel**.
Páginas, cada uma em português, inglês e espanhol:

- **Página inicial (escolha das casas):** `/`, `/en/`, `/es/`.
- **CasaBelga:** `/casabelga/`, `/en/casabelga/`, `/es/casabelga/`.

## Rodar no computador

Requer Node.js 22 ou mais novo.

```bash
npm install
npm run dev        # abre em http://localhost:4321
npm run build      # checa os tipos e gera a versão final em dist/
```

## Publicar na Vercel (primeira vez)

1. Suba esta pasta para um repositório no GitHub (a pasta `prototipo/` pode ficar fora, se preferir).
2. Na Vercel: **Add New → Project**, escolha o repositório. A Vercel detecta o Astro sozinha. Não precisa mudar nada.
3. Em **Settings → Environment Variables**, cadastre:
   | Variável | Para quê |
   |---|---|
   | `AIRBNB_ICAL_URL` | Link de exportação do calendário do Airbnb (veja abaixo). Sem ele, a agenda mostra todas as datas livres. |
   | `SITE_URL` | Só quando o domínio próprio existir, ex.: `https://www.casabelga.com.br`. |
   | `EXTRA_ICAL_URLS` | Opcional: outros calendários (Booking etc.), separados por vírgula. |
4. Em **Analytics**, clique em **Enable** (Vercel Web Analytics; não usa cookies, então não precisa de aviso de LGPD).
5. Depois de alterar variáveis, faça um **Redeploy**.

### Como pegar o link do calendário do Airbnb
Airbnb → **Anúncios** → CasaBelga → **Disponibilidade** → **Conectar calendários / Exportar calendário** → copie o link que termina em `.ics`.
Esse link dá acesso ao seu calendário: guarde-o só na variável da Vercel, nunca no código.

A agenda atualiza sozinha: o site busca o calendário no máximo a cada 15 minutos (fica em cache na Vercel).

## Depois de registrar o domínio

1. Vercel → **Settings → Domains** → adicione o domínio e siga as instruções de DNS.
2. Defina `SITE_URL` com o endereço definitivo e faça um Redeploy.
3. No **Google Search Console**, adicione o domínio e envie o sitemap: `https://SEU-DOMINIO/sitemap-index.xml`.
4. Opcional: cadastre/atualize o **Perfil da Empresa no Google** com o link do site, ajuda muito nas buscas locais.

## Onde editar cada coisa

| O quê | Arquivo |
|---|---|
| Telefone, Instagram, Airbnb, links de mapa | `src/data/site.ts` |
| Link do botão "Conhecer a Villa Bosque" (vazio = "Em breve") | `villaBosqueUrl` em `src/data/site.ts` |
| Textos da página inicial (escolha) | `src/components/Choice.astro` e `src/styles/choice.css` |
| Fotos da galeria, quartos, condomínio, restaurantes, guia do hóspede, FAQ, avaliações | `src/data/content.ts` |
| Traduções (inglês/espanhol) | `src/i18n/dict.json` e `src/i18n/extra.ts` (o texto em português é a chave) |
| Cores, fontes e estilos | `src/styles/global.css` |
| Seções da página | `src/components/*.astro` |
| Fotos | `src/assets/` (o build gera versões otimizadas automaticamente) |

Para trocar uma foto, substitua o arquivo em `src/assets/` mantendo o mesmo nome. Para adicionar, coloque o arquivo e cadastre em `src/data/content.ts`.
Se a marca mudar, `node scripts/gerar-icones.mjs` gera de novo os favicons e a imagem de compartilhamento.

## O que já está pronto para o Google e para velocidade

- HTML gerado no build (sem depender de JavaScript para mostrar o conteúdo) e uma página por idioma, com `hreflang`.
- Título, descrição, `canonical`, Open Graph/Twitter (imagem 1200×630) e `sitemap-index.xml` + `robots.txt`.
- Dados estruturados (`LodgingBusiness` com endereço, coordenadas, check-in/out, comodidades e `FAQPage`).
- Fotos convertidas para WebP em vários tamanhos (`srcset`), com carregamento preguiçoso; a foto principal é pré-carregada.
- Fontes hospedadas no próprio site, com pré-carregamento; CSS embutido na página (sem bloqueio de renderização).
- Vídeo do Instagram só é baixado quando aparece na tela.

## Segurança

- Cabeçalhos em `vercel.json`: CSP restrita (`script-src 'self'`, sem scripts de terceiros), HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- Links externos com `rel="noopener noreferrer"`.
- A API da agenda (`/api/disponibilidade.json`) só aceita links `https`, tem tempo limite (8 s) e tamanho máximo (1 MB), e devolve **apenas as datas**, nunca nomes ou dados de hóspedes.
- Segredos só em variáveis de ambiente (`.env` está no `.gitignore`).
