# Math! — cobertura e verificação da primeira versão

## Disponível

- 19 percursos e 31 encontros com todos os elementos de mediação previstos.
- Quatro encontros em cada um de M00, M01, M02 e M05; uma introdução nos demais.
- 10 laboratórios; seis com cenas espaciais manipuláveis, renderização WebGL ou SVG e alternativas 2D/textuais.
- Guia reaproveitado do ART com proveniência, apresentação em seis cenas, pistas e busca de explicações locais.
- Interface em três idiomas e sequência M00 traduzida integralmente para inglês/espanhol.
- 18 recursos/coleções creditados, nove fichas de fronteiras e explorador limitado de Collatz.
- Caderno local, exportação/exclusão, páginas de autoria, mediação e privacidade.

## Limites explícitos

- Não há conversa de IA generativa ou professor humano ao vivo conectado.
- Os demais percursos não estão integralmente traduzidos ou desenvolvidos como disciplinas completas.
- O contador de encontros e o mapa descrevem conteúdo disponível, não domínio de aprendizagem.
- Acessibilidade é uma meta de projeto; não há declaração de certificação WCAG por auditoria independente.
- A WebGL está desativada no navegador de verificação. A renderização SVG 3D e as alternativas textuais permitem validar a interação sem alterar essa proteção. O caminho GPU depende do dispositivo.
- Conteúdo externo exige disponibilidade e condições próprias. Não funciona offline por promessa do Math!.
- As fontes de estado devem ser revalidadas nas próximas edições; um artigo antigo sobre resultado parcial não certifica ausência de trabalhos posteriores.

## Verificações

Validação técnica em 4 de dezembro de 2026:

- 17 testes de conteúdo, segurança do analisador de respostas e modelos matemáticos passaram.
- TypeScript e build de produção passaram.
- 21 URLs distintas de recursos e estados responderam com sucesso HTTP; isso não certifica licença ou disponibilidade futura.
- Os dez laboratórios foram abertos no navegador. Os seis modelos 3D renderizaram em SVG; tabelas, controles e descrições foram conferidos.
- Foram exercitados: resposta válida e entrada malformada, pista, ajuda contextual, apresentação de percurso, troca de idioma, gravação/persistência/exclusão de uma nota de teste, filtros de biblioteca e trajetória de Collatz.
- A vista estreita teve 375 pixels úteis em um iframe de 390 pixels: sem overflow horizontal na abertura e no laboratório; menu móvel e MathML conferidos.
- O link de salto manteve a rota e focou o conteúdo principal. As páginas verificadas não tinham identificadores HTML duplicados.
- O build e a publicação no GitHub Actions passaram; a página pública e o laboratório 3D foram abertos no endereço de produção.

## Expansão

Preencher lacunas entre pré-requisitos com exemplos e revisão; ampliar traduções; revisar com educadores e usuários de tecnologias assistivas. Integrações opcionais devem manter a experiência local e proteger credenciais no servidor adequado, sem tornar o conteúdo principal pago.

## Publicação confirmada

- Endereço: https://sidineyr.github.io/math/
- Publicação conferida em 4 de dezembro de 2026, com HTTPS ativo.
- Commit do aplicativo publicado: `adaec8fcd3c6e2306e0044c46bc5679f52b96b97`.
- Execução: https://github.com/sidineyr/math/actions/runs/47259688462 (build e deploy concluídos com sucesso na segunda tentativa, após ativação inicial do Pages).
- A apresentação do guia e o carregamento do laboratório de planificação foram conferidos no domínio público, incluindo o módulo 3D vetorial e as fórmulas.

Atualizações posteriores apenas neste relatório e no README não alteram os arquivos do aplicativo publicado.
