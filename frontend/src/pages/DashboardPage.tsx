import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Grid,
  Card,
  Typography,
  Button,
  Avatar,
  Stack,
  Skeleton,
} from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RTooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import GroupRoundedIcon from "@mui/icons-material/GroupRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import ForumRoundedIcon from "@mui/icons-material/ForumRounded";
import DataObjectRoundedIcon from "@mui/icons-material/DataObjectRounded";
import CloudDoneRoundedIcon from "@mui/icons-material/CloudDoneRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import UploadFileRoundedIcon from "@mui/icons-material/UploadFileRounded";
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import CommitRoundedIcon from "@mui/icons-material/CommitRounded";
import BugReportRoundedIcon from "@mui/icons-material/BugReportRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import KpiCard from "../components/common/KpiCard";
import { tokens } from "../theme";
import { useAuth } from "../hooks/useAuth";
import { getProjects } from "../api/projects";
import { getDevelopers } from "../api/developers";
import { getDocuments } from "../api/documents";
import type { Project, Developer, DocumentItem } from "../types";

const PIE_COLORS = [tokens.primary, tokens.info, tokens.warning, tokens.success, tokens.error];

const ACTIVITY = [
  { id: 1, icon: CommitRoundedIcon, text: "New commit indexed in payment-service", time: "5m ago" },
  { id: 2, icon: ForumRoundedIcon, text: "AI Chat resolved a question about auth flow", time: "22m ago" },
  { id: 3, icon: BugReportRoundedIcon, text: "Bug #482 marked as resolved by Team Alpha", time: "1h ago" },
  { id: 4, icon: UploadFileRoundedIcon, text: "3 architecture docs uploaded to Orion", time: "3h ago" },
  { id: 5, icon: RocketLaunchRoundedIcon, text: "Order Service deployed to production", time: "Yesterday" },
];

