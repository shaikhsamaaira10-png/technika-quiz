const quizData = [
  { q: "Which tag is used to display a picture in HTML?", options: ["<image>", "<img>", "<src>", "<pic>"], answer: 1 },
  { q: "Which tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<hlink>"], answer: 1 },
  { q: "The <br> tag is used for:", options: ["bold text", "Line break", "Paragraph", "Break Page"], answer: 1 },
  { q: "Which element embeds a small app like a video or map?", options: ["<embed>", "<object>", "<iframe>", "<app>"], answer: 2 },
  { q: "Which element provides a short summary or caption?", options: ["<caption>", "<summary>", "<figcaption>", "<label>"], answer: 2 },
  { q: "The correct DOCTYPE for HTML5 is:", options: ["<!DOCTYPE HTML PUBLIC...>", "<!DOCTYPE html>", "<!DOCTYPE html5>", "<html doctype='html5'>"], answer: 1 },
  { q: "Which element is NOT semantic?", options: ["<article>", "<section>", "<div>", "<nav>"], answer: 2 },
  { q: "How to add a comment in HTML?", options: ["//comment//", "/*comment*/", "<!--comment-->", "**comment**"], answer: 2 },
  { q: "Which tag creates a dropdown list?", options: ["<list>", "<select>", "<dropdown>", "<option>"], answer: 1 },
  { q: "Which tag inserts a horizontal line?", options: ["<line>", "<hr>", "<border>", "<break>"], answer: 1 },
  { q: "Which HTML element displays scalar measurements within a known range?", options: ["<progress>", "<meter>", "<range>", "<scale>"], answer: 1 },
  { q: "Which is NOT a valid form method value?", options: ["get", "post", "put", "dialog"], answer: 2 },
  { q: "Which attribute works on both <form> and <input>?", options: ["autocomplete", "action", "enctype", "placeholder"], answer: 0 },
  { q: "Which attribute allows secure embedding of videos in <iframe>?", options: ["referrerpolicy", "sandbox", "crossorigin", "allowfullscreen"], answer: 1 },
  { q: "The <time> element is used to:", options: ["Define current system time", "Define date/time in machine-readable format", "Display local timezone", "Insert countdown"], answer: 1 },
  { q: "Which tag scrolls text (deprecated)?", options: ["<scroll>", "<move>", "<marquee>", "<animate>"], answer: 2 },
  { q: "Which tag defines a container for non-interactive content?", options: ["<section>", "<article>", "<figure>", "<aside>"], answer: 2 },
  { q: "What can be placed inside a <label>?", options: ["Only text", "Text or input element", "Only input elements", "Nothing"], answer: 1 }
];

// Generate questions
const quizList = document.getElementById("quizList");
quizData.forEach((item, index) => {
  const li = document.createElement("li");
  li.innerHTML = `
    <p>${item.q}</p>
    ${item.options
      .map(
        (opt, i) =>
          `<label><input type="radio" name="q${index}" value="${i}"> ${opt}</label><br>`
      )
      .join("")}
    <br>
  `;
  quizList.appendChild(li);
});

// Handle submit
document.getElementById("quizForm").addEventListener("submit", (e) => {
  e.preventDefault();
  let score = 0;
  quizData.forEach((item, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && parseInt(selected.value) === item.answer) score++;
  });
  document.getElementById("result").innerHTML = `
    🎯 You scored <span style="color:#00bcd4;">${score}</span> / ${quizData.length}<br>
    ${score >= 14 ? "Excellent work! 🏆" : score >= 8 ? "Good job 👍" : "Keep practicing 💪"}
  `;
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
});
