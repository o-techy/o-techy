document.getElementById('otechForm').addEventListener('submit', function(e) {
  const name = document.getElementById('name').value;
  const surname = document.getElementById('surname').value;
  const vowelRegex = /[aeiouAEIOU]/;

  if (!vowelRegex.test(name)) {
    alert("Name must include at least one vowel.");
    e.preventDefault();
  }
  if (!vowelRegex.test(surname)) {
    alert("Surname must include at least one vowel.");
    e.preventDefault();
  }
});

