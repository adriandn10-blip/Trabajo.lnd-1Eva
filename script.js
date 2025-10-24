
var menuToggle = document.getElementById('menu-toggle');
var nav = document.getElementById('nav');

menuToggle.addEventListener('click', function() {
  nav.classList.toggle('open');
});

var modal = document.getElementById('modal');
var modalImage = document.querySelector('.modal-image');
var modalClose = document.querySelector('.modal-close');
var gameImages = document.querySelectorAll('.game-img');

for (var i = 0; i < gameImages.length; i++) {
  gameImages[i].addEventListener('click', function() {
    modal.classList.add('open');
    modalImage.src = this.src;
  });
}

modalClose.addEventListener('click', function() {
  modal.classList.remove('open');
});

modal.addEventListener('click', function(event) {
  if (event.target === modal) {
    modal.classList.remove('open');
  }
});


var contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(event) {
  event.preventDefault();
  var name = document.getElementById('name-field').value;
  var email = document.getElementById('email-field').value;
  var message = document.getElementById('message-field').value;

  if (name && email && message) {
    alert('Gracias ' + name + '. Tu mensaje ha sido enviado.');
    contactForm.reset();
  }
});
