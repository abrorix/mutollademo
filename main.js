
const token = '7698326758:AAGs-hnhfbqvVb8lHpUVQKYEj-lM3HyZcyc';
const chatId = '812080849';

const books = [
  {
    id: 1,
    title: "A’lochi xo‘rozcha",
    author: "Anvar Obidjon",
    img: "https://api.mutolaa.com/media/books/2024/03/Ertak._Alochi_xorozcha.jpg",
    price: 20000
  },
  {
    id: 2,
    title: "Dahshat",
    author: "Abdulla Qahhor",
    img: "https://api.mutolaa.com/media/books/2024/02/IMG_20240201_133837_967.png",
    price: 54000
  },
  {
    id: 3,
    title: "Jinlar bazmi",
    author: "Abdulla Qodiriy",
    img: "https://api.mutolaa.com/media/books/2024/03/Abdulla_Qodiriy._Jinlar_bazmi.jpg",
    price: 40000
  },
  {
    id: 4,
    title: "Bo‘g‘irsoq",
    author: "Ertak",
    img: "https://api.mutolaa.com/media/books/2024/02/Bo%CA%BBg%CA%BBirsoq_.jpg",
    price: 25000
  },
  {
    id: 5,
    title: "Garov",
    author: "Anton Chexov",
    img: "https://api.mutolaa.com/media/books/2024/05/Yor-yor_audiokino.jpg",
    price: 45000
  },
  {
    id: 6,
    title: "Asror bobo",
    author: "Abdulla Qahhor",
    img: "https://api.mutolaa.com/media/books/2024/08/Abdulla_Qahhor._Asror_bobo_hikoya.jpg",
    price: 35000
  },
  {
    id: 7,
    title: "Yaxshivoy bilan yomonvoy",
    author: "Xalq ogʻzaki ijodi",
    img: "https://api.mutolaa.com/media/books/2024/03/Ertak._Yaxshivoy_bilan_yomonvoy.jpg",
    price: 55000
  },
  {
    id: 8,
    title: "Ot egasi",
    author: "Shukur Xolmirzayev",
    img: "https://api.mutolaa.com/media/books/2024/05/Shukur_Xolmirzayev._Ot_egasi_hikoya.jpg",
    price: 47000
  },
  {
    id: 9,
    title: "Ming bir jon",
    author: "Abdulla Qahhor",
    img: "https://api.mutolaa.com/media/books/2024/05/Abdulla_Qahhor._Ming_bir_jon_hikoya.jpg",
    price: 39000
  },
  {
    id: 10,
    title: "Qizgʻanchiq it",
    author: "Xalq ogʻzaki ijodi",
    img: "https://api.mutolaa.com/media/books/2024/08/O%CA%BBzbek_xalq_ertagi._Qizg%CA%BBanchiq_it_ertak.jpg",
    price: 67000
  },
  {
    id: 11,
    title: "Adabiyot muallimi",
    author: "Abdulla Qahhor",
    img: "https://api.mutolaa.com/media/books/2024/05/Abdulla_Qahhor._Adabiyot_muallimi_hikoya.jpg",
    price: 53000
  },
  {
    id: 12,
    title: "Qargʻa bilan qoʻzi",
    author: "Xalq ogʻzaki ijodi",
    img: "https://api.mutolaa.com/media/books/2024/03/Ertak._Qarg%CA%BBa_bilan_qo%CA%BBzi.jpg",
    price: 34000
  }
];


var  book = []

var item = []

  const bookList = document.getElementById("bookList");
  const searchInput = document.querySelector(".lang-search input");
  

  function displayBooks(filteredBooks) {
    bookList.innerHTML = "";
    filteredBooks.forEach(book => {
      const card = document.createElement("div");
      card.className = "book-card";
      card.innerHTML =
      `
        <img src="${book.img}" alt="${book.title}" />
        <h3> ${book.title}</h3>
        <p> ${book.author}</p>
        <div class="rating"> 💵 ${book.price} so'm</div>
        <button onclick='addBook(${book.id})' >+</button>
        
      `;
      bookList.appendChild(card);
    });
  }
  displayBooks(books);
  
  
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const filtered = books.filter(book =>
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query)
    );
    displayBooks(filtered);
  });
  


