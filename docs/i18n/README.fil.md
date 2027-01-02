# 9Flow

[🇬🇧 English](../../README.md) · [🇨🇳 简体中文](README.zh-CN.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇪🇸 Español](README.es.md) · [🇧🇷 Português (Brasil)](README.pt-BR.md) · [🇷🇺 Русский](README.ru.md) · [🇩🇪 Deutsch](README.de.md) · [🇫🇷 Français](README.fr.md) · [🇻🇳 Tiếng Việt](README.vi.md) · [🇮🇩 Bahasa Indonesia](README.id.md) · [🇹🇭 ไทย](README.th.md) · 🇵🇭 **Filipino**

**Turuan ang browser mo nang isang beses, patakbuhin araw-araw.**

> [!NOTE]
> Maaaring mahuli ang salin na ito sa README na Ingles, na siyang pangunahing sanggunian. Malugod na tinatanggap ang mga pagpapahusay sa pamamagitan ng pull request.

Ang 9Flow ay libre at open-source na browser para i-automate ang trabaho sa mga website, isinulat sa Rust at ginawa para sa komunidad. Ipakita rito ang isang gawain nang isang beses, i-save ang mga hakbang bilang flow, at patakbuhing muli ang flow na iyon tuwing kailangan mo. Layunin nitong gawing awtomatiko at tumpak ang mga manu-manong hakbang, at gumamit ng mas kaunting AI token sa mga susunod na pagtakbo.

Dating 9Agent ang pangalan ng 9Flow.

