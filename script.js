document.getElementById("resumeForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        name: name.value,
        email: email.value,
        phone: phone.value,
        summary: summary.value,
        skills: skills.value,
        experience: experience.value,
        education: education.value,
    };

    const response = await fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "InstaResume.pdf";
    link.click();
});
