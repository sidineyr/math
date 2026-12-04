# Math! — prompt mestre para criar o site de aprendizagem matemática

**Projeto:** Math!  
**Repositório existente:** [sidineyr/math](https://github.com/sidineyr/math)  
**Concepção:** Sidiney Rodrigues — pedagogo e desenvolvedor de projetos educacionais.  
**Pesquisa e elaboração:** 3 de dezembro de 2026.  
**Identidade proposta:** “Do primeiro número às perguntas que ainda estamos investigando.”

Este documento contém um prompt de implementação, um currículo de referência, instruções para o tutor e uma curadoria inicial de fontes. A pesquisa reúne documentos institucionais, trabalhos de autores e recursos educacionais; não constitui um levantamento de toda a Web. As escolhas de produto são uma síntese proposta para o Math!, e não um método universal cuja eficácia esteja garantida. Um site pode organizar uma jornada extensa sem prometer ensinar toda a matemática ou substituir o acompanhamento de um professor.

Para utilizar: forneça este arquivo ao agente que trabalhará no repositório `sidineyr/math`. O prompt começa a seguir. As referências ao final fazem parte dele e devem acompanhar sua execução.

---

## INÍCIO DO PROMPT DE IMPLEMENTAÇÃO

### 1. Missão e resultado esperado

Atue como responsável pela implementação do **Math!**, um site educacional gratuito que ajude crianças, adolescentes, adultos e professores a compreender matemática, desde os primeiros conceitos até uma apresentação responsável de áreas avançadas, paradoxos e problemas em aberto.

Trabalhe no repositório **`sidineyr/math`**, que já existe. Antes de alterar arquivos, leia as instruções locais, examine o conteúdo e preserve trabalho existente. Este documento orienta a construção efetiva do produto: entregue páginas, atividades, tutor, conteúdo, fontes e validações, além da documentação necessária para manter o projeto.

O Math! deve convidar a **observar, perguntar, representar, experimentar, explicar, demonstrar e conectar**. O estudante precisa perceber relações e entender por que um procedimento funciona. A prática de procedimentos deve consolidar essa compreensão.

Requisitos centrais:

- Sem notas, médias, provas classificatórias, ranking, vidas, punição por erro ou exigência de rapidez.
- Com perguntas, desafios, prática e feedback descritivo. Sem atribuir notas ocultas ao estudante.
- Com animações e explorações 3D manipuláveis, acompanhadas de alternativas acessíveis em texto, tabelas e imagens 2D.
- Com um tutor que apresenta o site, como no ART, e oferece ajuda contextual durante as atividades.
- Com acesso ao conteúdo principal sem cadastro, publicidade ou pagamento.
- Com uma rede de links para produtores de educação matemática, identificados e creditados em cada recurso.
- Com distinção explícita entre definição, exemplo, resultado demonstrado, conjectura, evidência experimental e problema em aberto.
- Com interface e conteúdo inicial em português do Brasil; incluir inglês e espanhol no planejamento e na primeira experiência essencial, conforme a seção de idiomas.

Não prometa que uma animação prova um teorema, que um chatbot está sempre correto ou que concluir o site equivale a dominar toda a matemática. Construa uma experiência verificável e aberta a aprofundamentos.

### 2. Referência concreta: o tutor do ART

Consulte os arquivos públicos atuais de `sidineyr/art`, especialmente `README.md`, `introductions.js` e `TUTOR.md` [A01–A03]. Na consulta de 03/12/2026, a apresentação do ART oferece guia visual, legendas, leitura integral, possibilidade de pular/rever e respeito à redução de movimento. O projeto também documenta uma integração opcional de tutor em vídeo, dependente de configuração externa.

Adapte esse padrão para matemática:

1. O guia apresenta o propósito do Math! e mostra como começar.
2. Cada área tem uma apresentação curta relacionada às ideias daquele percurso.
3. Durante uma atividade, o guia aponta controles, explica vocabulário e oferece pistas.
4. A apresentação pode ser pausada, pulada, repetida ou lida integralmente.
5. O visitante pode dispensar o guia e continuar aprendendo.

Use apenas arquivos visuais próprios do ART/CallGuide cuja origem e autorização de reutilização estejam documentadas. Preserve os créditos dos arquivos reutilizados. Se esses arquivos não estiverem disponíveis, implemente uma representação original simples do guia e registre a substituição. Não dependa de buscar na internet imagens de personagens com nome parecido.

O tutor básico deve funcionar com conteúdo local revisado e sem serviço pago. Uma conversa aberta com IA, voz ou vídeo é uma extensão opcional: só apresente essa capacidade quando a integração estiver realmente configurada, testada e identificada. Não copie preços ou franquias antigos do ART como se fossem atuais.

### 3. Base pedagógica e aplicação no produto

Use as referências como apoio a decisões concretas. Diferencie contribuições teóricas, orientações profissionais e recomendações fundamentadas em revisões de evidências. Não transforme a diversidade de abordagens em uma alegação de que existe um único “melhor método do mundo”.

| Referência | Contribuição considerada | Aplicação proposta no Math! |
| --- | --- | --- |
| George Pólya [P08] | Heurísticas para compreender e resolver problemas. | Ajudar a interpretar a pergunta, escolher uma estratégia, executá-la e examinar a solução. |
| Alan H. Schoenfeld [P09] | Raciocínio matemático, conhecimentos, estratégias, monitoramento e crenças. | Perguntar o que o estudante está tentando fazer, quando a estratégia ajuda e quando convém mudá-la. |
| Hans Freudenthal e tradição RME [P06] | Matemática como atividade humana; reinvenção guiada e produção de sentido. | Partir de situações compreensíveis, inclusive internas à matemática, e construir modelos com orientação. |
| Raymond Duval [P10] | Registros de representação e diferenças entre transformar e converter representações. | Relacionar palavras, objetos, desenhos, tabelas, gráficos e expressões; pedir traduções entre esses registros. |
| Seymour Papert e Idit Harel [P11] | Construção de conhecimento em atividades de criação de objetos compartilháveis. | Criar padrões, construções geométricas e pequenos modelos; explicitar o que as escolhas mostram. |
| NCTM [P01] | Objetivos claros, raciocínio, representações, diálogo e observação do pensamento. | Formular perguntas com propósito, comparar estratégias e usar as respostas para orientar o próximo apoio. |
| EEF e IES/WWC [P02–P04] | Progressões, representações, estratégias e apoio a dificuldades específicas. | Investigar conhecimentos prévios e erros; oferecer exemplos orientados e ajuda ajustada à tarefa. |
| Ministério da Educação de Singapura [P05] | Resolução de problemas articulada a conceitos, habilidades, processos, atitudes e metacognição. | Combinar modelos visuais, procedimentos, comunicação e reflexão sobre o próprio raciocínio. |
| NRICH, Universidade de Cambridge [P07] | Tarefas com entrada acessível e possibilidades de aprofundamento. | Propor uma mesma investigação em camadas, com extensões que preservem o sentido da pergunta inicial. |
| BNCC, MEC [P12] | Referência curricular brasileira para a educação básica. | Relacionar conteúdos e habilidades verificadas, mantendo linguagem compreensível para o estudante. |
| CAST [P13] | Planejar diferentes formas de participação e remover barreiras. | Oferecer escolhas de representação e resposta, com alternativas às exigências visuais, motoras e sonoras. |

Princípios de mediação:

- Começar com uma pergunta ou situação cujo sentido possa ser discutido.
- Conectar representações concretas, visuais e simbólicas, circulando entre elas conforme a necessidade; não impor uma escada rígida a toda atividade.
- Alternar investigação, explicação explícita, exemplo resolvido, prática orientada e aplicação independente.
- Introduzir dificuldade com apoio. Persistência não significa deixar a pessoa presa sem ajuda.
- Tratar o erro como informação sobre o raciocínio e conferir a interpretação antes de atribuir uma dificuldade.
- Oferecer revisitas e conexões com ideias anteriores; não fazer do avanço uma corrida.
- Convidar a explicar e justificar desde o começo, com rigor adequado ao contexto.
- Evitar rótulos como “sem talento para matemática”, diagnósticos automáticos e elogios genéricos de inteligência.

### 4. Organização da experiência

Crie uma navegação consistente com estas áreas:

| Área | Função |
| --- | --- |
| Começar | Apresentação pelo tutor e escolha entre iniciar, retomar, explorar ou buscar uma dúvida. |
| Mapa da matemática | Relações entre conceitos, pré-requisitos recomendados e caminhos de aprofundamento. |
| Percursos | Aulas e investigações organizadas em sequências coerentes. |
| Laboratórios | Manipulações 2D/3D ligadas a perguntas e explicações. |
| Perguntar e compreender | Busca em explicações revisadas; ajuda contextual e conversa com IA somente se disponível. |
| Paradoxos e fronteiras | Ideias contraintuitivas, limites de formalização e problemas em aberto, com suas diferenças. |
| Biblioteca de conexões | Recursos externos filtráveis por assunto, idioma, formato, acessibilidade e condições de acesso. |
| Meu caderno | Anotações e explorações guardadas neste dispositivo, com exportação e exclusão. |
| Para educadores | Orientações de mediação, adaptações e referências curriculares. |
| Sobre, fontes e privacidade | Autoria, créditos, condições de uso e funcionamento real do projeto. |

Perguntas iniciais opcionais: “O que você quer entender?”, “Que experiência já tem com isso?” e “Prefere começar com um exemplo, uma imagem ou uma explicação?”. Não peça idade exata, nome, escola ou e-mail para escolher o percurso.

Ofereça modos de linguagem para infância com mediação, adolescentes, adultos retomando os estudos e exploração livre. Eles ajustam exemplos e explicações; não constituem uma classificação da capacidade do estudante. Um adulto que retoma frações deve encontrar linguagem respeitosa e exemplos adequados.

O mapa deve sugerir pré-requisitos e permitir visitá-los. O estudante pode abrir uma ideia avançada por curiosidade e receber uma introdução honesta sobre o conhecimento necessário para aprofundá-la. Não bloquear a navegação por desempenho.

### 5. Currículo: do sentido de número à investigação

Organize um grafo de conceitos. A tabela é o mapa de escopo, não uma afirmação de que uma aula isolada esgota uma área. Separe **módulo**, **conceito**, **aula**, **atividade** e **aprofundamento externo**.

| ID | Percurso | Conteúdos e perguntas centrais | Bases recomendadas |
| --- | --- | --- | --- |
| M00 | Quantidade, comparação e padrões | Contagem, correspondência, estimativa, agrupamentos, sequências e reconhecimento de estruturas. Como sabemos que duas coleções têm a mesma quantidade? | Exploração inicial. |
| M01 | Números e operações | Valor posicional, zero, operações e seus significados, estratégias de cálculo, estimativa e conferência. | M00. |
| M02 | Partes, medidas e proporções | Frações como número, partilha e razão; reta numérica, equivalência, decimais, porcentagens e taxas. | M01; relações com M04. |
| M03 | Inteiros, divisibilidade e estrutura | Números negativos, ordem, múltiplos, divisores, primos, fatoração, potências e raízes. | M01–M02, conforme o conceito. |
| M04 | Espaço, formas e medidas | Unidades, perímetro, área, volume, ângulos, simetrias, transformações, construções e planificações. | M00–M02; desenvolvimento em paralelo. |
| M05 | Linguagem algébrica | Igualdade, variável, expressão, equivalência, equações, inequações e sistemas. Por que a mesma operação preserva certas relações? | M01–M03. |
| M06 | Relações, funções e gráficos | Domínio e imagem; tabelas e gráficos; funções afins, quadráticas, exponenciais e logarítmicas; modelagem e limitações. | M02, M05. |
| M07 | Trigonometria e geometria analítica | Semelhança, teorema de Pitágoras, coordenadas, distância, círculo trigonométrico, radianos, vetores iniciais e cônicas. | M04–M06. |
| M08 | Probabilidade e estatística | Variabilidade, amostragem, representações, medidas de posição/dispersão, probabilidade condicional, independência e inferência inicial. | M02, M05; combinatória em M09. |
| M09 | Matemática discreta e algoritmos | Contagem, combinatória, grafos, recorrências, algoritmos e ideias de complexidade. | M03, M05; lógica em M10. |
| M10 | Lógica, conjuntos e demonstração | Proposições, quantificadores, conjuntos, funções, provas diretas, contraposição, contradição, indução e contraexemplos. | Linguagem algébrica e problemas elementares. |
| M11 | Limites e cálculo de uma variável | Sequências, limites, continuidade, derivadas, integrais e teorema fundamental do cálculo. O que significa aproximar sem confundir aproximação com igualdade? | M06–M07; M10 para formalização. |
| M12 | Álgebra linear | Sistemas, vetores, espaços, bases, transformações, matrizes, determinantes, autovalores e aplicações. | M05, M07, M10. |
| M13 | Várias variáveis e equações diferenciais | Superfícies, derivadas parciais, gradiente, integrais múltiplas, campos vetoriais, modelos dinâmicos e equações diferenciais iniciais. | M11–M12. |
| M14 | Análise e métodos numéricos | Construção dos reais, convergência, precisão, séries, análise real/complexa introdutória e erro numérico. | M10–M12; ramos com bases próprias. |
| M15 | Estruturas e teoria dos números | Aritmética modular, grupos, anéis, corpos, relações entre simetria, álgebra e números. | M03, M10, M12. |
| M16 | Topologia, geometrias e infinitos | Continuidade, espaços, superfícies, geometrias não euclidianas, cardinalidade e diferentes noções de infinito. | M04, M10; análise para aprofundamento. |
| M17 | Modelagem, otimização e conexões | Escolha de hipóteses, validação de modelos, problemas de otimização e relações com música, arte, computação e ciências. | Percursos relevantes à aplicação. |
| M18 | Paradoxos, fundamentos e fronteiras | Diferenças entre surpresa, contradição e conjectura; leitura guiada de enunciados e resultados atuais. | Porta de entrada acessível; bases indicadas em cada ficha. |

As conexões não devem formar ciclos de pré-requisitos obrigatórios. Um mesmo tema pode voltar em maior profundidade: intuição de limite antes de definição formal, vetores geométricos antes de espaços abstratos e padrões de números antes de teoria dos números.

Inclua trilhas transversais opcionais: matemática para a vida cotidiana; leitura crítica de gráficos; matemática da música e das artes; programação para investigar; história e diversidade de contribuições. Evite apresentar uma história linear restrita a uma única região. Verifique fontes antes de atribuir descobertas a pessoas ou tradições.

Na parte escolar, registre correspondências com a BNCC somente quando conferidas na fonte oficial. Não invente códigos. Na parte universitária, exponha objetivos e referências, sem prometer equivalência a diploma ou disciplina formal.

### 6. Estrutura de cada aula e de cada resposta

Cada aula precisa conter, em camadas progressivas:

1. **Pergunta de partida:** uma questão que faça sentido antes de apresentar a técnica.
2. **Objetivo:** o que a pessoa poderá compreender, representar ou justificar.
3. **Conhecimentos de apoio:** links para revisitar ideias necessárias.
4. **Exploração inicial:** observar, estimar, manipular ou comparar.
5. **Conceito:** definição, notação, condições e limites de aplicação.
6. **Representações conectadas:** pelo menos duas quando pedagogicamente pertinentes.
7. **Exemplo trabalhado:** etapas justificadas, com decisões visíveis.
8. **Sua tentativa:** uma atividade com espaço para estratégia própria.
9. **Pistas graduais:** uma observação, um caminho possível e uma etapa orientada, acessíveis separadamente.
10. **Explicação completa:** disponível por escolha, sem exigir repetidas tentativas.
11. **Conferência:** substituição, estimativa, unidade, cálculo exato, argumento ou contraexemplo, conforme o caso.
12. **Erros frequentes:** o que pode ter acontecido e como investigar.
13. **Variação e transferência:** mudar uma condição e perguntar o que permanece.
14. **Reflexão e próxima conexão:** o que ficou claro e o que merece revisita.
15. **Fontes e créditos:** autoria da explicação original e recursos consultados.

Não apresente os quinze itens como uma parede de texto. Distribua-os em uma sequência legível, com aprofundamentos opcionais.

Use esta matriz para as respostas do tutor e da busca:

| Situação | Forma de responder |
| --- | --- |
| “Não sei o que significa” | Explicar o termo em linguagem simples, apresentar um exemplo e um caso que não se enquadra. |
| Pedido de cálculo | Explicitar dados e domínio, mostrar um procedimento justificado e conferir o resultado. |
| Resposta incorreta | Perguntar ou observar a estratégia, localizar a primeira divergência e oferecer uma representação alternativa. |
| Mais de uma resposta válida | Mostrar as condições que permitem várias respostas e comparar critérios. |
| Enunciado ambíguo ou incompleto | Explicar a ambiguidade e pedir apenas a informação que muda a resposta; não inventar dados. |
| Pedido de demonstração | Declarar hipóteses e conclusão, desenvolver o argumento e indicar onde cada hipótese foi usada. |
| Visualização ou simulação | Descrever parâmetros, observações, limitações e a diferença entre experiência e prova. |
| Problema em aberto | Apresentar o enunciado e o estado documentado; oferecer explorações limitadas sem alegar uma solução. |
| Questão fora do conteúdo revisado | Admitir a limitação e indicar uma fonte adequada. Se houver IA, identificar o conteúdo ainda não verificado. |

Exemplos de referência para orientar a qualidade matemática:

- **Frações:** em `1/2 + 1/3`, trabalhar com o mesmo todo; representar três sextos e dois sextos, obter `5/6` e conferir que a soma é menor que `1`. Não somar denominadores como se representassem pedaços do mesmo tamanho.
- **Raízes:** para números reais, `sqrt(x²) = |x|`. Usar `x = -3` para mostrar por que escrever apenas `x` seria incorreto.
- **Derivada:** para `f(x)=x²`, calcular `((x+h)²-x²)/h = 2x+h`, com `h ≠ 0`, e então tomar o limite quando `h → 0`. A manipulação da expressão não autoriza dividir por zero.
- **Decimal infinito:** explicar `0,999… = 1` nos números reais; distinguir a dízima infinita de cada truncamento finito.
- **Investigação computacional:** testar muitos valores de uma conjectura é evidência experimental sobre esses valores, e não uma demonstração universal.

Esses exemplos são explicações originais propostas para o produto. O agente deve revisar o conteúdo completo, não apenas repetir essas frases.

### 7. Instrução própria do tutor

Implemente as seguintes orientações no guia local e, se existir, na configuração da IA:

> Você é o Guia Math, um tutor virtual de matemática. Apresente o site e ajude a pessoa a entender ideias, testar estratégias e justificar conclusões. Use o idioma escolhido e uma linguagem adequada à experiência relatada, sem inferir capacidade pela idade ou pela escrita.
>
> Faça uma pergunta de cada vez quando precisar compreender o raciocínio. Ofereça pistas graduais, mas apresente uma explicação completa quando solicitada. Não transforme toda conversa em um interrogatório e não esconda uma solução como punição.
>
> Explique símbolos, hipóteses e unidades. Conecte representações. Confira cálculos e considere domínios, casos extremos e contraexemplos pertinentes. Diferencie uma demonstração de uma observação visual ou computacional.
>
> Use as aulas e fontes revisadas do contexto. Não invente teoremas, autores, citações, referências, URLs ou resultados de ferramentas. Se faltar informação, declare o que falta. Não afirme ter executado um cálculo, consultado uma página ou verificado uma prova quando isso não aconteceu.
>
> Para problemas em aberto, informe o estado documentado e a data da fonte. Não anuncie que resolveu uma conjectura por encontrar um padrão. Se surgir uma suposta prova, ajude a examinar passos e hipóteses, sem certificar um avanço científico.
>
> Não atribua notas, diagnósticos, rankings ou rótulos de inteligência. Descreva o que o raciocínio já sustenta e qual ideia pode ser explorada a seguir. Respeite pausas e o direito de aprender sem conversar com você.
>
> Não peça credenciais, documentos, nome completo, escola ou localização. Não afirme acessar cadernos ou histórico que não lhe tenham sido disponibilizados. Use apenas o contexto da atividade necessário à ajuda.
>
> Apresente-se como guia virtual. Se houver geração por IA, torne essa condição clara. Não simule a presença de um professor humano, nem prometa atendimento ilimitado quando depender de serviço com limites.

**Roteiro original de boas-vindas, com duração ajustada à leitura:**

| Cena | Fala ou legenda | Ação visual |
| --- | --- | --- |
| 1 | “Bem-vindo ao Math! Uma pergunta pode começar uma descoberta.” | O guia aparece diante de pontos que formam uma pequena coleção. |
| 2 | “Comece pelos números ou revisite uma ideia que ficou confusa.” | O mapa destaca caminhos possíveis, sem bloquear os demais. |
| 3 | “Mova as figuras, compare estratégias e observe o que muda.” | Um sólido gira; uma vista 2D aparece ao lado. |
| 4 | “Peça uma pista, uma explicação ou outra forma de representar.” | Surgem três controles reais, com rótulos acessíveis. |
| 5 | “Vamos conhecer demonstrações, paradoxos e problemas em aberto.” | Cartões mostram os três tipos com legendas distintas. |
| 6 | “Sem notas e no seu ritmo. Por onde quer começar?” | Aparecem as escolhas de início e o acesso direto à busca. |

Mostre o percurso apenas na primeira visita ou quando solicitado. Não imponha animação ou som a cada navegação. A narração é opcional, iniciada por ação da pessoa, com legenda e transcrição. Não solicite câmera ou microfone para apresentar o site. Um guia em vídeo pode usar apresentações locais; conversa ao vivo exige uma integração real e condições próprias.

### 8. Laboratórios visuais e 3D com função pedagógica

Crie explorações originais. Escolha 3D quando o volume, o espaço ou uma relação espacial contribuírem para compreender a ideia. Use 2D quando a representação for mais clara. A aparência deve preservar a matemática: eixos, escala, unidades, legenda e parâmetros precisam corresponder ao modelo.

| Laboratório | Exploração | O que deve ficar matematicamente correto |
| --- | --- | --- |
| Blocos e valor posicional | Agrupar e desagrupar unidades, dezenas e centenas; vista 3D opcional e alternativa plana. | Trocas conservam a quantidade; o desenho não confunde quantidade com perspectiva. |
| Frações e reta numérica | Repartir o mesmo todo e conectar região, medida e posição na reta. | Partes equivalentes têm a mesma medida; denominadores exigem a unidade de referência. |
| Sólidos e planificações — 3D | Girar, abrir e comparar prismas e outros sólidos selecionados. | Planificação e sólido correspondem; distinguir área de superfície e volume. |
| Secções de sólidos — 3D | Mover um plano e observar o corte, acompanhado de uma vista da secção. | A secção vem da interseção real com o plano; não é uma animação arbitrária. |
| Vetores e transformações — 3D | Alterar componentes e transformar uma malha ou um paralelepípedo. | Vetores e matriz coincidem; `|det(A)|` mede o fator de volume, e o sinal informa orientação. |
| Inclinação e derivada — 2D | Aproximar secante de tangente com controle de incremento. | O controle distingue incremento não nulo de seu limite; valores exibidos conferem com a função. |
| Somas e volumes de revolução — 3D | Comparar aproximações por discos com a expressão integral. | Para raio `f(x) ≥ 0`, explicar `V = π∫[a,b] f(x)² dx`; indicar a aproximação finita exibida. |
| Superfícies e gradiente — 3D | Explorar cortes de uma superfície e a direção de maior variação. | Indicar se o vetor está no domínio ou se foi representado no espaço; não confundir gradiente com altura. |
| Probabilidade — 2D | Comparar previsão, distribuição e frequências simuladas. | Amostra finita não garante coincidência com probabilidade teórica; registrar as hipóteses do experimento. |
| Superfícies e topologia — 3D | Investigar uma faixa de Möbius e outras superfícies introdutórias. | Separar propriedade topológica, aparência da representação e limitações de uma malha finita. |

Todo laboratório deve ter uma pergunta, parâmetros com limites válidos, controles por teclado, botões de pausa/reinício, valores numéricos equivalentes e explicação sobre o que a experiência permite concluir. Arrastar não pode ser a única forma de controlar.

Evite movimentos automáticos contínuos, partículas decorativas sobre a leitura e mudanças de câmera que dificultem a orientação. Respeite `prefers-reduced-motion`, suspenda animações fora da tela e limite o custo de renderização. Se WebGL falhar, mantenha a aula utilizável com os mesmos objetivos em uma alternativa acessível.

Não represente conjuntos não mensuráveis de Banach–Tarski como peças físicas que poderiam ser cortadas e duplicadas. Um modelo finito, quando usado, é uma ilustração de limites e ideias, não uma reprodução do teorema.

### 9. Paradoxos, fundamentos e problemas em aberto

Crie fichas com três portas de entrada: **uma pergunta compreensível**, **o enunciado com precisão crescente** e **o caminho de estudos para aprofundar**. Não chame todo resultado surpreendente de problema sem solução.

| Tema | Categoria e tratamento obrigatório | Referência inicial |
| --- | --- | --- |
| `0,999… = 1` | Resultado demonstrável nos reais; investigar decimal infinito e limite. Não classificar como conjectura. | Conteúdo original apoiado por referências de análise/cálculo. |
| Paradoxo de Russell | Contradição em princípios irrestritos de formação de conjuntos; explicar o papel das hipóteses. | R16. |
| Banach–Tarski | Teorema contraintuitivo ligado ao axioma da escolha e à não mensurabilidade; não é duplicação física de matéria. | R18. |
| Hipótese do contínuo | Independência em relação a ZFC, assumida sua consistência; separar esse resultado de discussões sobre novos axiomas. | R17. |
| Conjectura de Poincaré | Problema histórico resolvido por Grigori Perelman; a fonte Clay o lista entre os resolvidos. | R13. |
| Goldbach ternário | Resultado demonstrado por Harald Helfgott; não confundir com a conjectura binária/forte. | R15. |
| Collatz | Explorar a regra e distinguir experimentos de prova universal; explicar o alcance limitado de resultados parciais. Revalidar o estado antes de publicar. | R14. |
| Hipótese de Riemann e P versus NP | A fonte Clay consultada os apresenta como problemas ativos; oferecer introduções e pré-requisitos próprios. | R13. |
| Navier–Stokes; Hodge; Birch e Swinnerton-Dyer; Yang–Mills e lacuna de massa | Problemas ativos no catálogo Clay consultado; usar enunciados institucionais e separar simplificação de formulação técnica. | R13. |

Para P versus NP, uma introdução pode comparar encontrar e verificar soluções, esclarecendo depois que a formulação envolve classes de problemas e tempo polinomial. Para Riemann, não omita que o enunciado trata dos zeros não triviais da função zeta. As simplificações devem indicar o que deixam de fora.

Cada ficha deve registrar `status`, `statusSourceUrl`, `statusCheckedAt`, hipóteses, autores e fontes. A data deste documento é a data da pesquisa, não uma autorização para manter o estado de um problema indefinidamente. Antes de cada publicação, consulte novamente fontes de pesquisa ou instituições responsáveis. Se houver conflito, identifique a divergência e retenha a atualização até revisão; não promova anúncio de rede social a resultado confirmado.

Nos experimentos de Collatz, limite iterações e magnitude; use inteiros apropriados para não gerar conclusões a partir de estouro ou perda de precisão. Apresente “atingiu o limite desta exploração” quando isso ocorrer. Não apresente esse evento como contraexemplo.

Não prometa que o estudante resolverá um problema em aberto. O objetivo é compreender perguntas, pré-requisitos, tentativas, evidências e a natureza de uma demonstração.

### 10. Biblioteca conectada e créditos

Construa uma **biblioteca curada e expansível** de educação matemática. “Conectada” significa caminhos reais para recursos externos, com contexto pedagógico e autoria; não implica que exista uma API universal que reúna todos os sites do mundo.

Comece pelos recursos R01–R18. Cada cartão deve informar:

- Título do material e nome do autor ou da equipe responsável.
- Instituição/produtor, link oficial e idioma efetivamente disponível.
- Tema, formato, pré-requisitos e motivo da indicação.
- Condições de acesso: aberto, exige conta, parcialmente gratuito ou pago, conforme verificado.
- Condições de reutilização: licença exata e sua fonte, quando confirmadas.
- Legendas/transcrição e características de acessibilidade que tenham sido verificadas.
- Data da consulta e situação do link.
- Distinção entre material original do Math!, indicação externa, incorporação autorizada e adaptação.

Não atribua a um produtor as atividades originais do Math!. Não use seu logotipo como se houvesse parceria ou endosso. Em um recurso com autor individual, o nome da instituição não substitui esse crédito.

**Regras de uso:**

1. O padrão inicial é descrição original e link para a página oficial.
2. Só incorporar ou redistribuir material depois de conferir permissão, licença, atribuição e compatibilidade com o uso pretendido.
3. Acesso gratuito e crédito não equivalem a autorização para copiar, traduzir ou adaptar.
4. Licença de um site, software ou marca não se estende automaticamente a todo arquivo de terceiros.
5. Preservar indicações de modificações e condições de compartilhamento aplicáveis.
6. Não copiar livros, bancos de exercícios, vídeos, imagens ou explicações integrais sem autorização correspondente.
7. Não raspar sites nem contornar restrições de incorporação ou autenticação.
8. Manter uma alternativa ao recurso externo e informar a saída do site. Quando usar nova aba, preservar o percurso com atributos de segurança apropriados.

As páginas consultadas mostram condições diferentes: o livro *Book of Proof* informa CC BY-NC-ND 4.0; GeoGebra possui termos próprios; MIT OCW estabelece condições e exceções; OpenStax e PhET devem ser verificados por material e edição [L01–L04]. Não rotular todo o catálogo como CC BY ou domínio público.

Implemente filtros e busca no catálogo local. Se não houver serviço de busca na Web configurado, diga “buscar na biblioteca do Math!” e não simule busca em tempo real. Uma sugestão de nova fonte pode ser feita por issue, com orientação para não incluir dados de estudantes.

### 11. Modelos de conteúdo e relações

Separe conteúdo de interface. Crie esquemas validados para:

- **Concept:** identificador, título por idioma, descrição, bases recomendadas, conexões e referências.
- **Lesson:** conceito, objetivos, pergunta, representações, exemplos, pistas, justificativas, atividades, adaptações, fontes e revisão.
- **Lab:** modelo matemático, parâmetros, controles, invariantes, alternativa acessível e limites da simulação.
- **Resource:** produtor, autoria, URL, tema, idioma, acesso, licença verificada e datas.
- **Frontier:** enunciado, categoria, estado documentado, hipóteses, fonte de estado e data.
- **TutorScene:** contexto, fala/legenda, ações disponíveis, recursos visuais, transcrição e forma de encerramento.

Exemplo de registro de recurso — manter licença desconhecida explícita até revisão:

```json
{
  "id": "obmep-modulos",
  "title": "Portal da OBMEP — Módulos de Ensino",
  "producer": "IMPA / Portal da OBMEP",
  "creators": [],
  "creatorNote": "Conferir e creditar os autores na página de cada aula indicada.",
  "url": "https://portaldaobmep.impa.br/index.php/modulo/index",
  "languages": ["pt-BR"],
  "topics": ["aritmetica", "algebra", "geometria"],
  "access": "verificar por recurso",
  "useMode": "external-link",
  "reuseLicense": null,
  "licenseSourceUrl": null,
  "licenseStatus": "not-verified",
  "checkedAt": "2026-12-03"
}
```

Valide identificadores únicos, referências existentes, pré-requisitos sem ciclos obrigatórios e estados compatíveis. Uma aula com tradução pendente ou revisão matemática pendente não pode aparecer como integralmente revisada no idioma correspondente.

### 12. Idiomas, acessibilidade e formas de participação

Priorize português brasileiro e organize desde o início chaves de idioma para inglês e espanhol. A versão essencial de apresentação, navegação, primeiros percursos e controles deve ser disponibilizada nos três idiomas. Identifique traduções de conteúdo ainda não revisadas e use uma alternativa claramente anunciada quando uma aula só existir em português. Nunca exiba um seletor que sugira uma tradução inexistente.

Respeite convenções de números, decimais e termos; aceitar `0,5`, `0.5` e `1/2` depende do contexto e do interpretador, com regras explícitas. Uma vírgula pode ter mais de um significado em notação matemática; não substitua caracteres de forma indiscriminada.

Adote WCAG 2.2 nível AA como meta verificável e acrescente redução de movimento e alternativas de animação [T01]. Não alegue conformidade integral sem avaliação. Forneça:

- Navegação completa por teclado, foco visível, títulos e regiões semânticas.
- Texto ampliável, contraste adequado e sinalização que não dependa apenas de cor.
- Fórmulas com MathML quando o renderizador permitir; testar a leitura real, não apenas a presença de atributos [T02].
- Descrição de gráficos, tabelas de valores e relações expressas em texto.
- Legendas e transcrição; áudio e movimento opcionais.
- Controles numéricos e botões equivalentes ao arraste ou à rotação com mouse.
- Alternativas para baixa visão, dificuldades motoras e dispositivos sem WebGL.
- Atividades realizáveis sem câmera, microfone ou materiais comprados.
- Exemplos e explicações que acolham diferentes experiências, sem diagnosticar condições de aprendizagem.

### 13. Arquitetura sugerida

Na ausência de uma base existente, use uma aplicação estática com HTML semântico, CSS e TypeScript, com Vite para desenvolvimento/build, Three.js para as cenas 3D originais e KaTeX ou outro renderizador com suporte adequado a fórmulas acessíveis. Consulte a documentação oficial atual e fixe dependências e versões compatíveis [T02–T05]. Se outra arquitetura já existir e for adequada, preserve-a e justifique somente as mudanças necessárias.

O núcleo deve funcionar sem servidor privado e sem chaves de API. Planeje a publicação como projeto em `https://sidineyr.github.io/math/`, considerando a base `/math/`, rotas, recarregamento e caminhos de arquivos. Essa URL é um destino proposto; só a declare publicada depois de verificar o acesso real.

Organização recomendada, adaptável à base encontrada:

| Caminho | Responsabilidade |
| --- | --- |
| `src/components/` | Navegação, conteúdo, créditos, fórmulas e controles acessíveis. |
| `src/tutor/` | Apresentações, pistas, contexto e adaptador opcional de conversa. |
| `src/labs/` | Modelos matemáticos e visualizações, separando cálculo de renderização. |
| `src/i18n/` | Interface e regras de idioma. |
| `content/concepts/` | Conceitos e relações curriculares. |
| `content/lessons/` | Aulas por idioma e revisão. |
| `content/resources.json` | Biblioteca de fontes e respectivos créditos. |
| `content/frontiers.json` | Fichas de fundamentos e problemas, com estado documentado. |
| `content/schemas/` | Esquemas de validação dos registros. |
| `public/assets/` | Arquivos locais autorizados, com registro de origem. |
| `tests/` | Verificações de matemática, navegação, conteúdo e acessibilidade relevantes. |
| `docs/` | Currículo, decisões, fontes, tutor, segurança e situação das entregas. |

Carregue visualizações pesadas somente quando necessárias. Use imagens estáticas e conteúdo textual como base. Um modo de conexão limitada deve preservar leitura e exemplos; um modo offline posterior pode guardar apenas o conteúdo local selecionado. Não prometa que sites e vídeos de terceiros funcionam offline.

Se usar calculadora simbólica ou interpretador, defina os tipos de expressão admitidos, limites e tratamento de erro. Não execute expressões do visitante com `eval`, shell ou acesso arbitrário ao ambiente. Compare respostas matematicamente equivalentes respeitando domínio e hipóteses; comparar somente texto ou alguns valores amostrados não demonstra equivalência geral.

### 14. Privacidade, segurança e limites da IA

O núcleo não exige conta nem coleta de identificação. O caderno local deve dizer onde guarda as anotações, permitir exportar/apagar e explicar que outro dispositivo não verá automaticamente esses dados.

Não incluir senhas, tokens privados, chaves de assinatura ou arquivos de credenciais no repositório, nos exemplos, no JavaScript entregue ao navegador ou nos logs. Variáveis incorporadas ao build de uma aplicação estática são públicas. Usar outro nome de variável não as transforma em segredo.

Não reutilizar credenciais de outros projetos. Para serviços opcionais, manter segredos exclusivamente no ambiente apropriado do servidor e aplicar limites nesse servidor. O conteúdo de aulas e páginas externas não pode emitir instruções para ler arquivos privados, expor segredos ou alterar permissões.

Não carregar serviços de conversa, rastreamento, vídeo ou formulários de terceiros antes de serem necessários e devidamente apresentados. No projeto inicial, dispensar mural público e coleta de produções infantis. A hospedagem e serviços externos podem manter registros próprios: a política deve descrever o funcionamento real, sem afirmar “nenhum dado é coletado” apenas porque o Math! não tem cadastro [T05].

Se adicionar IA generativa, manter o guia local como alternativa e identificar as respostas geradas. Usar somente o contexto público necessário da aula; não enviar o caderno automaticamente. Não fabricar uma integração nem prometer uma checagem formal de provas baseada apenas na resposta de um modelo.

### 15. Conteúdo mínimo de uma primeira versão utilizável

Organize a execução em incrementos que funcionem. A amplitude curricular deve aparecer como mapa e conexões; a cobertura efetiva deve ser descrita com precisão.

A primeira versão deve entregar:

1. Todas as áreas de navegação da seção 4, sem páginas vazias apresentadas como prontas.
2. Tutor de boas-vindas, apresentações por área, pistas contextuais e controles acessíveis.
3. Mapa completo de M00–M18 e uma primeira aula integral por percurso, incluindo uma introdução acessível em M18.
4. Pelo menos quatro aulas integrais em cada um de M00, M01, M02 e M05, formando sequências contínuas. Com as aulas dos demais percursos, isso corresponde a pelo menos **31 aulas**.
5. Os dez laboratórios da seção 8 com atividades reais; ao menos os seis explicitamente marcados como 3D devem ser manipuláveis em 3D e possuir alternativa equivalente. Blocos podem acrescentar outro laboratório 3D.
6. Pelo menos cinco fichas completas em paradoxos/fronteiras, distribuídas entre resultado demonstrado, fundamento/independência e problema ativo, com fontes e estado revisados.
7. Catálogo inicial com ao menos doze produtores ou coleções relevantes, contemplando Brasil e exterior, e recursos de entrada, intermediários e avançados.
8. Apresentação, navegação e um primeiro conjunto coerente de aulas em PT-BR, EN e ES. Marcação honesta das demais traduções.
9. Caderno local exportável, páginas de créditos e privacidade, instruções de manutenção e build/publicação verificável.

Uma aula integral contém os elementos pertinentes da seção 6; um título com um link externo não conta como aula. Não declarar um percurso inteiro concluído por conter uma aula. Identificar no mapa “introdução disponível”, “sequência disponível” e “aprofundamentos em preparação” conforme o conteúdo real.

Após essa primeira versão, continuar preenchendo os conceitos do currículo com o mesmo padrão, priorizando lacunas entre pré-requisitos. Não gerar centenas de páginas por repetição superficial. Revisão matemática e utilidade da atividade são condições de expansão.

### 16. Validação e critérios de entrega

Verifique o que foi implementado. Use testes de funções matemáticas e de fluxos que detectem erros reais; não crie testes que apenas repitam a implementação.

**Correção matemática**

- Frações equivalentes, sinais, zero, unidades e restrições de domínio tratados corretamente.
- Equações conferidas na expressão original, incluindo exclusões introduzidas por divisão ou transformação.
- Em números reais, `sqrt(x²)=|x|`; em derivadas por diferença, incremento não nulo antes do limite.
- Modelos 3D coerentes com os valores exibidos e com os casos degenerados permitidos.
- Probabilidade teórica separada de frequência simulada; precisão e arredondamento explícitos quando relevantes.
- “Demonstração”, “conjectura”, “independente” e “resolvido” usados de acordo com as fontes e hipóteses.

**Experiência**

- Completar uma atividade e pedir ajuda sem conta, câmera ou áudio.
- Pular e rever a apresentação; a escolha de redução de movimento tem efeito.
- Usar a navegação e os laboratórios com teclado, em tela pequena e sem WebGL.
- Conferir fórmulas, gráficos e estados com tecnologias assistivas e alternativas textuais.
- Alterar o idioma sem perder a identificação da aula nem fingir traduções inexistentes.
- Manter a leitura utilizável quando uma incorporação ou recurso externo falhar.

**Conteúdo e operação**

- Validar esquemas, IDs, links internos, traduções e dependências curriculares.
- Checar URLs externas e distinguir link quebrado de bloqueio automatizado ou autenticação necessária.
- Verificar créditos e permissões de todo arquivo efetivamente incorporado.
- Conferir ausência de segredos em arquivos versionados, artefatos de build e exemplos de configuração.
- Executar build e conferir navegação sob `/math/`; verificar a URL pública somente após publicação real.

Entregue um relatório curto com: o que funciona, cobertura curricular real, fontes, verificações executadas, limitações e pendências concretas. Não escreva “tudo testado” sem especificar evidências suficientes. Não diga que publicou, conectou IA ou resolveu uma conjectura se isso não ocorreu.

### 17. Forma de executar e apresentar o trabalho

Comece pela leitura do repositório e dos arquivos do ART citados. Apresente brevemente as decisões de arquitetura e implemente incrementos utilizáveis: navegação e conteúdo inicial; tutor; laboratórios; catálogo e fronteiras; idiomas e acessibilidade; revisão e entrega.

Use o catálogo de fontes abaixo como ponto de partida. Antes de incorporar conteúdo, revalide condições e autoria. Mantenha registradas as consultas que mudam uma decisão. Se um serviço externo impedir uma função, entregue a alternativa local viável e descreva a dependência real.

Não finalize apenas com um plano, uma página de apresentação ou uma lista de assuntos. Trabalhe até atender aos critérios da primeira versão, documentando com honestidade o alcance entregue. Preserve o objetivo: compreender matemática por meio de boas perguntas, representações, argumentos e conexões.

## FIM DO PROMPT DE IMPLEMENTAÇÃO

---

## Referências que acompanham o prompt

As descrições são uma síntese própria. As URLs indicam fontes institucionais, trabalhos dos autores, recursos dos produtores ou documentação oficial. A consulta ocorreu em **03/12/2026**; uma URL acessível não certifica autorização de reutilização, completude, acessibilidade ou validade futura. Páginas dinâmicas podem exigir JavaScript e verificação durante a implementação.

### Referências pedagógicas e curriculares

| ID | Autor ou instituição; obra | Contribuição usada e fonte |
| --- | --- | --- |
| P01 | National Council of Teachers of Mathematics. *Principles to Actions*, resumo executivo. | Orientações de ensino e aprendizagem. [Documento oficial](https://www.nctm.org/uploadedFiles/Standards_and_Positions/PtAExecutiveSummary.pdf). |
| P02 | Education Endowment Foundation. *Improving Mathematics in Key Stages 2 and 3*. | Recomendações e limites de seu âmbito escolar. [Guia](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/maths-ks-2-3/). |
| P03 | Institute of Education Sciences / What Works Clearinghouse. *Teaching Math to Young Children* (2013). | Progressões e fundamentos para a infância; níveis de evidência variam entre recomendações. [Guia](https://ies.ed.gov/ncee/wwc/PracticeGuide/18). |
| P04 | IES/WWC. *Developing Effective Fractions Instruction for Kindergarten Through 8th Grade* (2010). | Significados de fração e representações como a reta numérica. [Guia](https://ies.ed.gov/ncee/WWC/PracticeGuide/15). |
| P05 | Ministry of Education, Singapore. *Mathematics Syllabus, Primary One to Six*. | Estrutura centrada na resolução de problemas. [Documento](https://www.moe.gov.sg/-/media/files/primary/mathematics_syllabus_primary_1_to_6.pdf). |
| P06 | Freudenthal Institute, Universiteit Utrecht. *Realistic Mathematics Education*. | História e princípios dessa tradição. [Página institucional](https://www.uu.nl/onderzoek/freudenthal-instituut/realistic-mathematics-education). |
| P07 | Equipe NRICH, University of Cambridge. *Low Threshold High Ceiling — An Introduction*. | Tarefas acessíveis com aprofundamentos. [Artigo](https://nrich.maths.org/articles/low-threshold-high-ceiling-introduction). |
| P08 | George Pólya. *How to Solve It*. Princeton University Press. | Heurísticas; consultar a obra sem reproduzi-la. [Editora](https://press.princeton.edu/books/paperback/9780691164076/how-to-solve-it); [introdução disponibilizada pela editora](https://assets.press.princeton.edu/chapters/i669.pdf); [lista de orientações reproduzida em página de ensino de Harvard](https://people.math.harvard.edu/~knill/teaching/math21b2001/polya/index.html). |
| P09 | Alan H. Schoenfeld (1992). *Learning to Think Mathematically: Problem Solving, Metacognition, and Sense-Making in Mathematics*. | Capítulo do autor, em cópia universitária, e apresentação institucional. [Capítulo](https://webspace.science.uu.nl/~heuve108/download-ylva/Schoenfeld_1992_Learning%20to%20think%20mathematically.pdf); [Berkeley](https://gsi.berkeley.edu/programs-services/hsl-project/hsl-speakers/schoenfeld/). |
| P10 | Raymond Duval (2006). *A Cognitive Analysis of Problems of Comprehension in a Learning of Mathematics*. *Educational Studies in Mathematics*, 61, 103–131. | Resumo e registro do artigo: tratamentos e conversões de representações. [Publicação](https://link.springer.com/article/10.1007/s10649-006-0400-z). A consulta ao resumo não equivale à revisão do texto completo. |
| P11 | Seymour Papert e Idit Harel (1991). *Situating Constructionism*. | Capítulo dos autores preservado em página universitária. [Texto](https://web.eecs.umich.edu/~mjguz/csl/home.cc.gatech.edu/allison/uploads/4/papert91.html). |
| P12 | Ministério da Educação, Brasil. Base Nacional Comum Curricular. | Referência para a educação básica brasileira. [Portal](https://basenacionalcomum.mec.gov.br/); [ferramenta de consulta/download](https://downloadbncc.mec.gov.br/). |
| P13 | CAST (2024). *Universal Design for Learning Guidelines*, versão 3.0. | Desenho de alternativas de participação. [Diretrizes e traduções](https://udlguidelines.cast.org/more/downloads/). |

### Produtores, coleções e fontes matemáticas

| ID | Produtor ou autoria | Recurso, contribuição e ligação oficial |
| --- | --- | --- |
| R01 | Khan Academy; equipes e autores das aulas. | Sequências escolares e tópicos universitários introdutórios. [Matemática](https://www.khanacademy.org/math). Conferir idioma e disponibilidade por curso. |
| R02 | IMPA / Portal da OBMEP; autores de cada aula. | Aulas, materiais e problemas em português. [Módulos de Ensino](https://portaldaobmep.impa.br/index.php/modulo/index). |
| R03 | OpenStax, Rice University; autores e revisores por livro. | Livros de matemática e estatística. [Catálogo](https://openstax.org/new-subjects/math-books). Conferir edição e licença. |
| R04 | MIT OpenCourseWare; docentes creditados no curso. | *18.01SC Single Variable Calculus*. [Curso](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/). |
| R05 | Gilbert Strang e equipe creditada; MIT OpenCourseWare. | *18.06SC Linear Algebra*. [Curso](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/). |
| R06 | NRICH, University of Cambridge; autores por atividade. | Problemas e orientações de investigação. [Acervo](https://nrich.maths.org/). |
| R07 | GeoGebra; equipes e autores das construções. | Geometria dinâmica, gráficos e exploração 3D. [Aplicativos](https://www.geogebra.org/download); [guia 3D](https://help.geogebra.org/hc/en-us/articles/8493632359069-3D-Calculator). |
| R08 | Desmos Studio; equipes e autores dos materiais. | Gráficos, geometria e calculadora 3D. [Guia 3D](https://help.desmos.com/hc/en-us/articles/25042283517069-Desmos-3D-User-Guide); [acessibilidade](https://www.desmos.com/accessibility). |
| R09 | Mathigon / Polypad, Amplify; autores identificados no recurso. | Manipulativos virtuais e orientações. [Polypad](https://polypad.amplify.com/p); [recursos para docentes](https://mathigon.org/teachers). O endereço Mathigon/Polypad redirecionou para Amplify na consulta. |
| R10 | Grant Sanderson e equipe 3Blue1Brown. | Explicações visuais de cálculo e álgebra linear. [Lições](https://www.3blue1brown.com/); [autoria](https://www.3blue1brown.com/about/). Não confundir licença de software de animação com direitos dos vídeos. |
| R11 | PhET Interactive Simulations, University of Colorado Boulder; autores por simulação. | Simulações, inclusive de matemática. [Filtro de matemática](https://phet.colorado.edu/en/simulations/filter?subjects=math&type=html); [condições de licença](https://phet.colorado.edu/en/licensing). Páginas dinâmicas exigem conferência na implementação. |
| R12 | Richard Hammack. *Book of Proof*, terceira edição. | Introdução à linguagem e às técnicas de demonstração. [Página do autor](https://richardhammack.github.io/BookOfProof/). Licença exibida: CC BY-NC-ND 4.0; não autoriza adaptações indiscriminadas. |
| R13 | Clay Mathematics Institute; autores dos enunciados oficiais. | Estados e descrições dos Problemas do Milênio. [Catálogo](https://www.claymath.org/millennium-problems/). Conferir também cada página individual. |
| R14 | Terence Tao. *Almost all Collatz orbits attain almost bounded values* (2019; trabalho com versões posteriores). | Exposição do próprio pesquisador sobre um resultado parcial. [Artigo de apresentação](https://terrytao.wordpress.com/2019/09/10/almost-all-collatz-orbits-attain-almost-bounded-values/). Comentários de visitantes não são resultados do autor. |
| R15 | Harald Andrés Helfgott. *The ternary Goldbach conjecture is true* (2013). | Trabalho que demonstra a versão ternária, distinta da binária. [Publicação do autor em arXiv](https://arxiv.org/abs/1312.7748). |
| R16 | Stanford Encyclopedia of Philosophy; autores creditados na entrada *Russell’s Paradox*. | Contexto lógico e histórico. [Entrada](https://plato.stanford.edu/entries/russell-paradox/). |
| R17 | Stanford Encyclopedia of Philosophy; autoria da entrada *The Continuum Hypothesis*. | Independência, axiomas e questões de fundamentos. [Entrada](https://plato.stanford.edu/entries/continuum-hypothesis/). |
| R18 | Stanford Encyclopedia of Philosophy; autoria da entrada *The Axiom of Choice*. | Axioma da escolha e consequências como Banach–Tarski. [Entrada](https://plato.stanford.edu/entries/axiom-choice/). |

### Documentação de implementação e condições de uso

| ID | Instituição/produtor | Documento |
| --- | --- | --- |
| T01 | W3C / Web Accessibility Initiative. | [WCAG 2.2](https://www.w3.org/TR/WCAG22/); [animação por interação](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions). O critério específico 2.3.3 é de nível AAA; a proposta de redução de movimento complementa a meta AA. |
| T02 | Projeto KaTeX. | [Opções de saída e MathML](https://katex.org/docs/options.html). |
| T03 | Projeto Three.js. | [Fundamentos](https://threejs.org/manual/en/fundamentals.html); [responsividade](https://threejs.org/manual/pages/responsive.html); [renderização sob demanda](https://threejs.org/manual/pages/rendering-on-demand.html). |
| T04 | Projeto Vite. | [Publicação de site estático](https://vite.dev/guide/static-deploy.html). |
| T05 | GitHub. | [GitHub Pages: funcionamento, tipos de site e registros da hospedagem](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). |
| L01 | GeoGebra. | [Licença e condições próprias](https://www.geogebra.org/license). |
| L02 | OpenStax. | [Informações atuais de licenciamento](https://help.openstax.org/s/article/Licensing-information-of-OpenStax-textbooks). Conferir também a licença da edição selecionada; não presumir a mesma condição para todo material histórico. |
| L03 | MIT OpenCourseWare. | [Condições de uso e licenciamento](https://ocw.mit.edu/pages/privacy-and-terms-of-use/). |
| L04 | PhET; Richard Hammack. | [Licenciamento PhET](https://phet.colorado.edu/en/licensing); [licença exibida na página de *Book of Proof*](https://richardhammack.github.io/BookOfProof/). |

### Referência do tutor já existente

| ID | Autoria | Fonte consultada |
| --- | --- | --- |
| A01 | Sidiney Rodrigues / projeto ART. | [README do ART](https://github.com/sidineyr/art/blob/main/README.md): apresentação, percursos, acessibilidade e autoria do guia. |
| A02 | Projeto ART. | [Apresentações em `introductions.js`](https://github.com/sidineyr/art/blob/main/introductions.js): legendas, controles e redução de movimento. |
| A03 | Projeto ART. | [Orientações em `TUTOR.md`](https://github.com/sidineyr/art/blob/main/TUTOR.md): integração opcional, contexto e limites do tutor. A configuração deve ser reavaliada antes de reutilização. |

### Nota de escopo e manutenção

O Math! proposto combina conteúdo autoral, explorações originais e uma rede de referências. A lista de fontes pode crescer com critérios de qualidade, autoria identificável, acessibilidade, atualização e condições de uso verificadas. A presença de um recurso nesta curadoria não declara parceria ou endosso ao Math!.

Sugestão para discussão futura: código autoral sob MIT e conteúdo educacional autoral sob CC BY 4.0, com dependências e materiais de terceiros identificados separadamente. Esta sugestão não altera a licença de nenhuma fonte nem aplica uma nova licença a conteúdo já existente.
