import React from "react";
import { Box, Container, Typography, Avatar, Stack } from "@mui/material";
import "./EngagementSection.css";

function EngagementSection() {
  return (
    <Box
      sx={{
        py: 12,
        background: "linear-gradient(180deg, #507aa3 0%, #eef2f7 100%)",
      }}
    >
      <Container maxWidth="lg">
        <Box
          className="engagement-card"
          sx={{ flexDirection: { xs: "column", md: "row" } }}
        >
          {/* LEFT CONTENT */}
          <Box sx={{ maxWidth: 500 }}>
            <Typography variant="h3" fontWeight="bold" sx={{ mb: 2 }}>
              Turn Every Comment <br /> Into a Follower🚀
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 4 }}>
              Automatically send trial links and convert followers
              into customers — fully automated.
            </Typography>

            <Stack spacing={2}>
              {[
                "Automate replies & save hours",
                "Instant trial link delivery",
                "Track engagement growth",
              ].map((text, i) => (
                <Box key={i} className="key-point">
                  <Box className="bullet" />
                  <Typography>{text}</Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* RIGHT SECTION */}
          <Box className="right-card">

            {/* MINI IPHONE 1 */}
            <Box className="mini-iphone mini-iphone-1">
              <Box className="mini-notch"></Box>
              <Box className="mini-screen">
                <Typography className="mini-msg left">
                  TRIAL
                </Typography>
                <Typography className="mini-msg right">
                  Link sent!🎉 
                </Typography>
              </Box>
            </Box>

            {/* MINI IPHONE 2 */}
            <Box className="mini-iphone mini-iphone-2">
              <Box className="mini-notch"></Box>
              <Box className="mini-screen">
                <Typography className="mini-msg left">
                  Hey...
                </Typography>
                <Typography className="mini-msg right">
                  Auto Reply Sent 🚀
                </Typography>
              </Box>
            </Box>

            {/* MAIN PHONE */}
            <Box className="phone-frame">
              <Box className="phone-screen">
                <Box className="insta-top">
                  <Typography fontSize="14px">9:41</Typography>
                  <Box>
                    📶 📡 🔋
                  </Box>
                </Box>

                <Box className="insta-header">
                  <Avatar
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    sx={{ width: 36, height: 36 }}
                  />
                  <Typography fontWeight="bold">
                    sarah_creates
                  </Typography>
                </Box>

                <Box className="chat-area">
                  <Box className="msg left">
                    Comment "TRIAL" to get access 🚀
                  </Box>

                  <Box className="msg right">
                    TRIAL
                  </Box>

                  <Box className="msg left">
                    🎉 Here is your free trial link:
                    <br />
                    flowtica.com/trial
                  </Box>
                </Box>

                <Box className="insta-input">
                  <Typography fontSize="14px" color="text.secondary">
                    Message...
                  </Typography>
                </Box>
              </Box>
            </Box>

          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default EngagementSection;