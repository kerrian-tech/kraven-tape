async function loadHTML(id, file) {
  const response = await fetch(file);
  const text = await response.text();
  document.getElementById(id).innerHTML = text;
}

loadHTML("header", "/includes/header.html");
loadHTML("footer", "/includes/footer.html");

