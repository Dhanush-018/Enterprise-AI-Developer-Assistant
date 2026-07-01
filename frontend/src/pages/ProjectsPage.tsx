import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  MenuItem,
  Card,
  Grid,
  LinearProgress,
  IconButton,
  Skeleton,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import { tokens } from "../theme";
import StatusChip from "../components/common/StatusChip";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import ConfirmDialog from "../components/common/ConfirmDialog";
import ProjectDialog from "../components/projects/ProjectDialog";
import { getProjects, createProject, updateProject, deleteProject } from "../api/projects";
import type { Project } from "../types";

const STATUS_FILTERS = ["All", "Active", "In Progress", "On Hold", "Completed"];

const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProjects = () => {
    setLoading(true);
    setError(false);
    getProjects()
      .then(setProjects)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  useEffect(fetchProjects, []);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch = (p.name || "").toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || (p.status || "").toLowerCase() === statusFilter.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [projects, search, statusFilter]);

  const handleCreateOrUpdate = async (payload: Partial<Project>) => {
    if (editing) {
      const updated = await updateProject(editing.id, payload);
      setProjects((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...updated } : p)));
    } else {
      const created = await createProject(payload);
      setProjects((prev) => [created, ...prev]);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProject(deleteTarget.id);
      setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1.5 }}>
        <Box>
          <Typography variant="h4">Projects</Typography>
          <Typography variant="body2" sx={{ mt: 0.5 }}>
            {projects.length} projects across your engineering organization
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
          Add Project
        </Button>
      </Box>

      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
        <TextField
          placeholder="Search projects…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ minWidth: 260, flex: 1, maxWidth: 380 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon sx={{ fontSize: 18, color: tokens.textDisabled }} />
              </InputAdornment>
            ),
          }}
        />
        <TextField select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} sx={{ minWidth: 160 }}>
          {STATUS_FILTERS.map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {loading ? (
        <Grid container spacing={2}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Grid item xs={12} sm={6} lg={4} key={i}>
              <Skeleton variant="rounded" height={160} />
            </Grid>
          ))}
        </Grid>
      ) : error ? (
        <ErrorState onRetry={fetchProjects} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={FolderRoundedIcon}
          title="No projects found"
          description="Try adjusting your search or filters, or add a new project to get started."
          actionLabel="Add Project"
          onAction={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        />
      ) : (
        <Grid container spacing={2}>
          {filtered.map((p) => (
            <Grid item xs={12} sm={6} lg={4} key={p.id}>
              <Card sx={{ p: 2.5, height: "100%", display: "flex", flexDirection: "column", gap: 1.5 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <Box sx={{ display: "flex", gap: 1.25, minWidth: 0 }}>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: "10px",
                        bgcolor: tokens.primaryMuted,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <FolderRoundedIcon sx={{ fontSize: 18, color: tokens.primary }} />
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="subtitle1" noWrap sx={{ fontSize: "0.92rem" }}>
                        {p.name}
                      </Typography>
                      {p.repository && (
                        <Typography variant="caption" noWrap sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                          <CodeRoundedIcon sx={{ fontSize: 12 }} /> {p.repository}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                  <StatusChip status={p.status} />
                </Box>

                <Typography
                  variant="body2"
                  sx={{
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    minHeight: 36,
                  }}
                >
                  {p.description || "No description provided."}
                </Typography>

                {typeof p.progress === "number" && (
                  <Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                      <Typography variant="caption">Progress</Typography>
                      <Typography variant="caption">{p.progress}%</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={p.progress}
                      sx={{
                        height: 6,
                        borderRadius: 4,
                        bgcolor: tokens.border,
                        "& .MuiLinearProgress-bar": { bgcolor: tokens.primary, borderRadius: 4 },
                      }}
                    />
                  </Box>
                )}

                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: "auto", pt: 1 }}>
                  <Typography variant="caption">{p.team || "Unassigned team"}</Typography>
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() => {
                        setEditing(p);
                        setDialogOpen(true);
                      }}
                    >
                      <EditRoundedIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                    <IconButton size="small" onClick={() => setDeleteTarget(p)}>
                      <DeleteOutlineRoundedIcon sx={{ fontSize: 16, color: tokens.error }} />
                    </IconButton>
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <ProjectDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialValue={editing}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete project"
        description={`This will permanently delete "${deleteTarget?.name}". This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </Box>
  );
};

export default ProjectsPage;