> **Katayuan:** maagang prototype, sa macOS pa lang, at kailangang i-build mula sa source. Nakaplano ang Windows. Nasa [Subukan ang prototype](#try-the-prototype) kung ano ang gumagana ngayon.

## Paano ito gumagana

1. **Turuan:** magbukas ng website at sabihin sa agent ang gagawin sa sarili mong salita. Isinasagawa nito ang bawat hakbang sa page, at itinatama mo ang anumang mali. Puwede ka ring bumuo ng flow nang mano-mano.
2. **I-save:** nagiging flow ang mga hakbang, ang mga tagubilin mo, at ang mga pagtatama mo.
3. **Patakbuhin:** ikaw mismo ang magsimula ng flow, bigyan ito ng iskedyul, o hayaang tawagin ito ng ibang agent. Puwedeng magtrabaho ang mga agent sa ilang tab nang sabay-sabay, ayon sa mga hakbang na itinakda mo.
4. **Ibahagi:** i-package ang isang flow para magamit at maiangkop ito ng ibang tao.

## Mga layunin ng disenyo

- **Tumpak na pag-uulit:** ulitin ang mga natandaang hakbang at tawagin lang ang AI model kapag kailangan, para mas kaunting token ang magamit ng mga susunod na pagtakbo.
- **Nakikitang trabaho:** ipakita ang bawat kilos sa browser, na may hiwalay na cursor para sa bawat agent.
- **Ikaw ang pumipili ng mga pahintulot:** ikaw ang nagpapasya sa bawat flow kung aling mga kilos ang kailangan ng pag-apruba mo. Ang flow na natanggap mo mula sa iba ay walang dalang sarili nitong mga pahintulot.
- **Malayang browser:** nakabatay sa web engine na [Servo](https://servo.org), hindi sa Chromium.
- **Lokal na data:** nananatili sa device mo ang mga flow at ulat. Ang mga page na binabasa ng agent ay ipinapadala sa AI model na pinili mo.

<a id="try-the-prototype"></a>

## Subukan ang prototype

Sariling browser ang 9Flow na nakabatay sa [Servo](https://servo.org), isang web engine na karamihan ay isinulat sa Rust. Hindi ito gumagamit ng Chromium. Bata pa ang Servo, kaya may mga website na mali ang itsura o hindi gumagana.

Kailangan mo ng [Rust](https://www.rust-lang.org/tools/install), Xcode, at CMake. Kino-compile ng unang build ang buong engine kaya matagal ito.

```bash
cargo run -- --run flows/demo.toml   # three scripted agents, no API key needed
cargo run                            # the browser; your flows are on every new tab
cargo run -- --home .                # the same, with the flows of this repository
```

Para magkaroon ng app sa Dock, patakbuhin ang `scripts/bundle-mac.sh` at i-drag sa Applications ang `9Flow.app` na gagawin nito. Naka-sign lang ito para sa sarili mong Mac, kaya huwag mo muna itong ipasa sa iba.

Nasa `~/Library/Application Support/9Flow` ang mga flow, ulat, at setting mo. Gamitin ang `--home` para sa ibang folder.

Nasa Ingles at Vietnamese pa lang ang interface, kaya nakasulat dito ang mga button at opsyon ayon sa pangalan nila sa Ingles.

- **Ang window** ay gaya ng sa karaniwang browser: nasa itaas ang mga tab, nasa ibaba nito ang address, at maliwanag o madilim ayon sa system mo. May search field ang bagong tab at naroon ang mga flow ng bot mo. Binubuksan ng mga button sa tabi ng address ang listahan ng mga flow, ipinapakita ang lahat ng tab nang sabay-sabay, at dinadala ka sa Settings. Ang robot sa kanang itaas ang bot mo; i-click ito para lumipat sa iba. Ang maliit na cursor sa tab ay nagsasabing may agent na nagtatrabaho roon. Sa ngayon, laging nasa maliwanag na bersyon ang mga website, dahil nagiging hindi mabasa ang mga simpleng page kapag madilim.
- **Magturo sa chat:** magbukas ng website at i-click ang bilog na robot bubble. Sabihin ang gagawin sa sarili mong salita at wika; ipinapakita ng agent ang bawat hakbang sa page. Pindutin ang "Fix" (itama) sa hakbang na mali at sabihin kung ano ang babaguhin, saka i-save ang lahat bilang flow. Itinatago ng naka-save na hakbang ang hiniling mo, ang mga pagtatama mo, kung ano ang na-click, at kung saan ito humantong. I-drag ang bubble sa kaliwa o kanang gilid, o buksan ang chat sa buong laki.
- **Tatlong lugar para sa chat:** pumili sa itaas nito. Ang "Float" (nakalutang) ay window sa ibabaw ng page, hinahati ng "Right side" (kanang bahagi) ang window gamit ang linyang puwedeng i-drag, at binibigyan ng "Own window" (sariling window) ang chat ng window na gaya ng sa ibang app, sa tabi ng browser o sa ikalawang screen. Ipinapakita nito ang parehong usapan, at kapag isinara, lulutang ulit ang chat. Tinatandaan ng 9Flow ang pinili mo. Kapag nakasara, ang chat ay ang bubble.
- **Buuin bilang puno:** pindutin ang "Edit the steps" (i-edit ang mga hakbang) sa ilalim ng flow, o ang "Build by hand" (buuin nang mano-mano), at i-drag ang mga hakbang sa lugar nila. May sariling mga tagubilin at tala ang bawat hakbang. Puwedeng magsanga ang flow ayon sa kondisyon: ang AI ang nagpapasya, o ilang salita sa page, na hindi nangangailangan ng AI. Puwede rin itong magtrabaho sa hanggang limang tab nang sabay-sabay at magpatuloy kapag tapos na ang lahat. Puwedeng maghintay ang isang hakbang, magtanong muna sa iyo, o laktawan kung hindi ito gumana. Pinapatakbo ito ng "Save and run" (i-save at patakbuhin) sa mga totoong tab, at natututuhan habang tumatakbo ang mga hakbang na pareho araw-araw. Binabawi ng "Undo" (i-undo) ang bawat pagbabago.
- **Ang pagpapakita ay paggawa:** habang nagtuturo ka, kumikilos ang agent sa totoong site. Nagtatanong pa rin ito bago ang mga click gaya ng pagbili o pagpapadala.
- **Ang mga flow** ay mga file sa folder na `flows` doon: isang panimulang page at mga hakbang sa simpleng salita para sa bawat agent. Sabay-sabay na nagtatrabaho ang mga agent sa isang flow, bawat isa sa sarili nitong tab at may sariling cursor.
- **Tingnan ang bawat hakbang:** lagyan ng tsek ang "Keep a picture of every step" (magtago ng larawan ng bawat hakbang) sa ilalim ng flow para magkaroon ng page na may bawat hakbang, kung gumana ito, gaano katagal, at ano ang itsura ng website noon, pati sa pagtakbong pumalya. Bagay ito sa pagsubok ng website. Nananatili ang mga larawan sa folder na `proofs` at hindi kailanman ipinapadala.
- **Kasaysayan:** piliin ang "History" (kasaysayan) sa menu sa tabi ng address, o ang "See every run" (tingnan ang bawat pagtakbo) sa ilalim ng flow. Nakalista rito ang bawat pagtakbo, pati ang mga nasa iskedyul, kasama ang gastos, bawat hakbang, dahilan ng pagpalya, ulat, at ang mga larawan kung itinatago mo ang mga ito. Puwede mong ipakita ang isang bot lang, isang flow, o mga problema lang, at patakbuhing muli ang flow mula roon. Binubura ang mga pagtakbo at larawan nito pagkalipas ng 30 araw, na mababago mo sa Settings. Nananatili ang mga ulat, pati ang huling matagumpay na pagtakbo ng bawat flow.
- **Mga bot:** nagsisimula ang 9Flow sa isang bot, ang pangunahing bot. I-click ang robot sa kanang itaas, saka ang "New bot" (bagong bot), para magdagdag ng isa pa, halimbawa isa sa bawat account o bawat trabaho. May sariling cookies, mga pag-sign in, at data ng site ang bawat bot, kaya puwedeng naka-sign in ang dalawang bot sa iisang website bilang magkaibang tao nang sabay. Ang isang flow ay pag-aari ng isang bot at tumatakbo gamit ang mga pag-sign in nito: piliin ito sa tabi ng "Bot" sa ilalim ng flow. Kapag dalawa na ang bot, may tuldok sa bawat tab na may kulay ng bot nito, at lalabas ang pangalan ng bot kapag itinuro mo ang tab.
  - Permanenteng binubura ng pag-alis ng bot ang mga pag-sign in nito. Ilipat muna ang mga flow nito sa ibang bot.
  - Gumagawa ang "Save to a file" (i-save sa file) sa ilalim ng "Manage" (pamahalaan) sa parehong menu ng file na `.9bot` para sa backup o sa ibang computer, na naka-encrypt gamit ang password na pinili mo: ang mga flow ng bot na ito, ang mga sagot mo sa mga ito, at ang mga iskedyul. Hindi kasama ang mga pag-sign in, pag-apruba, at mga padadalhan. Ipinapakita ng "Add a bot from a file" (magdagdag ng bot mula sa file) ang laman nito bago idagdag; naka-pause ang mga iskedyul hanggang i-on mo, at kailangan mong mag-sign in ulit. Walang makakapagbukas ng file kung wala ang password.
  - Nasa `bots.toml` kung aling flow ang pag-aari ng aling bot, hindi kailanman sa file ng flow, kaya walang dalang bot o pag-sign in ang flow na ibinabahagi mo.
- **Mga ad at tracker:** pinipigilan ng "Block ads and trackers" (i-block ang mga ad at tracker) sa Settings ang mga page na mag-load ng humigit-kumulang 100,000 kilalang host. Naka-off ito sa simula, dahil kinukuha ng 9Flow ang mga listahan mula sa easylist.to kapag in-on mo ito, at pagkatapos ay tuwing apat na araw.
- **Ibang mapagkukunan kapag pumalya ang isa:** markahan ang isang hakbang na puwedeng pumalya, saka magsanga ayon sa ipinapakita ng page, at hayaang magbukas ng ikalawang site ang kabilang landas.
- **Magalang sa mga website:** isang segundo ang pagitan ng mga tab sa pagbubukas ng mga page ng iisang site (mababago sa Settings). Kapag sinabi ng site na sobra ang mga request, lalayo rito ang lahat ng tab nang 30 segundo, saka 60, saka 120, bago pumalya ang hakbang. Sa CAPTCHA, humihinto ang flow at may abisong nagsasabi kung alin ang naghihintay sa iyo; hindi kailanman nilulutas o iniiwasan ng 9Flow ang mga ito.
- **Natutuhan nang isang beses, inuulit nang walang AI:** ang hakbang na pareho araw-araw ay inuulit mula sa memorya at walang ginagamit na token. Nagiging tuntunin ang "Buksan ang pinakamurang item", at tinatandaan ng hakbang na nagbabasa ng listahan ang puwesto ng mga field nito, gaya ng pangalan at presyo, kung eksaktong ibinabalik ng mga ito ang nakita ng AI. Tinatanong lang ang AI kung saan walang tuntuning akma, at para isulat ang ulat mula sa iilang halagang iyon. Lagyan ng tsek ang "Report as plain tables" (ulat bilang simpleng talahanayan) sa ilalim ng flow para hindi na rin gamitin ang AI roon. Sa "Only what changed since the last run" (mga nagbago lang mula sa huling pagtakbo), mga bago at nawalang hilera lang ang laman ng ganoong ulat, at walang ipinapadala ang pagtakbong walang nakita. Kung nawala ang isang button, o hindi na humahantong ang click sa dati nitong pinupuntahan, inuulit ng AI ang hakbang na iyon lang at tinatandaan ng flow ang bagong paraan. Pagkatapos ng bawat pagtakbo, makikita mo kung gaano ito katagal, ilang beses tinawag ang AI, at ilang token ang nagamit. Para ito sa mga flow na binubuo ng mga hakbang (`[[step]]`), na siyang sine-save ng pagtuturo; laging gumagamit ng AI ang mga flow na isinulat bilang `[[agent]]`.
- **Mga iskedyul:** buksan ang "Schedule" (iskedyul) sa ilalim ng flow at pumili ng mga oras, gaya ng `09:00, 17:30`, o tuwing ilang minuto, at ng mga araw. Doon mo rin pipiliin kung ano ang mangyayari bago ang mga hakbang gaya ng pagbili o pagpapadala: hintayin ka, magpatuloy, o tumanggi. Tumatakbo ang mga flow habang bukas ang 9Flow, may window man o wala, at gising ang computer. Ang oras na nakaligtaan nang hanggang 12 oras ay binabawi nang isang beses. Hindi kailanman nagsisimula ang flow habang tumatakbo pa ang huli nitong pagtakbo, at hindi kailanman nagsisimulang muli pagkatapos ng crash.
- **Sa background (Mac):** isara ang window at magpapatuloy ang 9Flow sa menu bar kung may flow na naka-iskedyul. Tahimik na tumatakbo roon ang mga naka-iskedyul na flow. Kusang bumubukas ang window, sa tamang tab at hindi inaagaw ang keyboard, kapag pumalya lang ang flow o kailangan ka nito, halimbawa para payagan ang isang pagbili. Para panoorin ang flow, lagyan ng tsek ang "Show the window while it runs" (ipakita ang window habang tumatakbo). Sinasabi ng icon sa menu bar kung ano ang tumatakbo, at kaya nitong ihinto ang mga ito o isara ang 9Flow.
- **Magsimula sa pag-login (Mac):** i-on ito sa Settings, at magsisimula ang 9Flow sa menu bar kapag nag-sign in ka sa computer mo. Naka-off ito hanggang i-on mo. Nasa Settings din ang "Keep the computer awake while a flow runs" (panatilihing gising ang computer habang tumatakbo ang flow). Hindi nito kayang gisingin ang computer na naka-sleep o ang nakasara ang takip.
- **Mabagal o walang network:** sinusubukan ulit ang unang page na ayaw bumukas nang hanggang mga isang minuto, saka humihinto ang pagtakbo at sinasabi ang dahilan, nang hindi gumagamit ng AI.
- **Ipadala ang ulat:** sa ilalim ng flow na binubuo ng mga hakbang, magdagdag ng isa o higit pang padadalhan: isang folder, isang webhook (Slack, Discord, n8n, Zapier, Make, o sarili mo), o isang app gaya ng Slack, Gmail, o Google Sheets sa pamamagitan ng [Composio](https://composio.dev). Ikaw ang pumipili ng padadalhan, channel, at tatanggap sa 9Flow; hindi ito mababago ng website o ng AI. Ang pag-save ng padadalhan ang pag-apruba mo, kaya nagpapadala ang mga susunod na pagtakbo nang hindi nagtatanong. Sinusubukan muna ito ng "Send a test" (magpadala ng pagsubok). Kung hindi malinaw kung dumating ang ulat, sinasabi iyon ng pagtakbo at hindi ito nagpapadala nang dalawang beses.
  - Opsyonal ang Composio at serbisyo ito ng ibang kompanya: hawak nito ang mga pag-sign in mo sa mga app na iyon at nakikita nito ang mga ulat na ipinapadala mo sa pamamagitan nito. Kailangan nito ng sarili mong API key, na nakatago sa Keychain ng macOS, at ikinokonekta mo ang mga app sa website nito.
  - Nasa `sends.toml` ang mga padadalhan, na user account mo lang ang makakabasa, at hindi kailanman sa file ng flow.
- **Magbahagi ng flow:** buksan ang "Share" (ibahagi) sa ilalim ng flow at i-save ito bilang file na `.9flow`. Palitan ng input ang mga bagay na magkakaiba sa bawat tao, gaya ng lungsod; ang kabilang tao ang magpupuno nito. Ipinapakita ng panel kung aling mga site ang binubuksan ng flow, ano ang tina-type nito, at aling mga button na may kahihinatnan ang pinipindot nito. Hindi kailanman nasa file ang mga pag-sign in, sagot, pag-apruba, iskedyul, at padadalhan mo. Basahin ito bago mo ibigay: naglalaman ito ng mga hakbang mo sa sarili mong salita.
- **Idagdag ang flow ng iba:** pindutin ang "Add a flow from a file" (magdagdag ng flow mula sa file), o i-drag ang file sa window. Makikita mo kung ano ang ginagawa nito bago ito idagdag. Lagi itong nagsisimula sa "Ask me first" (tanungin muna ako).
- **Mga naunang pagtakbo:** ipinapakita ng bawat flow kung kailan ito huling tumakbo, kung gumana ito, magkano ang nagastos, at ilan sa huling sampung pagtakbo nito ang gumana. Nasa `runs.jsonl` ang buong listahan.
- **Ang mga pag-sign in** ay napapanatili sa bawat pagbukas, sa folder na `profile` para sa pangunahing bot at sa `bots/` para sa iba, na user account mo lang ang makakapagbukas. Sa Mac, ine-encrypt ng 9Flow ang mga ito gamit ang key na itinatago nito sa Keychain mo. Maaaring itanong ng macOS kung puwedeng gamitin ng 9Flow ang key na iyon, halimbawa pagkatapos ng update: piliin ang Always Allow (laging payagan). Kung tumanggi ka, bubukas ang 9Flow nang wala ang mga pag-sign in mo at hindi nito gagalawin ang mga ito. Kung wala ang key, halimbawa sa ibang computer, hindi mababasa ang mga ito. Hindi naka-encrypt ang mga ulat at flow. Nawawala ang mga pag-sign in mula sa session na nag-crash, dahil sine-save ang mga ito kapag isinara ang 9Flow.
- **Hindi kailanman dalawang beses:** kung hindi ipinapakita ng page kung gumana ang isang hakbang gaya ng pagbili o pagpapadala, humihinto ang pagtakbo at sinasabi ito sa iyo. Hindi na ito sumusubok ulit.
- **Ang mga ulat** ay sine-save bilang Markdown sa `reports/`.
- **Mga wika:** Ingles at Vietnamese, sa Settings, sa ilalim ng "General" (pangkalahatan). Puwede rin nitong sundin ang wika ng computer mo. Sumasagot ang AI sa wikang ginagamit mo sa pagsulat, anuman ang pinili roon. Para magdagdag ng wika, kopyahin ang `lang/vi.toml`, isalin ang kanang bahagi, at magdagdag ng linya sa `ALL` sa `src/lang.rs`; sinasabi ng `cargo test` kung ano ang kulang. Nananatiling Ingles ang mga file ng flow, mga log, at ang natatanggap ng mga agent sa labas, at maaaring ganoon din ang mga mensahe ng error ng mga kompanya ng AI.
- **Mga AI model:** may sariling screen ang Settings, sa menu sa tabi ng address. Sa ilalim ng "AI models" (mga AI model), pinipili mo kung sino ang magtatrabaho para sa iyo kapag kailangan ng flow ng model: GPT, Claude, Gemini, Grok, DeepSeek, OpenRouter, o Ollama, at kung alin sa mga model nila. Galing mismo sa mga provider ang mga listahan. Ang mga page na binabasa ng agent ay ipinapadala sa provider na pinili mo; sa Ollama, nananatili ang mga ito sa computer mo.
  - **GPT** ang gumagamit ng ChatGPT plan mo, nang walang API key. I-install ang [Codex CLI](https://developers.openai.com/codex/cli), saka pindutin ang "Continue with ChatGPT" (magpatuloy gamit ang ChatGPT): bubukas sa browser mo ang sariling page ng OpenAI, at Codex ang nagtatago ng pag-sign in. Ipinapakita ng 9Flow ang account at kung gaano na karami sa plan ang nagamit.
  - **Ang iba pa** ay nangangailangan ng API key, na puwede mong i-save sa Keychain ng macOS o itakda sa environment (`ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `XAI_API_KEY`, `DEEPSEEK_API_KEY`, `OPENROUTER_API_KEY`). Sinisingil sa account mo roon ang bawat pagtakbo.
  - **Ollama** ay hindi nangangailangan ng key. Bigyan ang mga model nito ng context na 32k o higit pa. Sinusunod ang `OLLAMA_HOST`.
  - **Kapag naabot ang limitasyon**, puwedeng magpatuloy ang ibang provider na pinili mo, pero kung wala pang nagagawa sa hakbang na iyon. Naka-off ito hanggang pumili ka.
- **Galaw:** ang bawat flow ay "Natural" (natural: maayos ang daloy, may mga paghinto, madaling sundan) o "Fast" (mabilis), na may bilis mula 0.5 hanggang 3. Itakda ito sa panel, o sa file ng flow: `motion = { style = "fast", speed = 1.5 }`. Nariyan ito para makapanood ka; hindi ito paraan para lusutan ang mga pagsusuri laban sa bot.
- **Ikaw ang nagpapasya kung ano ang kailangan ng oo:** bilang default, nagtatanong ang agent bago ang mga click gaya ng bumili, magpadala, o magbura. Sa ilalim ng "Permissions" (mga pahintulot), pumili para sa bawat flow: "Ask me first" (tanungin muna ako), "Never ask" (huwag nang magtanong: kusa itong bumibili at nagpapadala), o "Read only" (basahin lang: tinatanggihan nito ang mga hakbang na iyon). Kapag nagtanong ito, pinapayagan ng "Always in this Flow" (lagi sa flow na ito) ang iisang button na iyon sa site na iyon mula noon. Nasa `approvals.toml` ang mga pinili mo, hindi kailanman sa file ng flow, kaya hindi dala ng flow na ibinibigay o natatanggap mo ang mga ito.
- **Mga site:** ilista ang mga site na puwedeng buksan ng flow, o iwanang walang laman para sa anumang pampublikong site. Ito ang nagpapasya kung aling mga page ang bumubukas, hindi kung saan kinukuha ng page ang mga larawan at script nito.
- **Laging ganito:** hindi kayang punan ng mga agent ang mga password o detalye ng card, hindi nila maaabot ang computer o lokal na network mo, at humihinto sila sa CAPTCHA para ikaw ang kumumpleto.

## Gamitin ito mula sa ibang agent

Puwedeng gamitin ng mga agent sa computer mo, gaya ng Claude Code o Codex, ang 9Flow mo: ilista at patakbuhin ang mga flow mo, pag-aralan ang isang website, gumawa ng flow, subukan ito, ayusin ang isang hakbang, at iiskedyul ito. Nagtatrabaho sila sa 9Flow na tumatakbo na, o nagsisimula ng isa, kaya pareho nilang ginagamit ang window nito, ang mga pag-sign in mo, at ang mga pasya mo. I-build muna ito gamit ang `cargo build`, saka pumili ng isang paraan o pareho:

```bash
# as an MCP server
claude mcp add 9flow -- "$PWD/target/debug/9flow" mcp
codex mcp add 9flow -- "$PWD/target/debug/9flow" mcp

# from a terminal
target/debug/9flow help
```

Itinuturo ng [`skills/9flow`](../../skills/9flow/SKILL.md) sa agent kung paano ito gamitin. Para sa Claude Code, kopyahin ang folder na iyon sa `~/.claude/skills/`.

- **Ikaw ang nagpapapasok sa kanila.** Sa unang pagdating ng isang agent, tinatanong ka ng 9Flow sa window nito. Sa Settings, puwede mo silang papasukin nang hindi nagtatanong, o hayaang mag-iskedyul ng mga flow nang hindi nagtatanong. Sila mismo ang nagpapangalan sa sarili nila, kaya hindi patunay ang pangalan.
- **Wala nang gastos sa kanila ang mga flow pagkatapos:** ipinapakita ng agent ang bawat hakbang nang isang beses, at inuulit ito ng 9Flow mula sa memorya. Ang sariling model ng agent ang nag-iisip, kaya walang ibang AI account na kailangan sa paggawa ng ganoong flow.
- **Ang nananatili sa iyo:** kung ano ang puwedeng gawin ng flow nang hindi nagtatanong, at kung saan nito ipinapadala ang ulat. Laging nagtatanong ang flow na sinimulan ng agent bago ang mga hakbang gaya ng pagbili o pagpapadala, kahit sinabi mo sa 9Flow na huwag magtanong para sa flow na iyon. Ginagamit naman nito ang mga padadalhang pinili mo.
- Kailangan ng agent ang oo mo para baguhin ang flow na ginawa mo. Inaalis ng anumang pagbabago ang flow sa iskedyul nito, at ang maiiskedyul lang ng agent ay ang flow na gumana sa pagsubok mula noon. Ipinapakita ng panel kung sino ang gumawa ng flow at kung sino ang nag-iskedyul nito.
- Lumalabas sa window ng 9Flow ang mga tanong gaya ng "I-click ang Bilhin ngayon?", at ikaw lang ang makakasagot doon. Sumusuko ang ilang client sa isang hakbang pagkalipas ng isang minuto. Sa Codex, taasan ang `tool_timeout_sec` para sa server na ito. Kinakansela ang hakbang na sinukuan ng client, kahit payagan mo ito pagkatapos.
- Naka-block ang mga lokal na address. Para masubukan ng agent ang sarili mong site, idagdag ang `--allow http://localhost:3000`. Nililimitahan ito ng `--site example.com` sa site na iyon, at dahil sa `--read-only` ay tumatanggi ito sa mga hakbang gaya ng pagbili o pagpapadala. Gumagamit ng ibang mga flow ang `--home FOLDER`.
- Mga program lang ng sarili mong user account ang makakapasok, sa pamamagitan ng isang file sa folder na `profile`. Walang network port.

### Nakaplano

- **Pagpapatakbo ng ibang agent sa loob ng 9Flow:** ikinokonekta mo ang mga agent na ginagamit mo na at pinapatakbo ang mga ito sa browser.
- **Windows,** at isang app na mada-download sa halip na i-build.

## Mga gamit

- **Pamimili:** paghambingin ang mga produkto, presyo, at review sa iba't ibang tindahan, saka ihanda o isagawa ang order ayon sa mga pahintulot na itinakda mo
- **Paghahanap ng mga lead:** maghanap ng mga posibleng customer na tugma sa target na profile at ayusin sila sa isang listahan
- **Pananaliksik sa merkado:** mangolekta at magbuod ng data ng merkado, mga trend, at feedback ng customer
- **Pagsusuri sa kakumpitensya:** subaybayan at paghambingin ang mga produkto, presyo, at mensahe ng mga kakumpitensya
- **Pagsubok ng software at website:** daanan ang mga user flow, suriin ang mga form at link, at iulat ang mga problema kasama ang mga hakbang para maulit ang mga ito
- **Paulit-ulit na trabaho sa maraming tab:** magsumite ng mga form sa iba't ibang site, magplano ng biyahe, at maghanda ng mga aplikasyon sa trabaho

## Mga kilalang limitasyon

Puwedeng magkamali ang mga browser agent sa pagbasa ng masalimuot na layout, umulit ng mga hakbang, o huminto sa CAPTCHA. Puwede ring subukan ng mga mapaminsalang web page na kontrolin ang agent (prompt injection). Bata pa ang Servo, kaya may mga website na maaaring mali ang itsura o hindi gumana. Subukan ang bagong flow habang nanonood ka bago mo ito hayaang tumakbo nang mag-isa, lalo na kung may ipinapadala, ipino-post, o binabayaran ito.

Kapag nangongolekta ng data tungkol sa mga tao o kompanya, sundin ang mga tuntunin ng bawat site at ang mga umiiral na batas sa privacy. Subukan lang ang mga website at software na pag-aari mo o may pahintulot kang subukan.

## Komunidad

Proyektong pangkomunidad ang 9Flow, hindi komersiyal na produkto. Malugod na tinatanggap ang mga ideya, ulat ng bug, at ambag sa pamamagitan ng [GitHub Issues](https://github.com/9ECO/9Flow/issues) at mga pull request.

## Pagbuo

Gumagamit ang 9Flow ng [Rust](https://www.rust-lang.org/tools/install) at Cargo. Tingnan ang [Subukan ang prototype](#try-the-prototype) para i-build ito. Patakbuhin ang `cargo test` at `cargo clippy` bago magpadala ng pagbabago. Nasa [docs/uss/servo-prototype.md](../uss/servo-prototype.md) ang mga napagpasyahan, nasubukan, at naiwang bukas.

## Lisensya

Inilabas sa ilalim ng [MIT License](../../LICENSE). Hiwalay na proyekto ang Servo sa ilalim ng [MPL 2.0](../../vendor/LICENSE-MPL-2.0). Ang apat na bahagi nito na binabago ng 9Flow, kasama ang mga pagbabagong iyon, ay nasa [vendor](../../vendor) sa ilalim ng lisensyang iyon, hindi MIT.
