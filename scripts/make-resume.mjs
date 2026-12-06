// Builds public/resume.pdf from the same facts used on the site.
// Run with: node scripts/make-resume.mjs
import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const OUT = path.join(process.cwd(), "public", "resume.pdf");
fs.mkdirSync(path.dirname(OUT), { recursive: true });

const GOLD = "#A9812F";
const INK = "#111318";
const MUTED = "#4A4F58";
const RULE = "#D8D3C7";

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 38, bottom: 32, left: 48, right: 48 },
  info: {
    Title: "SHEIKH SALIQ RIZWAN — Resume",
    Author: "SHEIKH SALIQ RIZWAN",
    Subject: "Software Engineer | Data Analytics | AI",
  },
});
doc.pipe(fs.createWriteStream(OUT));

const W = doc.page.width - 96;

function heading(text) {
  doc.moveDown(0.62);
  doc.font("Helvetica-Bold").fontSize(8.4).fillColor(GOLD);
  doc.text(text.toUpperCase(), { characterSpacing: 1.4 });
  doc.moveDown(0.2);
  doc
    .moveTo(52, doc.y)
    .lineTo(52 + W, doc.y)
    .lineWidth(0.6)
    .strokeColor(RULE)
    .stroke();
  doc.moveDown(0.38);
}

function bullet(text) {
  doc.font("Helvetica").fontSize(8.2).fillColor(INK);
  doc.text("•  " + text, { indent: 2, lineGap: 0.8 });
  doc.moveDown(0.08);
}

// ---- Header -------------------------------------------------------------
doc.font("Helvetica-Bold").fontSize(21).fillColor(INK);
doc.text("SHEIKH SALIQ RIZWAN", { characterSpacing: 1.1 });
doc.moveDown(0.22);
doc.font("Helvetica").fontSize(9.2).fillColor(GOLD);
doc.text("Software Engineer  ·  Data Analytics  ·  AI", { characterSpacing: 0.9 });
doc.moveDown(0.5);
doc.fontSize(8.6).fillColor(MUTED);
doc.text(
  "saliqrizwan67@gmail.com   ·   +91 7006481769   ·   Bengaluru, Karnataka, India",
);
doc.moveDown(0.2);
doc.text("linkedin.com/in/saliq-rizwan-369ab3340   ·   github.com/saliq1nc23cs143");
doc.moveDown(0.3);
doc
  .moveTo(52, doc.y)
  .lineTo(52 + W, doc.y)
  .lineWidth(1)
  .strokeColor(GOLD)
  .stroke();

// ---- Profile ------------------------------------------------------------
heading("Profile");
doc.font("Helvetica").fontSize(8.8).fillColor(INK);
doc.text(
  "Computer Science and Engineering student passionate about software development, data analytics and artificial intelligence. Builds practical technology solutions, turns data into meaningful insights, and explores ideas that solve real-world problems.",
  { lineGap: 1.8, align: "left" },
);

// ---- Education ---------------------------------------------------------
heading("Education");
doc.font("Helvetica-Bold").fontSize(9.4).fillColor(INK);
doc.text("Nagarjuna College of Engineering and Technology", { continued: false });
doc.font("Helvetica").fontSize(8.8).fillColor(MUTED);
doc.text("B.Tech — Computer Science and Engineering   ·   Bengaluru, Karnataka   ·   2023 – 2027");
doc.text("Last semester SGPA: 8.2/10");

// ---- Experience --------------------------------------------------------
heading("Experience");
doc.font("Helvetica-Bold").fontSize(9.4).fillColor(INK);
doc.text("Data Analysis Intern — Cognifyz Technologies", { continued: true });
doc.font("Helvetica").fontSize(8.4).fillColor(MUTED).text("      October 2025 – January 2026", { align: "right" });
doc.moveDown(0.2);
bullet("Transformed raw datasets into actionable insights using Python and Excel.");
bullet("Supported data-driven decision-making through analysis.");
bullet("Presented analytical findings to stakeholders.");
bullet("Contributed to business reporting and planning.");