function displayBooks(filteredBooks) {
  bookList.innerHTML = "";
  filteredBooks.forEach(book => {
    const card = document.createElement("div");
    card.className = "book-card";
    card.innerHTML = `
      <img src="${book.img}" alt="${book.title}" />
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <div class="rating">💵 ${book.price.toLocaleString()} so'm</div>
      <button onclick="addBook(${book.id})">+</button>
    `;
    bookList.appendChild(card);
  });
}

displayBooks(books);


searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query)
  );
  displayBooks(filtered);
});


function updateCart() {
  itemBox.innerHTML = "";
  let total = 0;

  cart.forEach((book, index) => {
    const item = document.createElement("div");
    item.className = "cart-item";
    total += book.price;

    item.innerHTML = `
      <img src="${book.img}" />
      <div>
        <strong>${book.title}</strong><br/>
        ${book.author}
      </div>
      <div>${book.price.toLocaleString()}</div>
      <button onclick="deleteBook(${index})">delete</button>
    `;
    itemBox.appendChild(item);
  });

  totalDiv.innerHTML = `<strong>Jami:</strong> ${total.toLocaleString()} so'm`;
}


function deleteBook(index) {
  cart.splice(index, 1);
  document.querySelector('.savat').innerText = cart.length;
  updateCart();
}

function openModal() {
  modal.style.display = 'flex';
}
function closeModal() {
  modal.style.display = 'none';
}

document.querySelector('.savat').addEventListener('click', openModal);
window.addEventListener('click', function(event) {
  if (event.target === modal) closeModal();
});


  function addBook(id) {
    const selectedBook = books.find(b => b.id === id);
    item.push(selectedBook);
  
    // savat sonini yangilash
    document.querySelector('.savat').innerHTML = item.length;
  
    // modalni yangilash
    modalMap();
  }
  
  function modalMap() {
    const itemDiv = document.querySelector('.modal .item');
    const totalDiv = document.querySelector('.modal .total');
    itemDiv.innerHTML = "";
    let total = 0;
  
    item.forEach((book, index) => {
      const el = document.createElement('div');
      el.classList.add('cart-item');
      el.innerHTML = `
        <img src="${book.img}" alt="${book.title}" style="width:50px; height: 70px; object-fit: cover;" />
        <div>
          <h4>${book.title}</h4>
          <p>${book.price} so'm</p>
        </div>
        <button onclick="deleteItem(${index})">🗑️</button>
      `;
      itemDiv.appendChild(el);
  
      total += Number(book.price);
    });
  
    totalDiv.innerHTML = `<strong>Jami:</strong> ${total.toLocaleString()} so'm`;
  }
  
  function deleteItem(index) {
    item.splice(index, 1);
    document.querySelector('.savat').innerHTML = item.length;
    modalMap();
  }
  

const modal = document.querySelector('.modal');


function openModal() {
  modal.style.display = 'block';
}

function closeModal() {
  modal.style.display = 'none';
}

document.querySelector('.savat').addEventListener('click', openModal);

 
function sendTelegram() {
  if (item.length === 0) {
    alert("Savat bo'sh!");
    return;
  }

  let message = "📚 *Buyurtma tafsilotlari:*\n\n";
  let total = 0;

  item.forEach((book, index) => {
    message += `📖 *${index + 1}.* ${book.title} -  💵${book.price.toLocaleString()} so'm\n`;
    total += book.price;
  });

  message += `\n💰 *Jami:* ${total.toLocaleString()} so'm`;


  fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: "Markdown"
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.ok) {
        alert("✅ Buyurtma Telegramga yuborildi!");
        item = [];
        document.querySelector('.savat').innerText = "0";
        modalMap(); 
        closeModal();
      } else {
        alert("❌ Xatolik yuz berdi.");
        console.error(data);
      }
    })
    .catch(err => {
      alert("❌ Tarmoq xatoligi.");
      console.error(err);
    });
}
