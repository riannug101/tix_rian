/* ==========================================================================
   RIANTIX - INTERACTIVE CINEMA TICKETING ENGINE (VANILLA JS)
   Author  : Rian Nugraha (NIM: 2503010101)
   Subject : UTS Pemrograman Web 2026/2027
   ========================================================================== */

const RIAN_MOVIES = [
  // NOW PLAYING (NOVEMBER 2026)
  {
    id: "sunrise-reaping",
    image: "image/sunrise-reaping.jpg",
    status: "now",
    title: "The Hunger Games: Sunrise on the Reaping",
    genre: "Action / Sci-Fi",
    age: "R13+",
    ageClass: "rian_age_r13",
    duration: "148 Menit",
    format: "2D / IMAX",
    director: "Francis Lawrence",
    releaseLabel: "Sedang Tayang",
    c1: "#7c2d12",
    c2: "#ea580c",
    accent: "#fed7aa",
    synopsis: "Kembali ke Panem pada pagi hari pemungutan suara Quarter Quell ke-50 yang mengubah sejarah distrik selamanya.",
    times: ["12:15", "15:10", "18:05", "21:00"]
  },
  {
    id: "pulang-kampung",
    image: "image/pulang-kampung.jpg",
    status: "now",
    title: "Pulang Kampung",
    genre: "Drama / Keluarga",
    age: "SU",
    ageClass: "rian_age_su",
    duration: "118 Menit",
    format: "2D",
    director: "Yandy Laurens",
    releaseLabel: "Sedang Tayang",
    c1: "#14532d",
    c2: "#16a34a",
    accent: "#bbf7d0",
    synopsis: "Perjalanan pulang tiga bersaudara ke desa asal menjelang akhir tahun yang membuka kembali kenangan lama keluarga.",
    times: ["12:30", "14:55", "17:20", "19:45"]
  },
  {
    id: "hamka-vol-3",
    image: "image/hamka-vol-3.jpg",
    status: "now",
    title: "Hamka: Awal Mula (Vol. 3)",
    genre: "Biografi / Sejarah",
    age: "SU",
    ageClass: "rian_age_su",
    duration: "132 Menit",
    format: "2D / Premiere",
    director: "Fajar Bustomi",
    releaseLabel: "Sedang Tayang",
    c1: "#1e3a8a",
    c2: "#2563eb",
    accent: "#bfdbfe",
    synopsis: "Babak penutup kisah perjuangan pemikiran, sastra, dan keteguhan hati Buya Hamka di masa krusial bangsa.",
    times: ["13:00", "15:45", "18:30", "21:15"]
  },
  {
    id: "dewi-siluman-ular",
    image: "image/dewi-siluman-ular.jpg",
    status: "now",
    title: "Dewi Siluman Ular",
    genre: "Fantasi / Horor",
    age: "D17+",
    ageClass: "rian_age_d17",
    duration: "114 Menit",
    format: "2D",
    director: "Kimo Stamboel",
    releaseLabel: "Sedang Tayang",
    c1: "#064e3b",
    c2: "#0d9488",
    accent: "#99f6e4",
    synopsis: "Legenda penjaga lembah kabut bangkit menuntut janji kuno ketika ekspedisi modern menembus batas terlarang.",
    times: ["13:45", "16:15", "18:50", "21:20"]
  },
  {
    id: "menang-untuk-kalah",
    image: "image/menang-untuk-kalah.jpg",
    status: "now",
    title: "Menang untuk Kalah",
    genre: "Drama / Olahraga",
    age: "R13+",
    ageClass: "rian_age_r13",
    duration: "124 Menit",
    format: "2D",
    director: "Angga Dwimas Sasongko",
    releaseLabel: "Sedang Tayang",
    c1: "#78350f",
    c2: "#d97706",
    accent: "#fde68a",
    synopsis: "Seorang pelatih muda harus memilih antara ambisi trofi kejuaraan nasional atau integritas tim yang ia bangun dari nol.",
    times: ["12:40", "15:15", "17:50", "20:25"]
  },
  {
    id: "godzilla-minus-zero",
    image: "image/godzilla-minus-zero.jpg",
    status: "now",
    title: "Godzilla Minus Zero",
    genre: "Action / Kaiju",
    age: "R13+",
    ageClass: "rian_age_r13",
    duration: "136 Menit",
    format: "2D / IMAX",
    director: "Takashi Yamazaki",
    releaseLabel: "Sedang Tayang",
    c1: "#1f2937",
    c2: "#4b5563",
    accent: "#93c5fd",
    synopsis: "Ancaman sang raja monster kembali menghantam pesisir pasifik dengan skala kehancuran yang belum pernah terlihat.",
    times: ["13:15", "16:00", "18:45", "21:30"]
  },
  {
    id: "gjls-berapi-api",
    image: "image/gjls-berapi-api.jpg",
    status: "now",
    title: "GJLS: Berapi-api",
    genre: "Komedi",
    age: "R13+",
    ageClass: "rian_age_r13",
    duration: "106 Menit",
    format: "2D",
    director: "Monty Tiwa",
    releaseLabel: "Sedang Tayang",
    c1: "#881337",
    c2: "#e11d48",
    accent: "#fecdd3",
    synopsis: "Trio sahabat nekat membuka bisnis katering ekstrem demi melunasi utang, namun justru terjebak kekacauan beruntun.",
    times: ["12:00", "14:20", "16:40", "19:00", "21:20"]
  },
  {
    id: "hungry-ghost-festival",
    image: "image/hungry-ghost-festival.jpg",
    status: "now",
    title: "Hungry Ghost Festival",
    genre: "Horor / Misteri",
    age: "D17+",
    ageClass: "rian_age_d17",
    duration: "110 Menit",
    format: "2D",
    director: "Nick Wong",
    releaseLabel: "Sedang Tayang",
    c1: "#4c0519",
    c2: "#9f1239",
    accent: "#fda4af",
    synopsis: "Aturan larangan duduk di barisan terdepan pertunjukan opera malam dilanggar oleh sekelompok mahasiswa dokumenter.",
    times: ["14:10", "16:35", "19:00", "21:25"]
  },

  // UPCOMING (DESEMBER 2026)
  {
    id: "violent-night-2",
    image: "image/violent-night-2.jpg",
    status: "upcoming",
    title: "Violent Night 2",
    genre: "Action / Komedi",
    age: "D17+",
    ageClass: "rian_age_d17",
    duration: "121 Menit",
    format: "2D / IMAX",
    director: "Tommy Wirkola",
    releaseLabel: "Rilis 2 Desember 2026",
    c1: "#7f1d1d",
    c2: "#dc2626",
    accent: "#fecaca",
    synopsis: "Malam liburan kembali memanas ketika penyelamat berjanggut putih harus menghadapi sindikat bayaran internasional.",
    times: []
  },
  {
    id: "ghost-soldier",
    image: "image/ghost-soldier.jpg",
    status: "upcoming",
    title: "Ghost Soldier",
    genre: "Action / Thriller",
    age: "R13+",
    ageClass: "rian_age_r13",
    duration: "119 Menit",
    format: "2D",
    director: "Timo Tjahjanto",
    releaseLabel: "Rilis 2 Desember 2026",
    c1: "#1e293b",
    c2: "#334155",
    accent: "#cbd5e1",
    synopsis: "Unit operasi senyap dikirim ke wilayah perbatasan berkabut untuk menyelamatkan sandera sebelum fajar menyingsing.",
    times: []
  },
  {
    id: "3726-mdpl",
    image: "image/3726-mdpl.jpg",
    status: "upcoming",
    title: "3726 MDPL",
    genre: "Drama / Petualangan",
    age: "R13+",
    ageClass: "rian_age_r13",
    duration: "126 Menit",
    format: "2D",
    director: "Rizal Mantovani",
    releaseLabel: "Rilis 3 Desember 2026",
    c1: "#0c4a6e",
    c2: "#0284c7",
    accent: "#bae6fd",
    synopsis: "Pendakian menuju puncak 3726 meter di atas permukaan laut menguji batas persahabatan, ketakutan, dan harapan.",
    times: []
  },
  {
    id: "hajatan-setan",
    image: "image/hajatan-setan.jpg",
    status: "upcoming",
    title: "Hajatan Setan",
    genre: "Horor",
    age: "D17+",
    ageClass: "rian_age_d17",
    duration: "108 Menit",
    format: "2D",
    director: "Hadrah Daeng Ratu",
    releaseLabel: "Rilis 3 Desember 2026",
    c1: "#3b0764",
    c2: "#7e22ce",
    accent: "#e9d5ff",
    synopsis: "Undangan pesta pernikahan di rumah tua terpencil berubah menjadi malam penuh teror ketika tamu tak diundang hadir.",
    times: []
  },
  {
    id: "avengers-doomsday",
    image: "image/avengers-doomsday.jpg",
    status: "upcoming",
    title: "Avengers: Doomsday",
    genre: "Action / Superhero",
    age: "R13+",
    ageClass: "rian_age_r13",
    duration: "162 Menit",
    format: "2D / IMAX / Premiere",
    director: "Anthony & Joe Russo",
    releaseLabel: "Rilis 16 Desember 2026",
    c1: "#065f46",
    c2: "#059669",
    accent: "#a7f3d0",
    synopsis: "Para pahlawan terkuat bumi bersatu menghadapi ancaman multiversal terbesar dari sang penguasa Latveria.",
    times: []
  },
  {
    id: "dune-part-three",
    image: "image/dune-part-three.jpg",
    status: "upcoming",
    title: "Dune: Part Three",
    genre: "Sci-Fi / Epik",
    age: "R13+",
    ageClass: "rian_age_r13",
    duration: "168 Menit",
    format: "2D / IMAX",
    director: "Denis Villeneuve",
    releaseLabel: "Rilis 16 Desember 2026",
    c1: "#92400e",
    c2: "#d97706",
    accent: "#fef3c7",
    synopsis: "Konsekuensi kekuasaan Paul Atreides mengguncang seluruh kekaisaran galaksi dan masa depan Arrakis.",
    times: []
  }
];

