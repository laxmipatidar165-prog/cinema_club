function filterMovies(genre) {
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    if (genre === "All" || card.dataset.genre === genre) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
function searchMovies(text) {
  let cards = document.querySelectorAll(".card");
  text = text.toLowerCase();

  cards.forEach(card => {
    let title = card.querySelector("h3").innerText.toLowerCase();
    card.style.display = title.includes(text) ? "block" : "none";
  });
}
