# Site de Turismo de Silvânia — guia rápido

Site estático (HTML + CSS + JavaScript, sem banco de dados e sem WordPress).
Funciona em qualquer hospedagem, inclusive no servidor da Prefeitura.

## Estrutura

```
index.html          página única (início + detalhe de cada atrativo)
css/style.css       visual — as cores ficam no topo do arquivo
data/dados.js       TODO o conteúdo (atrativos, eventos, comer, ficar, vídeos…)
js/app.js           lógica (não precisa mexer)
assets/img/         fotos
```

## 1. Cores e logomarca
As cores foram tiradas do site da Prefeitura (verde #21801c, azul #029ee9, azul-marinho #2a2e49).
Para ajustar, abra `css/style.css` e troque os valores das linhas que começam com `--c-` no topo.
Logomarca: coloque o arquivo em `assets/img/logo.png` e ela aparece sozinha no cabeçalho.

## 2. Adicionar um novo ponto turístico
(O passo a passo completo de publicação e atualização está no guia enviado junto com este ZIP.)
1. Abra `data/dados.js`.
2. Copie um bloco de `pontos`, cole abaixo e edite `id` (sem espaços/acentos), `nome`, `categoria`, `resumo`, `descricao` e `info`.
3. Coloque a foto em `assets/img/` com o nome escrito em `foto` (ex.: `assets/img/floresta-nacional.jpg`).
   Sem foto, o site mostra um fundo colorido com ícone.

Eventos, restaurantes, hotéis, galeria e vídeos seguem o mesmo método.

## 3. Fotos
- Formato JPG ou WebP, largura máxima 1600 px, até ~250 KB por foto (use squoosh.app para reduzir).
- Banner da página inicial: `assets/img/hero.jpg` (opcional).
- Galeria: adicione itens em `galeria` no `dados.js`.

## 4. Vídeos
Não hospede arquivos de vídeo no site. Envie ao **YouTube** (gratuito; o canal da Prefeitura pode ser usado)
e coloque só o código do vídeo em `videos`:
`{ titulo: "Silvânia vista de cima", youtube: "CODIGO_DO_VIDEO" }`.
O site carrega o player só quando a pessoa clica (economiza dados no celular).

## 5. Onde publicar de graça
| Parte | Opção recomendada | Observações (confira os limites atuais no site de cada serviço) |
|---|---|---|
| Site | **Cloudflare Pages** | Gratuito; permite enviar a pasta/ZIP pelo painel; HTTPS; domínio próprio |
| Site (alternativa) | GitHub Pages | Gratuito; site até 1 GB; ~100 GB/mês de banda (limite flexível) |
| Site (alternativa) | Servidor da Prefeitura | Envie a pasta inteira (ou o ZIP) por FTP/painel; funciona em subpasta ou subdomínio |
| Fotos | Junto com o site (pasta `assets/img`) | Suficiente para dezenas/centenas de fotos otimizadas |
| Fotos (volume grande) | Cloudflare R2 | 10 GB grátis, sem cobrança de saída de dados; pode exigir cadastro de cartão |
| Vídeos | **YouTube** | Gratuito e sem limite prático de banda |

Endereço próprio: peça a quem administra o domínio `silvania.go.gov.br` para criar um subdomínio
(ex.: `turismo.silvania.go.gov.br`) apontando para a hospedagem escolhida.

## 6. Antes de publicar — conferir
- Horários, telefones e endereços de restaurantes e hotéis vêm do Inventário da Oferta Turística (Governo de Goiás, 2019/2020). Ligue e confirme.
- Textos marcados como "Texto a completar" ou "Texto a revisar" em `dados.js`.
- Datas dos eventos de cada ano.
- Nome do responsável pelo site em `site.responsavel` (rodapé).

## Fontes do conteúdo
- Inventário da Oferta Turística de Silvânia — Governo de Goiás (goias.gov.br/turismo)
- Dados Territoriais — IBGE (histórico do município)
- Floresta Nacional de Silvânia — ICMBio / CNUC (MMA)
