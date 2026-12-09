# Marquardt Marcenaria e Restaurações

Site institucional da Marquardt, na Barra do Rio Cerro, Jaraguá do Sul, SC. React, TanStack Start e Tailwind, com galeria expansível no desktop, trilha de imagens na abertura e composição estática no celular.

## Desenvolvimento e verificação

Requer Node.js 22.12+ e pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm typecheck
pnpm build
```

O build gera arquivos locais em `.output/`. Este trabalho não inclui publicação ou deploy.

## Conteúdo

- Dados, WhatsApp e horários: `src/lib/marquardt.ts`.
- Página: `src/routes/index.tsx`.
- Metadados, Open Graph e dados estruturados: `src/routes/__root.tsx`.
- 15 fotos tratadas individualmente com a ferramenta nativa de edição de imagens do Codex e comprimidas em WebP: `public/imagens/`.
- Logotipo recriado a partir da referência enviada, com autorização do cliente. Favicons derivados do monograma.
- Imagem de compartilhamento: `public/og-image.jpg`, 1200 × 630 px.

Os controles e textos dos prints foram removidos sem recortar as fotografias. As regiões encobertas foram reconstruídas por aproximação visual; não representam recuperação exata dos pixels ocultos.

Telefone/WhatsApp: (47) 99915-0764. Endereço: R. Elisabeth Steilein Rabock, 39, Barra do Rio Cerro, Jaraguá do Sul, SC, 89260-220. A empresa não tem Instagram, conforme informado pelo cliente; o rodapé aponta para o Google Maps.

Horários confirmados pelo cliente: segunda, 08:00–12:00 e 13:30–18:00; terça a quinta, 08:00–12:00 e 13:00–18:00; sexta, 08:00–18:00; sábado e domingo fechados.

Nota 4,8 e 12 avaliações, com trechos das avaliações, conforme material do Google Maps enviado pelo cliente. Os serviços e os contatos também foram conferidos no [cadastro da Página Amarela](https://paginaamarela.com.br/empresa/marquardt-marcenaria-e-restauracao-de-moveis/jaragua-do-sul/sc/11172928). Os horários desse diretório foram desconsiderados em favor dos horários confirmados pelo cliente.

Os endereços absolutos de compartilhamento e canonical usam a origem da requisição, sem presumir um domínio de produção.
