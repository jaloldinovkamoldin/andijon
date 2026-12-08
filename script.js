
// ANDIJON VOKZALI - JAVASCRIPT

const $ = (id) => document.getElementById(id);

// Namunaviy reyslar.
// Haqiqiy jadval va narxlar emas.
const trains = [
  {
    id: 1,
    from: "Andijon",
    to: "Toshkent",
    type: "Oddiy",
    name: "Andijon ekspress",
    departure: "07:30",
    arrival: "14:20",
    price: 95000,
    duration: "6 soat 50 daqiqa"
  },
  {
    id: 2,
    from: "Toshkent",
    to: "Samarqand",
    type: "Afrosiyob",
    name: "Afrosiyob",
    departure: "07:00",
    arrival: "09:20",
    price: 280000,
    duration: "2 soat 20 daqiqa"
  },
  {
    id: 3,
    from: "Toshkent",
    to: "Samarqand",
    type: "Tezyurar",
    name: "Tezyurar ekspress",
    departure: "08:30",
    arrival: "11:00",
    price: 190000,
    duration: "2 soat 30 daqiqa"
  },
  {
    id: 4,
    from: "Andijon",
    to: "Toshkent",
    type: "Oddiy",
    name: "Vodiy yo‘lovchi poyezdi",
    departure: "19:00",
    arrival: "02:00",
    price: 85000,
    duration: "7 soat"
  },
  {
    id: 5,
    from: "Toshkent",
    to: "Buxoro",
    type: "Afrosiyob",
    name: "Afrosiyob",
    departure: "06:30",
    arrival: "10:35",
    price: 420000,
    duration: "4 soat 5 daqiqa"
  },
  {
    id: 6,
    from: "Samarqand",
    to: "Buxoro",
    type: "Afrosiyob",
    name: "Afrosiyob",
    departure: "10:00",
    arrival: "11:40",
    price: 180000,
    duration: "1 soat 40 daqiqa"
  },
  {
    id: 7,
    from: "Toshkent",
    to: "Namangan",
    type: "Oddiy",
    name: "Vodiy ekspress",
    departure: "20:15",
    arrival: "04:30",
    price: 110000,
    duration: "8 soat 15 daqiqa"
  },
  {
    id: 8,
    from: "Toshkent",
    to: "Qarshi",
    type: "Tezyurar",
    name: "Tezyurar poyezd",
    departure: "09:00",
    arrival: "12:50",
    price: 230000,
    duration: "3 soat 50 daqiqa"
  }
];

let selectedTrain = null;
let currentSlide = 0;
let carouselTimer;

// Narx formatlash
function formatPrice(price) {
  return price.toLocaleString("uz-UZ") + " so‘m";
}

// Bugungi sanani belgilash
const today = new Date();
const dateString =
  today.getFullYear() + "-" +
  String(today.getMonth() + 1).padStart(2, "0") + "-" +
  String(today.getDate()).padStart(2, "0");

$("travelDate").min = dateString;
$("travelDate").value = dateString;

// Reyslarni chiqarish
function renderTrains(list) {
  const container = $("ticketList");

  $("resultCount").textContent = list.length + " ta namunaviy reys";

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-result">
        <h3>😔 Reys topilmadi</h3>
        <p>Boshqa yo‘nalish yoki poyezd turini tanlab ko‘ring.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(train => `
    <article class="ticket-card">
      <div>
        <span class="ticket-type">${train.type.toUpperCase()}</span>
        <h3>${train.name}</h3>
        <p>🚆 ${train.from} → ${train.to}</p>
        <p>⏱ ${train.duration}</p>
      </div>

      <div>
        <div class="time-route">
          <div>
            <strong>${train.departure}</strong>
            <p>${train.from}</p>
          </div>
          <div class="route-line"></div>
          <div>
            <strong>${train.arrival}</strong>
            <p>${train.to}</p>
          </div>
        </div>
      </div>

      <div class="ticket-price">
        <strong>${formatPrice(train.price)}</strong>
        <small>1 kishi uchun, namunaviy narx</small>
      </div>

      <div>
        <button class="book-btn" data-id="${train.id}">
          Vagon tanlash →
        </button>
      </div>
    </article>
  `).join("");
}