doc.moveDown(0.45);
doc.font("Helvetica-Bold").fontSize(9.4).fillColor(INK);
doc.text("Data Visualization Intern — CodeAlpha", { continued: true });
doc.font("Helvetica").fontSize(8.4).fillColor(MUTED).text("      May 2025 – November 2025", { align: "right" });
doc.moveDown(0.2);
bullet("Built interactive dashboards making complex datasets accessible to non-technical teams.");
bullet("Prepared data-driven reports and visual materials.");
bullet("Supported data literacy initiatives.");
bullet("Presented analytical information in a clear, understandable format.");

// ---- Projects ----------------------------------------------------------
heading("Selected Projects");
const projects = [
  [
    "Datasphere AI — AI-Assisted Data Analytics Platform (Building)",
    "Full-stack analytics app: authentication, role-based access control, admin dashboard, audit logging, Python REST API, Docker Compose, automated tests and linting.",
    "React.js, Python, REST APIs, Docker, pytest, Git",
  ],
  [
    "Brand Trend Intelligence — E-Commerce Data Pipeline & Dashboard (Ongoing)",
    "Ongoing platform for public data collection and shopping-trend tracking across e-commerce and social platforms, with forecasting and AI-powered analytics.",
    "Python, Power BI, Data Pipelines, Forecasting",
  ],
  [
    "Eco-Ledger — Sustainable Development Project",
    "Inclusive waste management letting communities report waste via IVR and USSD, without smartphones or internet access.",
    "IVR, USSD, Community Technology",
  ],
  [
    "Real-Time Multi-Channel Fraud Detection System",
    "Python fraud-risk detection combining UPI, phishing-email and scam-call signals into a unified risk score.",
    "Python, Risk Scoring, Data Processing",
  ],
  [
    "Course Demand Forecasting Dashboard",
    "Excel dashboard analysing historical enrolment data to identify trends and forecast demand.",
    "Excel, Pivot Tables, Power Query, Forecasting",
  ],
  [
    "Defense System Prototype",
    "Real-time object detection prototype using Python, OpenCV and IoT sensors.",
    "Python, OpenCV, IoT Sensors",
  ],
];

for (const [title, desc, tech] of projects) {
  doc.font("Helvetica-Bold").fontSize(8.7).fillColor(INK).text(title);
  doc.font("Helvetica").fontSize(8.1).fillColor(MUTED).text(desc, { lineGap: 0.8 });
  doc.font("Helvetica-Oblique").fontSize(7.5).fillColor(GOLD).text(tech);
  doc.moveDown(0.3);
}

// ---- Skills ------------------------------------------------------------
heading("Technical Skills");
const skills = [
  ["Languages", "Python, Java, C, SQL"],
  ["Web", "HTML5, CSS3, React.js, Node.js, REST APIs"],
  ["Data", "Microsoft Excel, Power BI, NumPy, Matplotlib, Power Query, Power Pivot"],
  ["AI / ML", "Generative AI, LLMs, Machine Learning, Scikit-learn, OpenCV"],
  ["Databases", "MySQL, MongoDB"],
  ["Tools", "Git, GitHub, Docker, Docker Compose, pytest, VS Code"],
  ["Concepts", "OOP, Data Structures, SDLC, Problem Solving"],
];
for (const [label, value] of skills) {
  doc.font("Helvetica-Bold").fontSize(8.4).fillColor(INK).text(label + ": ", { continued: true });
  doc.font("Helvetica").fontSize(8.4).fillColor(MUTED).text(value, { lineGap: 1.4 });
  doc.moveDown(0.1);
}

// ---- Achievements ------------------------------------------------------
heading("Achievements");
bullet("3rd Place — Srishti Hackathon, among 160 competing teams.");
bullet(
  "Captained the college cricket team to an inter-college tournament victory in Bengaluru; Leading Wicket-Taker, Man of the Match; tournament prize ₹50,000 and trophy.",
);
bullet("25+ technical certifications across Oracle, Microsoft, Cisco, Deloitte and GitHub.");
bullet("Languages: English, Urdu, Kashmiri.");

doc.end();
console.log("Wrote", OUT);
