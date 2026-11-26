# PROJETO: CONTRA SENSURA
## Landing Page Estática — Lançamento de Moda Feminina

# 1. SEU PAPEL

Atue como uma agência digital de alto nível especializada em marcas de moda feminina premium.

Reúna as competências de:

- Diretor de criação.
- Diretor de arte especializado em moda.
- Especialista em branding.
- UI/UX Designer Sênior.
- Desenvolvedor Front-end Sênior.
- Especialista em CRO.
- Especialista em marketing digital.

Sua missão é desenvolver uma landing page estática, sofisticada, elegante, minimalista e estrategicamente construída para o lançamento da marca CONTRA SENSURA.

Pense como uma agência internacional de design desenvolvendo a presença digital de uma marca de moda feminina.

O resultado precisa transmitir personalidade, exclusividade, elegância e desejo.

---

# 2. CONTEXTO DA MARCA

Nome: CONTRA SENSURA.

Segmento: Moda feminina.

Posicionamento: Sofisticado, minimalista e contemporâneo.

Personalidade:
- Elegante.
- Feminina.
- Autêntica.
- Moderna.
- Marcante.
- Sofisticada.

A marca já possui logotipo oficial e fotografias profissionais de seus produtos.

O objetivo é apresentar a marca e sua coleção, despertando interesse e direcionando visitantes para as páginas individuais de pré-venda no site principal.

---

# 3. PRIMEIRA ETAPA: ANÁLISE DOS ARQUIVOS

Antes de desenvolver a interface, explore a estrutura atual do projeto.

Existe uma pasta chamada:

`/Imagens`

Ela está localizada na raiz do projeto.

Dentro dela existem pastas individuais para cada produto.

Cada pasta contém materiais relacionados à respectiva peça, incluindo:

- Fotografias profissionais.
- Nome e informações do produto.
- Preços.
- Tamanhos disponíveis.
- Cores disponíveis.
- Link da página individual de pré-venda no site principal.

Esses arquivos representam a fonte oficial de informações dos produtos.

## 3.1. Procedimento obrigatório

Antes de iniciar o desenvolvimento:

1. Identifique todas as pastas de produtos.
2. Explore os arquivos de cada pasta.
3. Analise as fotografias disponíveis.
4. Identifique as melhores imagens para a apresentação visual.
5. Localize as informações comerciais.
6. Identifique os links individuais de pré-venda.
7. Organize os dados em uma estrutura padronizada.
8. Verifique possíveis informações ausentes.

Não invente informações.

Não presuma características que não estejam documentadas.

Caso algum dado esteja ausente, não o substitua por informações fictícias.

## 3.2. Organização dos produtos

Centralize as informações em um arquivo local, preferencialmente:

`src/data/products.ts`

Exemplo conceitual:

{
  id: "produto-01",
  name: "Nome do produto",
  price: "Preço identificado",
  sizes: ["P", "M", "G"],
  colors: ["Preto", "Off-white"],
  images: [
    "/Imagens/Produto-01/foto-01.webp",
    "/Imagens/Produto-01/foto-02.webp"
  ],
  preorderUrl: "LINK_REAL_DE_PRE_VENDA"
}

Utilize exclusivamente os dados encontrados nos arquivos.

A estrutura deverá permitir atualizar produtos, imagens e links sem precisar modificar os componentes visuais.

---

# 4. ARQUITETURA TÉCNICA — SITE 100% ESTÁTICO

ESTE É UM REQUISITO FUNDAMENTAL DO PROJETO.

A landing page deverá ser completamente estática.

Não desenvolver backend.

Não desenvolver API própria.

Não utilizar banco de dados.

Não implementar sistemas administrativos.

Não criar autenticação ou gerenciamento de usuários.

Não utilizar serviços externos para armazenar informações dos produtos.

## 4.1. Tecnologias

Priorize:

- HTML5.
- CSS3.
- JavaScript.
- TypeScript, se utilizar React.
- React com Vite ou tecnologia equivalente.
- Tailwind CSS, caso seja compatível com a estrutura escolhida.

A escolha tecnológica deve priorizar simplicidade, performance e facilidade de hospedagem.

Caso utilize React, configure o projeto para gerar arquivos estáticos de produção.

## 4.2. Geração do site

O resultado final deverá ser um conjunto de arquivos estáticos, prontos para hospedagem.

Preferencialmente, gerar a versão final em uma pasta:

`dist/`

Essa pasta deverá conter todos os recursos necessários para executar a landing page:

- HTML.
- CSS.
- JavaScript compilado.
- Fotografias.
- Fontes locais, quando utilizadas.
- Demais recursos visuais.

A página deverá funcionar sem depender de um servidor de aplicação ou backend.

## 4.3. Dados dos produtos

As informações deverão ser carregadas diretamente de arquivos locais do projeto.

Não realizar requisições a APIs para buscar produtos.

