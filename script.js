async function sendMessage() {
  const input = document.getElementById("question");
  const output = document.getElementById("response");

  const message = input.value.trim();

  if (!message) {
    output.innerText = "Please enter a question.";
    return;
  }

  // Show loading state
  output.innerText = "Thinking...";

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    if (!res.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await res.json();

    output.innerText = data.reply || "No response received.";

    // Clear input after sending
    input.value = "";

  } catch (error) {
    console.error("Error:", error);
    output.innerText = "Something went wrong. Please try again.";
  }
}