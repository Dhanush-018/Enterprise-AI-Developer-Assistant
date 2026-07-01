import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Card,
  Grid,
  Avatar,
  Chip,
  IconButton,
  Skeleton,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import GroupRoundedIcon from "@mui/icons-material/GroupRounded";
import { tokens } from "../theme";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import ConfirmDialog from "../components/common/ConfirmDialog";
import DeveloperDialog from "../components/developers/DeveloperDialog";
import { getDevelopers, createDeveloper, updateDeveloper, deleteDeveloper } from "../api/developers";
import type { Developer } from "../types";

function initials(name?: string) {
  if (!name) return "U";
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const DevelopersPage: React.FC = () => {
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Developer | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Developer | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchDevelopers = () => {
    setLoading(true);
    setError(false);
    getDevelopers()
      .then(setDevelopers)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  useEffect(fetchDevelopers, []);

  const filtered = useMemo(
    () =>
      developers.filter((d) =>
        [d.name, d.full_name, d.email, d.team, d.designation]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [developers, search]
  );

  const handleCreateOrUpdate = async (payload: Partial<Developer>) => {
    if (editing) {
      const updated = await updateDeveloper(editing.id, payload);
      setDevelopers((prev) => prev.map((d) => (d.id === editing.id ? { ...d, ...updated } : d)));
    } else {
      const created = await createDeveloper(payload);
      setDevelopers((prev) => [created, ...prev]);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteDeveloper(deleteTarget.id);
      setDevelopers((prev) => prev.filter((d) => d.id !== deleteTarget.id));
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1.5 }}>
        <Box>
          <Typography variant="h4">Developers</Typography>
          <Typography variant="body2" sx={{ mt: 0.5 }}>
            {developers.length} engineers across your organization
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        >
          Add Developer
        </Button>
      </Box>

      <TextField
        placeholder="Search developers by name, email, or team…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ maxWidth: 420 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchRoundedIcon sx={{ fontSize: 18, color: tokens.textDisabled }} />
            </InputAdornment>
          ),
        }}
      />

      {loading ? (
        <Grid container spacing={2}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
              <Skeleton variant="rounded" height={180} />
            </Grid>
          ))}
        </Grid>
      ) : error ? (
        <ErrorState onRetry={fetchDevelopers} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={GroupRoundedIcon}
          title="No developers found"
          description="Try a different search, or add your first team member."
          actionLabel="Add Developer"
          onAction={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        />
      ) : (
        <Grid container spacing={2}>
          {filtered.map((d) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={d.id}>
              <Card sx={{ p: 2.5, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 1, textAlign: "center" }}>
                <Avatar sx={{ width: 56, height: 56, bgcolor: tokens.primary, fontSize: "1.1rem" }}>
                  {initials(d.name || d.full_name)}
                </Avatar>
                <Typography variant="subtitle1" sx={{ fontSize: "0.92rem" }} noWrap>
                  {d.name || d.full_name}
                </Typography>
                <Typography variant="caption">{d.designation || d.role || "Software Developer"}</Typography>

                <Box sx={{ display: "flex", gap: 0.75, flexWrap: "wrap", justifyContent: "center", my: 0.5 }}>
                  {d.team && <Chip size="small" icon={<GroupRoundedIcon sx={{ fontSize: "13px !important" }} />} label={d.team} />}
                  {typeof d.experience_years === "number" && (
                    <Chip size="small" label={`${d.experience_years} yrs`} />
                  )}
                </Box>

                {d.email && (
                  <Typography
                    variant="caption"
                    noWrap
                    sx={{ display: "flex", alignItems: "center", gap: 0.5, maxWidth: "100%" }}
                  >
                    <EmailRoundedIcon sx={{ fontSize: 12 }} /> {d.email}
                  </Typography>
                )}

                <Box sx={{ display: "flex", gap: 0.5, mt: "auto", pt: 1 }}>
                  <IconButton
                    size="small"
                    onClick={() => {
                      setEditing(d);
                      setDialogOpen(true);
                    }}
                  >
                    <EditRoundedIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                  <IconButton size="small" onClick={() => setDeleteTarget(d)}>
                    <DeleteOutlineRoundedIcon sx={{ fontSize: 16, color: tokens.error }} />
                  </IconButton>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <DeveloperDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialValue={editing}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Remove developer"
        description={`This will remove "${deleteTarget?.name || deleteTarget?.full_name}" from the organization directory.`}
        confirmLabel="Remove"
        loading={deleting}
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </Box>
  );
};

export default DevelopersPage;
