# 9Flow

[🇬🇧 English](../../README.md) · [🇨🇳 简体中文](README.zh-CN.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇪🇸 Español](README.es.md) · [🇧🇷 Português (Brasil)](README.pt-BR.md) · [🇷🇺 Русский](README.ru.md) · [🇩🇪 Deutsch](README.de.md) · 🇫🇷 **Français** · [🇻🇳 Tiếng Việt](README.vi.md) · [🇮🇩 Bahasa Indonesia](README.id.md) · [🇹🇭 ไทย](README.th.md) · [🇵🇭 Filipino](README.fil.md)

**Montrez-le une fois à votre navigateur, lancez-le chaque jour.**

> [!NOTE]
> Cette traduction peut être en retard sur le README anglais, qui fait foi. Les améliorations par pull request sont les bienvenues.

9Flow est un navigateur gratuit et open source qui automatise le travail sur les sites web, écrit en Rust et conçu pour la communauté. Montrez-lui une tâche une fois, enregistrez les étapes sous forme de flux (Flow) et relancez ce flux chaque fois que vous en avez besoin. Sa mission est de transformer des étapes manuelles en étapes automatiques et précises, et de consommer moins de tokens d'IA lors des exécutions suivantes.

9Flow s'appelait auparavant 9Agent.

> **État :** premier prototype, pour macOS seulement à ce stade, à compiler depuis les sources. Windows est prévu. [Essayer le prototype](#try-the-prototype) indique ce qui fonctionne aujourd'hui.

## Comment ça marche

1. **Montrer :** ouvrez un site web et dites à l'agent quoi faire, avec vos propres mots. Il effectue chaque étape sur la page et vous corrigez celles qui sont fausses. Vous pouvez aussi construire un flux à la main.
2. **Enregistrer :** les étapes, vos instructions et vos corrections deviennent un flux.
3. **Exécuter :** lancez le flux vous-même, donnez-lui un horaire ou laissez un autre agent l'appeler. Les agents peuvent travailler dans plusieurs onglets à la fois, en suivant les étapes que vous avez définies.
4. **Partager :** empaquetez un flux pour que d'autres personnes puissent l'utiliser et l'adapter.

## Objectifs de conception

- **Des répétitions fidèles :** rejouer les étapes mémorisées et n'appeler le modèle d'IA que si nécessaire, pour que les exécutions suivantes consomment moins de tokens.
- **Un travail visible :** montrer chaque action dans le navigateur, avec un curseur distinct pour chaque agent.
- **Vous choisissez les autorisations :** vous décidez, pour chaque flux, quelles actions nécessitent votre accord. Un flux reçu de quelqu'un d'autre n'apporte pas ses propres autorisations.
- **Un navigateur indépendant :** s'appuyer sur le moteur web [Servo](https://servo.org), pas sur Chromium.
- **Des données locales :** garder les flux et les rapports sur votre appareil. Les pages qu'un agent lit sont envoyées au modèle d'IA que vous choisissez.

<a id="try-the-prototype"></a>

## Essayer le prototype

9Flow est un navigateur à part entière, basé sur [Servo](https://servo.org), un moteur web écrit principalement en Rust. Il n'utilise pas Chromium. Servo est encore jeune : certains sites s'affichent mal ou ne fonctionnent pas.

Il vous faut [Rust](https://www.rust-lang.org/tools/install), Xcode et CMake. La première compilation porte sur le moteur entier et prend un certain temps.

```bash
cargo run -- --run flows/demo.toml   # three scripted agents, no API key needed
cargo run                            # the browser; your flows are on every new tab
cargo run -- --home .                # the same, with the flows of this repository
```

Pour obtenir une application à placer dans le Dock, lancez `scripts/bundle-mac.sh` et faites glisser le `9Flow.app` obtenu dans Applications. Elle n'est signée que pour votre Mac, ne la transmettez donc pas encore.

Vos flux, rapports et réglages se trouvent dans `~/Library/Application Support/9Flow`. `--home` utilise un autre dossier.

L'interface existe pour l'instant en anglais et en vietnamien ; les boutons et options sont donc cités ici sous leur nom anglais.

- **La fenêtre** est celle d'un navigateur ordinaire : les onglets en haut, l'adresse en dessous, claire ou sombre selon votre système. Un nouvel onglet présente un champ de recherche et les flux de votre bot. Les boutons à côté de l'adresse ouvrent la liste des flux, montrent tous les onglets à la fois et mènent aux réglages. Le robot en haut à droite est votre bot ; cliquez dessus pour passer à un autre. Un petit curseur sur un onglet indique qu'un agent y travaille. Pour l'instant, les sites s'affichent toujours dans leur version claire, car le moteur rend les pages simples illisibles en mode sombre.
- **Montrer par le chat :** ouvrez un site web et cliquez sur la bulle ronde du robot. Dites quoi faire avec vos mots et dans votre langue ; l'agent montre chaque étape sur la page. Appuyez sur « Fix » (corriger) à une étape fausse et dites ce qu'il faut changer, puis enregistrez le tout comme flux. Une étape enregistrée garde ce que vous avez demandé, vos corrections, ce qui a été cliqué et ce à quoi cela a mené. Faites glisser la bulle vers le bord gauche ou droit, ou ouvrez le chat en pleine taille.
- **Trois emplacements pour le chat :** le choix se fait en haut du chat. « Float » (flottant) est une fenêtre par-dessus la page, « Right side » (à droite) partage la fenêtre par une ligne que vous pouvez déplacer, et « Own window » (fenêtre à part) donne au chat une fenêtre comme celle d'une autre application, à côté du navigateur ou sur un second écran. Elle montre la même conversation, et la fermer fait de nouveau flotter le chat. 9Flow retient votre choix. Fermé, le chat est la bulle.
- **Construire sous forme d'arbre :** appuyez sur « Edit the steps » (modifier les étapes) sous un flux, ou sur « Build by hand » (construire à la main), et faites glisser les étapes à leur place. Chaque étape a ses propres instructions et notes. Un flux peut se diviser selon une condition : l'IA décide, ou certains mots de la page décident, ce qui ne demande pas d'IA. Il peut aussi travailler dans cinq onglets à la fois au maximum et continuer quand tous ont fini. Une étape peut attendre, vous demander d'abord ou être ignorée si elle échoue. « Save and run » (enregistrer et lancer) l'exécute dans de vrais onglets, et les étapes identiques chaque jour sont apprises en chemin. « Undo » (annuler) revient sur n'importe quel changement.
- **Montrer, c'est faire :** pendant que vous montrez, l'agent agit sur le vrai site. Il demande quand même avant les clics comme acheter ou envoyer.
- **Les flux** sont des fichiers du dossier `flows` à cet emplacement : une page de départ et des étapes en mots simples pour chaque agent. Les agents d'un même flux travaillent en même temps, chacun dans son onglet avec son curseur.
- **Voir chaque étape :** cochez « Keep a picture of every step » (garder une image de chaque étape) sous un flux pour obtenir une page avec chaque étape, si elle a réussi, le temps qu'elle a pris et l'aspect du site à ce moment-là, y compris pour une exécution qui a échoué. C'est pratique pour tester un site web. Les images restent dans le dossier `proofs` et ne sont jamais envoyées.
- **Historique :** choisissez « History » (historique) dans le menu à côté de l'adresse, ou « See every run » (voir toutes les exécutions) sous un flux. Il liste toutes les exécutions, y compris celles qui sont planifiées, avec leur coût, chaque étape, la raison d'un échec, le rapport et, si vous les gardez, les images. Vous pouvez n'afficher qu'un bot, qu'un flux ou que les problèmes, et relancer un flux depuis cet écran. Les exécutions et leurs images sont supprimées après 30 jours, durée modifiable dans les réglages. Les rapports restent, ainsi que la dernière exécution réussie de chaque flux.
- **Bots :** 9Flow commence avec un seul bot, le bot principal. Cliquez sur le robot en haut à droite, puis sur « New bot » (nouveau bot) pour en ajouter un autre, par exemple un par compte ou par tâche. Chaque bot a ses propres cookies, connexions et données de sites, si bien que deux bots peuvent être connectés au même site sous deux identités, en même temps. Un flux appartient à un bot et s'exécute avec ses connexions : choisissez-le à côté de « Bot » sous le flux. Dès qu'il y en a deux, un point sur chaque onglet porte la couleur de son bot, et pointer l'onglet affiche le nom du bot.
  - Supprimer un bot efface définitivement ses connexions. Confiez d'abord ses flux à un autre bot.
  - « Save to a file » (enregistrer dans un fichier), sous « Manage » (gérer) dans le même menu, crée un fichier `.9bot` pour une sauvegarde ou un autre ordinateur, chiffré avec un mot de passe de votre choix : les flux de ce bot, vos réponses qu'ils contiennent et leurs horaires. Les connexions, les accords et les destinations d'envoi n'y figurent pas. « Add a bot from a file » (ajouter un bot depuis un fichier) montre le contenu avant l'ajout ; ses horaires restent en pause jusqu'à ce que vous les activiez, et vous devez vous reconnecter. Personne ne peut ouvrir le fichier sans le mot de passe.
  - L'appartenance d'un flux à un bot est notée dans `bots.toml`, jamais dans le fichier du flux : un flux que vous partagez ne transporte donc ni bot ni connexions.
- **Publicités et traqueurs :** « Block ads and trackers » (bloquer les publicités et les traqueurs), dans les réglages, empêche les pages de charger environ 100 000 hôtes connus. C'est désactivé au départ, car 9Flow récupère les listes sur easylist.to quand vous l'activez, puis tous les quatre jours.
- **Une autre source en cas d'échec :** marquez une étape comme pouvant échouer, divisez ensuite selon ce que montre la page, et laissez l'autre chemin ouvrir un second site.
- **Doux avec les sites web :** les onglets ouvrent les pages d'un même site à une seconde d'intervalle (modifiable dans les réglages). Quand un site signale trop de requêtes, tous les onglets s'en éloignent 30 secondes, puis 60, puis 120, avant que l'étape échoue. Face à un CAPTCHA, le flux s'arrête et un avis indique lequel vous attend ; 9Flow n'en résout ni n'en contourne jamais.
- **Appris une fois, répété sans IA :** une étape identique chaque jour est répétée de mémoire et ne consomme aucun token. « Ouvre l'article le moins cher » devient une règle, et une étape qui lit une liste retient l'emplacement de ses champs, comme le nom et le prix, s'ils redonnent exactement ce que l'IA a vu. L'IA n'est sollicitée que là où aucune règle ne convient, et pour rédiger le rapport à partir de ces quelques valeurs. Cochez « Report as plain tables » (rapport en tableaux simples) sous un flux pour vous passer de l'IA là aussi. Avec « Only what changed since the last run » (seulement ce qui a changé depuis la dernière exécution), un tel rapport ne contient que les lignes nouvelles et disparues, et une exécution qui n'en trouve aucune n'envoie rien. Si un bouton a disparu, ou si un clic ne mène plus au même endroit, l'IA refait cette seule étape et le flux retient la nouvelle façon de faire. Après chaque exécution, vous voyez sa durée, le nombre d'appels à l'IA et le nombre de tokens consommés. Cela vaut pour les flux faits d'étapes (`[[step]]`), ceux qu'enregistre l'apprentissage ; les flux écrits en `[[agent]]` utilisent toujours l'IA.
- **Horaires :** ouvrez « Schedule » (horaire) sous un flux et choisissez des heures, comme `09:00, 17:30`, ou un intervalle en minutes, ainsi que les jours. Vous y choisissez aussi ce qui se passe avant les étapes comme acheter ou envoyer : vous attendre, continuer ou refuser. Les flux s'exécutent tant que 9Flow est ouvert, avec ou sans fenêtre, et que l'ordinateur est éveillé. Une heure manquée de 12 heures au plus est rattrapée une fois. Un flux ne démarre jamais tant que sa dernière exécution est en cours, et ne recommence jamais depuis le début après un plantage.
- **En arrière-plan (Mac) :** fermez la fenêtre et 9Flow continue dans la barre des menus si un flux est planifié. Les flux planifiés s'y exécutent en silence. La fenêtre s'ouvre d'elle-même, sur le bon onglet et sans prendre le clavier, uniquement quand un flux échoue ou a besoin de vous, par exemple pour autoriser un achat. Pour regarder un flux, cochez « Show the window while it runs » (afficher la fenêtre pendant l'exécution). L'icône de la barre des menus indique ce qui est en cours et permet d'arrêter ou de quitter.
- **Lancer à l'ouverture de session (Mac) :** activez-le dans les réglages, et 9Flow démarre dans la barre des menus quand vous ouvrez votre session. C'est désactivé tant que vous ne l'avez pas fait. Les réglages proposent aussi « Keep the computer awake while a flow runs » (garder l'ordinateur éveillé pendant un flux). Cela ne peut pas réveiller un ordinateur en veille ni un ordinateur dont le capot est fermé.
- **Réseau lent ou absent :** une première page qui ne s'ouvre pas est retentée pendant une minute environ au maximum, puis l'exécution s'arrête et dit pourquoi, sans utiliser l'IA.
- **Envoyer le rapport :** sous un flux fait d'étapes, ajoutez une ou plusieurs destinations : un dossier, un webhook (Slack, Discord, n8n, Zapier, Make ou le vôtre) ou une application comme Slack, Gmail ou Google Sheets via [Composio](https://composio.dev). Vous choisissez la destination, le canal et le destinataire dans 9Flow ; ni un site web ni l'IA ne peuvent les changer. Enregistrer une destination vaut accord, les exécutions suivantes envoient donc sans demander. « Send a test » (envoyer un test) permet d'essayer d'abord. S'il n'est pas certain qu'un rapport soit arrivé, l'exécution le dit et ne l'envoie pas deux fois.
  - Composio est facultatif et c'est le service d'une autre entreprise : il détient vos connexions à ces applications et voit les rapports que vous envoyez par son intermédiaire. Il faut votre propre clé d'API, conservée dans le trousseau de macOS, et vous connectez les applications sur son site.
  - Les destinations sont conservées dans `sends.toml`, que seul votre compte utilisateur peut lire, et jamais dans le fichier du flux.
- **Partager un flux :** ouvrez « Share » (partager) sous un flux et enregistrez-le comme fichier `.9flow`. Remplacez ce qui varie d'une personne à l'autre, comme une ville, par un champ à remplir ; l'autre personne le complète. Le panneau montre quels sites le flux ouvre, ce qu'il saisit et sur quels boutons lourds de conséquences il appuie. Vos connexions, réponses, accords, horaire et destinations d'envoi ne sont jamais dans le fichier. Lisez-le avant de le donner : il contient bien vos étapes, avec vos propres mots.
- **Ajouter le flux de quelqu'un d'autre :** appuyez sur « Add a flow from a file » (ajouter un flux depuis un fichier) ou faites glisser le fichier sur la fenêtre. Vous voyez ce qu'il fait avant de l'ajouter. Il commence toujours avec « Ask me first » (me demander d'abord).
- **Exécutions précédentes :** chaque flux indique quand il s'est exécuté pour la dernière fois, s'il a réussi, ce qu'il a coûté et combien de ses dix dernières exécutions ont réussi. La liste complète est dans `runs.jsonl`.
- **Les connexions** sont conservées d'un démarrage à l'autre, dans le dossier `profile` pour le bot principal et dans `bots/` pour les autres, que seul votre compte utilisateur peut ouvrir. Sur un Mac, 9Flow les chiffre avec une clé qu'il garde dans votre trousseau. macOS peut demander si 9Flow a le droit d'utiliser cette clé, par exemple après une mise à jour : choisissez « Toujours autoriser ». Si vous refusez, 9Flow s'ouvre sans vos connexions et n'y touche pas. Sans la clé, par exemple sur un autre ordinateur, elles sont illisibles. Les rapports et les flux ne sont pas chiffrés. Les connexions d'une session qui a planté sont perdues, car elles sont enregistrées quand 9Flow se ferme.
- **Jamais deux fois :** si une page ne montre pas si une étape comme acheter ou envoyer a réussi, l'exécution s'arrête et vous prévient. Elle ne réessaie pas.
- **Les rapports** sont enregistrés en Markdown dans `reports/`.
- **Langues :** anglais et vietnamien, dans les réglages, sous « General » (général). 9Flow peut aussi suivre la langue de votre ordinateur. L'IA répond dans la langue où vous écrivez, quel que soit ce choix. Pour ajouter une langue, copiez `lang/vi.toml`, traduisez la partie droite et ajoutez une ligne à `ALL` dans `src/lang.rs` ; `cargo test` dit ce qui manque. Les fichiers de flux, les journaux et ce que reçoivent les agents extérieurs restent en anglais, et peut-être aussi les messages d'erreur des entreprises d'IA.
- **Modèles d'IA :** les réglages ont leur propre écran, dans le menu à côté de l'adresse. Sous « AI models » (modèles d'IA), vous choisissez qui travaille pour vous quand un flux a besoin d'un modèle : GPT, Claude, Gemini, Grok, DeepSeek, OpenRouter ou Ollama, et lequel de leurs modèles. Les listes viennent des fournisseurs eux-mêmes. Les pages qu'un agent lit sont envoyées au fournisseur choisi ; avec Ollama, elles restent sur votre ordinateur.
  - **GPT** utilise votre abonnement ChatGPT, sans clé d'API. Installez [Codex CLI](https://developers.openai.com/codex/cli), puis appuyez sur « Continue with ChatGPT » (continuer avec ChatGPT) : la page d'OpenAI elle-même s'ouvre dans votre navigateur, et Codex garde la connexion. 9Flow affiche le compte et la part de l'abonnement déjà utilisée.
  - **Les autres** demandent une clé d'API, que vous pouvez enregistrer dans le trousseau de macOS ou définir dans l'environnement (`ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `XAI_API_KEY`, `DEEPSEEK_API_KEY`, `OPENROUTER_API_KEY`). Chaque exécution est facturée sur votre compte chez eux.
  - **Ollama** n'a pas besoin de clé. Donnez à ses modèles un contexte de 32k ou plus. `OLLAMA_HOST` est respecté.
  - **Quand une limite est atteinte**, un autre fournisseur de votre choix peut prendre la suite, mais seulement si rien n'a encore été fait dans cette étape. Désactivé tant que vous n'en choisissez pas un.
- **Mouvement :** chaque flux est soit « Natural » (naturel : fluide, avec des pauses, facile à suivre), soit « Fast » (rapide), avec une vitesse de 0.5 à 3. Réglez-le dans le panneau ou dans le fichier du flux : `motion = { style = "fast", speed = 1.5 }`. C'est fait pour que vous puissiez regarder ; ce n'est pas un moyen de passer les contrôles anti-bots.
- **Vous décidez de ce qui exige un oui :** par défaut, un agent demande avant les clics comme acheter, envoyer ou supprimer. Sous « Permissions » (autorisations), choisissez pour chaque flux : « Ask me first » (me demander d'abord), « Never ask » (ne jamais demander : il achète et envoie de lui-même) ou « Read only » (lecture seule : il refuse ces étapes). Quand il demande, « Always in this Flow » (toujours dans ce flux) autorise désormais ce seul bouton sur ce site. Vos choix sont conservés dans `approvals.toml`, jamais dans le fichier du flux : un flux que vous donnez ou recevez ne les transporte donc pas.
- **Sites :** listez les sites qu'un flux peut ouvrir, ou laissez vide pour n'importe quel site public. Cela détermine quelles pages s'ouvrent, pas d'où une page charge ses images et ses scripts.
- **Toujours pareil :** les agents ne peuvent pas saisir de mots de passe ni de données de carte, ne peuvent pas atteindre votre ordinateur ni votre réseau local, et s'arrêtent devant un CAPTCHA pour que vous le remplissiez.

## L'utiliser depuis un autre agent

Les agents de votre ordinateur, comme Claude Code ou Codex, peuvent utiliser votre 9Flow : lister et lancer vos flux, étudier un site web, créer un flux, le tester, réparer une étape et le planifier. Ils travaillent dans le 9Flow en cours d'exécution, ou en démarrent un, et partagent donc sa fenêtre, vos connexions et vos décisions. Compilez-le d'abord avec `cargo build`, puis choisissez l'une des deux façons, ou les deux :

```bash
# as an MCP server
claude mcp add 9flow -- "$PWD/target/debug/9flow" mcp
codex mcp add 9flow -- "$PWD/target/debug/9flow" mcp

# from a terminal
target/debug/9flow help
```

[`skills/9flow`](../../skills/9flow/SKILL.md) apprend à un agent à s'en servir. Pour Claude Code, copiez ce dossier dans `~/.claude/skills/`.

- **C'est vous qui les laissez entrer.** La première fois qu'un agent se présente, 9Flow vous demande dans sa fenêtre. Dans les réglages, vous pouvez les laisser entrer sans demander, ou les laisser planifier des flux sans demander. Les agents se nomment eux-mêmes, un nom ne prouve donc rien.
- **Ensuite, les flux ne leur coûtent rien :** un agent montre chaque étape une fois, et 9Flow la répète de mémoire. C'est le modèle de l'agent qui réfléchit, donc créer un tel flux ne demande aucun autre compte d'IA.
- **Ce qui reste entre vos mains :** ce qu'un flux peut faire sans demander, et où il envoie son rapport. Un flux lancé par un agent demande toujours avant les étapes comme acheter ou envoyer, même si vous avez dit à 9Flow de ne pas demander pour ce flux. Il utilise en revanche les destinations d'envoi que vous avez choisies.
- Un agent a besoin de votre accord pour modifier un flux que vous avez créé. Toute modification retire le flux de son horaire, et un agent ne peut planifier qu'un flux qui a réussi un test depuis. Le panneau montre qui a créé un flux et qui l'a planifié.
- Les questions comme « Cliquer sur Acheter maintenant ? » apparaissent dans la fenêtre de 9Flow, et vous seul pouvez y répondre. Certains clients abandonnent une étape au bout d'une minute. Dans Codex, augmentez `tool_timeout_sec` pour ce serveur. Une étape abandonnée par le client est annulée, même si vous l'autorisez plus tard.
- Les adresses locales sont bloquées. Pour laisser un agent tester votre propre site, ajoutez `--allow http://localhost:3000`. `--site example.com` le limite à ce site, et `--read-only` lui fait refuser les étapes comme acheter ou envoyer. `--home FOLDER` utilise d'autres flux.
- Seuls les programmes de votre propre compte utilisateur peuvent entrer, par un fichier du dossier `profile`. Il n'y a aucun port réseau.

### Prévu

- **Exécuter d'autres agents dans 9Flow :** vous connectez les agents que vous utilisez déjà et les faites tourner dans le navigateur.
- **Windows,** et une application à télécharger au lieu de la compiler.

## Cas d'usage

- **Achats :** comparer produits, prix et avis entre boutiques, puis préparer ou passer une commande dans les limites que vous fixez
- **Prospection :** trouver des clients potentiels correspondant à un profil cible et les organiser en liste
- **Étude de marché :** recueillir et résumer des données de marché, des tendances et des avis de clients
- **Analyse de la concurrence :** suivre et comparer les produits, les prix et les messages des concurrents
- **Test de logiciels et de sites web :** dérouler des parcours utilisateur, vérifier formulaires et liens, et signaler les problèmes avec les étapes pour les reproduire
- **Travail répétitif dans plusieurs onglets :** envoyer des formulaires sur plusieurs sites, organiser des voyages et préparer des candidatures

## Limites connues

Les agents de navigation peuvent mal lire des mises en page complexes, répéter des étapes ou s'arrêter devant un CAPTCHA. Des pages malveillantes peuvent aussi tenter de prendre le contrôle d'un agent (injection de prompt). Servo est encore jeune : certains sites peuvent s'afficher mal ou ne pas fonctionner. Testez un nouveau flux sous vos yeux avant de le laisser tourner seul, surtout s'il envoie, publie ou paie quelque chose.

Quand vous recueillez des données sur des personnes ou des entreprises, respectez les conditions de chaque site et les lois applicables sur la vie privée. Ne testez que des sites et logiciels qui vous appartiennent ou que vous avez l'autorisation de tester.

## Communauté

9Flow est un projet communautaire, pas un produit commercial. Les idées, les signalements de bugs et les contributions sont les bienvenus via [GitHub Issues](https://github.com/9ECO/9Flow/issues) et les pull requests.

## Développement

9Flow utilise [Rust](https://www.rust-lang.org/tools/install) et Cargo. Voir [Essayer le prototype](#try-the-prototype) pour le compiler. Lancez `cargo test` et `cargo clippy` avant d'envoyer une modification. Ce qui a été décidé, testé et laissé ouvert se trouve dans [docs/uss/servo-prototype.md](../uss/servo-prototype.md).

## Licence

Publié sous [licence MIT](../../LICENSE). Servo est un projet distinct sous [MPL 2.0](../../vendor/LICENSE-MPL-2.0). Les quatre parties de Servo que 9Flow modifie, avec ces modifications, se trouvent dans [vendor](../../vendor) sous cette licence, et non sous MIT.
