// Fake AI assistant
document.querySelector(".ai-widget").onclick = () => {
    alert("🤖 NeoCA AI Assistant coming soon!");
  };
  
  // Visual feedback on documents
  document.querySelectorAll(".doc").forEach(doc => {
    doc.addEventListener("click", () => {
      doc.style.border = "1px solid #39ff14";
    });
  });
  