function groupByStatus<T>(items: T[], getter: (item: T) => string | undefined) {
  const map = new Map<string, number>();
  items.forEach((item) => {
    const key = getter(item) || "Unknown";
    map.set(key, (map.get(key) || 0) + 1);
  });
  return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
}

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [projects, setProjects] = useState<Project[]>([]);
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.allSettled([getProjects(), getDevelopers(), getDocuments()]).then((results) => {
      if (cancelled) return;
      const [p, d, doc] = results;
      setProjects(p.status === "fulfilled" ? p.value : []);
      setDevelopers(d.status === "fulfilled" ? d.value : []);
      setDocuments(doc.status === "fulfilled" ? doc.value : []);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const projectStatusData = useMemo(
    () => groupByStatus(projects, (p) => p.status),
    [projects]
  );
  const developerTeamData = useMemo(() => {
    const grouped = groupByStatus(developers, (d) => d.team);
    return grouped.length ? grouped : [{ name: "No data", value: 0 }];
  }, [developers]);
  const knowledgeSourceData = useMemo(() => {
    const grouped = groupByStatus(documents, (d) => d.file_type);
    return grouped.length ? grouped : [{ name: "No data", value: 0 }];
  }, [documents]);

  const indexedCount = documents.filter((d) => d.indexed || d.status === "indexed").length;

  const kpis = [
    { label: "Projects", value: projects.length, icon: FolderRoundedIcon, accent: tokens.primary },
    { label: "Developers", value: developers.length, icon: GroupRoundedIcon, accent: tokens.info },
    { label: "Documents", value: documents.length, icon: DescriptionRoundedIcon, accent: tokens.warning },
    { label: "AI Conversations", value: "—", icon: ForumRoundedIcon, accent: tokens.success },
    { label: "Indexed Files", value: indexedCount, icon: DataObjectRoundedIcon, accent: tokens.primary },
    { label: "Repository Status", value: "Healthy", icon: CloudDoneRoundedIcon, accent: tokens.success },
  ];

  const quickActions = [
    { label: "Start AI Chat", icon: ChatBubbleOutlineRoundedIcon, onClick: () => navigate("/chat") },
    { label: "Upload Document", icon: UploadFileRoundedIcon, onClick: () => navigate("/documents") },
    { label: "Add Project", icon: AddRoundedIcon, onClick: () => navigate("/projects") },
    { label: "Add Developer", icon: PersonAddAlt1RoundedIcon, onClick: () => navigate("/developers") },
  ];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* Welcome */}
      <Box>
        <Typography variant="h4">
          Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""} 👋
        </Typography>
        <Typography variant="body2" sx={{ mt: 0.5 }}>
          Here's what's happening across your engineering knowledge base today.
        </Typography>
      </Box>

      {/* KPIs */}
      <Grid container spacing={2}>
        {kpis.map((kpi) => (
          <Grid item xs={12} sm={6} lg={4} xl={2} key={kpi.label}>
            <KpiCard {...kpi} loading={loading} />
          </Grid>
        ))}
      </Grid>

      {/* Charts */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 2.5, height: 320 }}>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Project Status
            </Typography>
            {loading ? (
              <Skeleton variant="rounded" height={240} />
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={projectStatusData} dataKey="value" nameKey="name" innerRadius={0} outerRadius={80}>
                    {projectStatusData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <RTooltip contentStyle={{ background: tokens.surfaceElevated, border: `1px solid ${tokens.border}`, borderRadius: 10 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ p: 2.5, height: 320 }}>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Developer Distribution
            </Typography>
            {loading ? (
              <Skeleton variant="rounded" height={240} />
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={developerTeamData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={tokens.border} vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: tokens.textSecondary }} />
                  <YAxis tick={{ fontSize: 11, fill: tokens.textSecondary }} allowDecimals={false} />
                  <RTooltip contentStyle={{ background: tokens.surfaceElevated, border: `1px solid ${tokens.border}`, borderRadius: 10 }} />
                  <Bar dataKey="value" fill={tokens.primary} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ p: 2.5, height: 320 }}>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Knowledge Sources
            </Typography>
            {loading ? (
              <Skeleton variant="rounded" height={240} />
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={knowledgeSourceData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={2}>
                    {knowledgeSourceData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <RTooltip contentStyle={{ background: tokens.surfaceElevated, border: `1px solid ${tokens.border}`, borderRadius: 10 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Card>
        </Grid>
      </Grid>

      {/* Activity + Quick actions */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={7}>
          <Card sx={{ p: 2.5 }}>
            <Typography variant="subtitle1" sx={{ mb: 2 }}>
              Recent Activity
            </Typography>
            <Stack spacing={0}>
              {ACTIVITY.map((a, i) => {
                const Icon = a.icon;
                return (
                  <Box key={a.id} sx={{ display: "flex", gap: 1.5, position: "relative", pb: i === ACTIVITY.length - 1 ? 0 : 2.5 }}>
                    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <Avatar sx={{ width: 28, height: 28, bgcolor: tokens.primaryMuted }}>
                        <Icon sx={{ fontSize: 15, color: tokens.primary }} />
                      </Avatar>
                      {i !== ACTIVITY.length - 1 && (
                        <Box sx={{ width: "1px", flex: 1, bgcolor: tokens.border, my: 0.5 }} />
                      )}
                    </Box>
                    <Box sx={{ pb: 1 }}>
                      <Typography variant="body2" sx={{ color: tokens.textPrimary }}>
                        {a.text}
                      </Typography>
                      <Typography variant="caption">{a.time}</Typography>
                    </Box>
                  </Box>
                );
              })}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card sx={{ p: 2.5, height: "100%" }}>
            <Typography variant="subtitle1" sx={{ mb: 2 }}>
              Quick Actions
            </Typography>
            <Grid container spacing={1.5}>
              {quickActions.map((qa) => {
                const Icon = qa.icon;
                return (
                  <Grid item xs={6} key={qa.label}>
                    <Button
                      fullWidth
                      onClick={qa.onClick}
                      variant="outlined"
                      sx={{
                        flexDirection: "column",
                        gap: 1,
                        py: 2.5,
                        height: "100%",
                        borderColor: tokens.border,
                      }}
                    >
                      <Icon sx={{ fontSize: 22, color: tokens.primary }} />
                      <Typography variant="body2" sx={{ color: tokens.textPrimary, fontWeight: 600 }}>
                        {qa.label}
                      </Typography>
                    </Button>
                  </Grid>
                );
              })}
            </Grid>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