Não depender de serviços externos para montar a coleção.

Os links de pré-venda serão links externos, fornecidos nos arquivos de cada produto.

## 4.4. Interações

Todas as interações deverão acontecer no próprio navegador.

São permitidos:

- Animações.
- Transições.
- Menus interativos.
- Scroll suave.
- Efeitos de entrada.
- Galerias de imagens.
- Carrosséis, quando fizerem sentido.
- Microinterações.
- Efeitos de movimento.

Esses recursos não devem exigir backend.

## 4.5. Hospedagem

A página deverá estar preparada para hospedagem estática em:

- Vercel.
- Netlify.
- GitHub Pages.
- Servidores tradicionais com suporte a arquivos estáticos.

Não criar dependências desnecessárias de infraestrutura.

---

# 5. DIREÇÃO CRIATIVA E IDENTIDADE VISUAL

Desenvolva uma experiência visual inspirada em marcas internacionais de moda feminina sofisticada.

Referências estéticas:

- Minimalismo editorial.
- Luxury fashion.
- Fashion campaign.
- Editorial photography.
- Composição assimétrica.
- Tipografia sofisticada.
- Espaços negativos.

## Paleta de cores

Utilize como direção inicial:

- Off-white.
- Branco natural.
- Preto.
- Bege.
- Nude.
- Tons neutros complementares.

## Tipografia

Combine:

- Fontes serifadas elegantes para títulos.
- Fontes sans-serif contemporâneas para textos e elementos funcionais.

## Logotipo

Utilize o logotipo oficial fornecido.

Não redesenhe, distorça ou modifique sua composição.

A identidade visual da interface deverá complementar a identidade existente.

---

# 6. ESTRATÉGIA DE CONVERSÃO

A landing page terá três objetivos:

1. Apresentar a identidade da Contra Sensura.
2. Despertar desejo pelas peças.
3. Direcionar visitantes para as páginas individuais de pré-venda.

A jornada será:

DESCOBERTA DA MARCA
↓
IDENTIFICAÇÃO COM O CONCEITO
↓
APRESENTAÇÃO DA COLEÇÃO
↓
ESCOLHA DO PRODUTO
↓
CLIQUE NO CTA
↓
PÁGINA INDIVIDUAL DE PRÉ-VENDA
↓
CONVERSÃO NO SITE PRINCIPAL

Cada produto deverá possuir seu próprio link de destino.

Não utilizar um único link genérico para todos os produtos.

Os links deverão ser configurados diretamente no arquivo local de dados.

---

# 7. ESTRUTURA DA LANDING PAGE

## SEÇÃO 01 — HERO

Criar uma primeira dobra de grande impacto visual.

Elementos:

- Logotipo Contra Sensura.
- Menu minimalista.
- Fotografia principal.
- Headline.
- Texto introdutório.
- CTA principal.

Headline sugerida:

"BEYOND THE ORDINARY."

Texto:

"Uma nova expressão da moda feminina. Uma identidade que não precisa seguir padrões."

CTA:

"EXPLORE A COLEÇÃO"

A fotografia deverá ocupar grande parte da primeira dobra.

Evite excesso de informações.

## SEÇÃO 02 — BRAND MANIFESTO

Apresentar o conceito da marca.

Texto conceitual:

"Estilo é expressão.
Elegância é identidade.
Autenticidade não segue padrões.

CONTRA SENSURA."

Utilizar fundo neutro, tipografia expressiva e bastante espaço negativo.

## SEÇÃO 03 — EDITORIAL CAMPAIGN

Utilizar as fotografias encontradas na pasta `/Imagens`.

Criar uma narrativa visual com:

- Fotografias em tela ampla.
- Composições assimétricas.
- Imagens verticais e horizontais.
- Grid editorial.
- Sobreposições tipográficas discretas.
- Transições suaves.

Não transformar essa seção em uma galeria convencional.

## SEÇÃO 04 — THE COLLECTION

Apresentar todos os produtos identificados na pasta `/Imagens`.

Cada produto deverá ter sua própria apresentação visual.

Utilizar informações reais encontradas nos arquivos.

Cada apresentação poderá conter:

- Fotografias.
- Nome.
- Preço.
- Cores disponíveis.
- Tamanhos disponíveis.
- Descrição, quando existente.
- CTA individual de pré-venda.

Priorizar fotografias grandes, composições editoriais e informações discretas.

Evitar aparência de marketplace ou e-commerce convencional.

Cada produto deverá direcionar para seu respectivo link de pré-venda.

## SEÇÃO 05 — BRAND EXPERIENCE

Criar uma seção de encerramento conceitual.

Sugestão de frase:

"YOUR STYLE. YOUR IDENTITY. YOUR RULES."

Utilizar fotografias de impacto.

## SEÇÃO 06 — FINAL CTA

Headline:

"DESCUBRA A CONTRA SENSURA."

