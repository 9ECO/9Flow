# 9Flow

[🇬🇧 English](../../README.md) · [🇨🇳 简体中文](README.zh-CN.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇪🇸 Español](README.es.md) · 🇧🇷 **Português (Brasil)** · [🇷🇺 Русский](README.ru.md) · [🇩🇪 Deutsch](README.de.md) · [🇫🇷 Français](README.fr.md) · [🇻🇳 Tiếng Việt](README.vi.md) · [🇮🇩 Bahasa Indonesia](README.id.md) · [🇹🇭 ไทย](README.th.md) · [🇵🇭 Filipino](README.fil.md)

**Ensine seu navegador uma vez e execute todos os dias.**

> [!NOTE]
> Esta tradução pode estar atrás do README em inglês, que é a fonte oficial. Melhorias via pull request são bem-vindas.

O 9Flow é um navegador gratuito e de código aberto para automatizar o trabalho em sites, escrito em Rust e feito para a comunidade. Mostre uma tarefa uma vez, salve as etapas como um fluxo (Flow) e execute esse fluxo de novo sempre que precisar. A missão dele é transformar etapas manuais em etapas automáticas e precisas, e gastar menos tokens de IA nas execuções seguintes.

O 9Flow se chamava 9Agent.

> **Status:** protótipo inicial, por enquanto só para macOS, compilado a partir do código-fonte. A versão para Windows está planejada. [Experimente o protótipo](#try-the-prototype) diz o que já funciona.

## Como funciona

1. **Ensine:** abra um site e diga ao agente o que fazer com suas próprias palavras. Ele realiza cada etapa na página, e você corrige as que estiverem erradas. Você também pode montar um fluxo à mão.
2. **Salve:** as etapas, suas instruções e suas correções viram um fluxo.
3. **Execute:** inicie o fluxo você mesmo, agende-o ou deixe outro agente chamá-lo. Os agentes podem trabalhar em várias abas ao mesmo tempo, seguindo as etapas que você definiu.
4. **Compartilhe:** empacote um fluxo para que outras pessoas possam usá-lo e adaptá-lo.

## Objetivos do projeto

- **Repetições precisas:** reproduzir as etapas lembradas e chamar o modelo de IA só quando necessário, para que as execuções seguintes gastem menos tokens.
- **Trabalho visível:** mostrar cada ação no navegador, com um cursor separado para cada agente.
- **Você escolhe as permissões:** você decide, em cada fluxo, quais ações precisam da sua aprovação. Um fluxo recebido de outra pessoa não traz permissões próprias.
- **Um navegador independente:** construído sobre o motor web [Servo](https://servo.org), não sobre o Chromium.
- **Dados locais:** fluxos e relatórios ficam no seu dispositivo. As páginas que um agente lê são enviadas ao modelo de IA que você escolher.

<a id="try-the-prototype"></a>

## Experimente o protótipo

O 9Flow é um navegador próprio sobre o [Servo](https://servo.org), um motor web escrito principalmente em Rust. Ele não usa o Chromium. O Servo ainda é jovem, então alguns sites aparecem errados ou não funcionam.

Você precisa de [Rust](https://www.rust-lang.org/tools/install), Xcode e CMake. A primeira compilação inclui o motor inteiro e demora um pouco.

```bash
cargo run -- --run flows/demo.toml   # three scripted agents, no API key needed
cargo run                            # the browser; your flows are on every new tab
cargo run -- --home .                # the same, with the flows of this repository
```

Para ter um aplicativo no Dock, execute `scripts/bundle-mac.sh` e arraste o `9Flow.app` gerado para Aplicativos. Ele é assinado só para o seu Mac, então ainda não o repasse.

Seus fluxos, relatórios e ajustes ficam em `~/Library/Application Support/9Flow`. `--home` usa outra pasta.

A interface está hoje em inglês e vietnamita, por isso os botões e opções aparecem aqui com o nome em inglês.

- **A janela** é a de um navegador normal: abas em cima, o endereço embaixo, clara ou escura conforme o sistema. Uma nova aba tem um campo de busca e os fluxos do seu bot. Os botões ao lado do endereço abrem a lista de fluxos, mostram todas as abas de uma vez e levam aos ajustes. O robô no canto superior direito é o seu bot; clique nele para mudar para outro. Um pequeno cursor em uma aba indica que um agente trabalha ali. Por enquanto, os sites sempre aparecem na versão clara, porque no modo escuro o motor deixa páginas simples ilegíveis.
- **Ensinar por chat:** abra um site e clique no balão redondo do robô. Diga o que fazer com suas palavras e no seu idioma; o agente mostra cada etapa na página. Pressione "Fix" (corrigir) em uma etapa errada e diga o que mudar; depois salve tudo como um fluxo. Uma etapa salva guarda o que você pediu, suas correções, o que foi clicado e no que isso resultou. Arraste o balão para a borda esquerda ou direita, ou abra o chat em tamanho cheio.
- **Três lugares para o chat:** escolha no topo dele. "Float" (flutuante) é uma janela sobre a página, "Right side" (lado direito) divide a janela com uma linha que você pode arrastar, e "Own window" (janela própria) dá ao chat uma janela como a de outro aplicativo, ao lado do navegador ou em uma segunda tela. Ela mostra a mesma conversa e, ao ser fechada, o chat volta a flutuar. O 9Flow lembra sua escolha. Fechado, o chat é o balão.
- **Monte como uma árvore:** pressione "Edit the steps" (editar as etapas) abaixo de um fluxo, ou "Build by hand" (montar à mão), e arraste as etapas para o lugar. Cada etapa tem suas próprias instruções e notas. Um fluxo pode se dividir por condição: a IA decide, ou certas palavras na página decidem, o que não precisa de IA. Ele também pode trabalhar em até cinco abas ao mesmo tempo e continuar quando todas terminarem. Uma etapa pode esperar, perguntar a você antes ou ser pulada se não funcionar. "Save and run" (salvar e executar) o executa em abas reais, e as etapas que são iguais todos os dias são aprendidas no caminho. "Undo" (desfazer) reverte qualquer alteração.
- **Mostrar é fazer:** enquanto você ensina, o agente age no site real. Mesmo assim, ele pergunta antes de cliques como comprar ou enviar.
- **Fluxos** são arquivos na pasta `flows` desse local: uma página inicial e etapas em palavras simples para cada agente. Os agentes de um fluxo trabalham ao mesmo tempo, cada um na sua aba e com seu cursor.
- **Veja cada etapa:** marque "Keep a picture of every step" (guardar uma imagem de cada etapa) abaixo de um fluxo para ter uma página com cada etapa, se funcionou, quanto demorou e como o site estava naquele momento, também em uma execução que falhou. É bom para testar um site. As imagens ficam na pasta `proofs` e nunca são enviadas.
- **Histórico:** escolha "History" (histórico) no menu ao lado do endereço, ou "See every run" (ver todas as execuções) abaixo de um fluxo. Ele lista todas as execuções, inclusive as agendadas, com o custo, cada etapa, o motivo da falha, o relatório e, se você as guardar, as imagens. Você pode mostrar só um bot, um fluxo ou só os problemas, e executar um fluxo de novo a partir dali. As execuções e suas imagens são apagadas após 30 dias, prazo que você pode mudar nos ajustes. Os relatórios ficam, assim como a última execução bem-sucedida de cada fluxo.
- **Bots:** o 9Flow começa com um bot, o principal. Clique no robô no canto superior direito e depois em "New bot" (novo bot) para adicionar outro, por exemplo um para cada conta ou cada trabalho. Cada bot tem seus próprios cookies, logins e dados de sites, então dois bots podem estar conectados ao mesmo site como pessoas diferentes, ao mesmo tempo. Um fluxo pertence a um bot e roda com os logins dele: escolha ao lado de "Bot" abaixo do fluxo. Assim que houver dois, um ponto em cada aba tem a cor do bot dela, e apontar para a aba mostra o nome do bot.
  - Remover um bot apaga os logins dele de vez. Passe antes os fluxos para outro bot.
  - "Save to a file" (salvar em um arquivo), em "Manage" (gerenciar) no mesmo menu, cria um arquivo `.9bot` para backup ou para outro computador, criptografado com uma senha que você escolhe: os fluxos deste bot, suas respostas neles e seus agendamentos. Logins, aprovações e destinos de envio ficam de fora. "Add a bot from a file" (adicionar um bot de um arquivo) mostra o que há nele antes de adicionar; os agendamentos ficam pausados até você ativá-los, e você entra nas contas de novo. Ninguém consegue abrir o arquivo sem a senha.
  - Qual fluxo pertence a qual bot fica em `bots.toml`, nunca no arquivo do fluxo, então um fluxo que você compartilha não leva nem bot nem logins.
- **Anúncios e rastreadores:** "Block ads and trackers" (bloquear anúncios e rastreadores), nos ajustes, impede que as páginas carreguem cerca de 100.000 hosts conhecidos. Começa desligado, porque o 9Flow busca as listas em easylist.to quando você o liga e, depois, a cada quatro dias.
- **Outra fonte quando uma falha:** marque uma etapa como uma que pode falhar, divida conforme o que a página mostra e deixe o outro caminho abrir um segundo site.
- **Gentil com os sites:** as abas abrem páginas de um mesmo site com um segundo de intervalo (mude nos ajustes). Quando um site diz que houve solicitações demais, todas as abas se afastam dele por 30 segundos, depois 60, depois 120, antes de a etapa falhar. Diante de um CAPTCHA, o fluxo para e um aviso diz qual deles espera por você; o 9Flow nunca resolve nem contorna um.
- **Aprendido uma vez, repetido sem IA:** uma etapa que é igual todos os dias é repetida de memória e não gasta tokens. "Abrir o item mais barato" vira uma regra, e uma etapa que lê uma lista guarda a posição dos campos, como nome e preço, se eles devolverem exatamente o que a IA viu. A IA só é consultada onde nenhuma regra serve e para escrever o relatório a partir desses poucos valores. Marque "Report as plain tables" (relatório em tabelas simples) abaixo de um fluxo para dispensar a IA nisso também. Com "Only what changed since the last run" (só o que mudou desde a última execução), esse relatório traz apenas linhas novas e perdidas, e uma execução que não encontra nenhuma não envia nada. Se um botão sumiu, ou um clique não leva aonde levava, a IA refaz só aquela etapa e o fluxo guarda o novo caminho. Depois de cada execução, você vê quanto tempo levou, quantas vezes a IA foi chamada e quantos tokens gastou. Isso vale para fluxos feitos de etapas (`[[step]]`), que é o que o ensino salva; fluxos escritos como `[[agent]]` sempre usam a IA.
- **Agendamentos:** abra "Schedule" (agendamento) abaixo de um fluxo e escolha horários, como `09:00, 17:30`, ou a cada quantos minutos, e os dias. Ali você também escolhe o que acontece antes de etapas como comprar ou enviar: esperar você, seguir em frente ou recusar. Os fluxos rodam enquanto o 9Flow está aberto, com ou sem janela, e o computador está acordado. Um horário perdido há até 12 horas é compensado uma vez. Um fluxo nunca começa enquanto sua última execução ainda está em andamento, e nunca recomeça do zero depois de uma falha do programa.
- **Em segundo plano (Mac):** feche a janela e o 9Flow continua na barra de menus se houver um fluxo agendado. Os fluxos agendados rodam ali em silêncio. A janela se abre sozinha, na aba certa e sem tomar o teclado, só quando um fluxo falha ou precisa de você, por exemplo para permitir uma compra. Para assistir a um fluxo, marque "Show the window while it runs" (mostrar a janela durante a execução). O ícone na barra de menus diz o que está rodando e permite parar ou sair.
- **Abrir ao iniciar a sessão (Mac):** ligue nos ajustes, e o 9Flow abre na barra de menus quando você entra no computador. Fica desligado até você ligar. Os ajustes também têm "Keep the computer awake while a flow runs" (manter o computador acordado enquanto um fluxo roda). Ele não consegue acordar um computador em repouso nem um com a tampa fechada.
- **Rede lenta ou ausente:** uma primeira página que não abre é tentada de novo por até cerca de um minuto; depois a execução para e diz o motivo, sem usar a IA.
- **Enviar o relatório:** abaixo de um fluxo feito de etapas, adicione um ou mais destinos: uma pasta, um webhook (Slack, Discord, n8n, Zapier, Make ou o seu próprio) ou um aplicativo como Slack, Gmail ou Google Sheets pelo [Composio](https://composio.dev). Você escolhe o destino, o canal e o destinatário no 9Flow; um site ou a IA não podem mudá-los. Salvar um destino é a sua aprovação, então as execuções seguintes enviam sem perguntar. "Send a test" (enviar um teste) experimenta antes. Se não estiver claro se um relatório chegou, a execução avisa e não o envia duas vezes.
  - O Composio é opcional e é um serviço de outra empresa: ele guarda seus logins nesses aplicativos e vê os relatórios que você envia por ele. Precisa da sua própria chave de API, guardada nas Chaves do macOS, e você conecta os aplicativos no site dele.
  - Os destinos ficam em `sends.toml`, que só a sua conta de usuário pode ler, e nunca no arquivo do fluxo.
- **Compartilhar um fluxo:** abra "Share" (compartilhar) abaixo de um fluxo e salve-o como arquivo `.9flow`. Troque o que varia de pessoa para pessoa, como uma cidade, por um campo de entrada; a outra pessoa o preenche. O painel mostra quais sites o fluxo abre, o que ele digita e quais botões com consequências ele pressiona. Seus logins, respostas, aprovações, agendamento e destinos de envio nunca estão no arquivo. Leia-o antes de passar adiante: ele contém, sim, suas etapas com suas próprias palavras.
- **Adicionar o fluxo de outra pessoa:** pressione "Add a flow from a file" (adicionar um fluxo de um arquivo) ou arraste o arquivo para a janela. Você vê o que ele faz antes de adicioná-lo. Ele sempre começa com "Ask me first" (perguntar antes).
- **Execuções anteriores:** cada fluxo mostra quando rodou pela última vez, se funcionou, quanto custou e quantas das últimas dez execuções funcionaram. A lista completa está em `runs.jsonl`.
- **Os logins** são mantidos entre uma abertura e outra na pasta `profile` para o bot principal e em `bots/` para os demais, que só a sua conta de usuário pode abrir. No Mac, o 9Flow os criptografa com uma chave que guarda nas suas Chaves. O macOS pode perguntar se o 9Flow pode usar essa chave, por exemplo após uma atualização: escolha "Permitir Sempre". Se você disser não, o 9Flow abre sem seus logins e os deixa intactos. Sem a chave, por exemplo em outro computador, não é possível lê-los. Relatórios e fluxos não são criptografados. Os logins de uma sessão que travou se perdem, porque são salvos quando o 9Flow é encerrado.
- **Nunca duas vezes:** se uma página não mostra se uma etapa como comprar ou enviar funcionou, a execução para e avisa você. Ela não tenta de novo.
- **Os relatórios** são salvos em Markdown em `reports/`.
- **Idiomas:** inglês e vietnamita, nos ajustes, em "General" (geral). Também é possível seguir o idioma do computador. A IA responde no idioma em que você escreve, seja qual for a escolha ali. Para adicionar um idioma, copie `lang/vi.toml`, traduza o lado direito e acrescente uma linha a `ALL` em `src/lang.rs`; o `cargo test` diz o que falta. Arquivos de fluxo, logs e o que os agentes externos recebem continuam em inglês, e talvez também as mensagens de erro das empresas de IA.
- **Modelos de IA:** os ajustes têm uma tela própria, no menu ao lado do endereço. Em "AI models" (modelos de IA) você escolhe quem trabalha para você quando um fluxo precisa de um modelo: GPT, Claude, Gemini, Grok, DeepSeek, OpenRouter ou Ollama, e qual dos modelos deles. As listas vêm dos próprios provedores. As páginas que um agente lê são enviadas ao provedor que você escolher; com o Ollama, elas ficam no seu computador.
  - **GPT** usa o seu plano do ChatGPT, sem chave de API. Instale o [Codex CLI](https://developers.openai.com/codex/cli) e pressione "Continue with ChatGPT" (continuar com o ChatGPT): a página da própria OpenAI abre no seu navegador, e o Codex guarda o login. O 9Flow mostra a conta e quanto do plano foi usado.
  - **Os outros** usam uma chave de API, que você pode salvar nas Chaves do macOS ou definir no ambiente (`ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `XAI_API_KEY`, `DEEPSEEK_API_KEY`, `OPENROUTER_API_KEY`). Cada execução é cobrada na sua conta com eles.
  - **Ollama** não precisa de chave. Dê aos modelos um contexto de 32k ou mais. `OLLAMA_HOST` é respeitado.
  - **Quando um limite é atingido**, outro provedor que você escolher pode continuar, mas só se nada tiver sido feito ainda naquela etapa. Fica desligado até você escolher um.
- **Movimento:** cada fluxo é "Natural" (suave, com pausas, fácil de acompanhar) ou "Fast" (rápido), com velocidade de 0.5 a 3. Defina no painel ou no arquivo do fluxo: `motion = { style = "fast", speed = 1.5 }`. Ele existe para você assistir; não é um jeito de passar por verificações contra bots.
- **Você decide o que precisa de um sim:** por padrão, um agente pergunta antes de cliques como comprar, enviar ou excluir. Em "Permissions" (permissões), escolha para cada fluxo: "Ask me first" (perguntar antes), "Never ask" (nunca perguntar: ele compra e envia sozinho) ou "Read only" (somente leitura: ele recusa essas etapas). Quando ele pergunta, "Always in this Flow" (sempre neste fluxo) permite aquele único botão naquele site dali em diante. Suas escolhas ficam em `approvals.toml`, nunca no arquivo do fluxo, então um fluxo que você dá ou recebe não as carrega.
- **Sites:** liste os sites que um fluxo pode abrir, ou deixe vazio para qualquer site público. Isso decide quais páginas abrem, não de onde uma página carrega suas imagens e scripts.
- **Sempre igual:** os agentes não podem preencher senhas nem dados de cartão, não têm acesso ao seu computador nem à sua rede local, e param em um CAPTCHA para você completar.

## Use a partir de outro agente

Agentes no seu computador, como Claude Code ou Codex, podem usar o seu 9Flow: listar e executar seus fluxos, estudar um site, criar um fluxo, testá-lo, consertar uma etapa e agendá-lo. Eles trabalham no 9Flow que está em execução, ou iniciam um, então compartilham a janela, seus logins e suas decisões. Compile primeiro com `cargo build` e depois escolha uma das formas, ou as duas:

```bash
# as an MCP server
claude mcp add 9flow -- "$PWD/target/debug/9flow" mcp
codex mcp add 9flow -- "$PWD/target/debug/9flow" mcp

# from a terminal
target/debug/9flow help
```

[`skills/9flow`](../../skills/9flow/SKILL.md) ensina um agente a trabalhar com ele. Para o Claude Code, copie essa pasta para `~/.claude/skills/`.

- **Você os deixa entrar.** Na primeira vez que um agente chega, o 9Flow pergunta a você na janela dele. Nos ajustes, você pode deixá-los entrar sem perguntar, ou deixar que agendem fluxos sem perguntar. Os agentes dão nome a si mesmos, então um nome não prova nada.
- **Depois, os fluxos não custam nada a eles:** um agente mostra cada etapa uma vez, e o 9Flow a repete de memória. Quem pensa é o modelo do próprio agente, então criar um fluxo assim não exige outra conta de IA.
- **O que continua com você:** o que um fluxo pode fazer sem perguntar e para onde envia o relatório. Um fluxo iniciado por um agente sempre pergunta antes de etapas como comprar ou enviar, mesmo que você tenha dito ao 9Flow para não perguntar naquele fluxo. Ele usa, sim, os destinos de envio que você escolheu.
- Um agente precisa do seu sim para alterar um fluxo que você fez. Qualquer alteração tira o fluxo do agendamento, e um agente só pode agendar um fluxo que tenha funcionado em um teste desde então. O painel mostra quem fez um fluxo e quem o agendou.
- Perguntas como "Clicar em Comprar agora?" aparecem na janela do 9Flow, e só você pode respondê-las ali. Alguns clientes desistem de uma etapa depois de um minuto. No Codex, aumente `tool_timeout_sec` para este servidor. Uma etapa da qual o cliente desistiu é descartada, mesmo que você a permita depois.
- Endereços locais são bloqueados. Para deixar um agente testar o seu próprio site, adicione `--allow http://localhost:3000`. `--site example.com` o limita a esse site, e `--read-only` faz com que recuse etapas como comprar ou enviar. `--home FOLDER` usa outros fluxos.
- Só programas da sua própria conta de usuário podem entrar, por meio de um arquivo na pasta `profile`. Não há porta de rede.

### Planejado

- **Executar outros agentes dentro do 9Flow:** você conecta os agentes que já usa e os executa no navegador.
- **Windows,** e um aplicativo para baixar em vez de compilar.

## Casos de uso

- **Compras:** comparar produtos, preços e avaliações entre lojas e depois preparar ou fazer um pedido dentro das permissões que você definir
- **Geração de leads:** encontrar clientes em potencial que correspondam a um perfil e organizá-los em uma lista
- **Pesquisa de mercado:** coletar e resumir dados de mercado, tendências e opiniões de clientes
- **Análise da concorrência:** acompanhar e comparar produtos, preços e mensagens dos concorrentes
- **Teste de software e sites:** percorrer fluxos de usuário, verificar formulários e links e relatar problemas com as etapas para reproduzi-los
- **Trabalho repetitivo em várias abas:** enviar formulários em vários sites, planejar viagens e preparar candidaturas a vagas

## Limites conhecidos

Agentes de navegador podem interpretar mal layouts complexos, repetir etapas ou parar em um CAPTCHA. Páginas maliciosas também podem tentar assumir o controle de um agente (injeção de prompt). O Servo ainda é jovem, então alguns sites podem aparecer errados ou não funcionar. Teste um fluxo novo enquanto observa, antes de deixá-lo rodar sozinho, principalmente se ele envia, publica ou paga alguma coisa.

Ao coletar dados sobre pessoas ou empresas, siga os termos de cada site e as leis de privacidade aplicáveis. Teste apenas sites e softwares que sejam seus ou que você tenha permissão para testar.

## Comunidade

O 9Flow é um projeto da comunidade, não um produto comercial. Ideias, relatos de bugs e contribuições são bem-vindos em [GitHub Issues](https://github.com/9ECO/9Flow/issues) e por pull requests.

## Desenvolvimento

O 9Flow usa [Rust](https://www.rust-lang.org/tools/install) e Cargo. Veja [Experimente o protótipo](#try-the-prototype) para compilá-lo. Execute `cargo test` e `cargo clippy` antes de enviar uma alteração. O que foi decidido, testado e deixado em aberto está em [docs/uss/servo-prototype.md](../uss/servo-prototype.md).

## Licença

Publicado sob a [Licença MIT](../../LICENSE). O Servo é um projeto separado sob a [MPL 2.0](../../vendor/LICENSE-MPL-2.0). As quatro partes dele que o 9Flow altera, com essas alterações, estão em [vendor](../../vendor) sob essa licença, não sob a MIT.
