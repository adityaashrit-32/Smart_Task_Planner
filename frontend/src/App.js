import React, { useState } from "react";
import GoalInputForm from "./GoalInputForm";
import { FaClock, FaLink, FaClipboardList } from "react-icons/fa";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [planData, setPlanData] = useState([]);
  const [error, setError] = useState(null);

  const handleSubmit = async (goal) => {
    setIsLoading(true);
    setError(null);
    setPlanData([]);

    try {
      const response = await fetch("http://localhost:5000/api/v1/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal }),
      });

      if (!response.ok) throw new Error("Failed to generate plan");

      const data = await response.json();
      console.log("Generated Plan:", data);

      setPlanData(data.plan || []);
    } catch (error) {
      console.error("Error:", error);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const groupedByTimeline = planData.reduce((acc, task) => {
    const key = task.timeline || "Uncategorized";
    if (!acc[key]) acc[key] = [];
    acc[key].push(task);
    return acc;
  }, {});

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        background: "linear-gradient(135deg, #eef2ff, #e0f2fe)",
        minHeight: "100vh",
        padding: "40px",
        transition: "all 0.3s ease",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          background:
            "linear-gradient(90deg, #2563eb, #1e40af, #4f46e5)",
          color: "white",
          padding: "25px",
          borderRadius: "16px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
          marginBottom: "30px",
        }}
      >
        <h1 style={{ fontSize: "2rem", marginBottom: "5px" }}>
          📋 Intelligent Task Planner
        </h1>
        <p style={{ fontSize: "1rem", opacity: "0.9" }}>
          Generate smart, structured plans instantly 🚀
        </p>
      </div>

      {/* Input Form */}
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto 40px",
          backgroundColor: "white",
          borderRadius: "16px",
          padding: "20px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        }}
      >
        <GoalInputForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>

      {/* Loading State */}
      {isLoading && (
        <p style={{ textAlign: "center", color: "#444", fontSize: "1.1rem" }}>
          ⏳ Generating your plan...
        </p>
      )}

      {/* Error State */}
      {error && (
        <p style={{ textAlign: "center", color: "red", fontSize: "1.1rem" }}>
          ⚠️ {error}
        </p>
      )}

      {/* Plan Display */}
      {!isLoading && planData.length > 0 && (
        <div style={{ marginTop: "40px" }}>
          {Object.entries(groupedByTimeline).map(([timeline, tasks]) => (
            <div key={timeline} style={{ marginBottom: "50px" }}>
              {/* Timeline Header */}
              <div
                style={{
                  background:
                    "linear-gradient(90deg, #3b82f6, #1e3a8a)",
                  color: "white",
                  padding: "12px 18px",
                  borderRadius: "12px",
                  fontSize: "18px",
                  display: "inline-block",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                }}
              >
                🕒 {timeline}
              </div>

              {/* Task Cards Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(320px, 1fr))",
                  gap: "24px",
                  marginTop: "20px",
                }}
              >
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    style={{
                      backgroundColor: "white",
                      borderRadius: "20px",
                      padding: "24px",
                      boxShadow:
                        "0 10px 25px rgba(0,0,0,0.08), inset 0 0 0 0 transparent",
                      transition:
                        "all 0.3s ease, transform 0.2s ease-in-out",
                      borderLeft: "6px solid #3b82f6",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-5px)";
                      e.currentTarget.style.boxShadow =
                        "0 12px 30px rgba(0,0,0,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow =
                        "0 10px 25px rgba(0,0,0,0.08)";
                    }}
                  >
                    {/* Task Title */}
                    <h3
                      style={{
                        color: "#1e40af",
                        fontSize: "20px",
                        marginBottom: "10px",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontWeight: "600",
                      }}
                    >
                      <FaClipboardList color="#2563eb" /> {task.taskName}
                    </h3>

                    {/* Description */}
                    <p
                      style={{
                        color: "#374151",
                        lineHeight: "1.6",
                        marginBottom: "12px",
                        fontSize: "15.5px",
                      }}
                    >
                      {task.description}
                    </p>

                    {/* Timeline Info */}
                    <p
                      style={{
                        color: "#2563eb",
                        marginBottom: "6px",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <FaClock /> <strong>Timeline:</strong> {task.timeline}
                    </p>

                    {/* Dependencies */}
                    <p
                      style={{
                        color: "#444",
                        marginBottom: "6px",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <FaLink /> <strong>Dependencies:</strong>{" "}
                      {Array.isArray(task.dependencies) &&
                      task.dependencies.length > 0
                        ? task.dependencies.join(", ")
                        : "None"}
                    </p>

                    {/* Task ID */}
                    <p
                      style={{
                        color: "#999",
                        fontSize: "13px",
                        textAlign: "right",
                        marginTop: "10px",
                      }}
                    >
                      🆔 {task.id}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && planData.length === 0 && (
        <div style={{ textAlign: "center", marginTop: "60px" }}>
          <p style={{ color: "#555", fontSize: "1.2rem" }}>
            ✨ Enter a goal above to generate your plan!
          </p>
          <p style={{ color: "#2563eb", marginTop: "6px" }}>
            Example: “Plan a Goa Trip” or “Prepare for Data Science Interview”
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
