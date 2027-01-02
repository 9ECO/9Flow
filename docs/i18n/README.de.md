# 9Flow

[🇬🇧 English](../../README.md) · [🇨🇳 简体中文](README.zh-CN.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇪🇸 Español](README.es.md) · [🇧🇷 Português (Brasil)](README.pt-BR.md) · [🇷🇺 Русский](README.ru.md) · 🇩🇪 **Deutsch** · [🇫🇷 Français](README.fr.md) · [🇻🇳 Tiếng Việt](README.vi.md) · [🇮🇩 Bahasa Indonesia](README.id.md) · [🇹🇭 ไทย](README.th.md) · [🇵🇭 Filipino](README.fil.md)

**Bring es deinem Browser einmal bei und lass es jeden Tag laufen.**

> [!NOTE]
> Diese Übersetzung kann hinter dem englischen README zurückliegen, das die maßgebliche Quelle ist. Verbesserungen per Pull Request sind willkommen.

9Flow ist ein kostenloser Open-Source-Browser, der Arbeit auf Websites automatisiert, in Rust geschrieben und für die Community gemacht. Zeig ihm eine Aufgabe einmal, speichere die Schritte als Ablauf (Flow) und führe ihn wieder aus, wann immer du ihn brauchst. Sein Ziel ist es, Handarbeit in automatische, genaue Schritte zu verwandeln und bei späteren Läufen weniger KI-Token zu verbrauchen.

9Flow hieß früher 9Agent.

