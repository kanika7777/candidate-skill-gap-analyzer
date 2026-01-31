document.addEventListener("DOMContentLoaded", function() {

  const resumeInput = document.getElementById("resumeInput");
  const jobInput = document.getElementById("jobInput");
  const analyzeBtn = document.getElementById("analyzeBtn");
  const resultDiv = document.getElementById("result");

  // Predefined skill list with variations
  const skillList = [
    "html", "css", "javascript", "js", "react", "node.js", "node js", "express",
    "python", "java", "c++", "sql", "mongodb", "git", "github", "docker", "aws",
    "amazon web services", "machine learning", "deep learning", "data analysis",
    "typescript", "ts"
  ];

  // Optional links to learn missing skills
 const suggestionLinks = {
  "mongodb": "https://www.mongodb.com/docs/manual/tutorial/getting-started/",
  "docker": "https://www.docker.com/get-started/",
  "react": "https://react.dev/",
  "node.js": "https://nodejs.org/en/docs/",
  "aws": "https://aws.amazon.com/training/",
  "python": "https://www.python.org/about/getting-started/",
  "machine learning": "https://www.coursera.org/learn/machine-learning",
  "deep learning": "https://www.coursera.org/learn/deep-learning",
  "data analysis": "https://www.coursera.org/specializations/data-analysis",
  "css": "https://developer.mozilla.org/en-US/docs/Web/CSS",
  "html": "https://developer.mozilla.org/en-US/docs/Web/HTML",
  "javascript": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  "git": "https://www.atlassian.com/git/tutorials",
  "typescript": "https://www.typescriptlang.org/docs/",
  "java": "https://www.oracle.com/java/technologies/javase-jdk11-doc-downloads.html",
  "sql": "https://www.w3schools.com/sql/",
  "c++": "https://www.learncpp.com/"
};


  // Function to clean text
  function cleanText(text) {
    return text
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"")
      .replace(/\s+/g, " ");
  }

  analyzeBtn.addEventListener("click", function() {

    let resumeText = cleanText(resumeInput.value);
    let jobText = cleanText(jobInput.value);

    // Extract skills by checking if they appear in text
    let resumeSkills = skillList.filter(skill => resumeText.includes(skill));
    let jobSkills = skillList.filter(skill => jobText.includes(skill));

    // Find matching and missing skills
    let matchingSkills = resumeSkills.filter(skill => jobSkills.includes(skill));
    let missingSkills = jobSkills.filter(skill => !resumeSkills.includes(skill));

    // Calculate match percentage
    let matchPercentage = jobSkills.length > 0 ? Math.round((matchingSkills.length / jobSkills.length) * 100) : 0;

    // Make missing skills clickable with "Learn" links
    let missingSkillsHTML = missingSkills.map(skill => {
      if (suggestionLinks[skill]) {
        return `<span style="color:red">${skill} (<a href="${suggestionLinks[skill]}" target="_blank">Learn</a>)</span>`;
      } else {
        return `<span style="color:red">${skill}</span>`;
      }
    }).join(", ");

    // Display results with color coding and skill match bar
    resultDiv.innerHTML = `
      <p><strong>Matching Skills ✅:</strong> <span style="color:green">${matchingSkills.join(", ") || "None"}</span></p>
      <p><strong>Missing Skills ❌:</strong> ${missingSkillsHTML || "None"}</p>
      <p><strong>Skill Match Percentage:</strong> ${matchPercentage}%</p>
      <p><strong>Match Bar:</strong></p>
      <div style="background:#ccc; border-radius:8px; height:20px; width:100%">
        <div style="background:green; height:100%; width:${matchPercentage}%; border-radius:8px;"></div>
      </div>
    `;

  });

});
