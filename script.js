let total = 0;
let serialNumber = 1;
let cart = document.getElementById("cart");
let totalText = document.getElementById("total");
let emptyBox = document.getElementById("empty");
let addedItems = {};

function toggleItem(button,name,price){
    if(button.innerText.includes("Remove Item")){
        addedItems[name].remove();
        delete addedItems[name];
        updateSerialNumbers();
        total = total - price;
        totalText.innerText = total;
        button.innerHTML = 'Add Item <span class="circle-icon">+</span>';
        button.style.backgroundColor = "rgb(126, 248, 126)";
        button.style.color = "rgb(3, 107, 8)";
        if(Object.keys(addedItems).length === 0){
            emptyBox.style.display = "block";
        }
        return;
    }
    emptyBox.style.display = "none";
    let row = document.createElement("div");
    row.innerHTML =
    "<span>" + serialNumber + "</span>" +
    "<span>" + name + "</span>" +
    "<span>₹" + price + "</span>";
    cart.appendChild(row);
    addedItems[name] = row;
    total = total + price;
    totalText.innerText = total;
    serialNumber++;
    button.innerHTML = 'Remove Item <span class="circle-icon">−</span>';
    button.style.backgroundColor = "#ffe5e5";
    button.style.color = "red";
}

function scrollToBooking(){
    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });
}

(function(){
    emailjs.init("8h1kcs3akxIPr5t7H");
})();

function updateSerialNumbers(){
    let rows = document.querySelectorAll("#cart div");
    rows.forEach((row, index) => {
        row.children[0].innerText = index + 1;
    });
    serialNumber = rows.length + 1;
}

function bookNow(){
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let warning = document.getElementById("warning-msg");
    let message = document.getElementById("message");
    warning.style.display = "none";
    message.innerText = "";
    if(
        Object.keys(addedItems).length === 0 &&
        fullname === "" &&
        email === "" &&
        phone === ""
    ){
        warning.innerHTML =
        '<span class="warning-icon">i</span>' +
        '<span>Add items to the cart to book</span>';
        warning.style.display = "flex";
        return;
    }
    if(fullname === "" || email === "" || phone === ""){
        document.getElementById("fullname").reportValidity();
        document.getElementById("email").reportValidity();
        document.getElementById("phone").reportValidity();
        return;
    }
    if(Object.keys(addedItems).length === 0){
        warning.innerHTML =
        '<span class="warning-icon">i</span>' +
        '<span>Add items to the cart to book</span>';
        warning.style.display = "flex";
        return;
    }
    let params = {
    fullname: fullname,
    email: email,
    phone: phone,
    total: total
    };
    console.log(params);
    emailjs.send(
    "service_xw41hmi",
    "template_r0ibmzc",
    params
    )
    .then(function(){
    message.innerHTML =
    "Email has been sent successfully." +
    "<div style='height:5px'></div>" +
    "Thank you For Booking the Service. We will get back to you soon!";
    })
    .catch(function(error){
    message.style.color = "red";
    message.innerText =
    "Failed to send email. Please try again.";
    console.log(error);
    });
}