const RIAN_CINEMAS = {
  "Tasikmalaya": [
    { name: "TASIK XXI", studio: "Studio 1 (2D)", price: 40000 },
    { name: "PLAZA ASIA XXI", studio: "Premiere / 2D", price: 45000 }
  ],
  "Bandung": [
    { name: "CIWALK XXI", studio: "IMAX 2D", price: 55000 },
    { name: "TSM XXI BANDUNG", studio: "Studio 2 (2D)", price: 50000 }
  ],
  "Jakarta": [
    { name: "GRAND INDONESIA XXI", studio: "IMAX Laser", price: 65000 },
    { name: "PLAZA SENAYAN XXI", studio: "The Premiere", price: 75000 }
  ]
};

const RIAN_PROMOS = [
  {
    code: "RIANTIX20",
    image: "image/promo-riantix20.svg",
    title: "Diskon Pembelian Perdana Rp20.000",
    discount: 20000,
    minTickets: 2,
    desc: "Berlaku untuk pembelian minimal 2 tiket di seluruh studio reguler 2D & IMAX."
  },
  {
    code: "TASIKXXI10",
    image: "image/promo-tasikxxi10.svg",
    title: "Spesial Penonton Tasikmalaya Potongan Rp10.000",
    discount: 10000,
    minTickets: 1,
    desc: "Potongan langsung Rp10.000 untuk transaksi tiket bioskop TASIK XXI & PLAZA ASIA XXI."
  },
  {
    code: "WEEKEND15",
    image: "image/promo-weekend15.svg",
    title: "Hemat Akhir Pekan Rp15.000",
    discount: 15000,
    minTickets: 2,
    desc: "Nikmati potongan Rp15.000 untuk semua jadwal tayang sore dan malam (minimal 2 kursi)."
  }
];

