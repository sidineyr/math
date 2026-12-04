# Segurança e privacidade do Math!

O núcleo é estático e não exige credenciais. Não há chaves privadas ou de upload Android, tokens de API, contas de alunos ou banco de anotações no servidor.

- `localStorage` guarda idioma, apresentação, último encontro, modo escolhido, reflexões pessoais e notas. O guia não lê as notas.
- O caderno é exportado por ação da pessoa e pode ser apagado. Dados locais ficam acessíveis a quem utiliza o mesmo perfil do navegador.
- Textos de visitantes são tratados como texto, com escape ao reinseri-los no HTML. As respostas numéricas usam um analisador limitado, sem `eval`, shell ou execução arbitrária.
- O explorador de Collatz aceita inteiros positivos de até 30 algarismos, usa BigInt e limita passos e magnitude.
- Recursos externos são links com `noopener noreferrer`. Não se carregam iframes de terceiros automaticamente.
- Não há coleta de nome, e-mail, idade exata, câmera ou microfone. A voz opcional depende do navegador/sistema.
- O contador Hits carrega uma imagem com chave pública fixa apenas em produção, uma vez por abertura do documento e com `no-referrer`. Nenhum caderno, resposta, busca, identificador de estudante ou segredo é enviado. A política distingue carregamentos de pessoas únicas.
- GitHub Pages e sites externos podem manter registros próprios. A política do app descreve essa distinção.
- Dependências são fixadas no lockfile. Segredos nunca pertencem a código, build, exemplos, issues ou logs. Variáveis de build de uma aplicação estática são públicas.

Não publique uma credencial ou um registro privado ao relatar uma vulnerabilidade. Para problemas sem dados sensíveis, abra uma issue descrevendo o comportamento e a página afetada. Se houver uma exposição real, remova a publicação e revogue a credencial no serviço emissor; apagar só o arquivo atual não limpa o histórico.
