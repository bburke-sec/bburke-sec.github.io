/* ---- Typing animation on hero name ---- */
const heroName = document.querySelector('.hero-name');
heroName.classList.remove('cursor'); // remove static cursor
const fullText = heroName.textContent.trim(); // edit the name in index.html
heroName.textContent = '';
let i = 0;
function typeWriter() {
    if (i <= fullText.length) {
        heroName.textContent = fullText.slice(0, i);
        i++;
        setTimeout(typeWriter, 80);
    } else {
        heroName.classList.add('cursor'); // add blinking cursor after done
    }
}
setTimeout(typeWriter, 600);
