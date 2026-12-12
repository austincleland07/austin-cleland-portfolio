// Load a partial (header/footer) into a placeholder element
function loadPartial(id, file) {
  fetch(file)
    .then(res => res.text())
    .then(html => {
      document.getElementById(id).innerHTML = html;
    })
    .catch(err => console.error('Error loading ' + file, err));
}

loadPartial('header', 'includes/header.html');
loadPartial('footer', 'includes/footer.html');