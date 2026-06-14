const images = [
    "https://picsum.photos/id/1015/600/400",
    "https://picsum.photos/id/1025/600/400",
    "https://picsum.photos/id/1035/600/400",
    "https://picsum.photos/id/1045/600/400"
];

let index = 0;

function showImage() {
    document.getElementById("galleryImage").src = images[index];
}

function nextImage() {
    index++;
    if (index >= images.length) {
        index = 0;
    }
    showImage();
}

function prevImage() {
    index--;
    if (index < 0) {
        index = images.length - 1;
    }
    showImage();
}