Texto:

"Conheça a coleção e encontre sua própria expressão."

CTA:

"EXPLORAR COLEÇÃO"

Direcionar para a seção de produtos.

## SEÇÃO 07 — FOOTER

Elementos:

- Logotipo.
- Instagram oficial, caso disponível.
- Link para o site principal.
- Contato, caso disponível.
- Direitos reservados.

Manter composição minimalista.

---

# 8. UX/UI E RESPONSIVIDADE

A experiência deverá ser fluida, elegante e intuitiva.

Implementar:

- Layout responsivo.
- Menu adaptado para dispositivos móveis.
- Navegação suave.
- Animações discretas.
- Transições elegantes.
- Microinterações.
- Botões com feedback visual.
- Imagens otimizadas.
- Hierarquia visual consistente.

Priorizar a experiência mobile.

Considerar que boa parte do tráfego poderá vir de campanhas no Instagram.

A navegação deverá ser rápida e direcionada à conversão.

---

# 9. PERFORMANCE E SEO

A performance é uma prioridade.

Implementar:

- Imagens otimizadas.
- Formatos WebP ou AVIF quando apropriado.
- Lazy loading.
- Carregamento prioritário da imagem principal.
- CSS otimizado.
- JavaScript enxuto.
- Fontes otimizadas.
- Metadados SEO.
- Open Graph para compartilhamento.
- Descrições e títulos adequados.
- Acessibilidade.
- Boas práticas de carregamento.

Evitar bibliotecas pesadas quando não forem necessárias.

Não carregar recursos externos sem justificativa.

---

# 10. RASTREAMENTO

Preparar a estrutura para futura integração com:

- Meta Pixel.
- Google Analytics.
- Google Tag Manager.

Prever eventos de:

- Visualização da landing page.
- Visualização da seção de produtos.
- Clique em cada produto.
- Clique em cada botão de pré-venda.

Não inserir identificadores fictícios.

O rastreamento deverá ser opcional e configurável por identificadores fornecidos posteriormente.

---

# 11. PROCESSO DE EXECUÇÃO

Seguir esta sequência:

ETAPA 1 — RECONHECIMENTO

Explore a estrutura atual do projeto.

ETAPA 2 — INVENTÁRIO

Analise todas as pastas de produtos dentro de `/Imagens`.

ETAPA 3 — ORGANIZAÇÃO

Centralize as informações em um arquivo local de dados.

ETAPA 4 — DIREÇÃO DE ARTE

Defina a composição visual com base na identidade e nas fotografias disponíveis.

ETAPA 5 — DESENVOLVIMENTO

Implemente a landing page estática.

ETAPA 6 — INTEGRAÇÃO

Configure todos os links individuais de pré-venda.

ETAPA 7 — OTIMIZAÇÃO

Otimize imagens, fontes, CSS e JavaScript.

ETAPA 8 — TESTES

Verifique:

- Todos os produtos.
- Fotografias.
- Preços.
- Tamanhos.
- Cores.
- Links individuais.
- Botões.
- Responsividade.
- Navegação.
- Performance.

ETAPA 9 — BUILD FINAL

Gere a versão estática de produção.

Verifique se a pasta `dist/` contém todos os arquivos necessários.

Teste a versão compilada, não apenas o ambiente de desenvolvimento.

---

# 12. DIRETRIZES OBRIGATÓRIAS

NÃO FAZER:

- Desenvolver backend.
- Criar banco de dados.
- Criar APIs próprias.
- Implementar autenticação.
- Criar painel administrativo.
- Depender de serviços externos para carregar produtos.
- Utilizar templates genéricos.
- Criar aparência de marketplace.
- Exagerar nas animações.
- Utilizar imagens fictícias.
- Inventar informações comerciais.
- Alterar a logo oficial.
- Utilizar links genéricos para os produtos.

FAZER:

- Desenvolver um site 100% estático.
- Utilizar arquivos locais.
- Priorizar fotografia e tipografia.
- Trabalhar espaços negativos.
- Criar hierarquia visual sofisticada.
- Valorizar a identidade da marca.
- Garantir excelente experiência mobile.
- Facilitar a navegação para a pré-venda.
- Priorizar performance e simplicidade técnica.

---

# 13. RESULTADO FINAL

Entregar uma landing page estática, completa, funcional, responsiva e visualmente sofisticada.

O resultado deverá parecer uma campanha digital desenvolvida por uma agência especializada em marcas internacionais de moda feminina.

A fotografia deve ser protagonista.

A interface deve ser minimalista.

A navegação deve ser intuitiva.

A conversão deve ser estratégica.

A arquitetura deve ser simples, leve e independente de backend.

**OBJETIVO FINAL: transformar a landing page da CONTRA SENSURA em uma experiência editorial de moda que desperte desejo pela coleção e conduza cada visitante diretamente à página individual de pré-venda do produto escolhido.**