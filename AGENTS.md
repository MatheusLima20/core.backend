# Backend — ORGANVIN

## 1. Contexto do projeto

O ORGANVIN é uma plataforma SaaS voltada à gestão de granjas, inicialmente direcionada à produção de ovos caipiras.

O backend é responsável por disponibilizar APIs, implementar regras de negócio, gerenciar autenticação, autorização, multi-tenancy e persistência dos dados.

### Tecnologias

- Node.js
- TypeScript
- Express 5
- TypeORM
- PostgreSQL
- Jest
- JWT

## 2. Princípios arquiteturais

O projeto utiliza uma arquitetura modular baseada em Clean Architecture, com separação de responsabilidades.

O fluxo predominante de execução é:

`Route → Factory → Controller → Usecase → Repository → Entity/Mapper → Result`

Respeite a separação de responsabilidades:

- **Routes:** definição dos endpoints e middlewares.
- **Factories:** composição e injeção das dependências.
- **Controllers:** interpretação da requisição HTTP e encaminhamento ao Usecase.
- **Usecases:** implementação das regras de negócio.
- **Repositories:** abstração e implementação da persistência.
- **Entities:** representação das entidades e suas propriedades.
- **DTOs:** definição dos contratos de entrada e saída.
- **Mappers:** conversão entre entidades, modelos e DTOs.

Não transfira regras de negócio para Controllers, Routes ou Repositories.

Não introduza outra arquitetura ou padrão estrutural sem autorização.

## 3. Organização dos módulos

Os módulos devem seguir a estrutura já estabelecida no projeto.

Estrutura de referência:

```text
module/
├── controllers/
├── dtos/
├── entities/
├── factories/
├── mappers/
├── repositories/
│   ├── implementations/
│   └── interfaces/
├── routes/
├── usecases/
└── tests/
```

A estrutura acima é uma referência. Alguns módulos existentes possuem particularidades. Antes de criar um novo módulo ou arquivo, consulte módulos semelhantes e mais maduros.

Priorize a consistência com os padrões existentes.

Não renomeie diretórios ou reorganize módulos existentes sem autorização.

## 4. TypeScript

O projeto deve priorizar segurança de tipos e tipagem explícita.

Regras:

- Não utilizar `any` diretamente.
- Evitar type assertions desnecessárias.
- Não utilizar `@ts-ignore` para contornar problemas de tipagem.
- Não utilizar `as unknown as` como solução para incompatibilidades de tipos.
- Definir tipos explícitos para parâmetros, retornos e propriedades quando necessário.
- Respeitar `noUnusedLocals` e `noUnusedParameters`.
- Considerar corretamente valores nulos e opcionais.
- Não utilizar tipos genéricos excessivamente permissivos.

Não altere as configurações do TypeScript para contornar erros de implementação.

A adoção de novas configurações de rigor, como `strict`, deve ser realizada gradualmente e mediante planejamento.

## 5. Result Pattern

O projeto utiliza o padrão Result para representar o sucesso ou a falha de operações.

Utilize as abstrações existentes:

- `Result`
- `ResultFactory`
- `ResultMapper`
- `AppError`
- `AppErrorClass`
- `isFailure`

Não crie implementações paralelas para representar resultados.

### Diretrizes

- Use `ResultFactory` para construir resultados conforme os padrões existentes.
- Utilize `isFailure` para verificar falhas.
- Utilize `ResultMapper` quando necessário converter resultados.
- Preserve os tipos de sucesso e erro.
- Evite lançar exceções para representar falhas esperadas de negócio.
- Não ignore erros retornados pelos Usecases ou Repositories.

Antes de implementar qualquer operação, consulte implementações existentes para reproduzir corretamente o padrão.

## 6. Usecases

Os Usecases concentram as regras de negócio da aplicação.

Diretrizes:

- Cada Usecase deve possuir uma responsabilidade bem definida.
- Receba dependências por abstrações sempre que aplicável.
- Não acesse diretamente o banco de dados.
- Não implemente lógica HTTP.
- Utilize DTOs para representar os dados de entrada e saída.
- Retorne Result conforme o padrão estabelecido.
- Respeite as regras de multi-tenancy.
- Evite duplicação de regras de negócio.

Não crie abstrações ou serviços adicionais sem necessidade real.

### Operações disponíveis

Nem todo módulo precisa implementar operações CRUD completas.

Módulos destinados exclusivamente à consulta devem possuir somente as operações necessárias, como `find`, `findByUID`, aliases e filtros.

Não implemente `create`, `update` ou `delete` quando essas operações não fizerem parte da responsabilidade do módulo.

## 7. DTOs e Entities

### DTOs

- Representam os contratos de entrada e saída dos Usecases.
- Devem possuir tipagem explícita.
- Devem respeitar a nomenclatura já utilizada.
- Não devem conter regras de persistência.
- Não devem ser utilizados para contornar problemas de tipagem.

### Entities

- Representam as entidades do domínio.
- Devem encapsular suas propriedades conforme os padrões existentes.
- Devem respeitar os mapeamentos utilizados pelo TypeORM.
- Não devem assumir responsabilidades de Controllers ou Repositories.

Consulte Entities e DTOs existentes antes de criar novas estruturas.

## 8. Repositories

Repositories são responsáveis pelo acesso e pela persistência dos dados.

O projeto utiliza interfaces e implementações concretas.

Diretrizes:

- Defina contratos por interfaces.
- Mantenha a implementação de persistência separada da interface.
- Utilize TypeORM conforme os padrões existentes.
- Preserve a possibilidade de utilizar implementações em memória nos testes.
- Não coloque regras de negócio nos Repositories.
- Respeite os filtros de multi-tenancy.
- Evite consultas desnecessárias e carregamento excessivo de relacionamentos.

