# 9Flow

[🇬🇧 English](../../README.md) · [🇨🇳 简体中文](README.zh-CN.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇪🇸 Español](README.es.md) · [🇧🇷 Português (Brasil)](README.pt-BR.md) · [🇷🇺 Русский](README.ru.md) · [🇩🇪 Deutsch](README.de.md) · [🇫🇷 Français](README.fr.md) · 🇻🇳 **Tiếng Việt** · [🇮🇩 Bahasa Indonesia](README.id.md) · [🇹🇭 ไทย](README.th.md) · [🇵🇭 Filipino](README.fil.md)

**Dạy trình duyệt một lần, chạy mỗi ngày.**

> [!NOTE]
> Bản dịch này có thể chậm hơn README tiếng Anh, vốn là bản gốc chuẩn. Mọi cải thiện qua pull request đều được hoan nghênh.

9Flow là trình duyệt miễn phí, mã nguồn mở để tự động hóa công việc trên các trang web, viết bằng Rust và làm cho cộng đồng. Chỉ cho nó một việc một lần, lưu các bước thành một Flow, rồi chạy lại Flow đó bất cứ khi nào bạn cần. Sứ mệnh của 9Flow là biến các bước thủ công thành tự động và chính xác, và dùng ít token AI hơn ở những lần chạy sau.

Trước đây 9Flow có tên là 9Agent.

