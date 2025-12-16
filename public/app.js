

const images = ['1.jpg', '2.jpg', '3.jpg', '4.jpg'];
const cvPhoto = document.querySelector('.cv-photo');
let i = 1;

cvPhoto.addEventListener('click', () => {

    cvPhoto.style.opacity = '0';

    setTimeout(() => {

        if (i === images.length - 1) {
            i = 0;
        }

        cvPhoto.src = 'images/' + images[i];
        i++;

        cvPhoto.style.opacity = '1';

    }, 200);



});


