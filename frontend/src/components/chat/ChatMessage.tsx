import React from "react";
import { Box, Avatar, Typography, Stack, CircularProgress } from "@mui/material";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import { tokens } from "../../theme";
import CitationCard from "./CitationCard";
import type { ChatMessage as ChatMessageType } from "../../types";

const ChatMessage: React.FC<{ message: ChatMessageType }> = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <Box sx={{ display: "flex", gap: 1.5, flexDirection: isUser ? "row-reverse" : "row", maxWidth: "100%" }}>
      <Avatar
        sx={{
          width: 30,
          height: 30,
          bgcolor: isUser ? tokens.surfaceElevated : tokens.primaryMuted,
          border: `1px solid ${tokens.border}`,
          flexShrink: 0,
        }}
      >
        {isUser ? (
          <PersonRoundedIcon sx={{ fontSize: 16, color: tokens.textSecondary }} />
        ) : (
          <SmartToyRoundedIcon sx={{ fontSize: 16, color: tokens.primary }} />
        )}
      </Avatar>

      <Box sx={{ maxWidth: { xs: "82%", md: "72%" }, minWidth: 0 }}>
        <Box
          sx={{
            bgcolor: isUser ? tokens.primary : tokens.surface,
            color: isUser ? "#fff" : tokens.textPrimary,
            border: isUser ? "none" : `1px solid ${tokens.border}`,
            borderRadius: "14px",
            borderTopRightRadius: isUser ? 4 : 14,
            borderTopLeftRadius: isUser ? 14 : 4,
            px: 2,
            py: 1.25,
          }}
        >
          {message.pending ? (
            <Stack direction="row" spacing={1} alignItems="center">
              <CircularProgress size={13} sx={{ color: tokens.primary }} />
              <Typography variant="body2" sx={{ color: tokens.textSecondary }}>
                Thinking…
              </Typography>
            </Stack>
          ) : message.error ? (
            <Stack direction="row" spacing={1} alignItems="center">
              <ErrorOutlineRoundedIcon sx={{ fontSize: 16, color: tokens.error }} />
              <Typography variant="body2" sx={{ color: tokens.error }}>
                {message.content}
              </Typography>
            </Stack>
          ) : isUser ? (
            <Typography variant="body2" sx={{ color: "#fff", whiteSpace: "pre-wrap" }}>
              {message.content}
            </Typography>
          ) : (
            <Box
              sx={{
                fontSize: "0.85rem",
                lineHeight: 1.65,
                "& p": { m: 0, mb: 1, "&:last-child": { mb: 0 } },
                "& ul, & ol": { pl: 2.5, mb: 1 },
                "& a": { color: tokens.info },
                "& code": {
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: "0.78rem",
                  bgcolor: "rgba(124,92,255,0.12)",
                  px: 0.6,
                  py: 0.1,
                  borderRadius: "4px",
                },
              }}
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ className, children, ...props }: any) {
                    const match = /language-(\w+)/.exec(className || "");
                    const isBlock = !!match;
                    if (!isBlock) {
                      return (
                        <code className={className} {...props}>
                          {children}
                        </code>
                      );
                    }
                    return (
                      <Box
                        sx={{
                          borderRadius: "10px",
                          overflow: "hidden",
                          border: `1px solid ${tokens.border}`,
                          my: 1,
                        }}
                      >
                        <Box
                          sx={{
                            px: 1.5,
                            py: 0.5,
                            bgcolor: "#0B0D13",
                            borderBottom: `1px solid ${tokens.border}`,
                          }}
                        >
                          <Typography variant="caption" sx={{ fontFamily: '"JetBrains Mono", monospace' }}>
                            {match[1]}
                          </Typography>
                        </Box>
                        <SyntaxHighlighter
                          language={match[1]}
                          style={oneDark}
                          customStyle={{
                            margin: 0,
                            fontSize: "0.78rem",
                            background: "#0B0D13",
                          }}
                        >
                          {String(children).replace(/\n$/, "")}
                        </SyntaxHighlighter>
                      </Box>
                    );
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
            </Box>
          )}
        </Box>

        {!!message.citations?.length && (
          <Stack direction="row" spacing={1} sx={{ mt: 1, overflowX: "auto", pb: 0.5 }}>
            {message.citations.map((c, i) => (
              <CitationCard key={i} citation={c} />
            ))}
          </Stack>
        )}
      </Box>
    </Box>
  );
};

export default ChatMessage;
