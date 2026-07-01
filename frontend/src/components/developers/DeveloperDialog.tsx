import React, { useEffect, useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Grid } from "@mui/material";
import type { Developer } from "../../types";

interface DeveloperDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: Partial<Developer>) => Promise<void>;
  initialValue?: Developer | null;
}

const EMPTY: Partial<Developer> = {
  name: "",
  email: "",
  designation: "",
  team: "",
  experience_years: undefined,
};

const DeveloperDialog: React.FC<DeveloperDialogProps> = ({ open, onClose, onSubmit, initialValue }) => {
  const [form, setForm] = useState<Partial<Developer>>(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(initialValue ? { ...initialValue } : EMPTY);
  }, [initialValue, open]);

  const handleChange = (field: keyof Developer) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({
      ...prev,
      [field]: field === "experience_years" ? Number(e.target.value) : e.target.value,
    }));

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
      <DialogTitle sx={{ fontWeight: 700 }}>{initialValue ? "Edit Developer" : "Add Developer"}</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid item xs={12}>
            <TextField label="Full name" fullWidth required value={form.name || ""} onChange={handleChange("name")} />
          </Grid>
          <Grid item xs={12}>
            <TextField label="Email" type="email" fullWidth required value={form.email || ""} onChange={handleChange("email")} />
          </Grid>
          <Grid item xs={6}>
            <TextField label="Designation" fullWidth value={form.designation || ""} onChange={handleChange("designation")} />
          </Grid>
          <Grid item xs={6}>
            <TextField label="Team" fullWidth value={form.team || ""} onChange={handleChange("team")} />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Experience (years)"
              type="number"
              fullWidth
              value={form.experience_years ?? ""}
              onChange={handleChange("experience_years")}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} color="inherit" disabled={saving}>
          Cancel
        </Button>
        <Button onClick={handleSave} variant="contained" disabled={saving || !form.name || !form.email}>
          {saving ? "Saving…" : initialValue ? "Save changes" : "Add developer"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeveloperDialog;
