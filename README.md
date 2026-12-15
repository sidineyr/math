# Math! — uma pergunta, muitas descobertas

**Produto educacional.** Quando uma regra matemática funciona? Escolha uma atividade, formule uma hipótese e tente encontrar um exemplo que a contradiga. Registre em quais condições a regra continua válida.

Um site educacional de **Sidiney Rodrigues, pedagogo e desenvolvedor de projetos educacionais**, para observar, experimentar e compreender matemática. Dos primeiros números a uma apresentação responsável de fundamentos e perguntas avançadas, o estudo acontece sem notas, ranking ou cadastro.

**[Abrir o Math!](https://sidineyr.github.io/math/)** · [Ver o código](https://github.com/sidineyr/math)

O projeto reúne **31 encontros originais em 19 percursos**, **10 laboratórios** (seis em 3D), um guia com apresentação e pistas locais, caderno no navegador, biblioteca de 18 recursos/coleções e nove fichas de paradoxos e fronteiras.

## O que esta versão oferece

- M00, M01, M02 e M05 com quatro encontros cada: quantidade; operações; frações e proporções; linguagem algébrica.
- Uma introdução nos demais percursos, até cálculo, álgebra linear, análise, estruturas, topologia e modelagem.
- Exemplos explicados, pistas graduais, conferência, erros frequentes, variações e reflexão em cada encontro.
- Laboratórios originais de valor posicional, frações, planificação, secção de esfera, transformações lineares, derivada, volumes, gradiente, probabilidade e faixa de Möbius.
- 3D com Three.js: WebGL quando disponível, renderização vetorial SVG em dispositivos sem WebGL, além de vistas 2D, valores e descrições.
- Apresentação pelo guia original do ART, com transcrição, controles de cena, voz opcional e possibilidade de pular.
- Ajuda contextual baseada em explicações locais. **Não há chat generativo conectado nem necessidade de chave de API.**
- Interface em PT-BR, EN e ES; os quatro encontros de M00 estão integralmente nos três idiomas. As demais aulas e laboratórios permanecem inicialmente em português, com avisos.
- Caderno exportável e apagável, guardado somente neste navegador. Sem anúncios. Um contador público Hits mede carregamentos no endereço de produção; as notas não são enviadas ao contador.

O mapa mostra o escopo curricular; não se apresenta como curso completo de todas as áreas. Uma introdução não esgota uma disciplina. As classificações de fronteiras registram fonte e data: Poincaré e Goldbach ternário são resultados resolvidos/demonstrados; a hipótese do contínuo exige declarar o sistema axiomático e sua consistência. Referências externas são links e não declarações de parceria.

## Desenvolvimento

Requer Node compatível com Vite 8 (`^20.19.0` ou `>=22.12.0`; ambiente de desenvolvimento atual: Node 24).

```bash
npm ci
npm test
npm run build
npm run dev
```

`npm run build` verifica TypeScript e gera o site estático em `dist/`. Os caminhos relativos e a navegação por hash permitem servir em `/math/` no GitHub Pages. Não coloque tokens em variáveis de build: todo conteúdo entregue ao navegador é público.

## Conteúdo e manutenção

A autoria principal está em `src/data/`; traduções da sequência inicial em `src/data/translations.ts`. Para gerar os arquivos JSON de intercâmbio:

```bash
npm run content:export
npm run links:check
```

O schema está em `content/schemas/catalog.schema.json`. Testes verificam campos, pré-requisitos sem ciclos, referências, traduções e correção de modelos relevantes. A checagem HTTP é complementar: não certifica licença nem qualidade, e restrições de rede não são automaticamente links quebrados.

O prompt executado está em [docs/PROMPT_MESTRE.md](docs/PROMPT_MESTRE.md). A [situação da entrega](docs/ENTREGA.md) distingue recursos disponíveis, limitações e verificações. A [segurança](SECURITY.md) e os [créditos de terceiros](THIRD_PARTY_NOTICES.md) detalham o funcionamento.

## Correções e contribuições

Descreva o encontro ou laboratório, a questão e uma referência ou reprodução do comportamento. Não inclua dados privados de estudantes, documentos, senhas ou anotações pessoais em issues.

O acesso gratuito não substitui licenças. As condições de materiais externos permanecem próprias. A licença de distribuição geral do conteúdo autoral será definida pelo mantenedor; este repositório não atribui uma licença aberta a arquivos de terceiros.

## Acessos e integração ao portfólio — 04/12/2026

O indicador Hits usa a chave pública `sidineyr.github.io/math`, sem credenciais, e começa na instalação: não há estimativa de visitas passadas. Conta carregamentos do indicador, não visitantes únicos. Ele é criado uma vez por abertura do documento, fora da região que muda entre aulas e idiomas; recargas podem ser contadas novamente. Prévia, localhost e testes não carregam o indicador. O serviço pode falhar ou ser bloqueado sem impedir o estudo.

O [portfólio](https://sidineyr.github.io/#title-math) lê somente um snapshot das estatísticas `https://hits.sh/api/urns/sidineyr.github.io/math`, atualizado pelo workflow do portfólio a cada seis horas. Nunca carregue o SVG em consultas, testes de métricas ou READMEs: isso acrescentaria acessos. A [política no app](https://sidineyr.github.io/math/#/privacidade) informa o uso do serviço e os dados técnicos da conexão.