> **Status:** früher Prototyp, bisher nur für macOS, aus dem Quellcode gebaut. Windows ist geplant. Was heute funktioniert, steht unter [Den Prototyp ausprobieren](#try-the-prototype).

## So funktioniert es

1. **Beibringen:** Öffne eine Website und sag dem Agenten in deinen eigenen Worten, was zu tun ist. Er führt jeden Schritt auf der Seite aus, und du korrigierst, was falsch ist. Du kannst einen Ablauf auch von Hand bauen.
2. **Speichern:** Die Schritte, deine Anweisungen und deine Korrekturen werden zu einem Ablauf.
3. **Ausführen:** Starte den Ablauf selbst, gib ihm einen Zeitplan oder lass ihn von einem anderen Agenten aufrufen. Agenten können in mehreren Tabs gleichzeitig arbeiten und folgen den Schritten, die du festgelegt hast.
4. **Teilen:** Verpacke einen Ablauf, damit andere ihn nutzen und anpassen können.

## Designziele

- **Genaue Wiederholungen:** gemerkte Schritte abspielen und das KI-Modell nur bei Bedarf aufrufen, damit spätere Läufe weniger Token verbrauchen.
- **Sichtbare Arbeit:** jede Aktion im Browser zeigen, mit einem eigenen Mauszeiger für jeden Agenten.
- **Du wählst die Berechtigungen:** Du entscheidest für jeden Ablauf, welche Aktionen deine Zustimmung brauchen. Ein Ablauf, den du von jemand anderem bekommst, bringt keine eigenen Berechtigungen mit.
- **Ein unabhängiger Browser:** auf der Web-Engine [Servo](https://servo.org) aufbauen, nicht auf Chromium.
- **Lokale Daten:** Abläufe und Berichte bleiben auf deinem Gerät. Seiten, die ein Agent liest, gehen an das KI-Modell, das du wählst.

<a id="try-the-prototype"></a>

## Den Prototyp ausprobieren

9Flow ist ein eigener Browser auf Basis von [Servo](https://servo.org), einer überwiegend in Rust geschriebenen Web-Engine. Er verwendet kein Chromium. Servo ist noch jung, deshalb sehen manche Websites falsch aus oder funktionieren nicht.

Du brauchst [Rust](https://www.rust-lang.org/tools/install), Xcode und CMake. Der erste Build kompiliert die ganze Engine und dauert eine Weile.

```bash
cargo run -- --run flows/demo.toml   # three scripted agents, no API key needed
cargo run                            # the browser; your flows are on every new tab
cargo run -- --home .                # the same, with the flows of this repository
```

Für eine App im Dock führe `scripts/bundle-mac.sh` aus und zieh die erzeugte `9Flow.app` in den Ordner „Programme“. Sie ist nur für deinen eigenen Mac signiert, gib sie also noch nicht weiter.

Deine Abläufe, Berichte und Einstellungen liegen in `~/Library/Application Support/9Flow`. Mit `--home` nimmst du einen anderen Ordner.

Die Oberfläche gibt es derzeit auf Englisch und Vietnamesisch, daher stehen Schaltflächen und Optionen hier mit ihrem englischen Namen.

- **Das Fenster** ist das eines normalen Browsers: Tabs oben, darunter die Adresse, hell oder dunkel wie dein System. Ein neuer Tab hat ein Suchfeld und die Abläufe deines Bots. Schaltflächen neben der Adresse öffnen die Liste der Abläufe, zeigen alle Tabs auf einmal und führen zu den Einstellungen. Der Roboter oben rechts ist dein Bot; klick darauf, um zu einem anderen zu wechseln. Ein kleiner Mauszeiger auf einem Tab zeigt, dass dort ein Agent arbeitet. Websites erscheinen vorerst immer in ihrer hellen Fassung, weil die Engine einfache Seiten im Dunkeln unlesbar macht.
- **Beibringen per Chat:** Öffne eine Website und klick auf die runde Roboterblase. Sag in deinen Worten und deiner Sprache, was zu tun ist; der Agent zeigt jeden Schritt auf der Seite. Drück bei einem falschen Schritt auf „Fix“ (korrigieren), sag, was anders sein soll, und speichere dann alles als Ablauf. Ein gespeicherter Schritt behält, was du verlangt hast, deine Korrekturen, was angeklickt wurde und wohin das führte. Zieh die Blase an den linken oder rechten Rand oder öffne den Chat in voller Größe.
- **Drei Plätze für den Chat:** Du wählst oben im Chat. „Float“ (schwebend) ist ein Fenster über der Seite, „Right side“ (rechte Seite) teilt das Fenster mit einer verschiebbaren Linie, und „Own window“ (eigenes Fenster) gibt dem Chat ein Fenster wie das einer anderen App, neben dem Browser oder auf einem zweiten Bildschirm. Es zeigt dieselbe Unterhaltung, und wenn du es schließt, schwebt der Chat wieder. 9Flow merkt sich deine Wahl. Geschlossen ist der Chat die Blase.
- **Als Baum bauen:** Drück unter einem Ablauf auf „Edit the steps“ (Schritte bearbeiten) oder auf „Build by hand“ (von Hand bauen) und zieh die Schritte an ihren Platz. Jeder Schritt hat eigene Anweisungen und Notizen. Ein Ablauf kann sich nach einer Bedingung teilen: Die KI entscheidet, oder bestimmte Wörter auf der Seite, wofür keine KI nötig ist. Er kann auch in bis zu fünf Tabs gleichzeitig arbeiten und weitermachen, wenn alle fertig sind. Ein Schritt kann warten, dich vorher fragen oder übersprungen werden, wenn er nicht klappt. „Save and run“ (speichern und ausführen) lässt den Ablauf in echten Tabs laufen, und Schritte, die jeden Tag gleich sind, werden dabei gelernt. „Undo“ (rückgängig) nimmt jede Änderung zurück.
- **Zeigen heißt tun:** Während du etwas beibringst, handelt der Agent auf der echten Website. Vor Klicks wie Kaufen oder Senden fragt er trotzdem.
- **Abläufe** sind Dateien im Ordner `flows` an diesem Ort: eine Startseite und Schritte in einfachen Worten für jeden Agenten. Die Agenten eines Ablaufs arbeiten gleichzeitig, jeder in seinem eigenen Tab mit eigenem Mauszeiger.
- **Jeden Schritt sehen:** Aktiviere „Keep a picture of every step“ (Bild von jedem Schritt behalten) unter einem Ablauf, und du bekommst eine Seite mit jedem Schritt, ob er geklappt hat, wie lange er dauerte und wie die Website in dem Moment aussah, auch bei einem fehlgeschlagenen Lauf. Das eignet sich zum Testen einer Website. Die Bilder bleiben im Ordner `proofs` und werden nie gesendet.
- **Verlauf:** Wähle „History“ (Verlauf) im Menü neben der Adresse oder „See every run“ (alle Läufe ansehen) unter einem Ablauf. Dort steht jeder Lauf, auch die nach Zeitplan, mit Kosten, jedem Schritt, dem Grund eines Fehlers, dem Bericht und den Bildern, falls du sie behältst. Du kannst nur einen Bot, einen Ablauf oder nur Probleme anzeigen und einen Ablauf von dort erneut starten. Läufe und ihre Bilder werden nach 30 Tagen gelöscht, was du in den Einstellungen ändern kannst. Berichte bleiben, ebenso der letzte erfolgreiche Lauf jedes Ablaufs.
- **Bots:** 9Flow beginnt mit einem Bot, dem Hauptbot. Klick oben rechts auf den Roboter und dann auf „New bot“ (neuer Bot), um einen weiteren hinzuzufügen, zum Beispiel einen pro Konto oder pro Aufgabe. Jeder Bot hat eigene Cookies, Anmeldungen und Websitedaten, sodass zwei Bots gleichzeitig als verschiedene Personen auf derselben Website angemeldet sein können. Ein Ablauf gehört zu einem Bot und läuft mit dessen Anmeldungen: Du wählst ihn neben „Bot“ unter dem Ablauf. Sobald es zwei gibt, trägt ein Punkt auf jedem Tab die Farbe seines Bots, und wenn du auf den Tab zeigst, siehst du den Namen.
  - Wenn du einen Bot entfernst, sind seine Anmeldungen endgültig gelöscht. Gib seine Abläufe vorher einem anderen Bot.
  - „Save to a file“ (in Datei speichern) unter „Manage“ (verwalten) im selben Menü erstellt eine `.9bot`-Datei als Sicherung oder für einen anderen Computer, verschlüsselt mit einem Passwort deiner Wahl: die Abläufe dieses Bots, deine Antworten darin und ihre Zeitpläne. Anmeldungen, Zustimmungen und Sendeziele sind nicht dabei. „Add a bot from a file“ (Bot aus Datei hinzufügen) zeigt den Inhalt vor dem Hinzufügen; die Zeitpläne bleiben pausiert, bis du sie einschaltest, und du meldest dich neu an. Ohne das Passwort kann niemand die Datei öffnen.
  - Welcher Ablauf zu welchem Bot gehört, steht in `bots.toml`, nie in der Ablaufdatei. Ein Ablauf, den du teilst, enthält also weder Bot noch Anmeldungen.
- **Werbung und Tracker:** „Block ads and trackers“ (Werbung und Tracker blockieren) in den Einstellungen verhindert, dass Seiten von rund 100.000 bekannten Hosts laden. Es ist anfangs aus, weil 9Flow die Listen von easylist.to holt, wenn du es einschaltest, und danach alle vier Tage.
- **Eine andere Quelle, wenn eine ausfällt:** Markiere einen Schritt als einen, der fehlschlagen darf, verzweige dann danach, was die Seite zeigt, und lass den anderen Weg eine zweite Website öffnen.
- **Rücksicht auf Websites:** Tabs öffnen Seiten derselben Website im Abstand von einer Sekunde (in den Einstellungen änderbar). Meldet eine Website zu viele Anfragen, bleiben alle Tabs 30 Sekunden weg, dann 60, dann 120, bevor der Schritt fehlschlägt. Bei einem CAPTCHA hält der Ablauf an, und ein Hinweis sagt, welches auf dich wartet; 9Flow löst oder umgeht nie eines.
- **Einmal gelernt, ohne KI wiederholt:** Ein Schritt, der jeden Tag gleich ist, wird aus dem Gedächtnis wiederholt und verbraucht keine Token. „Öffne den günstigsten Artikel“ wird zu einer Regel, und ein Schritt, der eine Liste liest, merkt sich die Stellen seiner Felder, etwa Name und Preis, wenn sie genau das liefern, was die KI gesehen hat. Die KI wird nur gefragt, wo keine Regel passt, und um den Bericht aus diesen wenigen Werten zu schreiben. Mit „Report as plain tables“ (Bericht als einfache Tabellen) unter einem Ablauf bleibt die KI auch dabei außen vor. Mit „Only what changed since the last run“ (nur was sich seit dem letzten Lauf geändert hat) enthält ein solcher Bericht nur neue und verschwundene Zeilen, und ein Lauf, der keine findet, sendet nichts. Fehlt eine Schaltfläche oder führt ein Klick nicht mehr dorthin wie früher, macht die KI diesen einen Schritt neu, und der Ablauf merkt sich den neuen Weg. Nach jedem Lauf siehst du, wie lange er dauerte, wie oft die KI aufgerufen wurde und wie viele Token er verbraucht hat. Das gilt für Abläufe aus Schritten (`[[step]]`), wie sie das Beibringen speichert; Abläufe, die als `[[agent]]` geschrieben sind, nutzen immer die KI.
- **Zeitpläne:** Öffne „Schedule“ (Zeitplan) unter einem Ablauf und wähle Uhrzeiten wie `09:00, 17:30` oder einen Abstand in Minuten, dazu die Tage. Dort wählst du auch, was vor Schritten wie Kaufen oder Senden geschieht: auf dich warten, weitermachen oder ablehnen. Abläufe laufen, solange 9Flow offen ist, mit oder ohne Fenster, und der Computer wach ist. Eine um bis zu 12 Stunden verpasste Zeit wird einmal nachgeholt. Ein Ablauf startet nie, während sein letzter Lauf noch läuft, und beginnt nach einem Absturz nie von vorn.
- **Im Hintergrund (Mac):** Schließ das Fenster, und 9Flow läuft in der Menüleiste weiter, wenn ein Ablauf einen Zeitplan hat. Geplante Abläufe laufen dort still. Das Fenster öffnet sich nur dann von selbst, im richtigen Tab und ohne die Tastatur zu übernehmen, wenn ein Ablauf fehlschlägt oder dich braucht, etwa um einen Kauf zu erlauben. Willst du einem Ablauf zusehen, aktiviere „Show the window while it runs“ (Fenster während des Laufs zeigen). Das Symbol in der Menüleiste sagt, was läuft, und kann es anhalten oder 9Flow beenden.
- **Beim Anmelden starten (Mac):** Schalte es in den Einstellungen ein, und 9Flow startet in der Menüleiste, wenn du dich an deinem Computer anmeldest. Bis dahin ist es aus. In den Einstellungen gibt es auch „Keep the computer awake while a flow runs“ (Computer wach halten, solange ein Ablauf läuft). Einen schlafenden Computer oder einen mit geschlossenem Deckel kann es nicht wecken.
- **Langsames oder kein Netz:** Eine erste Seite, die sich nicht öffnet, wird bis zu etwa einer Minute lang erneut versucht. Dann hält der Lauf an und nennt den Grund, ohne die KI zu nutzen.
- **Den Bericht senden:** Füge unter einem Ablauf aus Schritten ein oder mehrere Ziele hinzu: einen Ordner, einen Webhook (Slack, Discord, n8n, Zapier, Make oder deinen eigenen) oder eine App wie Slack, Gmail oder Google Sheets über [Composio](https://composio.dev). Ziel, Kanal und Empfänger wählst du in 9Flow; weder eine Website noch die KI kann sie ändern. Mit dem Speichern eines Ziels stimmst du zu, spätere Läufe senden also ohne Nachfrage. „Send a test“ (Test senden) probiert es vorher aus. Ist unklar, ob ein Bericht angekommen ist, sagt der Lauf das und sendet ihn nicht zweimal.
  - Composio ist optional und ein Dienst einer anderen Firma: Es verwahrt deine Anmeldungen bei diesen Apps und sieht die Berichte, die du darüber sendest. Es braucht deinen eigenen API-Schlüssel, der im macOS-Schlüsselbund liegt, und du verbindest die Apps auf der Website von Composio.
  - Ziele stehen in `sends.toml`, das nur dein Benutzerkonto lesen kann, und nie in der Ablaufdatei.
- **Einen Ablauf teilen:** Öffne „Share“ (teilen) unter einem Ablauf und speichere ihn als `.9flow`-Datei. Ersetze, was von Person zu Person verschieden ist, etwa eine Stadt, durch ein Eingabefeld; die andere Person füllt es aus. Das Panel zeigt, welche Websites der Ablauf öffnet, was er eintippt und welche Schaltflächen mit Folgen er drückt. Deine Anmeldungen, Antworten, Zustimmungen, dein Zeitplan und deine Sendeziele sind nie in der Datei. Lies sie, bevor du sie weitergibst: Deine Schritte in deinen eigenen Worten enthält sie durchaus.
- **Den Ablauf von jemand anderem hinzufügen:** Drück auf „Add a flow from a file“ (Ablauf aus Datei hinzufügen) oder zieh die Datei auf das Fenster. Du siehst vor dem Hinzufügen, was er tut. Er beginnt immer mit „Ask me first“ (mich zuerst fragen).
- **Frühere Läufe:** Jeder Ablauf zeigt, wann er zuletzt lief, ob es geklappt hat, was es gekostet hat und wie viele seiner letzten zehn Läufe erfolgreich waren. Die vollständige Liste steht in `runs.jsonl`.
- **Anmeldungen** bleiben zwischen den Starts erhalten, im Ordner `profile` für den Hauptbot und in `bots/` für die anderen. Nur dein Benutzerkonto kann sie öffnen. Auf einem Mac verschlüsselt 9Flow sie mit einem Schlüssel, den es in deinem Schlüsselbund aufbewahrt. macOS fragt möglicherweise, ob 9Flow diesen Schlüssel verwenden darf, etwa nach einem Update: Wähle „Immer erlauben“. Lehnst du ab, öffnet sich 9Flow ohne deine Anmeldungen und lässt sie unangetastet. Ohne den Schlüssel, etwa auf einem anderen Computer, sind sie nicht lesbar. Berichte und Abläufe sind nicht verschlüsselt. Anmeldungen aus einer abgestürzten Sitzung gehen verloren, weil sie beim Beenden von 9Flow gespeichert werden.
- **Nie zweimal:** Zeigt eine Seite nicht, ob ein Schritt wie Kaufen oder Senden geklappt hat, hält der Lauf an und sagt es dir. Er versucht es nicht noch einmal.
- **Berichte** werden als Markdown in `reports/` gespeichert.
- **Sprachen:** Englisch und Vietnamesisch, in den Einstellungen unter „General“ (Allgemein). 9Flow kann auch der Sprache deines Computers folgen. Die KI antwortet in der Sprache, in der du schreibst, egal was dort gewählt ist. Um eine Sprache hinzuzufügen, kopiere `lang/vi.toml`, übersetze die rechte Seite und ergänze eine Zeile bei `ALL` in `src/lang.rs`; `cargo test` sagt, was fehlt. Ablaufdateien, Protokolle und das, was Agenten von außen bekommen, bleiben englisch, möglicherweise auch Fehlermeldungen der KI-Firmen.
- **KI-Modelle:** Die Einstellungen haben einen eigenen Bildschirm, im Menü neben der Adresse. Unter „AI models“ (KI-Modelle) wählst du, wer für dich arbeitet, wenn ein Ablauf ein Modell braucht: GPT, Claude, Gemini, Grok, DeepSeek, OpenRouter oder Ollama, und welches ihrer Modelle. Die Listen kommen von den Anbietern selbst. Seiten, die ein Agent liest, gehen an den Anbieter deiner Wahl; mit Ollama bleiben sie auf deinem Computer.
  - **GPT** nutzt deinen ChatGPT-Tarif, ohne API-Schlüssel. Installiere die [Codex CLI](https://developers.openai.com/codex/cli) und drück auf „Continue with ChatGPT“ (weiter mit ChatGPT): Die Seite von OpenAI selbst öffnet sich in deinem Browser, und Codex verwahrt die Anmeldung. 9Flow zeigt das Konto und wie viel vom Tarif verbraucht ist.
  - **Die anderen** brauchen einen API-Schlüssel, den du im macOS-Schlüsselbund speichern oder als Umgebungsvariable setzen kannst (`ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `XAI_API_KEY`, `DEEPSEEK_API_KEY`, `OPENROUTER_API_KEY`). Jeder Lauf wird deinem Konto dort berechnet.
  - **Ollama** braucht keinen Schlüssel. Gib den Modellen einen Kontext von 32k oder mehr. `OLLAMA_HOST` wird beachtet.
  - **Wenn ein Limit erreicht ist**, kann ein anderer Anbieter deiner Wahl weitermachen, aber nur, wenn in diesem Schritt noch nichts getan wurde. Aus, bis du einen wählst.
- **Bewegung:** Jeder Ablauf ist entweder „Natural“ (natürlich: fließend, mit Pausen, leicht zu verfolgen) oder „Fast“ (schnell), mit einem Tempo von 0.5 bis 3. Du stellst es im Panel ein oder in der Ablaufdatei: `motion = { style = "fast", speed = 1.5 }`. Es ist zum Zusehen da und kein Weg an Bot-Prüfungen vorbei.
- **Du entscheidest, was ein Ja braucht:** Standardmäßig fragt ein Agent vor Klicks wie Kaufen, Senden oder Löschen. Unter „Permissions“ (Berechtigungen) wählst du für jeden Ablauf: „Ask me first“ (mich zuerst fragen), „Never ask“ (nie fragen: er kauft und sendet von selbst) oder „Read only“ (nur lesen: er lehnt solche Schritte ab). Wenn er fragt, erlaubt „Always in this Flow“ (immer in diesem Ablauf) ab dann diese eine Schaltfläche auf dieser Website. Deine Auswahl steht in `approvals.toml`, nie in der Ablaufdatei. Ein Ablauf, den du weitergibst oder bekommst, enthält sie also nicht.
- **Websites:** Liste die Websites auf, die ein Ablauf öffnen darf, oder lass das Feld leer für jede öffentliche Website. Das bestimmt, welche Seiten sich öffnen, nicht, woher eine Seite ihre Bilder und Skripte lädt.
- **Immer gleich:** Agenten können keine Passwörter oder Kartendaten eintragen, erreichen weder deinen Computer noch dein lokales Netz und halten bei einem CAPTCHA an, damit du es löst.

## Von einem anderen Agenten aus nutzen

Agenten auf deinem Computer, etwa Claude Code oder Codex, können dein 9Flow nutzen: deine Abläufe auflisten und ausführen, eine Website untersuchen, einen Ablauf erstellen, ihn testen, einen Schritt reparieren und ihn einplanen. Sie arbeiten in dem 9Flow, das gerade läuft, oder starten eines, teilen sich also das Fenster, deine Anmeldungen und deine Entscheidungen. Baue es zuerst mit `cargo build` und wähle dann einen Weg oder beide:

```bash
# as an MCP server
claude mcp add 9flow -- "$PWD/target/debug/9flow" mcp
codex mcp add 9flow -- "$PWD/target/debug/9flow" mcp

# from a terminal
target/debug/9flow help
```

[`skills/9flow`](../../skills/9flow/SKILL.md) bringt einem Agenten bei, wie man damit arbeitet. Für Claude Code kopierst du diesen Ordner nach `~/.claude/skills/`.

- **Du lässt sie herein.** Wenn ein Agent zum ersten Mal kommt, fragt 9Flow dich in seinem Fenster. In den Einstellungen kannst du sie ohne Nachfrage hereinlassen oder ohne Nachfrage Abläufe einplanen lassen. Agenten geben sich ihren Namen selbst, ein Name ist also kein Beweis.
- **Spätere Läufe kosten sie nichts:** Ein Agent zeigt jeden Schritt einmal, und 9Flow wiederholt ihn aus dem Gedächtnis. Das Denken übernimmt das Modell des Agenten, für so einen Ablauf brauchst du also kein weiteres KI-Konto.
- **Was bei dir bleibt:** was ein Ablauf ohne Nachfrage tun darf und wohin er seinen Bericht sendet. Ein Ablauf, den ein Agent startet, fragt immer vor Schritten wie Kaufen oder Senden, auch wenn du 9Flow gesagt hast, bei diesem Ablauf nicht zu fragen. Die Sendeziele, die du gewählt hast, nutzt er.
- Ein Agent braucht dein Ja, um einen Ablauf zu ändern, den du gemacht hast. Jede Änderung nimmt den Ablauf aus seinem Zeitplan, und ein Agent kann nur einen Ablauf einplanen, der seitdem in einem Test funktioniert hat. Das Panel zeigt, wer einen Ablauf gemacht und wer ihn eingeplant hat.
- Fragen wie „Auf ‚Jetzt kaufen‘ klicken?“ erscheinen im Fenster von 9Flow, und nur du kannst sie dort beantworten. Manche Clients geben einen Schritt nach einer Minute auf. Erhöhe in Codex `tool_timeout_sec` für diesen Server. Ein Schritt, den der Client aufgegeben hat, wird verworfen, auch wenn du ihn später erlaubst.
- Lokale Adressen sind gesperrt. Damit ein Agent deine eigene Website testen kann, füge `--allow http://localhost:3000` hinzu. `--site example.com` beschränkt ihn auf diese Website, und mit `--read-only` lehnt er Schritte wie Kaufen oder Senden ab. `--home FOLDER` verwendet andere Abläufe.
- Nur Programme deines eigenen Benutzerkontos kommen herein, über eine Datei im Ordner `profile`. Es gibt keinen Netzwerk-Port.

### Geplant

- **Andere Agenten in 9Flow ausführen:** Du verbindest die Agenten, die du schon nutzt, und lässt sie im Browser laufen.
- **Windows,** und eine App zum Herunterladen statt zum Selbstbauen.

## Anwendungsfälle

- **Einkaufen:** Produkte, Preise und Bewertungen über Shops hinweg vergleichen, dann eine Bestellung vorbereiten oder aufgeben, im Rahmen deiner Berechtigungen
- **Leadgenerierung:** mögliche Kunden finden, die zu einem Zielprofil passen, und in einer Liste ordnen
- **Marktforschung:** Marktdaten, Trends und Kundenfeedback sammeln und zusammenfassen
- **Wettbewerbsanalyse:** Produkte, Preise und Botschaften von Wettbewerbern verfolgen und vergleichen
- **Software- und Website-Tests:** Nutzerabläufe durchgehen, Formulare und Links prüfen und Probleme mit den Schritten zum Nachstellen melden
- **Wiederkehrende Arbeit in vielen Tabs:** Formulare auf mehreren Websites absenden, Reisen planen und Bewerbungen vorbereiten

## Bekannte Grenzen

Browser-Agenten können komplexe Layouts falsch lesen, Schritte wiederholen oder an einem CAPTCHA stehen bleiben. Bösartige Webseiten können auch versuchen, einen Agenten unter ihre Kontrolle zu bringen (Prompt Injection). Servo ist noch jung, deshalb können manche Websites falsch aussehen oder nicht funktionieren. Teste einen neuen Ablauf, während du zusiehst, bevor du ihn allein laufen lässt, vor allem wenn er etwas sendet, veröffentlicht oder bezahlt.

Halte dich beim Sammeln von Daten über Personen oder Firmen an die Bedingungen jeder Website und die geltenden Datenschutzgesetze. Teste nur Websites und Software, die dir gehören oder die du testen darfst.

## Community

9Flow ist ein Community-Projekt, kein kommerzielles Produkt. Ideen, Fehlerberichte und Beiträge sind über [GitHub Issues](https://github.com/9ECO/9Flow/issues) und Pull Requests willkommen.

## Entwicklung

9Flow verwendet [Rust](https://www.rust-lang.org/tools/install) und Cargo. Wie du es baust, steht unter [Den Prototyp ausprobieren](#try-the-prototype). Führe `cargo test` und `cargo clippy` aus, bevor du eine Änderung einreichst. Was entschieden, getestet und offengelassen wurde, steht in [docs/uss/servo-prototype.md](../uss/servo-prototype.md).

## Lizenz

Veröffentlicht unter der [MIT-Lizenz](../../LICENSE). Servo ist ein eigenes Projekt unter der [MPL 2.0](../../vendor/LICENSE-MPL-2.0). Die vier Teile davon, die 9Flow ändert, liegen mit diesen Änderungen in [vendor](../../vendor) unter jener Lizenz, nicht unter MIT.
