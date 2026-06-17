document.getElementById("volunteerForm")
.addEventListener("submit", async function(event){

    event.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        college: document.getElementById("college").value,
        skills: document.getElementById("skills").value
    };

    const response = await fetch(
        "http://localhost:3000/register",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );

    const result = await response.json();

    document.getElementById("message").innerHTML =
    result.message;

});