const STORAGE_KEYS = {
  CITY: "riantix_city",
  BOOKING_DRAFT: "riantix_booking_draft",
  TICKETS: "riantix_tickets",
  PROMO: "riantix_active_promo"
};

function rianFormatRupiah(num) {
  return "Rp" + Number(num || 0).toLocaleString("id-ID");
}

function rianCreatePosterSVG(movie) {
  const safeTitle = movie.title.replace(/"/g, "&quot;");
  const imgSrc = movie.image || ("image/" + movie.id + ".svg");
  return `<img src="${imgSrc}" alt="Poster ${safeTitle}" class="rian_poster_img" loading="lazy" />`;
}

function rianGetCity() {
  return localStorage.getItem(STORAGE_KEYS.CITY) || "Tasikmalaya";
}

function rianSetCity(city) {
  localStorage.setItem(STORAGE_KEYS.CITY, city);
}

function rianGetTickets() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TICKETS)) || [];
  } catch (e) {
    return [];
  }
}

function rianSaveTickets(tickets) {
  localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
  rianUpdateTicketBadge();
}

function rianUpdateTicketBadge() {
  const badges = document.querySelectorAll(".rian_ticket_badge");
  const count = rianGetTickets().length;
  badges.forEach(function (el) {
    el.textContent = count;
  });
}

function rianGetDraft() {
  const defaultCity = rianGetCity();
  const defaultCinema = RIAN_CINEMAS[defaultCity][0];
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKING_DRAFT));
    if (saved && saved.movieId) return saved;
  } catch (e) {}
  return {
    movieId: RIAN_MOVIES[0].id,
    city: defaultCity,
    cinema: defaultCinema.name,
    studio: defaultCinema.studio,
    price: defaultCinema.price,
    date: "Kamis, 26 Nov 2026",
    time: RIAN_MOVIES[0].times[0]
  };
}

function rianSaveDraft(draft) {
  localStorage.setItem(STORAGE_KEYS.BOOKING_DRAFT, JSON.stringify(draft));
}

function rianStartBooking(movieId, cinemaName, studioName, price, dateStr, timeStr) {
  const city = rianGetCity();
  const cinemaObj = (RIAN_CINEMAS[city] || RIAN_CINEMAS["Tasikmalaya"])[0];
  const draft = {
    movieId: movieId,
    city: city,
    cinema: cinemaName || cinemaObj.name,
    studio: studioName || cinemaObj.studio,
    price: Number(price || cinemaObj.price),
    date: dateStr || "Kamis, 26 Nov 2026",
    time: timeStr || "18:05"
  };
  rianSaveDraft(draft);
  window.location.href = "kursi.html";
}

