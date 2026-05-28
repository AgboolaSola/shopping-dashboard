import { useState, useEffect } from "react";

const App = () => {
  const [conversations, setConversations] = useState([]);
  const [expanded, setExpanded] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://shopping-ai-api-production.up.railway.app/conversations",
        );
        if (!response) {
          throw new Error("no response");
        }
        const result = await response.json();
        setConversations(result.data);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchData();
  }, []);

  const formatShoppingList = (text) => {
    return text
      .split("\n")
      .filter((line) => line.trim())
      .map((line) =>
        line
          .replace(/\*\*/g, "")
          .replace(/^\*\s*/, "")
          .trim(),
      );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="bg-white border-b border-gray-200 px-8 py-5">
        <h1 className="text-2xl font-bold text-gray-800">
          🛒 Shopping AI Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          WhatsApp bot conversation history
        </p>
      </div>
      <div className="px-8 py-6">
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Total Conversations</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {conversations.length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Unique users</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {new Set(conversations.map((c) => c.phone_number)).size}
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Latest Request</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {conversations.length > 0
                ? new Date(
                    conversations[conversations.length - 1].created_at,
                  ).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                  })
                : "—"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {conversations.map((conversation) => (
          <div key={conversation.id} className="bg-white rounded-xl shadow p-6">
            {" "}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  {conversation.phone_number.replace("whatsapp:", "")}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {new Date(conversation.created_at).toLocaleDateString(
                    "en-GB",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    },
                  )}
                </p>
              </div>
              <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                Completed
              </span>
            </div>
            <div className="px-6 py-4">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                Request
              </p>
              <p className="text-gray-700 text-sm">{conversation.message}</p>
            </div>
            <div className="px-6 pb-4">
              <button
                onClick={() =>
                  setExpanded(
                    expanded === conversation.id ? null : conversation.id,
                  )
                }
                className="text-sm text-blue-600 font-medium hover:text-blue-800"
              >
                {expanded === conversation.id
                  ? "Hide shopping list ▲"
                  : "View shopping list ▲"}
              </button>
              {expanded === conversation.id && (
                <div className="mt-3 bg-gray-50 rounded-lg p-4">
                  <ul className="space-y-2">
                    {formatShoppingList(conversation.shopping_list).map(
                      (item, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm text-gray-700"
                        >
                          <span className="text-green-500 mt-0.5">✓</span>
                          {item}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
