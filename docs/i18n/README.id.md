# 9Flow

[🇬🇧 English](../../README.md) · [🇨🇳 简体中文](README.zh-CN.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇪🇸 Español](README.es.md) · [🇧🇷 Português (Brasil)](README.pt-BR.md) · [🇷🇺 Русский](README.ru.md) · [🇩🇪 Deutsch](README.de.md) · [🇫🇷 Français](README.fr.md) · [🇻🇳 Tiếng Việt](README.vi.md) · 🇮🇩 **Bahasa Indonesia** · [🇹🇭 ไทย](README.th.md) · [🇵🇭 Filipino](README.fil.md)

**Ajari browser Anda sekali, jalankan setiap hari.**

> [!NOTE]
> Terjemahan ini mungkin tertinggal dari README berbahasa Inggris, yang menjadi sumber acuan utama. Perbaikan melalui pull request sangat kami sambut.

9Flow adalah browser gratis dan sumber terbuka untuk mengotomatiskan pekerjaan di situs web, ditulis dalam Rust dan dibuat untuk komunitas. Tunjukkan sebuah tugas sekali, simpan langkah-langkahnya sebagai alur (Flow), lalu jalankan lagi alur itu kapan pun Anda perlu. Misinya adalah mengubah langkah manual menjadi langkah otomatis yang akurat, dan memakai lebih sedikit token AI pada proses berikutnya.

9Flow sebelumnya bernama 9Agent.