// Qidiruv
function searchTrains() {
  const from = $("from").value;
  const to = $("to").value;
  const type = $("trainType").value;
  const date = $("travelDate").value;

  if (!date) {
    alert("Iltimos, jo‘nash sanasini tanlang!");
    return;
  }

  if (new Date(date + "T00:00:00") < new Date(dateString + "T00:00:00")) {
    alert("O‘tgan sanani tanlab bo‘lmaydi!");
    return;
  }

  if (from === to) {
    alert("Qayerdan va qayerga manzillari bir xil bo‘lmasligi kerak!");
    return;
  }

  const results = trains.filter(train => {
    const correctRoute = train.from === from && train.to === to;
    const correctType = type === "all" || train.type === type;

    return correctRoute && correctType;
  });

  renderTrains(results);
}

$("searchBtn").addEventListener("click", searchTrains);

// Yo‘nalishni almashtirish
$("swapBtn").addEventListener("click", () => {
  const from = $("from").value;
  const to = $("to").value;

  $("from").value = to;
  $("to").value = from;

  searchTrains();
});

// Buyurtma modal oynasi
const modal = $("bookingModal");

$("ticketList").addEventListener("click", (event) => {
  const button = event.target.closest(".book-btn");

  if (!button) return;

  const trainId = Number(button.dataset.id);
  selectedTrain = trains.find(train => train.id === trainId);

  if (!selectedTrain) return;

  $("selectedTrain").innerHTML = `
    <strong>${selectedTrain.name}</strong><br>
    Yo‘nalish: ${selectedTrain.from} → ${selectedTrain.to}<br>
    Jo‘nash: ${selectedTrain.departure}<br>
    Yetib borish: ${selectedTrain.arrival}<br>
    Narx: ${formatPrice(selectedTrain.price)}<br>
    Sana: ${$("travelDate").value}
  `;

  $("bookingMessage").textContent = "";
  $("bookingForm").reset();

  modal.classList.add("show");
  document.body.style.overflow = "hidden";
});

// Modalni yopish
function closeModal() {
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

$("closeModal").addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

// Buyurtmani tasdiqlash
$("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();

  if (!selectedTrain) return;

  const passenger = $("passenger").value.trim();
  const phone = $("phone").value.trim();
  const wagon = $("wagon").value;
  const seat = $("seat").value;

  if (passenger.length < 3) {
    alert("Ism familiyangizni to‘liq kiriting!");
    return;
  }

  if (!phone) {
    alert("Telefon raqamingizni kiriting!");
    return;
  }

  const booking = {
    passenger,
    phone,
    train: selectedTrain.name,
    from: selectedTrain.from,
    to: selectedTrain.to,
    date: $("travelDate").value,
    wagon,
    seat,
    price: selectedTrain.price
  };

  $("bookingMessage").innerHTML = `
    <div style="background:#e4f8e9;color:#176b35;padding:15px;border-radius:10px">
      <h3>✅ Buyurtma namunasi tayyor!</h3>
      <p>Yo‘lovchi: ${booking.passenger}</p>
      <p>Reys: ${booking.from} → ${booking.to}</p>
      <p>Vagon: ${booking.wagon}</p>
      <p>O‘rindiq: ${booking.seat}</p>
      <p>Narx: ${formatPrice(booking.price)}</p>
      <p><b>Bu haqiqiy chipta yoki bron emas.</b> Rasmiy bron qilish uchun temir yo‘l saytiga murojaat qiling.</p>
    </div>
  `;

  console.log("Namunaviy buyurtma:", booking);
});

// TUN / KUN REJIMI
$("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  $("themeBtn").textContent = isDark ? "☀️" : "🌙";

  localStorage.setItem("andijonTheme", isDark ? "dark" : "light");
});

// Saqlangan rejim
if (localStorage.getItem("andijonTheme") === "dark") {
  document.body.classList.add("dark");
  $("themeBtn").textContent = "☀️";
}

// MOBIL NAVBAR
$("menuBtn").addEventListener("click", () => {
  $("navLinks").classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    $("navLinks").classList.remove("open");
  });
});

// CAROUSEL
const slides = document.querySelectorAll(".slide");
const dotsContainer = $("dots");

slides.forEach((slide, index) => {
  const dot = document.createElement("button");

  dot.className = index === 0 ? "dot active" : "dot";
  dot.setAttribute("aria-label", `${index + 1}-slayd`);

  dot.addEventListener("click", () => {
    showSlide(index);
    restartCarousel();
  });

  dotsContainer.appendChild(dot);
});

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
  });

  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

$("nextSlide").addEventListener("click", () => {
  showSlide(currentSlide + 1);
  restartCarousel();
});

$("prevSlide").addEventListener("click", () => {
  showSlide(currentSlide - 1);
  restartCarousel();
});

function restartCarousel() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);
}

// Dastlabki slayd va reyslar
showSlide(0);
restartCarousel();
renderTrains(trains);
