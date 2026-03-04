import React, { useState, useEffect } from "react";
import { Box, Typography, Avatar, Button } from "@mui/material";
import { useNavigate } from "react-router-dom"; 

function FeatureBlocks() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 800),
      setTimeout(() => setStep(2), 2500),
      setTimeout(() => setStep(3), 4500),
      setTimeout(() => setStep(4), 6500),
      
    ];

    return () => timers.forEach(clearTimeout);
  }, [navigate]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top, #1e293b, #0f172a)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 20px",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "900px",
          backdropFilter: "blur(20px)",
          background: "rgba(30,41,59,0.7)",
          borderRadius: "30px",
          padding: "50px",
          border: "1px solid rgba(99,102,241,0.3)",
          boxShadow: "0 0 60px rgba(99,102,241,0.2)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            marginBottom: "50px",
            fontWeight: 700,
            background: "linear-gradient(90deg,#6366f1,#22d3ee)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          AI Automation Live Demo
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "35px" }}>
          {/* Step 1 */}
          {step >= 1 && (
            <Box sx={{ display: "flex", gap: "20px", alignItems: "flex-end" }}>
              <Avatar src="https://randomuser.me/api/portraits/women/65.jpg" sx={{ width: 75, height: 75 }} />
              <Box sx={{ background: "#2563eb", color: "#fff", padding: "16px 20px", borderRadius: "20px 20px 20px 5px", maxWidth: "65%" }}>
                Hi! Can I get your automation trial?
              </Box>
            </Box>
          )}

          {/* Step 2 (Typing Indicator) */}
          {step === 2 && (
            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: "20px", alignItems: "flex-end" }}>
              <Box sx={{ background: "#111827", padding: "16px 20px", borderRadius: "20px 20px 5px 20px", display: "flex", gap: "6px" }}>
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </Box>
              <Avatar src="https://randomuser.me/api/portraits/men/32.jpg" sx={{ width: 75, height: 75 }} />
            </Box>
          )}

          {/* Step 3 */}
          {step >= 3 && (
            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: "20px", alignItems: "flex-end" }}>
              <Box sx={{ background: "#111827", color: "#fff", padding: "16px 20px", borderRadius: "20px 20px 5px 20px", maxWidth: "65%", border: "1px solid rgba(34,211,238,0.3)" }}>
                Absolutely! Your trial link is ready. Start automating instantly!
              </Box>
              <Avatar src="https://randomuser.me/api/portraits/men/32.jpg" sx={{ width: 75, height: 75 }} />
            </Box>
          )}

          {/* Step 4 */}
          {step >= 4 && (
            <Box sx={{ display: "flex", gap: "20px", alignItems: "flex-end" }}>
              <Avatar src="https://randomuser.me/api/portraits/women/65.jpg" sx={{ width: 75, height: 75 }} />
              <Box sx={{ background: "#2563eb", color: "#fff", padding: "16px 20px", borderRadius: "20px 20px 20px 5px", maxWidth: "65%" }}>
                Wow! That was instant. This AI is powerful!
              </Box>
            </Box>
          )}
        </Box>

      </Box>

      <style>
        {`
          .dot {
            width: 8px;
            height: 8px;
            background: #22d3ee;
            border-radius: 50%;
            animation: blink 1.4s infinite both;
          }
          .dot:nth-child(2) { animation-delay: 0.2s; }
          .dot:nth-child(3) { animation-delay: 0.4s; }
          @keyframes blink {
            0% { opacity: 0.2; transform: translateY(0); }
            20% { opacity: 1; transform: translateY(-4px); }
            100% { opacity: 0.2; transform: translateY(0); }
          }
        `}
      </style>
    </Box>
  );
}

export default FeatureBlocks;