// Get form values
function validateForm() {
var FirstName = document.getElementById("FirstName").value;
var LastName = document.getElementById("LastName").value;
var ZipCode = document.getElementById("ZipCode").value;
var UserName = document.getElementById("UserName").value;
var Password = document.getElementById("Password").value;
var ConfirmPassword = document.getElementById("ConfirmPassword").value;
if (FirstName.length < 3 || LastName.length < 2 || ZipCode.length < 5 || UserName.length < 3 || Password.length < 8 || ConfirmPassword.length < 8) {
    alert("All fields are required and must meet the length requirements.");
    return false;
} else if (!/^[a-zA-Z]+$/.test(FirstName)) {
    alert("First Name must contain only letters.");
    return false;
}
else if (!/^[a-zA-Z]+$/.test(LastName)) {
    alert("Last Name must contain only letters.");
    return false;
}
else if (!/^\d{5}$/.test(ZipCode)) {
    alert("Zip Code must be exactly 5 numbers.");
    return false;
}
else if (!/^[a-zA-Z0-9]+$/.test(UserName)) {
    alert("User Name must be alphanumeric.");
    return false;
}

else if (/\s/.test(UserName)) {
    alert("User Name must not contain spaces.");
    return false;
}
else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}/.test(Password)) {
    alert("Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.");
    return false;
}
else if (Password !== ConfirmPassword) {
    alert("Passwords do not match.");
    return false;
}
else {
    // Store values in localStorage
    localStorage.setItem("FirstName", FirstName);
    localStorage.setItem("LastName", LastName);
    localStorage.setItem("ZipCode", ZipCode);
    localStorage.setItem("UserName", UserName);
    localStorage.setItem("Password", Password);
    localStorage.setItem("ConfirmPassword", ConfirmPassword);
    // Redirect to results page
    window.location.href = "results.html";
    return true;
}
}

