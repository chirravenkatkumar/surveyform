document.getElementById("surveyForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // Collect all form data
    let formData = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        country: document.getElementById("country").value,
        religion: document.getElementById("religion").value,
        maritalStatus: document.getElementById("marital").value,
        rating: document.getElementById("rate").value,
        comments: document.getElementById("comments").value
    };

    // Store as JSON in localStorage
    localStorage.setItem("surveyData", JSON.stringify(formData));

    // Show success message
    document.getElementById("saved").textContent = "Survey Data Saved Successfully!";
});
