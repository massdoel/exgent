(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  var menuLabel = toggle && toggle.querySelector('.menu-label');
  var languageButtons = document.querySelectorAll('.language-switch button');
  var originalText = new WeakMap();
  var translations = {
    'Skip to content': 'Lewati ke konten',
    'Menu': 'Menu',
    'Close': 'Tutup',
    'How it works': 'Cara kerja',
    'Bar features': 'Fitur bilah',
    'Targets': 'Target',
    'Providers': 'Penyedia AI',
    'App': 'Aplikasi',
    'Install': 'Instalasi',
    'The AI chat you already use, ': 'AI chat yang sudah biasa Anda gunakan, ',
    'connected to your apps': 'terhubung ke aplikasi Anda',
    '.': '.',
    'exgentV3 is a browser extension and a local bridge. Your chat sends plain-text commands, the bridge runs them on an MCP server for the app you chose, and the results go back into the conversation. No API key needed.': 'exgentV3 adalah ekstensi browser dan bridge lokal. Chat Anda mengirim perintah teks biasa, bridge menjalankannya melalui server MCP untuk aplikasi yang dipilih, lalu hasilnya dikirim kembali ke percakapan. Tidak perlu API key.',
    'Key facts': 'Fakta utama',
    'Free and open source, GPL-3.0': 'Gratis dan open source, GPL-3.0',
    'The bridge runs on your computer': 'Bridge berjalan di komputer Anda',
    'Edge and Chrome, Manifest V3': 'Edge dan Chrome, Manifest V3',
    'AI chat': 'AI chat',
    'in your browser': 'di browser Anda',
    'exgentV3 extension': 'Ekstensi exgentV3',
    'reads the command in the reply': 'membaca perintah dalam balasan',
    'Local bridge': 'Bridge lokal',
    'WebSocket on your machine': 'WebSocket di komputer Anda',
    'MCP server': 'Server MCP',
    'the target you selected': 'target yang Anda pilih',
    'Your app': 'Aplikasi Anda',
    'Any app with an MCP server': 'Aplikasi apa pun yang memiliki server MCP',
    'Commands travel down. Results travel back up into the chat.': 'Perintah dikirim ke bawah. Hasilnya kembali ke chat.',
    'One command at a time, ': 'Satu perintah setiap kali, ',
    'visible to you': 'terlihat oleh Anda',
    ' in the chat.': ' di dalam chat.',
    'The AI does not get a remote shell. It writes a command in its reply, and the extension runs that one command and pastes the result back.': 'AI tidak mendapat akses ke remote shell. AI menulis perintah dalam balasannya, lalu ekstensi menjalankan satu perintah tersebut dan mengirimkan hasilnya kembali.',
    'You': 'Anda',
    'The AI': 'AI',
    'Extension': 'Ekstensi',
    'Bridge': 'Bridge',
    'Chat': 'Chat',
    'Describe a task in a supported AI chat, in plain language.': 'Jelaskan tugas dengan bahasa biasa di layanan AI chat yang didukung.',
    'Replies with a command, written as a small JSON block.': 'Membalas dengan perintah dalam blok JSON singkat.',
    'Detects the command and forwards it to the local bridge.': 'Mendeteksi perintah dan meneruskannya ke bridge lokal.',
    'Routes it to the MCP server of the target you selected.': 'Meneruskannya ke server MCP pada target yang Anda pilih.',
    'Receives the result, and the AI continues from there.': 'Menerima hasilnya, lalu AI melanjutkan dari sana.',
    'The controls you need, ': 'Kontrol yang Anda perlukan, ',
    'right in the chat bar': 'langsung di bilah chat',
    'The exgentV3 bar sits above the chat input, so you can manage a session without leaving your AI conversation.': 'Bilah exgentV3 berada di atas kolom chat, sehingga Anda dapat mengelola sesi tanpa meninggalkan percakapan dengan AI.',
    'Check and control a session': 'Pantau dan kendalikan sesi',
    'See the connection and selected target status': 'Lihat status koneksi dan target yang dipilih',
    'Start the agent when you are ready': 'Mulai agen saat Anda siap',
    'Stop an agent while it is working': 'Hentikan agen saat sedang bekerja',
    'Hide the status bar and bring it back when needed': 'Sembunyikan bilah status dan tampilkan kembali saat diperlukan',
    'Choose where commands go': 'Pilih tujuan perintah',
    'Select an enabled MCP server before starting': 'Pilih server MCP yang aktif sebelum memulai',
    'Switch targets from the same bar': 'Ganti target dari bilah yang sama',
    'Open MCP settings to enable or disable servers': 'Buka pengaturan MCP untuk mengaktifkan atau menonaktifkan server',
    'Switch AI and manage skills': 'Ganti AI dan kelola skill',
    'Open another supported AI chat': 'Buka layanan AI chat lain yang didukung',
    'Enable or disable skills for a workspace': 'Aktifkan atau nonaktifkan skill untuk workspace',
    "Import skills and manage your browser's global skill library": 'Impor skill dan kelola pustaka skill global di browser Anda',
    'Adjust session options': 'Atur opsi sesi',
    'Keep a session working while its tab is in the background': 'Biarkan sesi tetap berjalan saat tab-nya di latar belakang',
    'Allow commands from replies written on another device': 'Izinkan perintah dari balasan yang ditulis di perangkat lain',
    'Changes to skills apply to the next chat session': 'Perubahan skill berlaku untuk sesi chat berikutnya',
    "Save session keeps a handoff file of the agent's work, so another AI can continue if the current one stops (VS Code and Roblox Studio targets)": 'Simpan sesi membuat file serah-terima pekerjaan agen, sehingga AI lain dapat melanjutkannya jika AI saat ini berhenti (untuk target VS Code dan Roblox Studio)',
    'Open the menu beside the target selector to switch AI chats and access skills or MCP settings. Target availability depends on the bridge and apps you have set up.': 'Buka menu di samping pemilih target untuk berganti layanan AI chat dan mengakses skill atau pengaturan MCP. Ketersediaan target bergantung pada bridge dan aplikasi yang sudah Anda siapkan.',
    'One chat, ': 'Satu chat, ',
    'many targets': 'banyak target',
    'Each target is an MCP server. Pick one in the selector in the chat bar and switch at any time. The AI only sees and can only use the target you selected.': 'Setiap target adalah server MCP. Pilih target melalui pemilih di bilah chat dan ganti kapan saja. AI hanya dapat melihat dan menggunakan target yang Anda pilih.',
    'default': 'bawaan',
    'Read and search files': 'Baca dan cari file',
    'Edit, create, move, copy': 'Edit, buat, pindahkan, salin',
    'Git status, diff, add, commit': 'Status Git, diff, add, commit',
    'Run scripts and tests': 'Jalankan skrip dan pengujian',
    'Reusable skills from ': 'Skill yang dapat digunakan kembali dari ',
    "Uses Studio's built-in MCP server": 'Menggunakan server MCP bawaan Studio',
    'Read and edit scripts': 'Baca dan edit skrip',
    'Inspect the game tree': 'Periksa hierarki game',
    'optional': 'opsional',
    'Needs EffectCraft installed': 'Memerlukan EffectCraft terpasang',
    'Detected by the bridge': 'Dideteksi oleh bridge',
    'Other MCP servers': 'Server MCP lainnya',
    'The bridge can run additional MCP servers': 'Bridge dapat menjalankan server MCP tambahan',
    'Each one stays isolated': 'Setiap server tetap terisolasi',
    'Available commands depend on the target. Ask the AI to run ': 'Perintah yang tersedia bergantung pada target. Minta AI menjalankan ',
    ' to see exactly what the selected target offers.': ' untuk melihat perintah yang tersedia pada target pilihan.',
    'Eleven chats, ': 'Sebelas layanan chat, ',
    'your pick': 'pilihan Anda',
    'Use whichever AI site you prefer. The extension has a separate integration for each one.': 'Gunakan situs AI pilihan Anda. Ekstensi ini memiliki integrasi tersendiri untuk setiap layanan.',
    'Whatever a command returns is pasted into the chat, so the provider you choose can see it. Only use projects you are comfortable sharing with that provider.': 'Apa pun hasil perintah akan ditempelkan ke chat, sehingga penyedia layanan yang Anda pilih dapat melihatnya. Gunakan hanya proyek yang memang boleh Anda bagikan dengan penyedia tersebut.',
    'Supported AI providers': 'Penyedia AI yang didukung',
    'Provider': 'Penyedia',
    'Site': 'Situs',
    'Notes': 'Catatan',
    'Image input and screenshots are disabled': 'Input gambar dan tangkapan layar dinonaktifkan',
    'May stop using tools in long sessions': 'Mungkin berhenti menggunakan tool dalam sesi panjang',
    'May use its native tools in some sessions': 'Mungkin menggunakan tool bawaan dalam beberapa sesi',
    'Requires signing in to xAI': 'Mengharuskan Anda masuk ke xAI',
    'Experimental; requires signing in to Mistral': 'Eksperimental; mengharuskan Anda masuk ke Mistral',
    'Use Direct mode': 'Gunakan mode Direct',
    'Prefer an app? ': 'Lebih suka aplikasi? ',
    ' for Windows.': ' untuk Windows.',
    'For the browser extension and local bridge, download the ZIP for your operating system:': 'Untuk menggunakan ekstensi browser dan bridge lokal, unduh ZIP sesuai sistem operasi Anda:',
    'Download for Windows (.zip)': 'Unduh untuk Windows (.zip)',
    'Download for Linux (.zip)': 'Unduh untuk Linux (.zip)',
    'Exgent App is a standalone desktop app with a built-in AI browser, a toolbar and the bridge included. It needs no Chrome or Edge, no ': 'Exgent App adalah aplikasi desktop mandiri yang dilengkapi browser AI, bilah alat, dan bridge. Anda tidak memerlukan Chrome atau Edge, ',
    ', no Python and no Node.js. Open it, choose your project folder in the toolbar, and chat as usual.': ', Python, maupun Node.js. Buka aplikasinya, pilih folder proyek melalui bilah alat, lalu gunakan chat seperti biasa.',
    'Early release (0.1.1). The installer is not code-signed, so Windows SmartScreen may warn: choose More info, then Run anyway. Google sign-in has not been fully tested, so log in with email and password on the Claude page if it fails. Windows only.': 'Rilis awal (0.1.1). Installer belum ditandatangani secara digital, sehingga Windows SmartScreen mungkin menampilkan peringatan: pilih More info, lalu Run anyway. Login Google belum sepenuhnya diuji; jika gagal, masuk menggunakan email dan kata sandi di halaman Claude. Khusus Windows.',
    'From download to ': 'Dari unduhan hingga ',
    'first command': 'perintah pertama',
    'Needs Microsoft Edge or Google Chrome and the app you want to control, such as VS Code or Roblox Studio. On macOS and Linux the bridge requires Python 3.9 or newer. On Windows, start.bat installs Python if it is not already available.': 'Memerlukan Microsoft Edge atau Google Chrome dan aplikasi yang ingin dikendalikan, seperti VS Code atau Roblox Studio. Di macOS dan Linux, bridge memerlukan Python 3.9 atau lebih baru. Di Windows, start.bat akan memasang Python jika belum tersedia.',
    'Load the extension': 'Muat ekstensi',
    'Download and extract the latest release. Open ': 'Unduh dan ekstrak rilis terbaru. Buka ',
    'Download the Windows or Linux ZIP above and extract it. Open ': 'Unduh ZIP Windows atau Linux di atas, lalu ekstrak. Buka ',
    ' or ': ' atau ',
    ', turn on Developer mode, choose Load unpacked, and select the ': ', aktifkan Developer mode, pilih Load unpacked, lalu pilih',
    'Open your app': 'Buka aplikasi Anda',
    'The MCP target starts as None. Choose a target in the exgentV3 bar before starting; no commands are sent to an MCP server until you choose one. For VS Code, open the folder you want to work on. The bridge can start before VS Code, and the agent waits for a workspace instead of falling back to the release folder. For Roblox Studio, open a place and enable its built-in MCP server.': 'Target MCP awalnya adalah None. Pilih target di bilah exgentV3 sebelum memulai; perintah tidak akan dikirim ke server MCP sebelum target dipilih. Untuk VS Code, buka folder yang ingin dikerjakan. Bridge dapat dijalankan sebelum VS Code, dan agen akan menunggu workspace alih-alih menggunakan folder rilis. Untuk Roblox Studio, buka place dan aktifkan server MCP bawaannya.',
    'Start the bridge': 'Jalankan bridge',
    'Keep its window open while you work. Closing it disconnects the agent.': 'Biarkan jendelanya tetap terbuka saat Anda bekerja. Menutupnya akan memutus koneksi agen.',
    'Windows': 'Windows',
    'On macOS the first launch may show a Gatekeeper warning. Choose Done, then allow the script in System Settings, Privacy & Security.': 'Saat pertama kali dijalankan di macOS, mungkin muncul peringatan Gatekeeper. Pilih Done, lalu izinkan skrip melalui System Settings, Privacy & Security.',
    'Start a session': 'Mulai sesi',
    'Open a supported AI site, start a new chat, choose your target in the exgentV3 bar above the input box, click Start, and describe what you want. ': 'Buka situs AI yang didukung, mulai chat baru, pilih target di bilah exgentV3 di atas kolom input, klik Start, lalu jelaskan keinginan Anda.',
    'If something is off': 'Jika ada masalah',
    'The exgentV3 bar is missing': 'Bilah exgentV3 tidak muncul',
    'Check that the extension is enabled and allowed on the current site, then reload the tab.': 'Pastikan ekstensi aktif dan diizinkan di situs tersebut, lalu muat ulang tab.',
    'The bridge shows as offline': 'Bridge menunjukkan status offline',
    'Start the launcher for your system and keep its window open.': 'Jalankan launcher untuk sistem Anda dan biarkan jendelanya tetap terbuka.',
    'The AI answers without using tools': 'AI menjawab tanpa menggunakan tool',
    'Remind it to use exgentV3 commands, or start a new chat.': 'Minta AI menggunakan perintah exgentV3, atau mulai chat baru.',
    'The target does not respond': 'Target tidak merespons',
    'Check that the app is open and its MCP server is running, then switch the target in the selector. After a switch the page reloads, and a running session in that tab has to be started again.': 'Pastikan aplikasi terbuka dan server MCP-nya berjalan, lalu ganti target melalui pemilih. Setelah target diganti, halaman akan dimuat ulang dan sesi yang berjalan di tab tersebut harus dimulai kembali.',
    'Free and open source under GPL-3.0. Latest release: V3.9.17.': 'Gratis dan open source di bawah GPL-3.0. Rilis terbaru: V3.9.17.',
    'exgentV3, back to top': 'exgentV3, kembali ke atas',
    'Main': 'Menu utama'
  };
  Object.keys(translations).forEach(function (key) {
    var normalizedKey = key.trim();
    var translation = translations[key].trim();
    if (normalizedKey !== key) delete translations[key];
    translations[normalizedKey] = translation;
  });
  var attributeTranslations = [
    ['.skip-link', 'aria-label', 'Skip to content', 'Lewati ke konten'],
    ['.language-switch', 'aria-label', 'Choose language', 'Pilih bahasa'],
    ['.download-actions', 'aria-label', 'Download Exgent', 'Unduh Exgent'],
    ['.site-nav', 'aria-label', 'Main', 'Menu utama'],
    ['.facts', 'aria-label', 'Key facts', 'Fakta utama'],
    ['.table-wrap', 'aria-label', 'Supported AI providers', 'Penyedia AI yang didukung']
  ];
  var metadataTranslations = [
    ['title', 'exgentV3: Connect your browser AI chat to your apps through MCP', 'exgentV3: Hubungkan AI chat browser ke aplikasi Anda melalui MCP'],
    ['meta[name="description"]', 'content', 'exgentV3 is a free, open source browser extension and local bridge. It lets the AI chat you already use control apps on your computer through MCP, such as VS Code, Roblox Studio, EffectCraft or any other MCP server.', 'exgentV3 adalah ekstensi browser dan bridge lokal gratis dan open source. Kendalikan aplikasi di komputer melalui MCP dari AI chat yang biasa Anda gunakan, seperti VS Code, Roblox Studio, EffectCraft, atau server MCP lainnya.'],
    ['meta[property="og:title"]', 'content', 'exgentV3: Connect your browser AI chat to your apps through MCP', 'exgentV3: Hubungkan AI chat browser ke aplikasi Anda melalui MCP'],
    ['meta[property="og:description"]', 'content', 'A browser extension and a local bridge that connect a normal AI chat to apps on your computer through MCP. Free and open source.', 'Ekstensi browser dan bridge lokal yang menghubungkan AI chat ke aplikasi di komputer melalui MCP. Gratis dan open source.'],
    ['meta[name="twitter:title"]', 'content', 'exgentV3: Connect your browser AI chat to your apps through MCP', 'exgentV3: Hubungkan AI chat browser ke aplikasi Anda melalui MCP'],
    ['meta[name="twitter:description"]', 'content', 'A browser extension and a local bridge that connect a normal AI chat to apps on your computer through MCP. Free and open source.', 'Ekstensi browser dan bridge lokal yang menghubungkan AI chat ke aplikasi di komputer melalui MCP. Gratis dan open source.']
  ];

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (menuLabel) {
      menuLabel.textContent = document.documentElement.lang === 'id'
        ? (open ? 'Tutup' : 'Menu')
        : (open ? 'Close' : 'Menu');
    }
  }

  function setLanguage(language) {
    document.documentElement.lang = language;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;

    while ((node = walker.nextNode())) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      var source = originalText.get(node);
      var trimmed = source.trim();
      var translation = language === 'id' ? translations[trimmed] : null;
      if (translation) node.nodeValue = source.replace(trimmed, translation);
      else node.nodeValue = source;
    }

    attributeTranslations.forEach(function (item) {
      var element = document.querySelector(item[0]);
      if (element) element.setAttribute(item[1], language === 'id' ? item[3] : item[2]);
    });
    document.querySelectorAll('.brand').forEach(function (element) {
      element.setAttribute('aria-label', language === 'id' ? 'exgentV3, kembali ke atas' : 'exgentV3, back to top');
    });
    metadataTranslations.forEach(function (item) {
      var element = item[0] === 'title' ? document.querySelector('title') : document.querySelector(item[0]);
      if (!element) return;
      if (item[0] === 'title') element.textContent = language === 'id' ? item[2] : item[1];
      else element.setAttribute(item[1], language === 'id' ? item[3] : item[2]);
    });
    languageButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-language') === language));
    });
    if (toggle && nav) setMenu(toggle.getAttribute('aria-expanded') === 'true');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    window.matchMedia('(min-width: 960px)').addEventListener('change', function (event) {
      if (event.matches) setMenu(false);
    });
  }

  languageButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      setLanguage(button.getAttribute('data-language'));
    });
  });

  setLanguage(navigator.language && navigator.language.toLowerCase().indexOf('id') === 0 ? 'id' : 'en');
})();