Nunca remova filtros de tenant para facilitar uma consulta.

## 9. Multi-tenancy e segurança

O sistema utiliza contexto de plataforma e membership para separar os dados e as permissões dos usuários.

Considere os seguintes conceitos existentes:

- `uid`
- `platformUID`
- `membershipUID`
- `role`

O contexto de autenticação utiliza a estrutura `AuthUser`.

Diretrizes:

- Nunca confie em identificadores de tenant enviados livremente pelo frontend.
- Utilize o contexto autenticado para determinar o escopo de acesso.
- Verifique o vínculo entre usuário, membership e plataforma.
- Preserve o isolamento dos dados entre plataformas.
- Não permita acesso a recursos de outra plataforma.
- Respeite as permissões associadas aos papéis de usuário.
- Não remova verificações de autorização para facilitar operações.

Toda nova operação que consulte ou modifique dados deve considerar o isolamento por plataforma.

## 10. Controllers, Routes e Factories

### Controllers

- Devem ser responsáveis pela comunicação HTTP.
- Devem encaminhar os dados necessários aos Usecases.
- Devem converter os resultados para respostas HTTP utilizando os mecanismos existentes.
- Não devem implementar regras de negócio.

### Routes

- Devem seguir os padrões de definição de endpoints existentes.
- Devem utilizar as factories correspondentes.
- Devem aplicar os middlewares necessários.
- Devem respeitar autenticação e autorização.

### Factories

- Devem centralizar a composição das dependências.
- Devem manter o desacoplamento entre as camadas.
- Devem seguir os padrões de injeção já utilizados.

## 11. Testes

O projeto utiliza Jest e possui uma estrutura de testes baseada em factories, builders e repositories em memória.

Antes de criar testes, consulte os testes de módulos semelhantes.

Diretrizes:

- Priorize testes unitários dos Usecases.
- Teste cenários de sucesso e falha.
- Teste regras de negócio.
- Teste validações e restrições de multi-tenancy.
- Utilize factories para criação dos dados de teste.
- Reutilize builders e setups existentes.
- Utilize os helpers compartilhados, como `expectSuccess` e `expectFailure`.
- Evite duplicação de configuração entre testes.
- Não utilize banco de dados real nos testes unitários quando houver implementação em memória disponível.

Não considere um teste válido apenas porque ele compila. Verifique também suas expectativas e cenários.

Ao modificar um Usecase, avalie os impactos nos testes existentes.

## 12. Tratamento de erros

Utilize as abstrações de erro existentes.

- `AppError`
- `AppErrorClass`
- `Result`
- `ResultFactory`

Diferencie falhas esperadas de negócio de exceções inesperadas.

Não exponha informações internas, stack traces ou detalhes sensíveis nas respostas HTTP.

Mantenha compatibilidade com o padrão de resposta da API.

Não crie novos formatos de resposta sem avaliar os contratos existentes e os impactos no frontend.

## 13. Banco de dados

O projeto utiliza PostgreSQL com TypeORM.

Diretrizes:

- Respeite os mapeamentos existentes.
- Evite alterações destrutivas.
- Não modifique migrations existentes sem autorização.
- Crie migrations para alterações estruturais necessárias.
- Preserve a integridade referencial.
- Avalie os impactos das alterações em Entities, Repositories, Seeds e Migrations.
- Não altere dados de produção.

## 14. Padrões de implementação

Antes de implementar uma funcionalidade:

1. Identifique o módulo correspondente.
2. Procure implementações semelhantes.
3. Compreenda os contratos existentes.
4. Identifique as dependências envolvidas.
5. Verifique os testes relacionados.
6. Planeje as alterações necessárias.

Durante a implementação:

- Reutilize abstrações existentes.
- Evite duplicação.
- Não introduza dependências sem justificativa.
- Não altere arquivos fora do escopo da tarefa.
- Preserve a compatibilidade entre módulos.
- Não implemente funcionalidades não solicitadas.

## 15. Validação das alterações

Após implementar alterações:

1. Execute a compilação do backend.
2. Execute os testes relacionados.
3. Verifique possíveis regressões.
4. Confira a tipagem TypeScript.
5. Verifique se os contratos existentes continuam compatíveis.

Se houver falhas preexistentes, diferencie-as dos problemas introduzidos pela alteração.

Nunca declare uma implementação concluída sem verificar os resultados disponíveis.

## 16. Restrições para o Copilot

O agente deve respeitar as seguintes restrições:

- Não modificar a arquitetura sem autorização.
- Não criar padrões paralelos aos existentes.
- Não remover funcionalidades existentes sem autorização.
- Não alterar contratos de API sem avaliar os impactos no frontend.
- Não modificar configurações globais sem justificativa.
- Não ignorar erros de compilação ou testes.
- Não inventar regras de negócio.
- Não implementar regras de avicultura sem especificação funcional ou técnica.
- Não realizar refatorações abrangentes quando a tarefa solicitar uma alteração pontual.

Quando houver dúvidas sobre regras de negócio ou decisões arquiteturais, solicite esclarecimentos antes de implementar.

## 17. Princípio fundamental

A prioridade é preservar a consistência arquitetural, a integridade dos dados, a segurança e a previsibilidade do ORGANVIN.

Toda implementação deve respeitar os padrões existentes e evoluir o projeto de maneira incremental.

O objetivo não é apenas produzir código funcional, mas manter um backend organizado, testável, desacoplado e sustentável.