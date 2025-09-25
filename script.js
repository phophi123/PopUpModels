'use strict';

//Selecting the classes of the different HTML elements
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const closeButton = document.querySelector('.close-modal');

//selects all the multiple elements that have the same class name and places them in a array
const showButton = document.querySelectorAll('.show-modal');

function showModal() {
    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');
}

function closeModal() {
    modal.classList.add('hidden');
    overlay.classList.add('hidden');
}

for (let i = 0; i < showButton.length; i++) {
    showButton[i].addEventListener('click', showModal);
}

closeButton.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

//Responding to keyboard events
document.addEventListener('keydown', function (e) {

    if (e.key === 'Escape') {
        closeModal()
    }
});