/* ==================== INITIALIZE COMMON UI ==================== */
document.addEventListener("DOMContentLoaded", function () {
  // Mobile Menu Toggle
  const toggleBtn = document.getElementById("rian_nav_toggle");
  const menuList = document.getElementById("rian_nav_menu");
  if (toggleBtn && menuList) {
    toggleBtn.addEventListener("click", function () {
      menuList.classList.toggle("rian_open");
    });
  }

  // City Selector Sync
  const citySelects = document.querySelectorAll(".rian_city_select");
  const currentCity = rianGetCity();
  citySelects.forEach(function (sel) {
    sel.value = currentCity;
    sel.addEventListener("change", function () {
      rianSetCity(sel.value);
      citySelects.forEach(function (other) {
        other.value = sel.value;
      });
      if (typeof rianRenderSchedulePage === "function" && document.getElementById("rian_schedule_list")) {
        const schedCity = document.getElementById("rian_sched_city");
        if (schedCity) schedCity.value = sel.value;
        rianRenderSchedulePage();
      }
      if (typeof rianRenderHomeMovies === "function" && document.getElementById("rian_movie_grid")) {
        rianRenderHomeMovies();
      }
    });
  });

  rianUpdateTicketBadge();

  // Page-specific routers
  if (document.getElementById("rian_movie_grid")) {
    rianInitHomePage();
  }
  if (document.getElementById("rian_schedule_list")) {
    rianInitSchedulePage();
  }
  if (document.getElementById("rian_seat_grid")) {
    rianInitSeatPage();
  }
  if (document.getElementById("rian_ticket_list")) {
    rianInitTicketPage();
  }
  if (document.getElementById("rian_promo_list")) {
    rianInitPromoPage();
  }
  if (document.getElementById("rian_contact_form")) {
    rianInitContactPage();
  }
});

/* ==================== 1. HOME PAGE LOGIC ==================== */
let rianCurrentTab = "now";

function rianInitHomePage() {
  const spotlightPoster = document.getElementById("rian_spotlight_poster");
  if (spotlightPoster) {
    spotlightPoster.innerHTML = rianCreatePosterSVG(RIAN_MOVIES[0]);
  }

  const tabButtons = document.querySelectorAll(".rian_tab_btn");
  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabButtons.forEach(function (b) { b.classList.remove("rian_active"); });
      btn.classList.add("rian_active");
      rianCurrentTab = btn.getAttribute("data-tab");
      rianRenderHomeMovies();
    });
  });

  const searchInput = document.getElementById("rian_search_movie");
  const ageSelect = document.getElementById("rian_filter_age");
  if (searchInput) searchInput.addEventListener("input", rianRenderHomeMovies);
  if (ageSelect) ageSelect.addEventListener("change", rianRenderHomeMovies);

  rianRenderHomeMovies();
}

