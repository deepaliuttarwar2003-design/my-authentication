import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

const messages = [
  { text: "Hey! Want the product link?", type: "bot" },
  { text: "Yes, please send it.", type: "user" },
  { text: "Here it is! Check your DM.", type: "bot" },
];

function AnimatedChat() {
  const [visibleMessages, setVisibleMessages] = useState([]);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setVisibleMessages((prev) => {
        if (index < messages.length) {
          return [...prev, messages[index++]];
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setVisibleMessages([]);
            index = 0;
          }, 2000);
          return prev;
        }
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      sx={{
        position: "absolute",
        bottom: 20,
        left: 20,
        right: 20,
        display: "flex",
        flexDirection: "column",
        gap: 1,
      }}
    >
      {visibleMessages.map((msg, i) => (
        <Box
          key={i}
          sx={{
            alignSelf: msg.type === "user" ? "flex-end" : "flex-start",
            bgcolor: msg.type === "user" ? "#7c3aed" : "#111827",
            color: "white",
            px: 2,
            py: 1,
            borderRadius: "14px",
            maxWidth: "70%",
            fontSize: "13px",
            animation: "fadeIn 0.4s ease",
          }}
        >
          <Typography variant="caption">{msg.text}</Typography>
        </Box>
      ))}

      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </Box>
  );
}

export default AnimatedChat;
