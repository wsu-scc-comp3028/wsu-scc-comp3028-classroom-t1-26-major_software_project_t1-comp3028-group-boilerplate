document.getElementById("skillForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const skillData = {
    name: document.getElementById("skillName").value,
    level: document.getElementById("level").value,
    targetLevel: document.getElementById("targetLevel").value,
    category: document.getElementById("category").value,
    progress: document.getElementById("progress").value,
    notes: document.getElementById("notes").value
  };

  const res = await fetch("/api/skills", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(skillData)
  });

  const data = await res.json();

  const msg = document.getElementById("msg");
  msg.textContent = data.message;

  if (res.ok) {
    msg.className = "message success";
    document.getElementById("skillForm").reset();
  } else {
    msg.className = "message error";
  }
});