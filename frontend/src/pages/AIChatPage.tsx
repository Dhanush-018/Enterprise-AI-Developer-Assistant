import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  IconButton,
  InputBase,
  Typography,
  Chip,
  Stack,
} from "@mui/material";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { tokens } from "../theme";
import ChatHistoryPanel, { type Conversation } from "../components/chat/ChatHistoryPanel";
import ChatMessage from "../components/chat/ChatMessage";
import { sendChatMessage } from "../api/chat";
import type { ChatMessage as ChatMessageType } from "../types";

const SUGGESTED_PROMPTS = [
  "Explain how the authentication module works",
  "Which microservice handles invoice generation?",
  "Compare API Version 2 with Version 3",
  "Generate an onboarding guide for a new backend developer",
];

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

const AIChatPage: React.FC = () => {
  const [conversations, setConversations] = useState<Conversation[]>([
    { id: "c1", title: "Auth module walkthrough", updatedAt: "2h ago" },
    { id: "c2", title: "Invoice service ownership", updatedAt: "Yesterday" },
  ]);
  const [activeId, setActiveId] = useState<string>("c1");
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || sending) return;
    setInput("");

    const userMessage: ChatMessageType = { id: uid(), role: "user", content };
    const pendingId = uid();
    setMessages((prev) => [...prev, userMessage, { id: pendingId, role: "assistant", content: "", pending: true }]);
    setSending(true);

    try {
      const res = await sendChatMessage({
       project_id: "a41bb476-019e-4401-b762-229214381246",
      question: content,
     });
      console.log("CHAT RESPONSE:", res); 
      const answer = res.response || res.answer || res.message || "No response received.";
      setMessages((prev) =>
        prev.map((m) => (m.id === pendingId ? { id: pendingId, role: "assistant", content: answer, citations: res.citations } : m))
      );
    }  catch (err: any) {

  console.log("Chat Error:", err);
  console.log("Response:", err?.response);
  console.log("Response Data:", err?.response?.data);

  setMessages((prev) =>
    prev.map((m) =>
      m.id === pendingId
        ? {
            id: pendingId,
            role: "assistant",
            content:
              JSON.stringify(err?.response?.data) ||
              err.message ||
              "Unknown error",
            error: true,
          }
        : m
    )
  );
} finally {
      setSending(false);
    }
  };

  const handleNewConversation = () => {
    const id = uid();
    setConversations((prev) => [{ id, title: "New conversation", updatedAt: "Just now" }, ...prev]);
    setActiveId(id);
    setMessages([]);
  };

  const handleDeleteConversation = (id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (id === activeId) setMessages([]);
  };

  return (
    <Box sx={{ display: "flex", height: "100%", minHeight: 0 }}>
      <ChatHistoryPanel
        conversations={conversations}
        activeId={activeId}
        onSelect={(id) => {
          setActiveId(id);
          setMessages([]);
        }}
        onNew={handleNewConversation}
        onDelete={handleDeleteConversation}
      />

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, height: "100%" }}>
        {/* Header */}
        <Box sx={{ px: 3, py: 1.75, borderBottom: `1px solid ${tokens.border}`, flexShrink: 0 }}>
          <Typography variant="subtitle1">AI Chat</Typography>
          <Typography variant="caption">Ask about code, docs, deployments, or bugs — with citations.</Typography>
        </Box>

        {/* Messages */}
        <Box ref={scrollRef} sx={{ flex: 1, overflowY: "auto", px: 3, py: 3, minHeight: 0 }}>
          {messages.length === 0 ? (
            <Box
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: tokens.primaryMuted,
                }}
              >
                <AutoAwesomeRoundedIcon sx={{ fontSize: 26, color: tokens.primary }} />
              </Box>
              <Typography variant="h6">How can I help you today?</Typography>
              <Typography variant="body2" sx={{ maxWidth: 420 }}>
                Ask about source code, architecture, deployments, sprints, or bugs across your enterprise codebase.
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center" sx={{ maxWidth: 560, mt: 1, rowGap: 1 }}>
                {SUGGESTED_PROMPTS.map((p) => (
                  <Chip
                    key={p}
                    label={p}
                    onClick={() => handleSend(p)}
                    sx={{
                      bgcolor: tokens.surface,
                      border: `1px solid ${tokens.border}`,
                      color: tokens.textPrimary,
                      fontWeight: 500,
                      py: 2,
                      cursor: "pointer",
                      "&:hover": { borderColor: tokens.primary },
                    }}
                  />
                ))}
              </Stack>
            </Box>
          ) : (
            <Stack spacing={2.5}>
              {messages.map((m) => (
                <ChatMessage key={m.id} message={m} />
              ))}
            </Stack>
          )}
        </Box>

        {/* Sticky input */}
        <Box sx={{ p: 2, borderTop: `1px solid ${tokens.border}`, flexShrink: 0 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-end",
              gap: 1,
              bgcolor: "#11141C",
              border: `1px solid ${tokens.border}`,
              borderRadius: "14px",
              px: 2,
              py: 1,
              maxWidth: 900,
              mx: "auto",
              "&:focus-within": { borderColor: tokens.primary },
            }}
          >
            <InputBase
              placeholder="Ask about your codebase, docs, or deployments…"
              multiline
              maxRows={6}
              fullWidth
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              sx={{ fontSize: "0.85rem", color: tokens.textPrimary }}
            />
            <IconButton
              onClick={() => handleSend()}
              disabled={!input.trim() || sending}
              sx={{
                bgcolor: tokens.primary,
                color: "#fff",
                width: 34,
                height: 34,
                "&:hover": { bgcolor: tokens.primaryHover },
                "&.Mui-disabled": { bgcolor: tokens.border, color: tokens.textDisabled },
              }}
            >
              <SendRoundedIcon sx={{ fontSize: 17 }} />
            </IconButton>
          </Box>
          <Typography variant="caption" sx={{ display: "block", textAlign: "center", mt: 1 }}>
            DevMind can make mistakes. Verify critical implementation details against source.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default AIChatPage;