function rianRenderHomeMovies() {
  const grid = document.getElementById("rian_movie_grid");
  if (!grid) return;

  const query = (document.getElementById("rian_search_movie")?.value || "").toLowerCase().trim();
  const ageFilter = document.getElementById("rian_filter_age")?.value || "all";
  const city = rianGetCity();
  const defaultCinema = (RIAN_CINEMAS[city] || RIAN_CINEMAS["Tasikmalaya"])[0];

  const filtered = RIAN_MOVIES.filter(function (m) {
    const matchTab = m.status === rianCurrentTab;
    const matchText = m.title.toLowerCase().includes(query) || m.genre.toLowerCase().includes(query);
    const matchAge = ageFilter === "all" || m.age === ageFilter;
    return matchTab && matchText && matchAge;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="rian_card_panel" style="grid-column: 1 / -1; text-align: center;">
      <p style="color: var(--rian-text-secondary);">Tidak ada film yang cocok dengan pencarian atau filter usia saat ini.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(function (movie) {
    let actionHtml = "";
    if (movie.status === "now") {
      const chips = movie.times.map(function (t) {
        return `<a href="kursi.html" class="rian_time_chip" onclick="event.preventDefault(); rianStartBooking('${movie.id}', '${defaultCinema.name}', '${defaultCinema.studio}', ${defaultCinema.price}, 'Kamis, 26 Nov 2026', '${t}')">${t}</a>`;
      }).join("");
      actionHtml = `
        <div style="font-size: 0.74rem; color: var(--rian-text-muted); margin-bottom: 0.35rem;">
          Jam Tayang (${defaultCinema.name}):
        </div>
        <div class="rian_showtime_chips">${chips}</div>
        <a href="jadwal.html?movie=${movie.id}" class="rian_btn rian_btn_primary rian_btn_full">Pilih Jadwal &amp; Bioskop</a>
      `;
    } else {
      actionHtml = `
        <div class="rian_release_note">${movie.releaseLabel}</div>
        <a href="jadwal.html?movie=${movie.id}" class="rian_btn rian_btn_secondary rian_btn_full" style="margin-top: 0.65rem;">Detail Film</a>
      `;
    }

    return `
      <article class="rian_movie_card">
        <div class="rian_poster_wrap">
          ${rianCreatePosterSVG(movie)}
          <div class="rian_poster_overlay_top">
            <span class="rian_age_badge ${movie.ageClass}">${movie.age}</span>
            <span class="rian_format_tag">${movie.format}</span>
          </div>
        </div>
        <div class="rian_movie_body">
          <h3 class="rian_movie_title">${movie.title}</h3>
          <div class="rian_movie_sub">${movie.genre} &bull; ${movie.duration}</div>
          ${actionHtml}
        </div>
      </article>
    `;
  }).join("");
}

/* ==================== 2. JADWAL PAGE LOGIC ==================== */
function rianInitSchedulePage() {
  const params = new URLSearchParams(window.location.search);
  const movieParam = params.get("movie");

  const movieSelect = document.getElementById("rian_sched_movie");
  const citySelect = document.getElementById("rian_sched_city");
  const dateSelect = document.getElementById("rian_sched_date");

  if (movieSelect) {
    const options = [`<option value="all">Semua Film Tayang</option>`].concat(
      RIAN_MOVIES.map(function (m) {
        return `<option value="${m.id}">${m.title} (${m.status === "now" ? "Now Playing" : "Upcoming"})</option>`;
      })
    );
    movieSelect.innerHTML = options.join("");
    if (movieParam) movieSelect.value = movieParam;
  }

  if (citySelect) {
    citySelect.value = rianGetCity();
    citySelect.addEventListener("change", function () {
      rianSetCity(citySelect.value);
      rianRenderSchedulePage();
    });
  }

  if (movieSelect) movieSelect.addEventListener("change", rianRenderSchedulePage);
  if (dateSelect) dateSelect.addEventListener("change", rianRenderSchedulePage);

  rianRenderSchedulePage();
}

function rianRenderSchedulePage() {
  const container = document.getElementById("rian_schedule_list");
  if (!container) return;

  const selectedMovie = document.getElementById("rian_sched_movie")?.value || "all";
  const selectedCity = document.getElementById("rian_sched_city")?.value || rianGetCity();
  const selectedDate = document.getElementById("rian_sched_date")?.value || "Kamis, 26 Nov 2026";
  const cinemas = RIAN_CINEMAS[selectedCity] || RIAN_CINEMAS["Tasikmalaya"];

  const moviesToShow = RIAN_MOVIES.filter(function (m) {
    return selectedMovie === "all" ? m.status === "now" : m.id === selectedMovie;
  });

  container.innerHTML = moviesToShow.map(function (movie) {
    let cinemaBlocks = "";
    if (movie.status === "upcoming") {
      cinemaBlocks = `
        <div class="rian_cinema_block">
          <div class="rian_release_note" style="display:inline-block;">
            Jadwal Pre-Sale Belum Dibuka &mdash; ${movie.releaseLabel}
          </div>
        </div>
      `;
    } else {
      cinemaBlocks = cinemas.map(function (cin) {
        const timeBtns = movie.times.map(function (t) {
          return `<button type="button" class="rian_time_chip" onclick="rianStartBooking('${movie.id}', '${cin.name}', '${cin.studio}', ${cin.price}, '${selectedDate}', '${t}')">${t}</button>`;
        }).join("");
        return `
          <div class="rian_cinema_block">
            <div class="rian_cinema_header">
              <div>
                <span class="rian_cinema_name">${cin.name}</span>
                <span style="font-size: 0.8rem; color: var(--rian-text-secondary); margin-left: 0.5rem;">${cin.studio}</span>
              </div>
              <span class="rian_price_tag">${rianFormatRupiah(cin.price)} / kursi</span>
            </div>
            <div class="rian_showtime_chips" style="margin-bottom: 0;">${timeBtns}</div>
          </div>
        `;
      }).join("");
    }

    return `
      <article class="rian_schedule_item">
        <div class="rian_schedule_poster">${rianCreatePosterSVG(movie)}</div>
        <div>
          <div class="rian_meta_row" style="margin-bottom: 0.35rem;">
            <span class="rian_age_badge ${movie.ageClass}">${movie.age}</span>
            <span>${movie.genre}</span>
            <span>&bull;</span>
            <span>${movie.duration}</span>
            <span>&bull;</span>
            <span style="color: var(--rian-gold); font-weight: 700;">${movie.format}</span>
          </div>
          <h2 style="font-size: 1.25rem; font-weight: 800;">${movie.title}</h2>
          <p style="font-size: 0.88rem; color: var(--rian-text-secondary); margin-top: 0.3rem;">${movie.synopsis}</p>
          ${cinemaBlocks}
        </div>
      </article>
    `;
  }).join("");
}

/* ==================== 3. KURSI / SEAT SELECTION LOGIC ==================== */
function rianInitSeatPage() {
  const draft = rianGetDraft();
  const movie = RIAN_MOVIES.find(function (m) { return m.id === draft.movieId; }) || RIAN_MOVIES[0];

  const titleEl = document.getElementById("rian_sum_movie");
  const cinemaEl = document.getElementById("rian_sum_cinema");
  const dateEl = document.getElementById("rian_sum_date");
  const priceEl = document.getElementById("rian_sum_unit_price");

  if (titleEl) titleEl.textContent = movie.title;
  if (cinemaEl) cinemaEl.textContent = `${draft.cinema} (${draft.studio})`;
  if (dateEl) dateEl.textContent = `${draft.date} • ${draft.time}`;
  if (priceEl) priceEl.textContent = rianFormatRupiah(draft.price);

  const seatGrid = document.getElementById("rian_seat_grid");
  const rows = ["A", "B", "C", "D", "E", "F", "G"];
  const occupiedPreset = new Set(["B4", "B5", "C6", "C7", "D3", "D4", "E5", "E6", "F2", "F8"]);
  let selectedSeats = [];

  if (seatGrid) {
    seatGrid.innerHTML = rows.map(function (row) {
      let seatsHtml = `<span class="rian_row_label">${row}</span>`;
      for (let num = 1; num <= 10; num++) {
        if (num === 6) {
          seatsHtml += `<span class="rian_aisle_gap"></span>`;
        }
        const seatId = `${row}${num}`;
        const isOcc = occupiedPreset.has(seatId);
        seatsHtml += `<button type="button" class="rian_seat_btn ${isOcc ? "rian_seat_occupied" : ""}" data-seat="${seatId}" ${isOcc ? "disabled" : ""}>${num}</button>`;
      }
      seatsHtml += `<span class="rian_row_label">${row}</span>`;
      return `<div class="rian_seat_row">${seatsHtml}</div>`;
    }).join("");

    seatGrid.addEventListener("click", function (e) {
      const btn = e.target.closest(".rian_seat_btn");
      if (!btn || btn.disabled) return;
      const seatId = btn.getAttribute("data-seat");
      const alertBox = document.getElementById("rian_seat_alert");

      if (selectedSeats.includes(seatId)) {
        selectedSeats = selectedSeats.filter(function (s) { return s !== seatId; });
        btn.classList.remove("rian_seat_selected");
        if (alertBox) alertBox.className = "rian_alert";
      } else {
        if (selectedSeats.length >= 6) {
          if (alertBox) {
            alertBox.className = "rian_alert rian_alert_error";
            alertBox.textContent = "Maksimal pembelian 6 kursi dalam satu transaksi m.tix / RianTix.";
          }
          return;
        }
        selectedSeats.push(seatId);
        selectedSeats.sort();
        btn.classList.add("rian_seat_selected");
        if (alertBox) alertBox.className = "rian_alert";
      }
      rianUpdateSeatSummary(selectedSeats, draft.price);
    });
  }

  // Apply saved promo code if available
  const promoInput = document.getElementById("rian_promo_input");
  const savedPromo = localStorage.getItem(STORAGE_KEYS.PROMO);
  if (promoInput && savedPromo) {
    promoInput.value = savedPromo;
  }

  const applyPromoBtn = document.getElementById("rian_apply_promo_btn");
  if (applyPromoBtn) {
    applyPromoBtn.addEventListener("click", function () {
      rianUpdateSeatSummary(selectedSeats, draft.price, true);
    });
  }

  const checkoutBtn = document.getElementById("rian_checkout_btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      const alertBox = document.getElementById("rian_seat_alert");
      if (selectedSeats.length === 0) {
        if (alertBox) {
          alertBox.className = "rian_alert rian_alert_error";
          alertBox.textContent = "Silakan pilih minimal 1 kursi pada denah studio terlebih dahulu.";
        }
        return;
      }

      const calc = rianCalculateTotal(selectedSeats, draft.price);
      const bookingCode = "RTX-" + Math.floor(100000 + Math.random() * 900000);
      const newTicket = {
        bookingCode: bookingCode,
        movieTitle: movie.title,
        cinema: draft.cinema,
        studio: draft.studio,
        date: draft.date,
        time: draft.time,
        seats: selectedSeats,
        totalPaid: calc.total,
        promoApplied: calc.promoCode || "-"
      };

      const existing = rianGetTickets();
      existing.unshift(newTicket);
      rianSaveTickets(existing);
      window.location.href = "tiket.html";
    });
  }

  rianUpdateSeatSummary(selectedSeats, draft.price);
}

