const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const hakusana = document.getElementById("query").value;

  fetch(`https://api.tvmaze.com/search/shows?q=${hakusana}`)
    .then(function (vastaus) {
      return vastaus.json();
    })
    .then(function (data) {
      console.log(data);
    });
});

con
