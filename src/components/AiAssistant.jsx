import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const chatEndRef = useRef(null);
  const [loading, setLoading] = useState(false);

  // console.log(import.meta.env);
  /* const generateAIResponse = async (message) => {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin,
        "X-Title": "Atikur Portfolio",
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",

        messages: [
          {
            role: "system",
            content: `
You are Atikur's portfolio assistant.

About Atikur:
- MERN Stack Developer
- CSE graduate from UIU
- Skills: React, Node.js, Express.js, MongoDB, Tailwind CSS
- Audience: Recruiters and freelance clients

Keep answers concise and professional.
`,
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const data = await res.json();

    console.log("status:", res.status);
    console.log("response:", data);
    console.log("TOKEN:", import.meta.env.VITE_OPENROUTER_API_KEY);
    return (
      data?.choices?.[0]?.message?.content ||
      "Sorry, I couldn't generate a response."
    );
  };*/
  const generateAIResponse = async (message) => {
    const text = message.toLowerCase();

    if (text.includes("skill")) {
      return `
## Skills

- React
- Node.js
- Express.js
- MongoDB
- Tailwind CSS
- REST APIs
- JavaScript
`;
    }

    if (text.includes("education") || text.includes("uiu")) {
      return `
## Education

🎓 **BSc in Computer Science & Engineering**  
United International University (UIU)
`;
    }

    if (text.includes("freelance") || text.includes("hire")) {
      return `
## Freelance

I'm available for:

- Full-stack web applications
- MERN projects
- Frontend development
- Business websites
`;
    }

    return `
# Hi 👋

I can help with:

- Skills
- Projects
- Education
- Freelance work
`;
  };

  const handleSend = async (customInput) => {
    if (!input.trim()) return;

    const userMessage = customInput || input;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: userMessage,
        ai: false,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await generateAIResponse(userMessage);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: response,
          ai: true,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "Something went wrong. Please try again.",
          ai: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Panel */}
      {open && (
        <div className="mb-4 w-80 rounded-3xl border border-white/10 bg-black/80 backdrop-blur-xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="px-5 py-4 border-b border-white/10 flex items-start justify-between">
            {" "}
            <h3 className="text-white font-semibold">Atikur's</h3>
            <p className="text-xs text-gray-400 mt-1">
              personal portfolio assistant
            </p>
            <button
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-white transition"
            >
              ✕
            </button>
          </div>

          {/* Chat Area */}
          <div className="p-5 pb-8 h-72 overflow-y-auto flex flex-col gap-4">
            {" "}
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/5 p-4">
              <p className="text-sm text-gray-300">
                Hi 👋 I'm Atikur's AI assistant. Ask me about projects, skills,
                experience, freelance work, or anything else.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {["Skills", "Projects", "Education", "Hire Me"].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setInput(item);

                      setTimeout(() => {
                        handleSend(item);
                      }, 100);
                    }}
                    className="
        px-3
        py-1
        text-xs
        rounded-full
        bg-white/5
        border
        border-white/10
        hover:bg-white/10
        transition
      "
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[85%] p-4 rounded-2xl text-sm
    ${
      message.ai
        ? "bg-white/10 text-gray-200 border border-white/10 rounded-tl-sm"
        : "ml-auto bg-white text-black rounded-tr-sm"
    }`}
              >
                <div className="text-sm prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown>{message.text}</ReactMarkdown>
                </div>{" "}
              </div>
            ))}
            {loading && (
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/5 p-4">
                <div className="flex gap-1 items-center">
                  <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></span>

                  <span
                    className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                    style={{ animationDelay: "0.15s" }}
                  ></span>

                  <span
                    className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                    style={{ animationDelay: "0.3s" }}
                  ></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef}></div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Ask something..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSend();
                  }
                }}
                className="
      flex-1
      px-4
      py-3
      rounded-xl
      bg-white/5
      border
      border-white/10
      text-white
      outline-none
      focus:border-white/30
    "
              />

              <button
                onClick={handleSend}
                className="
      px-5
      rounded-xl
      bg-white
      text-black
      font-medium
      hover:opacity-90
      transition
    "
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Icon Button */}
      <button
        onClick={() => setOpen(!open)}
        className="
px-5
py-3
rounded-xl
bg-white
text-black
font-medium
hover:opacity-90
transition
shrink-0
"
      >
        🤖{" "}
      </button>
    </div>
  );
}
