document.getElementById("supportForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let query = document.getElementById("query").value.toLowerCase();
    let category = "General Support";

    if (query.includes("fever") || query.includes("pain") || query.includes("sick") || query.includes("medicine")) {
        category = "Medical Support";
    } else if (query.includes("donate") || query.includes("money") || query.includes("fund")) {
        category = "Donation Related";
    } else if (query.includes("volunteer") || query.includes("help")) {
        category = "Volunteer Support";
    }

    document.getElementById("result").innerText = 
        "✅ Thank you! Your request has been successfully submitted under: " + category;
});
