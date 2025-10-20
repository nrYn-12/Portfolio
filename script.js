document.addEventListener("DOMContentLoaded", function () {
  const words = ["Python Developer", "Web Enthusiast"];
  let wordIndex = 0, charIndex = 0, currentWord = '';
  const typingSpeed = 100, erasingSpeed = 50, newWordDelay = 2000;
  const typingEl = document.querySelector('.typing-animation');

  function type() {
    if (charIndex < words[wordIndex].length) {
      currentWord += words[wordIndex].charAt(charIndex);
      typingEl.textContent = currentWord;
      charIndex++;
      setTimeout(type, typingSpeed);
    } else setTimeout(erase, newWordDelay);
  }

  function erase() {
    if (charIndex > 0) {
      currentWord = currentWord.slice(0, -1);
      typingEl.textContent = currentWord;
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(type, typingSpeed + 500);
    }
  }

  type();

  // Animate skill bars
  const bars = document.querySelectorAll('.progress-done');
  bars.forEach(bar => {
    setTimeout(() => {
      bar.style.width = bar.dataset.done + '%';
      bar.style.opacity = 1;
    }, 500);
  });
});
// EmailJS Integration
(function(){
  emailjs.init("RIrqroFDRqT97EDoy"); // Replace with your EmailJS public key
})();

document.getElementById("contact-form").addEventListener("submit", function(event){
  event.preventDefault();
  emailjs.sendForm("service_nryn12", "template_gn9yt6e", this)
    .then(() => {
        document.getElementById("success-msg").style.display = "block";
        this.reset();
    }, (error) => {
        alert("Error sending message: " + JSON.stringify(error));
    });
});
function toggleDescription(card){
  card.classList.toggle("active");
}



function toggleDescription(card) {
  card.classList.toggle("active");
}

 