function rianCalculateTotal(selectedSeats, unitPrice) {
  const count = selectedSeats.length;
  const subtotal = count * unitPrice;
  const serviceFee = count * 3000;
  const codeInput = (document.getElementById("rian_promo_input")?.value || "").trim().toUpperCase();
  let discount = 0;
  let validCode = "";

  const foundPromo = RIAN_PROMOS.find(function (p) { return p.code === codeInput; });
  if (foundPromo && count >= foundPromo.minTickets) {
    discount = foundPromo.discount;
    validCode = foundPromo.code;
  }

  const total = Math.max(0, subtotal + serviceFee - discount);
  return { count, subtotal, serviceFee, discount, total, promoCode: validCode, foundPromo };
}

function rianUpdateSeatSummary(selectedSeats, unitPrice, showPromoFeedback) {
  const calc = rianCalculateTotal(selectedSeats, unitPrice);
  const seatsText = document.getElementById("rian_sum_seats");
  const subText = document.getElementById("rian_sum_subtotal");
  const feeText = document.getElementById("rian_sum_fee");
  const discText = document.getElementById("rian_sum_discount");
  const totalText = document.getElementById("rian_sum_total");
  const alertBox = document.getElementById("rian_seat_alert");

  if (seatsText) seatsText.textContent = selectedSeats.length > 0 ? selectedSeats.join(", ") : "Belum dipilih";
  if (subText) subText.textContent = rianFormatRupiah(calc.subtotal);
  if (feeText) feeText.textContent = rianFormatRupiah(calc.serviceFee);
  if (discText) discText.textContent = "-" + rianFormatRupiah(calc.discount);
  if (totalText) totalText.textContent = rianFormatRupiah(calc.total);

  if (showPromoFeedback && alertBox) {
    const codeInput = (document.getElementById("rian_promo_input")?.value || "").trim().toUpperCase();
    if (!codeInput) {
      alertBox.className = "rian_alert rian_alert_error";
      alertBox.textContent = "Masukkan kode promo terlebih dahulu (contoh: RIANTIX20).";
    } else if (!calc.foundPromo) {
      alertBox.className = "rian_alert rian_alert_error";
      alertBox.textContent = "Kode promo tidak ditemukan. Cek daftar voucher di halaman Promo.";
    } else if (calc.count < calc.foundPromo.minTickets) {
      alertBox.className = "rian_alert rian_alert_error";
      alertBox.textContent = `Kode ${calc.foundPromo.code} membutuhkan minimal ${calc.foundPromo.minTickets} kursi.`;
    } else {
      alertBox.className = "rian_alert rian_alert_success";
      alertBox.textContent = `Voucher ${calc.foundPromo.code} berhasil diterapkan (-${rianFormatRupiah(calc.discount)}).`;
    }
  }
}

