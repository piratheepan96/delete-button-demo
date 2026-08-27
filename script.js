// Step 1: Get all the elements we need from the HTML
var deleteBtn = document.getElementById("deleteBtn");
var overlay = document.getElementById("overlay");
var yesBtn = document.getElementById("yesBtn");
var noBtn = document.getElementById("noBtn");
var myItem = document.getElementById("myItem");


// Step 2: When "Delete" is clicked, SHOW the popup
deleteBtn.addEventListener("click", function () {
  overlay.classList.add("show");
});


// Step 3: When "Cancel" is clicked, HIDE the popup (do nothing else)
noBtn.addEventListener("click", function () {
  overlay.classList.remove("show");
});


// Step 4: When "Yes, Delete" is clicked, hide the popup AND delete the item
yesBtn.addEventListener("click", function () {
  // First hide the popup
  overlay.classList.remove("show");

  // Add the "hide" class to fade out the item (see style.css)
  myItem.classList.add("hide");

  // Wait 300ms (same as the CSS animation time) then remove it completely
  setTimeout(function () {
    myItem.remove();
  }, 300);
});
