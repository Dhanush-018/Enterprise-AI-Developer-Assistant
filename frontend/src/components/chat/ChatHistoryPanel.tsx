import React from "react";
import { Box, Typography, List, ListItemButton, ListItemText, Button, IconButton } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { tokens } from "../../theme";

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
}

interface ChatHistoryPanelProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
}

const ChatHistoryPanel: React.FC<ChatHistoryPanelProps> = ({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
}) => {
  return (
    <Box
      sx={{
        width: 260,
        flexShrink: 0,
        borderRight: `1px solid ${tokens.border}`,
        display: { xs: "none", lg: "flex" },
        flexDirection: "column",
        height: "100%",
      }}
    >
      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<AddRoundedIcon />}
          onClick={onNew}
          sx={{ justifyContent: "flex-start" }}
        >
          New conversation
        </Button>
      </Box>

      <Typography variant="caption" sx={{ px: 2, pb: 1, textTransform: "uppercase", letterSpacing: 0.5 }}>
        Recent
      </Typography>

      <List sx={{ flex: 1, overflowY: "auto", px: 1, pb: 2 }}>
        {conversations.map((c) => (
          <ListItemButton
            key={c.id}
            selected={c.id === activeId}
            onClick={() => onSelect(c.id)}
            sx={{
              borderRadius: "10px",
              mb: 0.5,
              "&.Mui-selected": { bgcolor: tokens.primaryMuted },
              "&:hover .delete-btn": { opacity: 1 },
            }}
          >
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: 15, mr: 1.25, color: tokens.textSecondary, flexShrink: 0 }} />
            <ListItemText
              primary={c.title}
              secondary={c.updatedAt}
              primaryTypographyProps={{ noWrap: true, fontSize: "0.8rem", fontWeight: 500, color: tokens.textPrimary }}
              secondaryTypographyProps={{ fontSize: "0.68rem" }}
            />
            <IconButton
              size="small"
              className="delete-btn"
              sx={{ opacity: 0, transition: "opacity .15s" }}
              onClick={(e) => {
                e.stopPropagation();
                onDelete(c.id);
              }}
            >
              <DeleteOutlineRoundedIcon sx={{ fontSize: 15 }} />
            </IconButton>
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
};

export default ChatHistoryPanel;
