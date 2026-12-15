// Load sample books dynamically
const sampleBooks = [
  { title: "1984", author: "George Orwell", seller: "Vintage", rating: "⭐⭐⭐⭐⭐", img: "assets/images/images_002.jpg" },
  { title: "To Kill a Mockingbird", author: "Harper Lee", seller: "HarperCollins", rating: "⭐⭐⭐⭐☆", img: "assets/images/images_003.jpg" },
  { title: "The Hobbit", author: "J.R.R. Tolkien", seller: "Allen & Unwin", rating: "⭐⭐⭐⭐⭐", img: "assets/images/images_004.jpg" }
];

function loadBooks() {
  const bookList = document.getElementById("bookList");
  sampleBooks.forEach(book => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";
    col.innerHTML = `
      <div class="card book-card shadow-sm">
        <img src="${book.img}" class="card-img-top" alt="Book Cover">
        <div class="card-body">
          <h5 class="card-title">${book.title}</h5>
          <p class="card-text">by ${book.author}</p>
          <p class="card-text"><small class="text-muted">Seller: ${book.seller}</small></p>
          <p class="rating">${book.rating}</p>
          <a href="#" class="btn btn-primary">Read Reviews</a>
        </div>
      </div>
    `;
    bookList.appendChild(col);
  });
}

//sample reviews
const sampleReviews = [
  { book: "The Hobbit", author: "J.R.R. Tolkien", rating: "⭐⭐⭐⭐⭐", comment: "Magical adventure, timeless classic!", reviewer: "John", date: "Jan 28, 2026" },
  { book: "To Kill a Mockingbird", author: "Harper Lee", rating: "⭐⭐⭐⭐☆", comment: "Powerful story about justice and humanity.", reviewer: "Sara", date: "Jan 30, 2026" }
];

function loadReviews() {
  const reviewList = document.getElementById("reviewList");
  sampleReviews.forEach(r => {
    const col = document.createElement("div");
    col.className = "col-md-6 mb-4";
    col.innerHTML = `
      <div class="card review-card shadow-sm">
        <div class="card-body">
          <h5 class="card-title">${r.book}</h5>
          <h6 class="card-subtitle mb-2 text-muted">by ${r.author}</h6>
          <p class="rating">${r.rating}</p>
          <p class="card-text">“${r.comment}”</p>
          <p class="text-muted"><small>Reviewed by ${r.reviewer} on ${r.date}</small></p>
        </div>
      </div>
    `;
    reviewList.appendChild(col);
  });
}


//sample sellers
const sampleSellers = [
  { name: "HarperCollins", desc: "Global publisher with award-winning titles.", contact: "contact@harpercollins.com", img: "assets/images/images_102.jpg" },
  { name: "Vintage Classics", desc: "Specializes in timeless literature editions.", contact: "support@vintage.com", img: "assets/images/images_103.jpg" }
];

function loadSellers() {
  const sellerList = document.getElementById("sellerList");
  sampleSellers.forEach(s => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";
    col.innerHTML = `
      <div class="card seller-card shadow-sm">
        <img src="${s.img}" class="card-img-top" alt="Seller Logo">
        <div class="card-body">
          <h5 class="card-title">${s.name}</h5>
          <p class="card-text">${s.desc}</p>
          <p class="text-muted"><small>Contact: ${s.contact}</small></p>
        </div>
      </div>
    `;
    sellerList.appendChild(col);
  });
}

// 1. Helper function to POST data
async function postData(url, data) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return response.json();
}

// 2. Load sellers into dropdown (for Add Book form)
async function loadSellersDropdown() {
  const response = await fetch("backend/api/sellers.php");
  const sellers = await response.json();
  const select = document.querySelector("#bookForm select[name='seller_id']");
  select.innerHTML = ""; // Clear existing options
  sellers.forEach(s => {
    const option = document.createElement("option");
    option.value = s.seller_id;
    option.textContent = s.name;
    select.appendChild(option);
  });
}

// Handle Book Form
document.getElementById("bookForm").addEventListener("submit", async e => {
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(e.target));
  const result = await postData("backend/api/books.php", formData);
  alert(result.message);
  e.target.reset();
});

// Handle Review Form
document.getElementById("reviewForm").addEventListener("submit", async e => {
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(e.target));
  const result = await postData("backend/api/reviews.php", formData);
  alert(result.message);
  e.target.reset();
});

// Handle Seller Form
document.getElementById("sellerForm").addEventListener("submit", async e => {
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(e.target));
  const result = await postData("backend/api/sellers.php", formData);
  alert(result.message);
  e.target.reset();
  loadSellersDropdown(); // Refresh sellers dropdown
});

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
  loadBooks();
  loadReviews();
  loadSellers();
  loadSellersDropdown();
});