> **Trạng thái:** nguyên mẫu giai đoạn đầu, hiện chỉ có trên macOS, phải tự build từ mã nguồn. Bản Windows nằm trong kế hoạch. Mục [Dùng thử nguyên mẫu](#try-the-prototype) cho biết những gì đã chạy được.

## Cách hoạt động

1. **Dạy:** mở một trang web và nói cho agent biết cần làm gì bằng lời của bạn. Nó thực hiện từng bước trên trang, bước nào sai thì bạn sửa. Bạn cũng có thể tự dựng Flow bằng tay.
2. **Lưu:** các bước, chỉ dẫn và những chỗ bạn đã sửa trở thành một Flow.
3. **Chạy:** tự bấm chạy, đặt lịch, hoặc để một agent khác gọi Flow. Các agent có thể làm việc trên nhiều tab cùng lúc, theo đúng các bước bạn đã định.
4. **Chia sẻ:** đóng gói Flow để người khác dùng và chỉnh lại theo ý họ.

## Mục tiêu thiết kế

- **Chạy lại chính xác:** lặp lại các bước đã nhớ và chỉ gọi model AI khi cần, nên các lần chạy sau tốn ít token hơn.
- **Làm việc minh bạch:** hiện mọi thao tác ngay trong trình duyệt, mỗi agent có một con trỏ riêng.
- **Bạn chọn quyền:** với từng Flow, bạn quyết định thao tác nào cần bạn đồng ý. Flow nhận từ người khác không mang theo quyền của nó.
- **Trình duyệt độc lập:** xây trên engine web [Servo](https://servo.org), không phải Chromium.
- **Dữ liệu ở máy bạn:** Flow và báo cáo được giữ trên thiết bị của bạn. Những trang agent đọc sẽ được gửi tới model AI bạn chọn.

<a id="try-the-prototype"></a>

## Dùng thử nguyên mẫu

9Flow là một trình duyệt riêng chạy trên [Servo](https://servo.org), engine web viết chủ yếu bằng Rust. Nó không dùng Chromium. Servo còn non trẻ, nên một số trang web hiển thị sai hoặc không chạy.

Bạn cần [Rust](https://www.rust-lang.org/tools/install), Xcode và CMake. Lần build đầu tiên biên dịch toàn bộ engine nên mất khá lâu.

```bash
cargo run -- --run flows/demo.toml   # three scripted agents, no API key needed
cargo run                            # the browser; your flows are on every new tab
cargo run -- --home .                # the same, with the flows of this repository
```

Để có ứng dụng trên Dock, chạy `scripts/bundle-mac.sh` rồi kéo `9Flow.app` vừa tạo vào Applications. Ứng dụng chỉ được ký cho máy Mac của bạn, nên chưa nên đưa cho người khác.

Flow, báo cáo và cài đặt của bạn nằm trong `~/Library/Application Support/9Flow`. Dùng `--home` để chọn thư mục khác.

- **Cửa sổ** giống một trình duyệt bình thường: tab ở trên, địa chỉ ở dưới, giao diện sáng hoặc tối theo hệ thống. Tab mới có ô tìm kiếm và các Flow của bot bạn đang dùng. Các nút cạnh địa chỉ để mở danh sách Flow, hiện mọi tab cùng lúc và vào Cài đặt. Hình robot ở góc trên bên phải là bot của bạn; bấm vào để đổi sang bot khác. Một con trỏ nhỏ trên tab cho biết có agent đang làm việc ở đó. Hiện tại trang web luôn hiển thị bản sáng, vì ở chế độ tối engine khiến các trang đơn giản không đọc được.
- **Dạy bằng chat:** mở một trang web và bấm vào bong bóng robot tròn. Nói cần làm gì bằng lời và ngôn ngữ của bạn; agent cho xem từng bước trên trang. Bấm "Sửa" ở bước bị sai và nói cần đổi gì, rồi lưu tất cả thành một Flow. Mỗi bước đã lưu giữ lại điều bạn yêu cầu, những chỗ bạn sửa, thứ đã được bấm và kết quả của nó. Kéo bong bóng sang cạnh trái hoặc phải, hoặc mở chat ở kích thước đầy đủ.
- **Ba chỗ đặt khung chat:** chọn ở phía trên khung chat. "Thả nổi" là cửa sổ nằm trên trang, "Bên phải" chia đôi cửa sổ bằng một đường kéo được, còn "Cửa sổ riêng" cho chat một cửa sổ như của ứng dụng khác, nằm cạnh trình duyệt hoặc ở màn hình thứ hai. Cửa sổ này hiện cùng cuộc trò chuyện, và khi đóng nó thì chat lại thả nổi. 9Flow nhớ lựa chọn của bạn. Khi thu lại, chat là bong bóng.
- **Dựng Flow dạng cây:** bấm "Sửa các bước" dưới một Flow, hoặc "Tự dựng", rồi kéo các bước vào vị trí. Mỗi bước có chỉ dẫn và ghi chú riêng. Flow có thể rẽ nhánh theo điều kiện: do AI quyết định, hoặc do một số từ trên trang quyết định, cách này không cần AI. Flow cũng có thể làm việc trên tối đa năm tab cùng lúc và đi tiếp khi tất cả đã xong. Một bước có thể chờ, hỏi bạn trước, hoặc được bỏ qua nếu không làm được. "Lưu và chạy" chạy Flow trong tab thật, và những bước ngày nào cũng giống nhau được học luôn trong lúc chạy. "Hoàn tác" lấy lại được mọi thay đổi.
- **Chỉ dẫn là làm thật:** trong lúc bạn dạy, agent thao tác trên trang web thật. Nó vẫn hỏi trước những lần bấm như mua hoặc gửi.
- **Flow** là các file trong thư mục `flows` ở đó: một trang bắt đầu và các bước viết bằng lời thường cho từng agent. Các agent trong một Flow làm việc cùng lúc, mỗi agent một tab và một con trỏ riêng.
- **Xem từng bước:** đánh dấu "Chụp lại sau mỗi bước" dưới một Flow để có một trang liệt kê từng bước, có thành công không, mất bao lâu và trang web lúc đó trông ra sao, kể cả với lần chạy bị lỗi. Rất hợp để kiểm thử trang web. Ảnh nằm trong thư mục `proofs` và không bao giờ được gửi đi.
- **Lịch sử:** chọn "Lịch sử" trong menu cạnh địa chỉ, hoặc "Xem mọi lần chạy" dưới một Flow. Mục này liệt kê mọi lần chạy, kể cả chạy theo lịch, kèm chi phí, từng bước, lý do lỗi, báo cáo và ảnh nếu bạn có giữ. Bạn có thể chỉ xem một bot, một Flow hoặc chỉ các lần có vấn đề, và chạy lại Flow ngay từ đó. Các lần chạy và ảnh bị xóa sau 30 ngày, đổi được trong Cài đặt. Báo cáo thì được giữ, và lần chạy thành công gần nhất của mỗi Flow cũng vậy.
- **Bot:** 9Flow bắt đầu với một bot, là bot chính. Bấm hình robot ở góc trên bên phải rồi "Bot mới" để thêm bot, ví dụ mỗi tài khoản hoặc mỗi việc một bot. Mỗi bot có cookie, đăng nhập và dữ liệu trang web riêng, nên hai bot có thể đăng nhập cùng một trang web với hai người khác nhau, cùng lúc. Một Flow thuộc về một bot và chạy bằng đăng nhập của bot đó: chọn ở chỗ "Bot" dưới Flow. Khi có từ hai bot, mỗi tab có một chấm mang màu của bot, và trỏ chuột vào tab sẽ thấy tên bot.
  - Xóa một bot là xóa vĩnh viễn các đăng nhập của nó. Hãy chuyển Flow của nó sang bot khác trước.
  - "Lưu ra file" ở phần quản lý trong cùng menu tạo một file `.9bot` để sao lưu hoặc mang sang máy khác, được mã hóa bằng mật khẩu bạn chọn: gồm các Flow của bot này, câu trả lời của bạn trong đó và lịch chạy. Đăng nhập, các quyền đã cho và nơi nhận báo cáo không nằm trong file. "Thêm bot từ file" cho xem bên trong có gì trước khi thêm; lịch chạy tạm dừng cho đến khi bạn bật, và bạn phải đăng nhập lại. Không có mật khẩu thì không ai mở được file.
  - Flow nào thuộc bot nào được ghi trong `bots.toml`, không bao giờ ghi trong file Flow, nên Flow bạn chia sẻ không mang theo bot hay đăng nhập.
- **Quảng cáo và trình theo dõi:** "Chặn quảng cáo và trình theo dõi" trong Cài đặt ngăn các trang tải từ khoảng 100.000 máy chủ đã biết. Lúc đầu mục này tắt, vì 9Flow lấy danh sách từ easylist.to khi bạn bật, và sau đó cứ bốn ngày một lần.
- **Nguồn dự phòng khi một nguồn lỗi:** đánh dấu một bước là có thể lỗi, rồi rẽ nhánh theo nội dung trang hiện ra, và để nhánh kia mở một trang web thứ hai.
- **Nhẹ tay với trang web:** các tab mở trang của cùng một trang web cách nhau một giây (đổi được trong Cài đặt). Khi trang web báo có quá nhiều yêu cầu, mọi tab tránh nó 30 giây, rồi 60, rồi 120, trước khi bước đó bị coi là lỗi. Gặp CAPTCHA, Flow dừng lại và một thông báo cho biết cái nào đang chờ bạn; 9Flow không bao giờ giải hay lách CAPTCHA.
- **Học một lần, lặp lại không cần AI:** bước nào ngày nào cũng giống nhau thì được lặp lại từ bộ nhớ và không tốn token. "Mở món rẻ nhất" trở thành một quy tắc, còn bước đọc danh sách thì nhớ vị trí các trường như tên và giá, nếu chúng cho ra đúng những gì AI đã thấy. AI chỉ được hỏi ở chỗ không có quy tắc nào khớp, và để viết báo cáo từ vài giá trị đó. Đánh dấu "Báo cáo bằng bảng đơn giản, không cần AI" dưới một Flow để bỏ AI cả ở khâu này. Với "Chỉ những gì thay đổi so với lần trước", báo cáo như vậy chỉ chứa các dòng mới và dòng đã mất, và lần chạy không thấy gì mới thì không gửi gì. Nếu một nút biến mất, hoặc bấm vào không dẫn tới chỗ cũ, AI làm lại đúng bước đó và Flow nhớ cách mới. Sau mỗi lần chạy, bạn thấy mất bao lâu, gọi AI bao nhiêu lần và dùng bao nhiêu token. Điều này áp dụng cho Flow gồm các bước (`[[step]]`), là loại được lưu khi bạn dạy; Flow viết bằng `[[agent]]` luôn dùng AI.
- **Lịch chạy:** mở "Lịch chạy" dưới một Flow và chọn giờ, như `09:00, 17:30`, hoặc cứ mỗi bao nhiêu phút, và các ngày. Ở đó bạn cũng chọn điều xảy ra trước những bước như mua hoặc gửi: chờ bạn, cứ làm, hoặc từ chối. Flow chạy khi 9Flow đang mở, có hay không có cửa sổ, và máy đang thức. Giờ chạy bị lỡ trong vòng 12 tiếng được chạy bù một lần. Một Flow không bao giờ bắt đầu khi lần chạy trước còn dở, và không bao giờ tự chạy lại từ đầu sau khi bị sập.
- **Chạy nền (Mac):** đóng cửa sổ thì 9Flow vẫn chạy tiếp trên thanh menu nếu có Flow đã đặt lịch. Các Flow theo lịch chạy âm thầm ở đó. Cửa sổ chỉ tự mở, đúng tab và không chiếm bàn phím, khi một Flow bị lỗi hoặc cần bạn, ví dụ để cho phép mua hàng. Muốn xem Flow chạy thì đánh dấu "Hiện cửa sổ khi chạy". Biểu tượng trên thanh menu cho biết cái gì đang chạy, và có thể dừng chúng hoặc thoát.
- **Khởi động cùng máy (Mac):** bật trong Cài đặt, và 9Flow sẽ khởi động trên thanh menu khi bạn đăng nhập vào máy. Mục này tắt cho đến khi bạn bật. Cài đặt còn có "Giữ máy không ngủ khi Flow đang chạy". Nó không thể đánh thức máy đang ngủ hoặc máy đã gập nắp.
- **Mạng chậm hoặc mất mạng:** trang đầu tiên không mở được sẽ được thử lại trong khoảng tối đa một phút, sau đó lần chạy dừng và nói lý do, không dùng đến AI.
- **Gửi báo cáo:** dưới một Flow gồm các bước, thêm một hoặc nhiều nơi nhận: một thư mục, một webhook (Slack, Discord, n8n, Zapier, Make hoặc của riêng bạn), hoặc một ứng dụng như Slack, Gmail hay Google Sheets qua [Composio](https://composio.dev). Bạn chọn nơi nhận, kênh và người nhận trong 9Flow; trang web hay AI không thể đổi chúng. Lưu một nơi nhận tức là bạn đã đồng ý, nên các lần chạy sau gửi mà không hỏi. "Gửi thử" để kiểm tra trước. Nếu không rõ báo cáo đã tới hay chưa, lần chạy sẽ nói như vậy và không gửi hai lần.
  - Composio là tùy chọn và là dịch vụ của một công ty khác: họ giữ đăng nhập của bạn vào các ứng dụng đó và thấy các báo cáo bạn gửi qua họ. Bạn cần có khóa API riêng, được giữ trong Keychain của macOS, và kết nối các ứng dụng trên trang web của họ.
  - Các nơi nhận được giữ trong `sends.toml`, chỉ tài khoản người dùng của bạn đọc được, và không bao giờ nằm trong file Flow.
- **Chia sẻ một Flow:** mở "Chia sẻ" dưới một Flow và lưu thành file `.9flow`. Thay những gì mỗi người mỗi khác, chẳng hạn thành phố, bằng một ô nhập; người kia sẽ tự điền. Bảng này cho thấy Flow mở những trang web nào, gõ gì và bấm những nút nào có hệ quả. Đăng nhập, câu trả lời, các quyền đã cho, lịch chạy và nơi nhận báo cáo của bạn không bao giờ có trong file. Hãy đọc lại trước khi đưa cho ai: file có chứa các bước bằng chính lời của bạn.
- **Thêm Flow của người khác:** bấm "Thêm Flow từ file", hoặc kéo file vào cửa sổ. Bạn thấy nó làm gì trước khi thêm. Flow đó luôn bắt đầu với "Hỏi tôi trước".
- **Các lần chạy trước:** mỗi Flow cho biết lần chạy gần nhất là khi nào, có thành công không, tốn bao nhiêu, và mấy lần thành công trong mười lần gần nhất. Danh sách đầy đủ nằm trong `runs.jsonl`.
- **Đăng nhập** được giữ giữa các lần mở, trong thư mục `profile` với bot chính và trong `bots/` với các bot khác, chỉ tài khoản người dùng của bạn mở được. Trên Mac, 9Flow mã hóa chúng bằng một khóa giữ trong Keychain của bạn. macOS có thể hỏi 9Flow có được dùng khóa đó không, ví dụ sau khi cập nhật: hãy chọn Always Allow (Luôn cho phép). Nếu bạn từ chối, 9Flow mở ra mà không có đăng nhập của bạn và để nguyên chúng. Không có khóa, ví dụ trên máy khác, thì không đọc được. Báo cáo và Flow không được mã hóa. Đăng nhập trong một phiên bị sập sẽ mất, vì chúng được lưu khi thoát 9Flow.
- **Không bao giờ làm hai lần:** nếu trang không cho thấy một bước như mua hoặc gửi đã thành công hay chưa, lần chạy dừng lại và báo cho bạn. Nó không thử lại.
- **Báo cáo** được lưu dạng Markdown trong `reports/`.
- **Ngôn ngữ:** tiếng Anh và tiếng Việt, trong Cài đặt, mục "Chung". Bạn cũng có thể để theo ngôn ngữ của máy. AI trả lời bằng ngôn ngữ bạn viết, bất kể chọn gì ở đó. Để thêm một ngôn ngữ, sao chép `lang/vi.toml`, dịch vế bên phải và thêm một dòng vào `ALL` trong `src/lang.rs`; `cargo test` cho biết còn thiếu gì. File Flow, log và những gì agent bên ngoài nhận được vẫn là tiếng Anh, thông báo lỗi của các công ty AI cũng có thể như vậy.
- **Model AI:** Cài đặt có màn hình riêng, trong menu cạnh địa chỉ. Ở mục "Model AI", bạn chọn ai làm việc cho bạn khi một Flow cần model: GPT, Claude, Gemini, Grok, DeepSeek, OpenRouter hoặc Ollama, và model nào của họ. Danh sách do chính các nhà cung cấp đưa ra. Những trang agent đọc được gửi tới nhà cung cấp bạn chọn; với Ollama, chúng ở lại trên máy bạn.
  - **GPT** dùng gói ChatGPT của bạn, không cần khóa API. Cài [Codex CLI](https://developers.openai.com/codex/cli), rồi bấm "Tiếp tục với ChatGPT": trang của chính OpenAI mở trong trình duyệt của bạn, và Codex giữ đăng nhập. 9Flow hiện tài khoản và gói đã dùng bao nhiêu.
  - **Các nhà cung cấp khác** cần khóa API, bạn có thể lưu trong Keychain của macOS hoặc đặt trong biến môi trường (`ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `XAI_API_KEY`, `DEEPSEEK_API_KEY`, `OPENROUTER_API_KEY`). Mỗi lần chạy được tính tiền vào tài khoản của bạn ở đó.
  - **Ollama** không cần khóa. Hãy cho model của nó ngữ cảnh từ 32k trở lên. `OLLAMA_HOST` được tôn trọng.
  - **Khi chạm giới hạn**, một nhà cung cấp khác do bạn chọn có thể làm tiếp, nhưng chỉ khi bước đó chưa làm gì. Mục này tắt cho đến khi bạn chọn.
- **Chuyển động:** mỗi Flow chạy kiểu "Tự nhiên" (mượt, có nghỉ, dễ theo dõi) hoặc "Nhanh", với tốc độ từ 0.5 đến 3. Đặt trong bảng điều khiển, hoặc trong file Flow: `motion = { style = "fast", speed = 1.5 }`. Nó có để bạn theo dõi, không phải để qua mặt các bước kiểm tra bot.
- **Bạn quyết định điều gì cần đồng ý:** mặc định, agent hỏi trước những lần bấm như mua, gửi hoặc xóa. Trong "Quyền", chọn cho từng Flow: "Hỏi tôi trước", "Không bao giờ hỏi" (nó tự mua và tự gửi), hoặc "Chỉ đọc" (nó từ chối các bước đó). Khi nó hỏi, "Luôn cho phép trong Flow này" cho phép đúng nút đó trên trang web đó kể từ lúc ấy. Lựa chọn của bạn được giữ trong `approvals.toml`, không bao giờ nằm trong file Flow, nên Flow bạn cho đi hay nhận về không mang theo chúng.
- **Trang web:** liệt kê các trang web một Flow được mở, hoặc để trống để cho phép mọi trang công khai. Mục này quyết định trang nào được mở, không quyết định trang đó tải ảnh và script từ đâu.
- **Luôn như vậy:** agent không thể điền mật khẩu hay thông tin thẻ, không thể truy cập máy tính hay mạng nội bộ của bạn, và dừng ở CAPTCHA để bạn tự làm.

## Dùng từ một agent khác

Các agent trên máy bạn, như Claude Code hay Codex, có thể dùng 9Flow của bạn: liệt kê và chạy Flow, tìm hiểu một trang web, tạo Flow, chạy thử, sửa một bước và đặt lịch. Chúng làm việc trong 9Flow đang chạy, hoặc khởi động một cái, nên dùng chung cửa sổ, đăng nhập và các quyết định của bạn. Trước hết build bằng `cargo build`, rồi chọn một hoặc cả hai cách:

```bash
# as an MCP server
claude mcp add 9flow -- "$PWD/target/debug/9flow" mcp
codex mcp add 9flow -- "$PWD/target/debug/9flow" mcp

# from a terminal
target/debug/9flow help
```

[`skills/9flow`](../../skills/9flow/SKILL.md) dạy agent cách làm việc với 9Flow. Với Claude Code, sao chép thư mục đó vào `~/.claude/skills/`.

- **Bạn cho chúng vào.** Lần đầu một agent tới, 9Flow hỏi bạn trong cửa sổ của mình. Trong Cài đặt, bạn có thể cho chúng vào không cần hỏi, hoặc cho chúng đặt lịch Flow không cần hỏi. Agent tự khai tên, nên cái tên không chứng minh được gì.
- **Về sau Flow không tốn gì của chúng:** agent chỉ làm mẫu mỗi bước một lần, và 9Flow lặp lại từ bộ nhớ. Phần suy nghĩ do model của chính agent đó làm, nên tạo Flow kiểu này không cần thêm tài khoản AI nào.
- **Những gì vẫn thuộc về bạn:** Flow được làm gì mà không cần hỏi, và gửi báo cáo đi đâu. Flow do agent khởi động luôn hỏi trước những bước như mua hoặc gửi, kể cả khi bạn đã bảo 9Flow không cần hỏi với Flow đó. Nó có dùng các nơi nhận báo cáo bạn đã chọn.
- Agent cần bạn đồng ý mới được sửa Flow do bạn tạo. Mọi thay đổi đều gỡ Flow khỏi lịch chạy, và agent chỉ đặt lịch được cho Flow đã chạy thử thành công kể từ lần sửa đó. Bảng điều khiển cho thấy ai tạo Flow và ai đặt lịch.
- Những câu hỏi như "Bấm Mua ngay?" xuất hiện trong cửa sổ 9Flow, và chỉ bạn trả lời được ở đó. Một số ứng dụng khách bỏ cuộc sau một phút. Trong Codex, hãy tăng `tool_timeout_sec` cho máy chủ này. Bước mà ứng dụng khách đã bỏ thì bị hủy, kể cả khi sau đó bạn cho phép.
- Địa chỉ nội bộ bị chặn. Để agent kiểm thử trang web của chính bạn, thêm `--allow http://localhost:3000`. `--site example.com` giới hạn agent trong trang web đó, và `--read-only` khiến nó từ chối những bước như mua hoặc gửi. `--home FOLDER` dùng bộ Flow khác.
- Chỉ các chương trình thuộc tài khoản người dùng của bạn mới vào được, qua một file trong thư mục `profile`. Không có cổng mạng nào được mở.

### Trong kế hoạch

- **Chạy các agent khác bên trong 9Flow:** bạn kết nối những agent đang dùng và chạy chúng trong trình duyệt.
- **Windows,** và một ứng dụng để tải về thay vì tự build.

## Ứng dụng thực tế

- **Mua sắm:** so sánh sản phẩm, giá và đánh giá giữa các cửa hàng, rồi chuẩn bị hoặc đặt đơn trong phạm vi quyền bạn cho
- **Tìm khách hàng tiềm năng:** tìm những khách hàng phù hợp với chân dung mục tiêu và sắp xếp thành danh sách
- **Nghiên cứu thị trường:** thu thập và tóm tắt dữ liệu thị trường, xu hướng và phản hồi của khách hàng
- **Phân tích đối thủ:** theo dõi và so sánh sản phẩm, giá và thông điệp của đối thủ
- **Kiểm thử phần mềm và trang web:** đi qua các luồng người dùng, kiểm tra biểu mẫu và liên kết, và báo lỗi kèm các bước để tái hiện
- **Việc lặp lại trên nhiều tab:** gửi biểu mẫu ở nhiều trang web, lên kế hoạch chuyến đi và chuẩn bị hồ sơ xin việc

## Giới hạn đã biết

Agent trên trình duyệt có thể hiểu sai bố cục phức tạp, lặp lại các bước, hoặc dừng ở CAPTCHA. Trang web độc hại cũng có thể tìm cách chiếm quyền điều khiển agent (prompt injection). Servo còn non trẻ, nên một số trang web có thể hiển thị sai hoặc không chạy. Hãy chạy thử Flow mới trong lúc bạn theo dõi trước khi để nó tự chạy, nhất là khi nó gửi, đăng hoặc trả tiền cho thứ gì.

Khi thu thập dữ liệu về người hoặc công ty, hãy tuân theo điều khoản của từng trang web và luật về quyền riêng tư có liên quan. Chỉ kiểm thử trang web và phần mềm bạn sở hữu hoặc được phép kiểm thử.

## Cộng đồng

9Flow là dự án cộng đồng, không phải sản phẩm thương mại. Hoan nghênh ý tưởng, báo lỗi và đóng góp qua [GitHub Issues](https://github.com/9ECO/9Flow/issues) và pull request.

## Phát triển

9Flow dùng [Rust](https://www.rust-lang.org/tools/install) và Cargo. Xem [Dùng thử nguyên mẫu](#try-the-prototype) để build. Chạy `cargo test` và `cargo clippy` trước khi gửi thay đổi. Những gì đã quyết định, đã kiểm thử và còn bỏ ngỏ nằm trong [docs/uss/servo-prototype.md](../uss/servo-prototype.md).

## Giấy phép

Phát hành theo [Giấy phép MIT](../../LICENSE). Servo là một dự án riêng theo [MPL 2.0](../../vendor/LICENSE-MPL-2.0). Bốn phần của Servo mà 9Flow có sửa, cùng các thay đổi đó, nằm trong [vendor](../../vendor) theo giấy phép ấy, không phải MIT.
