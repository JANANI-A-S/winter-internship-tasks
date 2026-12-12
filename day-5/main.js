
let cartCount = 0;

// Add books to cart
function addToCart() {
    cartCount++;

    document.getElementById("cart-count").textContent = cartCount;

    alert("Book added to your cart successfully!");
}

// Search books
const searchInput = document.getElementById("search");

searchInput.addEventListener("input", function () {

    let searchValue = searchInput.value.toLowerCase();

    let books = document.querySelectorAll(".book-card");

    books.forEach(function (book) {

        let bookName = book.querySelector("h3")
                            .textContent.toLowerCase();

        if (bookName.includes(searchValue)) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }

    });

});
