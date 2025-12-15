function inquire() {
    var email = prompt("Enter your email to inquire about this car:");
    if (email && email.indexOf("@") !== -1) {
        alert("Thank you! We will contact you at " + email + " regarding your inquiry.");
    } else if (email === null) {
        alert("Inquiry canceled.");
    } else {
        alert("Please enter a valid email.");
    }
}


window.addEventListener('DOMContentLoaded', function() {

    
    var detailsButtons = document.getElementsByClassName('details-btn');
    for (var i = 0; i < detailsButtons.length; i++) {
        (function(i) {
            var button = detailsButtons[i];
            var carName = button.parentNode.getElementsByTagName('h3')[0].innerText;
            button.addEventListener('click', function() {
                showDetails(carName);
            });
        })(i);
    }

    
    var buyButtons = document.getElementsByClassName('buy-btn');
    for (var i = 0; i < buyButtons.length; i++) {
        buyButtons[i].addEventListener('click', inquire);
    }

    var header = document.getElementsByTagName('h1')[0];
    var visible = true;
    setInterval(function() {
        if (visible) {
            header.style.color = "red";
        } else {
            header.style.color = "black";
        }
        visible = !visible;
    }, 2000);
});

