const express = require("express");
const cors = require("cors");
const PDFDocument = require("pdfkit");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/generate", (req, res) => {
    const { name, email, phone, summary, skills, experience, education } = req.body;

    const doc = new PDFDocument();
    let filename = "InstaResume.pdf";

    res.setHeader("Content-disposition", 'attachment; filename="' + filename + '"');
    res.setHeader("Content-type", "application/pdf");

    doc.pipe(res);

    doc.fontSize(26).text("Resume", { underline: true });
    doc.moveDown();

    doc.fontSize(14).text(`Name: ${name}`);
    doc.text(`Email: ${email}`);
    doc.text(`Phone: ${phone}`);
    doc.moveDown();

    doc.fontSize(16).text("Summary:", { underline: true });
    doc.fontSize(13).text(summary || "");
    doc.moveDown();

    doc.fontSize(16).text("Skills:", { underline: true });
    doc.fontSize(13).text(skills || "");
    doc.moveDown();

    doc.fontSize(16).text("Experience:", { underline: true });
    doc.fontSize(13).text(experience || "");
    doc.moveDown();

    doc.fontSize(16).text("Education:", { underline: true });
    doc.fontSize(13).text(education || "");

    doc.end();
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
