import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  MenuItem,
} from "@mui/material";
import type { Project } from "../../types";

interface ProjectDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: Partial<Project>) => Promise<void>;
  initialValue?: Project | null;
}

const STATUS_OPTIONS = ["Active", "In Progress", "On Hold", "Completed"];

const EMPTY: Partial<Project> = { name: "", description: "", status: "Active", team: "", repository: "", language: "" };

const ProjectDialog: React.FC<ProjectDialogProps> = ({ open, onClose, onSubmit, initialValue }) => {
  const [form, setForm] = useState<Partial<Project>>(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(initialValue ? { ...initialValue } : EMPTY);
  }, [initialValue, open]);

  const handleChange = (field: keyof Project) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSubmit(form);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>{initialValue ? "Edit Project" : "Add Project"}</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid item xs={12}>
            <TextField label="Project name" fullWidth required value={form.name || ""} onChange={handleChange("name")} />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Description"
              fullWidth
              multiline
              minRows={2}
              value={form.description || ""}
              onChange={handleChange("description")}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField select label="Status" fullWidth value={form.status || "Active"} onChange={handleChange("status")}>
              {STATUS_OPTIONS.map((s) => (
                <MenuItem key={s} value={s}>
                  {s}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={6}>
            <TextField label="Team" fullWidth value={form.team || ""} onChange={handleChange("team")} />
          </Grid>
          <Grid item xs={6}>
            <TextField label="Repository" fullWidth value={form.repository || ""} onChange={handleChange("repository")} />
          </Grid>
          <Grid item xs={6}>
            <TextField label="Primary language" fullWidth value={form.language || ""} onChange={handleChange("language")} />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} color="inherit" disabled={saving}>
          Cancel
        </Button>
        <Button onClick={handleSave} variant="contained" disabled={saving || !form.name}>
          {saving ? "Saving…" : initialValue ? "Save changes" : "Create project"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProjectDialog;
