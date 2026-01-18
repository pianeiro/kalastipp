# Do projeto

## Da Finalidade e motivação

Este projeto pretende desenvolver uma aplicação de calculadora financeira ao estilo dos serviços públicos já disponíveis -- como [Ferramenta de cálculo do TJRS](https://www.tjrs.jus.br/novo/sistema/ferramenta-de-calculo/), [Projef Web](https://www.jfrs.jus.br/projefweb/), [Juriscalc Web](https://juriscalc.tjdft.jus.br/publico/calculos) e [Calculadora do Cidadão](https://www.bcb.gov.br/meubc/calculadoradocidadao) -- e os privados -- como [Cálculo Exato](https://calculoexato.com.br/), [DrCalc](https://drcalc.net) e [Debit](https://calculadoras.debit.com.br/) -- mas com funcionalidades que, ao menos inicialmente, eu sinto falta ao longo do meu dia a dia e também com o diferencial de ser uma alternativa todas as conveniências de um projeto open source.

## Do nome provisório

O nome provisório do projeto é Kalastipp, o nome é um portmanteau entre o sânscrito "kala" ("tempo", "ponto no tempo", etc.) e "stipp", o lengthening do prefixo "stipulatio" (equivalente a um contrato formal em latim). 

## Do desenvolvimento

### Estágio 
Como pode-se perceber, trata-se de um projeto ainda em estágio alpha de desenvolvimento e não possui ainda sequer um protótipo funcional.

### Diretrizes 
Por ser um side-project que não possui ainda prazos ou responsabilidades, está sendo, também, uma oportunidade de estudar boas práticas de programação. Então, já estão sendo ou pretendem ser empregadas as seguintes diretrizes:
- [SOLID](https://en.wikipedia.org/wiki/SOLID) + [Clean Architecture](https://books.google.com.br/books/about/Clean_Architecture.html?id=uGE1DwAAQBAJ&redir_esc=y);
- [Test-Driven-Development](https://en.wikipedia.org/wiki/Test-driven_development);
- [Conventional Commits](https://www.conventionalcommits.org/);
- [Git Flow](https://danielkummer.github.io/git-flow-cheatsheet/);
- [Versionamento semântico](https://danielkummer.github.io/git-flow-cheatsheet/); e
- [JSDoc](https://jsdoc.app/)

**Idioma**: Assim como o estudo das boas práticas de programação, a prática do idioma também é um objetivo aqui, então, tudo que é relacionado ao desenvolvimento busca usar o inglês como língua oficial. Isso exclui, pelo menos por enquanto, a interface do usuário e a documentação -- embora a documentação a nível de código também seja em inglês.

**Testes**: Além do Red-Green-Refactor, inerente ao processo de desenvolvimento do TDD, se terá em mente, também, a abordagem [ZOMBIES](https://www.oreilly.com/library/view/use-zombies-in/9781098172732/ch01.html) para a escolha dos casos de test e se construirá os testes unitários tendo em mente o padrão [Triple A](https://medium.com/@pjbgf/title-testing-code-ocd-and-the-aaa-pattern-df453975ab80). Se pretende, também, fazer testes de integração.

### Stack utilizada e premissas
Preliminarmente, estou buscando fazer uma aplicação que rode de forma estática, tanto para facilitar a hospedagem quanto para eventualmente ser hospedado com o mínimo de requisitos, sendo assim, estou usando como stack HTML + CSS + JS puro. Eu sei que eventualmente isso pode evoluir para React e TS, e eu estou em paz com isso quando a hora chegar, mas em nome do [YAGNI](https://en.wikipedia.org/wiki/You_aren%27t_gonna_need_it), vou evitar o [over engeneering](https://en.wikipedia.org/wiki/Overengineering) de ter que ficar buildando e subindo código React.

Além disso, uma eventual futura alteração de stack irá gerar quase nenhum retrabalho -- presumo -- haja vista que o JSDoc permitirá a conversão muito tranquila para TypeScript e o uso da arquitetura limpa irá evitar quase todo problema de acoplamento que isso possa gerar.

### Contribuição

Estou aberto a contribuições de terceiros. Se alguém mais experiente vê que eu estou cometendo algum erro ou tem alguma forma melhor de fazer algo, fale comigo. Se quer me ajudar com alguma task, veja as issues. Enfim, interajam se quiser. 

Tenham em mente, no entanto, que ainda não tenho nenhuma diretriz sobre contribuição ou conduta e algum PR pode eventualmente voltar ou ser negado por algum motivo que você não concorda. Mas não se preocupe, eu vou conversar bastanto no PR caso isso aconteça, para ter a chance de mudar de ideia.