/* ==================== 4. TIKET SAYA PAGE LOGIC ==================== */
function rianInitTicketPage() {
  const container = document.getElementById("rian_ticket_list");
  if (!container) return;

  const tickets = rianGetTickets();
  if (tickets.length === 0) {
    container.innerHTML = `
      <div class="rian_card_panel" style="grid-column: 1 / -1; text-align: center; padding: 2.5rem 1.5rem;">
        <h3 style="font-size: 1.2rem; margin-bottom: 0.5rem;">Belum Ada E-Ticket Aktif</h3>
        <p style="color: var(--rian-text-secondary); margin-bottom: 1.25rem;">
          Pilih film dan kursi terlebih dahulu untuk menerbitkan kode booking RianTix kamu.
        </p>
        <a href="jadwal.html" class="rian_btn rian_btn_primary">Pesan Tiket Sekarang</a>
      </div>
    `;
    return;
  }

  container.innerHTML = tickets.map(function (t, idx) {
    return `
      <article class="rian_eticket">
        <div class="rian_eticket_head">
          <div>
            <div style="font-size: 0.72rem; color: var(--rian-text-secondary);">KODE BOOKING</div>
            <div class="rian_booking_code">${t.bookingCode}</div>
          </div>
          <span class="rian_pill_gold" style="margin:0;">LUNAS &bull; E-TICKET</span>
        </div>
        <div class="rian_eticket_body">
          <div>
            <h3 style="font-size: 1.15rem; font-weight: 800;">${t.movieTitle}</h3>
            <div style="font-size: 0.85rem; color: var(--rian-gold); font-weight: 600; margin-top: 0.2rem;">
              ${t.cinema} &mdash; ${t.studio}
            </div>
            <div class="rian_eticket_meta">
              <div><span>Jadwal Tayang</span><strong>${t.date} (${t.time})</strong></div>
              <div><span>Nomor Kursi</span><strong>${t.seats.join(", ")}</strong></div>
              <div><span>Voucher</span><strong>${t.promoApplied}</strong></div>
              <div><span>Total Bayar</span><strong>${rianFormatRupiah(t.totalPaid)}</strong></div>
            </div>
            <div style="margin-top: 1rem;">
              <button type="button" class="rian_btn rian_btn_danger" onclick="rianDeleteTicket(${idx})">Batalkan / Hapus Tiket</button>
            </div>
          </div>
          <div class="rian_qr_box">
            <svg width="86" height="86" viewBox="0 0 86 86" aria-label="QR Code Tiket">
              <rect width="86" height="86" fill="#ffffff" />
              <rect x="6" y="6" width="22" height="22" fill="#090c10" />
              <rect x="10" y="10" width="14" height="14" fill="#ffffff" />
              <rect x="13" y="13" width="8" height="8" fill="#090c10" />
              <rect x="58" y="6" width="22" height="22" fill="#090c10" />
              <rect x="62" y="10" width="14" height="14" fill="#ffffff" />
              <rect x="65" y="13" width="8" height="8" fill="#090c10" />
              <rect x="6" y="58" width="22" height="22" fill="#090c10" />
              <rect x="10" y="62" width="14" height="14" fill="#ffffff" />
              <rect x="13" y="65" width="8" height="8" fill="#090c10" />
              <rect x="36" y="12" width="6" height="6" fill="#090c10" />
              <rect x="44" y="20" width="6" height="14" fill="#090c10" />
              <rect x="34" y="36" width="18" height="6" fill="#090c10" />
              <rect x="12" y="38" width="14" height="6" fill="#090c10" />
              <rect x="58" y="38" width="20" height="6" fill="#090c10" />
              <rect x="36" y="52" width="8" height="12" fill="#090c10" />
              <rect x="50" y="58" width="12" height="8" fill="#090c10" />
              <rect x="66" y="66" width="14" height="14" fill="#090c10" />
            </svg>
            <div style="font-size: 0.65rem; color: #090c10; font-weight: 800; margin-top: 0.25rem;">SCAN DI STUDIO</div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function rianDeleteTicket(index) {
  const tickets = rianGetTickets();
  tickets.splice(index, 1);
  rianSaveTickets(tickets);
  rianInitTicketPage();
}

/* ==================== 5. PROMO PAGE LOGIC ==================== */
function rianInitPromoPage() {
  const container = document.getElementById("rian_promo_list");
  if (!container) return;

  container.innerHTML = RIAN_PROMOS.map(function (p) {
    return `
      <article class="rian_promo_card">
        <div>
          <img src="${p.image}" alt="${p.title}" class="rian_promo_banner_img" loading="lazy" />
          <span class="rian_pill_gold">VOUCHER RIANTIX</span>
          <h3 style="font-size: 1.15rem; font-weight: 800; margin-bottom: 0.45rem;">${p.title}</h3>
          <p style="font-size: 0.88rem; color: var(--rian-text-secondary);">${p.desc}</p>
        </div>
        <div class="rian_voucher_strip">
          <span class="rian_voucher_code">${p.code}</span>
          <button type="button" class="rian_btn rian_btn_primary" onclick="rianUsePromoCode('${p.code}')">Gunakan Kode</button>
        </div>
      </article>
    `;
  }).join("");
}

function rianUsePromoCode(code) {
  localStorage.setItem(STORAGE_KEYS.PROMO, code);
  const feedback = document.getElementById("rian_promo_feedback");
  if (feedback) {
    feedback.className = "rian_alert rian_alert_success";
    feedback.innerHTML = `Kode promo <strong>${code}</strong> disimpan! Mengarahkan ke halaman pilih kursi...`;
  }
  setTimeout(function () {
    window.location.href = "kursi.html";
  }, 750);
}

/* ==================== 6. KONTAK PAGE LOGIC ==================== */
function rianInitContactPage() {
  const form = document.getElementById("rian_contact_form");
  const alertBox = document.getElementById("rian_contact_alert");
  if (!form || !alertBox) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = document.getElementById("rian_contact_nama").value.trim();
    const email = document.getElementById("rian_contact_email").value.trim();
    const subjek = document.getElementById("rian_contact_subjek").value.trim();
    const pesan = document.getElementById("rian_contact_pesan").value.trim();

    if (!nama || !email || !subjek || !pesan) {
      alertBox.className = "rian_alert rian_alert_error";
      alertBox.textContent = "Semua kolom wajib diisi sebelum mengirim pesan.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alertBox.className = "rian_alert rian_alert_error";
      alertBox.textContent = "Format alamat email tidak valid.";
      return;
    }

    alertBox.className = "rian_alert rian_alert_success";
    alertBox.innerHTML = `Terima kasih, <strong>${nama}</strong>. Pesan Anda mengenai <em>"${subjek}"</em> telah terkirim ke pengelola RianTix (Rian Nugraha - NIM 2503010101).`;
    form.reset();
  });
}
