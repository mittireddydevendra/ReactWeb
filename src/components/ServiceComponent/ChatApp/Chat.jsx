
import React, { useState } from "react";
import "./Chat.css";

function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [name,setName] =useState("")
  
  const askQuestion = async () => {
    const userQuestion = question.trim();

    if (!userQuestion || loading) {
      return;
    }

    // Display user question
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userQuestion,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
        question: userQuestion,
        }),
      });

      // Check API response
      const data = await response.json();

      console.log("API Response:", data);

      if (!response.ok) {
        throw new Error(
          data.detail || "Something went wrong. Please try again."
        );
      }

      // Get answer from backend
      const answer = data.answer;

      if (!answer || (typeof answer === "string" && !answer.trim())) {
        throw new Error("No answer received from the backend.");
      }

      // Convert response to string if needed
      const finalAnswer =
        typeof answer === "string"
          ? answer
          : Array.isArray(answer)
          ? answer
              .map((item) =>
                typeof item === "string" ? item : item.text || ""
              )
              .filter(Boolean)
              .join("\n")
          : JSON.stringify(answer);

      // Display assistant answer
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: finalAnswer,
        },
      ]);
    } catch (error) {
      console.error("Chat Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Error: " + error.message,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askQuestion();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>NextBuy AI</h2>
        <p>Ask questions about your Documents</p>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="chat-welcome">
            <h3>Welcome to NextBuy AI!</h3>
            <p>How can I help you with your tender document?</p>
          </div>
        )}
        {messages.length === 0 && (
          <div>Hi Devendra</div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${
              msg.role === "user" ? "chat-user" : "chat-assistant"
            }`}
          >
            <strong>
              {msg.role === "user" ? "You" : "NextBuy AI"}
            </strong>

            <p>{msg.text}</p>
          </div>
        ))}

        {loading && (
          <div className="chat-message chat-assistant">
            <strong>NextBuy AI</strong>
            <p>Thinking...</p>
          </div>
        )}
      </div>

      <div className="chat-input-area">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask your question about the tender..."
          rows="2"
          disabled={loading}
        />

        <button
          onClick={askQuestion}
          disabled={loading || !question.trim()}
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}

export default Chat;
