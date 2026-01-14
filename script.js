document.getElementById("enrollmentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let gender = document.getElementById("gender").value;
    let dob = document.getElementById("dob").value;
    let course = document.getElementById("course").value;

    if (name === "" || email === "" || phone === "" || gender === "" || dob === "" || course === "") {
        document.getElementById("message").innerText = "❌ All fields are required!";
        document.getElementById("message").style.color = "red";
        return;
    }

    if (phone.length !== 10 || isNaN(phone)) {
        document.getElementById("message").innerText = "❌ Phone number must be 10 digits";
        document.getElementById("message").style.color = "red";
        return;
    }

    document.getElementById("message").innerText = "✅ Student enrollment data submitted successfully!";
    document.getElementById("message").style.color = "green";

    console.log({
        name, email, phone, gender, dob, course
    });
});
