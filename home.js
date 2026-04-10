import React, { useState } from "react";

function Home() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAskAI = async () => {
    if (question.trim() === "") {
      alert("Please enter a question!");
      return;
    }

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch(
        "AIzaSyCQzVy4_EX85l9cZjYCVatIaY0_EJ5kooc",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: question }],
              },
            ],
          }),
        }
      );

      const data = await res.json();

      const text =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response";

      setResponse(text);
    } catch (error) {
      setResponse("Error fetching response");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Welcome to Your Buddy 🤖</h1>
      <p>Your AI assistant for smart answers</p>

      <textarea
        placeholder="Ask something..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <br />

      <button onClick={handleAskAI}>
        {loading ? "Thinking..." : "Ask AI"}
      </button>

      <div className="response-box">
        <h3>Response:</h3>
        <p>{response}</p>
      </div>
    </div>
  );
}

export default Home;