document.getElementById("backgroundImage")
.addEventListener("change", function(event) {
const file = event.target.files[0];

if (file) {
const reader = new FileReader();

reader.onload = function(e) {
document.querySelector(".demo-card").style.backgroundImage =
`url(${e.target.result})`;

document.querySelector(".demo-card").style.backgroundSize = "cover";
document.querySelector(".demo-card").style.backgroundPosition = "center";
};

reader.readAsDataURL(file);
}
});