> **Status:** prototipe awal, sejauh ini hanya untuk macOS, dibangun dari kode sumber. Windows sudah direncanakan. [Coba prototipenya](#try-the-prototype) menjelaskan apa yang sudah berfungsi saat ini.

## Cara kerja

1. **Ajari:** buka situs web dan beri tahu agen apa yang harus dilakukan dengan kata-kata Anda sendiri. Agen menjalankan setiap langkah di halaman, dan Anda memperbaiki langkah yang salah. Anda juga bisa menyusun alur secara manual.
2. **Simpan:** langkah-langkah, instruksi, dan perbaikan Anda menjadi sebuah alur.
3. **Jalankan:** mulai sendiri alurnya, beri jadwal, atau biarkan agen lain memanggilnya. Agen dapat bekerja di beberapa tab sekaligus, mengikuti langkah yang Anda tentukan.
4. **Bagikan:** kemas sebuah alur agar orang lain dapat memakai dan menyesuaikannya.

## Tujuan rancangan

- **Pengulangan yang akurat:** putar ulang langkah yang diingat dan panggil model AI hanya bila perlu, sehingga proses berikutnya memakai lebih sedikit token.
- **Pekerjaan yang terlihat:** tampilkan setiap tindakan di browser, dengan kursor terpisah untuk setiap agen.
- **Izin pilihan Anda:** Anda menentukan untuk setiap alur tindakan mana yang perlu persetujuan. Alur yang Anda terima dari orang lain tidak membawa izinnya sendiri.
- **Browser independen:** dibangun di atas mesin web [Servo](https://servo.org), bukan Chromium.
- **Data lokal:** alur dan laporan disimpan di perangkat Anda. Halaman yang dibaca agen dikirim ke model AI yang Anda pilih.

<a id="try-the-prototype"></a>

## Coba prototipenya

9Flow adalah browser tersendiri di atas [Servo](https://servo.org), mesin web yang sebagian besar ditulis dalam Rust. 9Flow tidak memakai Chromium. Servo masih muda, jadi beberapa situs web tampil salah atau tidak berfungsi.

Anda memerlukan [Rust](https://www.rust-lang.org/tools/install), Xcode, dan CMake. Build pertama mengompilasi seluruh mesin dan memakan waktu cukup lama.

```bash
cargo run -- --run flows/demo.toml   # three scripted agents, no API key needed
cargo run                            # the browser; your flows are on every new tab
cargo run -- --home .                # the same, with the flows of this repository
```

Untuk mendapatkan aplikasi di Dock, jalankan `scripts/bundle-mac.sh` dan seret `9Flow.app` yang dihasilkan ke Applications. Aplikasi itu ditandatangani hanya untuk Mac Anda, jadi jangan dibagikan dulu.

Alur, laporan, dan pengaturan Anda berada di `~/Library/Application Support/9Flow`. `--home` memakai folder lain.

Antarmukanya saat ini tersedia dalam bahasa Inggris dan Vietnam, sehingga tombol dan pilihan di bawah ini disebut dengan nama Inggrisnya.

- **Jendelanya** seperti browser biasa: tab di atas, alamat di bawahnya, dan terang atau gelap mengikuti sistem Anda. Tab baru berisi kolom pencarian dan alur milik bot Anda. Tombol di samping alamat membuka daftar alur, menampilkan semua tab sekaligus, dan menuju pengaturan. Robot di kanan atas adalah bot Anda; klik untuk berganti ke bot lain. Kursor kecil pada tab menandakan ada agen yang bekerja di sana. Untuk saat ini situs web selalu ditampilkan dalam versi terang, karena dalam mode gelap mesinnya membuat halaman sederhana tidak terbaca.
- **Mengajari lewat chat:** buka situs web dan klik gelembung robot yang bulat. Katakan apa yang harus dilakukan dengan kata-kata dan bahasa Anda sendiri; agen menunjukkan setiap langkah di halaman. Tekan "Fix" (perbaiki) pada langkah yang salah dan katakan apa yang perlu diubah, lalu simpan semuanya sebagai alur. Langkah yang tersimpan mengingat permintaan Anda, perbaikan Anda, apa yang diklik, dan hasilnya. Seret gelembung ke tepi kiri atau kanan, atau buka chat dalam ukuran penuh.
- **Tiga tempat untuk chat:** pilih di bagian atas chat. "Float" (mengambang) adalah jendela di atas halaman, "Right side" (sisi kanan) membagi jendela dengan garis yang bisa diseret, dan "Own window" (jendela sendiri) memberi chat jendela seperti aplikasi lain, di samping browser atau di layar kedua. Jendela itu menampilkan percakapan yang sama, dan jika ditutup, chat kembali mengambang. 9Flow mengingat pilihan Anda. Saat ditutup, chat berupa gelembung.
- **Susun sebagai pohon:** tekan "Edit the steps" (ubah langkah) di bawah sebuah alur, atau "Build by hand" (susun manual), lalu seret langkah ke tempatnya. Setiap langkah punya instruksi dan catatan sendiri. Alur dapat bercabang menurut kondisi: AI yang memutuskan, atau kata-kata tertentu di halaman, yang tidak memerlukan AI. Alur juga dapat bekerja di hingga lima tab sekaligus dan melanjutkan setelah semuanya selesai. Sebuah langkah bisa menunggu, bertanya dulu kepada Anda, atau dilewati jika tidak berhasil. "Save and run" (simpan dan jalankan) menjalankannya di tab sungguhan, dan langkah yang sama setiap hari dipelajari sambil jalan. "Undo" (urungkan) membatalkan setiap perubahan.
- **Menunjukkan berarti melakukan:** saat Anda mengajari, agen bertindak di situs yang sebenarnya. Agen tetap bertanya sebelum klik seperti membeli atau mengirim.
- **Alur** adalah file di folder `flows` di lokasi tersebut: halaman awal dan langkah dengan kata-kata sederhana untuk setiap agen. Agen-agen dalam satu alur bekerja bersamaan, masing-masing di tabnya sendiri dengan kursornya sendiri.
- **Lihat setiap langkah:** centang "Keep a picture of every step" (simpan gambar setiap langkah) di bawah sebuah alur untuk mendapatkan halaman berisi setiap langkah, apakah berhasil, berapa lama, dan seperti apa situs web saat itu, juga untuk proses yang gagal. Ini cocok untuk menguji situs web. Gambarnya tetap di folder `proofs` dan tidak pernah dikirim.
- **Riwayat:** pilih "History" (riwayat) di menu di samping alamat, atau "See every run" (lihat semua proses) di bawah sebuah alur. Di sana tercantum setiap proses, termasuk yang terjadwal, beserta biayanya, setiap langkah, alasan kegagalan, laporannya, dan gambarnya jika Anda menyimpannya. Anda dapat menampilkan satu bot, satu alur, atau hanya masalah, dan menjalankan lagi sebuah alur dari sana. Proses dan gambarnya dihapus setelah 30 hari, yang dapat diubah di pengaturan. Laporan tetap disimpan, begitu pula proses terakhir yang berhasil dari setiap alur.
- **Bot:** 9Flow dimulai dengan satu bot, yaitu bot utama. Klik robot di kanan atas, lalu "New bot" (bot baru), untuk menambah bot, misalnya satu untuk setiap akun atau setiap pekerjaan. Setiap bot punya cookie, login, dan data situs sendiri, sehingga dua bot dapat masuk ke situs web yang sama sebagai orang berbeda pada saat bersamaan. Sebuah alur dimiliki satu bot dan berjalan dengan loginnya: pilih di samping "Bot" di bawah alur. Begitu ada dua bot, titik pada setiap tab berwarna sesuai botnya, dan mengarahkan penunjuk ke tab menampilkan nama bot.
  - Menghapus bot berarti menghapus loginnya secara permanen. Serahkan dulu alurnya ke bot lain.
  - "Save to a file" (simpan ke file) di bagian "Manage" (kelola) pada menu yang sama membuat file `.9bot` untuk cadangan atau komputer lain, dienkripsi dengan kata sandi pilihan Anda: alur milik bot ini, jawaban Anda di dalamnya, dan jadwalnya. Login, persetujuan, dan tujuan pengiriman tidak disertakan. "Add a bot from a file" (tambah bot dari file) menampilkan isinya sebelum ditambahkan; jadwalnya tetap dijeda sampai Anda menyalakannya, dan Anda perlu login lagi. Tidak ada yang dapat membuka file itu tanpa kata sandinya.
  - Alur mana milik bot mana dicatat di `bots.toml`, tidak pernah di file alur, sehingga alur yang Anda bagikan tidak membawa bot maupun login.
- **Iklan dan pelacak:** "Block ads and trackers" (blokir iklan dan pelacak) di pengaturan mencegah halaman memuat sekitar 100.000 host yang dikenal. Awalnya fitur ini mati, karena 9Flow mengambil daftarnya dari easylist.to saat Anda menyalakannya, lalu setiap empat hari.
- **Sumber lain saat satu gagal:** tandai sebuah langkah sebagai langkah yang boleh gagal, lalu buat cabang menurut apa yang ditampilkan halaman, dan biarkan jalur lainnya membuka situs kedua.
- **Ramah terhadap situs web:** tab membuka halaman dari satu situs dengan jeda satu detik (dapat diubah di pengaturan). Ketika situs menyatakan terlalu banyak permintaan, semua tab menjauh selama 30 detik, lalu 60, lalu 120, sebelum langkah itu gagal. Saat bertemu CAPTCHA, alur berhenti dan pemberitahuan menyebutkan mana yang menunggu Anda; 9Flow tidak pernah memecahkan atau menghindarinya.
- **Dipelajari sekali, diulang tanpa AI:** langkah yang sama setiap hari diulang dari ingatan dan tidak memakai token. "Buka barang termurah" menjadi sebuah aturan, dan langkah yang membaca daftar mengingat letak kolomnya, seperti nama dan harga, jika hasilnya persis sama dengan yang dilihat AI. AI hanya ditanya ketika tidak ada aturan yang cocok, dan untuk menulis laporan dari beberapa nilai itu. Centang "Report as plain tables" (laporan berupa tabel sederhana) di bawah alur agar AI tidak dipakai di situ juga. Dengan "Only what changed since the last run" (hanya yang berubah sejak proses terakhir), laporan seperti itu hanya berisi baris baru dan baris yang hilang, dan proses yang tidak menemukan apa pun tidak mengirim apa-apa. Jika sebuah tombol hilang, atau klik tidak menuju tempat yang biasa, AI mengulang satu langkah itu saja dan alur mengingat cara barunya. Setelah setiap proses, Anda melihat berapa lama waktunya, berapa kali AI dipanggil, dan berapa token yang dipakai. Ini berlaku untuk alur yang terdiri dari langkah (`[[step]]`), yaitu yang disimpan saat mengajari; alur yang ditulis sebagai `[[agent]]` selalu memakai AI.
- **Jadwal:** buka "Schedule" (jadwal) di bawah sebuah alur dan pilih jam, seperti `09:00, 17:30`, atau setiap sekian menit, serta harinya. Di sana Anda juga memilih apa yang terjadi sebelum langkah seperti membeli atau mengirim: menunggu Anda, lanjut, atau menolak. Alur berjalan selama 9Flow terbuka, dengan atau tanpa jendela, dan komputer menyala. Waktu yang terlewat hingga 12 jam disusul satu kali. Alur tidak pernah dimulai selama proses terakhirnya masih berjalan, dan tidak pernah mengulang dari awal setelah macet.
- **Di latar belakang (Mac):** tutup jendelanya, dan 9Flow tetap berjalan di bilah menu jika ada alur yang terjadwal. Alur terjadwal berjalan diam-diam di sana. Jendela terbuka sendiri, di tab yang tepat dan tanpa mengambil alih keyboard, hanya ketika alur gagal atau membutuhkan Anda, misalnya untuk mengizinkan pembelian. Jika ingin menyaksikan alur, centang "Show the window while it runs" (tampilkan jendela saat berjalan). Ikon di bilah menu menunjukkan apa yang sedang berjalan, dan dapat menghentikannya atau keluar.
- **Mulai saat login (Mac):** nyalakan di pengaturan, dan 9Flow akan mulai di bilah menu saat Anda masuk ke komputer. Fitur ini mati sampai Anda menyalakannya. Pengaturan juga memiliki "Keep the computer awake while a flow runs" (jaga komputer tetap menyala selama alur berjalan). Fitur ini tidak dapat membangunkan komputer yang sedang tidur atau yang layarnya ditutup.
- **Jaringan lambat atau tidak ada:** halaman pertama yang tidak terbuka dicoba lagi selama maksimal sekitar satu menit, lalu proses berhenti dan menyebutkan alasannya, tanpa memakai AI.
- **Kirim laporan:** di bawah alur yang terdiri dari langkah, tambahkan satu atau beberapa tujuan: folder, webhook (Slack, Discord, n8n, Zapier, Make, atau milik Anda sendiri), atau aplikasi seperti Slack, Gmail, atau Google Sheets melalui [Composio](https://composio.dev). Anda memilih tujuan, kanal, dan penerimanya di 9Flow; situs web atau AI tidak dapat mengubahnya. Menyimpan tujuan berarti Anda menyetujuinya, sehingga proses berikutnya mengirim tanpa bertanya. "Send a test" (kirim uji coba) mencobanya terlebih dahulu. Jika tidak jelas apakah laporan sudah sampai, proses akan mengatakannya dan tidak mengirimnya dua kali.
  - Composio bersifat opsional dan merupakan layanan perusahaan lain: Composio memegang login Anda ke aplikasi-aplikasi itu dan melihat laporan yang Anda kirim melaluinya. Anda memerlukan kunci API sendiri, yang disimpan di Keychain macOS, dan Anda menghubungkan aplikasinya di situs web mereka.
  - Tujuan disimpan di `sends.toml`, yang hanya bisa dibaca akun pengguna Anda, dan tidak pernah di file alur.
- **Bagikan alur:** buka "Share" (bagikan) di bawah sebuah alur dan simpan sebagai file `.9flow`. Ganti hal yang berbeda bagi setiap orang, misalnya kota, dengan kolom isian; orang lain yang akan mengisinya. Panelnya menunjukkan situs mana yang dibuka alur, apa yang diketiknya, dan tombol berkonsekuensi mana yang ditekannya. Login, jawaban, persetujuan, jadwal, dan tujuan pengiriman Anda tidak pernah ada di file itu. Bacalah sebelum Anda memberikannya: file itu memang berisi langkah-langkah Anda dengan kata-kata Anda sendiri.
- **Tambahkan alur orang lain:** tekan "Add a flow from a file" (tambah alur dari file), atau seret filenya ke jendela. Anda melihat apa yang dilakukannya sebelum ditambahkan. Alur itu selalu dimulai dengan "Ask me first" (tanya saya dulu).
- **Proses sebelumnya:** setiap alur menunjukkan kapan terakhir berjalan, apakah berhasil, berapa biayanya, dan berapa dari sepuluh proses terakhirnya yang berhasil. Daftar lengkapnya ada di `runs.jsonl`.
- **Login** disimpan di antara setiap pembukaan aplikasi, di folder `profile` untuk bot utama dan di `bots/` untuk yang lain, yang hanya dapat dibuka akun pengguna Anda. Di Mac, 9Flow mengenkripsinya dengan kunci yang disimpan di Keychain Anda. macOS mungkin bertanya apakah 9Flow boleh memakai kunci itu, misalnya setelah pembaruan: pilih Always Allow (Selalu Izinkan). Jika Anda menolak, 9Flow terbuka tanpa login Anda dan membiarkannya tidak tersentuh. Tanpa kunci itu, misalnya di komputer lain, login tidak dapat dibaca. Laporan dan alur tidak dienkripsi. Login dari sesi yang macet akan hilang, karena disimpan saat 9Flow ditutup.
- **Tidak pernah dua kali:** jika halaman tidak menunjukkan apakah langkah seperti membeli atau mengirim berhasil, proses berhenti dan memberi tahu Anda. Proses tidak mencoba lagi.
- **Laporan** disimpan sebagai Markdown di `reports/`.
- **Bahasa:** Inggris dan Vietnam, di pengaturan, bagian "General" (umum). 9Flow juga bisa mengikuti bahasa komputer Anda. AI menjawab dalam bahasa yang Anda tulis, apa pun yang dipilih di sana. Untuk menambah bahasa, salin `lang/vi.toml`, terjemahkan sisi kanannya, dan tambahkan satu baris ke `ALL` di `src/lang.rs`; `cargo test` memberi tahu apa yang kurang. File alur, log, dan apa yang diterima agen luar tetap berbahasa Inggris, dan mungkin juga pesan kesalahan dari perusahaan AI.
- **Model AI:** pengaturan punya layar sendiri, di menu di samping alamat. Di "AI models" (model AI) Anda memilih siapa yang bekerja untuk Anda saat alur memerlukan model: GPT, Claude, Gemini, Grok, DeepSeek, OpenRouter, atau Ollama, dan model mana milik mereka. Daftarnya berasal dari penyedianya sendiri. Halaman yang dibaca agen dikirim ke penyedia yang Anda pilih; dengan Ollama halaman itu tetap di komputer Anda.
  - **GPT** memakai paket ChatGPT Anda, tanpa kunci API. Pasang [Codex CLI](https://developers.openai.com/codex/cli), lalu tekan "Continue with ChatGPT" (lanjutkan dengan ChatGPT): halaman milik OpenAI sendiri terbuka di browser Anda, dan Codex menyimpan loginnya. 9Flow menampilkan akunnya dan berapa banyak paket yang sudah terpakai.
  - **Yang lain** memerlukan kunci API, yang dapat Anda simpan di Keychain macOS atau tetapkan di variabel lingkungan (`ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `XAI_API_KEY`, `DEEPSEEK_API_KEY`, `OPENROUTER_API_KEY`). Setiap proses ditagihkan ke akun Anda di sana.
  - **Ollama** tidak memerlukan kunci. Beri modelnya konteks 32k atau lebih. `OLLAMA_HOST` dipatuhi.
  - **Saat batas tercapai**, penyedia lain yang Anda pilih dapat melanjutkan, tetapi hanya jika belum ada yang dilakukan dalam langkah itu. Mati sampai Anda memilihnya.
- **Gerakan:** setiap alur bersifat "Natural" (alami: halus, dengan jeda, mudah diikuti) atau "Fast" (cepat), dengan kecepatan dari 0.5 sampai 3. Atur di panel, atau di file alur: `motion = { style = "fast", speed = 1.5 }`. Ini ada agar Anda bisa menyaksikan, bukan cara untuk melewati pemeriksaan bot.
- **Anda menentukan apa yang perlu persetujuan:** secara bawaan, agen bertanya sebelum klik seperti membeli, mengirim, atau menghapus. Di "Permissions" (izin), pilih untuk setiap alur: "Ask me first" (tanya saya dulu), "Never ask" (jangan pernah bertanya: alur membeli dan mengirim sendiri), atau "Read only" (hanya baca: alur menolak langkah-langkah itu). Saat agen bertanya, "Always in this Flow" (selalu di alur ini) mengizinkan satu tombol itu di situs itu sejak saat itu. Pilihan Anda disimpan di `approvals.toml`, tidak pernah di file alur, sehingga alur yang Anda berikan atau terima tidak membawanya.
- **Situs:** cantumkan situs yang boleh dibuka sebuah alur, atau kosongkan untuk situs publik mana pun. Ini menentukan halaman mana yang terbuka, bukan dari mana halaman memuat gambar dan skripnya.
- **Selalu sama:** agen tidak dapat mengisi kata sandi atau data kartu, tidak dapat menjangkau komputer atau jaringan lokal Anda, dan berhenti di CAPTCHA agar Anda yang menyelesaikannya.

## Gunakan dari agen lain

Agen di komputer Anda, seperti Claude Code atau Codex, dapat memakai 9Flow Anda: melihat daftar dan menjalankan alur, mempelajari situs web, membuat alur, mengujinya, memperbaiki langkah, dan menjadwalkannya. Mereka bekerja di 9Flow yang sedang berjalan, atau menjalankannya, sehingga berbagi jendela, login, dan keputusan Anda. Bangun dulu dengan `cargo build`, lalu pilih salah satu cara atau keduanya:

```bash
# as an MCP server
claude mcp add 9flow -- "$PWD/target/debug/9flow" mcp
codex mcp add 9flow -- "$PWD/target/debug/9flow" mcp

# from a terminal
target/debug/9flow help
```

[`skills/9flow`](../../skills/9flow/SKILL.md) mengajari agen cara bekerja dengannya. Untuk Claude Code, salin folder itu ke `~/.claude/skills/`.

- **Anda yang mengizinkan mereka masuk.** Saat pertama kali sebuah agen datang, 9Flow bertanya kepada Anda di jendelanya. Di pengaturan Anda dapat membiarkan mereka masuk tanpa bertanya, atau membiarkan mereka menjadwalkan alur tanpa bertanya. Agen menamai dirinya sendiri, jadi nama bukanlah bukti.
- **Setelah itu alur tidak membebani mereka:** agen menunjukkan setiap langkah sekali, dan 9Flow mengulanginya dari ingatan. Model milik agen itu sendiri yang berpikir, jadi membuat alur seperti ini tidak memerlukan akun AI lain.
- **Yang tetap di tangan Anda:** apa yang boleh dilakukan alur tanpa bertanya, dan ke mana laporannya dikirim. Alur yang dimulai agen selalu bertanya sebelum langkah seperti membeli atau mengirim, meskipun Anda sudah menyuruh 9Flow tidak bertanya untuk alur itu. Alur itu tetap memakai tujuan pengiriman yang Anda pilih.
- Agen memerlukan persetujuan Anda untuk mengubah alur yang Anda buat. Setiap perubahan mengeluarkan alur dari jadwalnya, dan agen hanya dapat menjadwalkan alur yang sudah berhasil dalam pengujian sejak perubahan itu. Panelnya menunjukkan siapa yang membuat alur dan siapa yang menjadwalkannya.
- Pertanyaan seperti "Klik Beli sekarang?" muncul di jendela 9Flow, dan hanya Anda yang dapat menjawabnya di sana. Beberapa klien menyerah pada sebuah langkah setelah satu menit. Di Codex, naikkan `tool_timeout_sec` untuk server ini. Langkah yang sudah ditinggalkan klien akan dibatalkan, meskipun Anda mengizinkannya kemudian.
- Alamat lokal diblokir. Agar agen dapat menguji situs Anda sendiri, tambahkan `--allow http://localhost:3000`. `--site example.com` membatasinya pada situs itu, dan `--read-only` membuatnya menolak langkah seperti membeli atau mengirim. `--home FOLDER` memakai alur lain.
- Hanya program dari akun pengguna Anda sendiri yang dapat masuk, melalui sebuah file di folder `profile`. Tidak ada port jaringan.

### Direncanakan

- **Menjalankan agen lain di dalam 9Flow:** Anda menghubungkan agen yang sudah Anda pakai dan menjalankannya di browser.
- **Windows,** dan aplikasi yang bisa diunduh alih-alih dibangun sendiri.

## Contoh penggunaan

- **Belanja:** membandingkan produk, harga, dan ulasan antar toko, lalu menyiapkan atau membuat pesanan dalam batas izin yang Anda tetapkan
- **Pencarian prospek:** menemukan calon pelanggan yang cocok dengan profil sasaran dan menyusunnya menjadi daftar
- **Riset pasar:** mengumpulkan dan merangkum data pasar, tren, dan umpan balik pelanggan
- **Analisis pesaing:** memantau dan membandingkan produk, harga, dan pesan pesaing
- **Pengujian perangkat lunak dan situs web:** menelusuri alur pengguna, memeriksa formulir dan tautan, serta melaporkan masalah beserta langkah untuk mengulanginya
- **Pekerjaan berulang di banyak tab:** mengirim formulir di berbagai situs, merencanakan perjalanan, dan menyiapkan lamaran kerja

## Keterbatasan yang diketahui

Agen browser dapat salah membaca tata letak yang rumit, mengulang langkah, atau berhenti di CAPTCHA. Halaman web berbahaya juga dapat mencoba mengambil kendali atas agen (prompt injection). Servo masih muda, jadi beberapa situs web mungkin tampil salah atau tidak berfungsi. Uji alur baru sambil Anda awasi sebelum membiarkannya berjalan sendiri, terutama jika alur itu mengirim, memposting, atau membayar sesuatu.

Saat mengumpulkan data tentang orang atau perusahaan, patuhi ketentuan setiap situs dan undang-undang privasi yang berlaku. Uji hanya situs web dan perangkat lunak yang Anda miliki atau yang boleh Anda uji.

## Komunitas

9Flow adalah proyek komunitas, bukan produk komersial. Ide, laporan bug, dan kontribusi kami sambut melalui [GitHub Issues](https://github.com/9ECO/9Flow/issues) dan pull request.

## Pengembangan

9Flow memakai [Rust](https://www.rust-lang.org/tools/install) dan Cargo. Lihat [Coba prototipenya](#try-the-prototype) untuk membangunnya. Jalankan `cargo test` dan `cargo clippy` sebelum mengirim perubahan. Apa yang sudah diputuskan, diuji, dan masih terbuka ada di [docs/uss/servo-prototype.md](../uss/servo-prototype.md).

## Lisensi

Dirilis di bawah [Lisensi MIT](../../LICENSE). Servo adalah proyek terpisah di bawah [MPL 2.0](../../vendor/LICENSE-MPL-2.0). Empat bagiannya yang diubah 9Flow, beserta perubahan itu, ada di [vendor](../../vendor) di bawah lisensi tersebut, bukan MIT.
