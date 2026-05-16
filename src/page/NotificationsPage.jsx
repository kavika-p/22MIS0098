import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Stack,
  TextField,
  Typography,
  CircularProgress,
  Grid,
} from "@mui/material";
import { getNotifications } from "../api/notifications";

const TYPE_ORDER = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function priorityScore(item) {
  const typeScore = TYPE_ORDER[item.Type] || 0;
  const timeScore = new Date(item.Timestamp).getTime() || 0;
  return typeScore * 1000000000000 + timeScore;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);

  useEffect(() => {
    loadNotifications();
  }, []);

  async function loadNotifications() {
    try {
      setLoading(true);
      setError("");
      const data = await getNotifications(50, 1, "");
      setNotifications(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Could not load notifications. Check token and API access.");
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  }

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filteredNotifications = useMemo(() => {
    let list = [...notifications];

    if (typeFilter) {
      list = list.filter((item) => item.Type === typeFilter);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (item) =>
          item.Message?.toLowerCase().includes(q) ||
          item.Type?.toLowerCase().includes(q)
      );
    }

    list.sort((a, b) => priorityScore(b) - priorityScore(a));
    return list;
  }, [notifications, typeFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredNotifications.length / limit));

  const currentPageItems = filteredNotifications.slice(
    (page - 1) * limit,
    page * limit
  );

  useEffect(() => {
    setPage(1);
  }, [typeFilter, search, limit]);

  const cardStyle = {
    background: "linear-gradient(180deg, rgba(17,24,39,0.95), rgba(10,14,28,0.98))",
    border: "1px solid rgba(79,140,255,0.22)",
    borderRadius: 4,
    boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, rgba(79,140,255,0.18), transparent 30%), radial-gradient(circle at top right, rgba(255,79,163,0.15), transparent 25%), #0b1020",
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={3}>
          <Box
            sx={{
              p: 3,
              borderRadius: 4,
              background:
                "linear-gradient(135deg, rgba(79,140,255,0.18), rgba(255,79,163,0.10), rgba(255,255,255,0.03))",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Typography variant="h3" fontWeight={800} sx={{ color: "#ffffff" }}>
              Notifications
            </Typography>

          </Box>

          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Card sx={cardStyle}>
                <CardContent>
                  <Typography variant="body2" sx={{ color: "#b7c3ff" }}>
                    Total notifications
                  </Typography>
                  <Typography variant="h4" fontWeight={800} sx={{ color: "#ffffff" }}>
                    {notifications.length}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card sx={cardStyle}>
                <CardContent>
                  <Typography variant="body2" sx={{ color: "#b7c3ff" }}>
                    Unread
                  </Typography>
                  <Typography variant="h4" fontWeight={800} sx={{ color: "#4f8cff" }}>
                    {unreadCount}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card sx={cardStyle}>
                <CardContent>
                  <Typography variant="body2" sx={{ color: "#b7c3ff" }}>
                    Showing
                  </Typography>
                  <Typography variant="h4" fontWeight={800} sx={{ color: "#ff4fa3" }}>
                    {currentPageItems.length}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Card sx={cardStyle}>
            <CardContent>
              <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={2}
                alignItems={{ xs: "stretch", md: "center" }}
              >
                <TextField
                  fullWidth
                  label="Search message or type"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  sx={{
                    "& .MuiInputLabel-root": { color: "#b7c3ff" },
                    "& .MuiOutlinedInput-root": {
                      color: "#ffffff",
                      "& fieldset": { borderColor: "rgba(79,140,255,0.35)" },
                      "&:hover fieldset": { borderColor: "#4f8cff" },
                      "&.Mui-focused fieldset": { borderColor: "#ff4fa3" },
                    },
                  }}
                />

                <FormControl sx={{ minWidth: 180 }}>
                  <InputLabel sx={{ color: "#b7c3ff" }}>Type</InputLabel>
                  <Select
                    value={typeFilter}
                    label="Type"
                    onChange={(e) => setTypeFilter(e.target.value)}
                    sx={{
                      color: "#ffffff",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "rgba(79,140,255,0.35)",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#4f8cff",
                      },
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#ff4fa3",
                      },
                    }}
                  >
                    <MenuItem value="">All</MenuItem>
                    <MenuItem value="Placement">Placement</MenuItem>
                    <MenuItem value="Result">Result</MenuItem>
                    <MenuItem value="Event">Event</MenuItem>
                  </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 140 }}>
                  <InputLabel sx={{ color: "#b7c3ff" }}>Per page</InputLabel>
                  <Select
                    value={limit}
                    label="Per page"
                    onChange={(e) => setLimit(Number(e.target.value))}
                    sx={{
                      color: "#ffffff",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "rgba(79,140,255,0.35)",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#4f8cff",
                      },
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#ff4fa3",
                      },
                    }}
                  >
                    <MenuItem value={5}>5</MenuItem>
                    <MenuItem value={10}>10</MenuItem>
                    <MenuItem value={20}>20</MenuItem>
                  </Select>
                </FormControl>
              </Stack>
            </CardContent>
          </Card>

          {loading && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
              <CircularProgress sx={{ color: "#4f8cff" }} />
            </Box>
          )}

          {error && <Alert severity="error">{error}</Alert>}

          {!loading && !error && currentPageItems.length === 0 && (
            <Alert
              severity="info"
              sx={{
                backgroundColor: "rgba(79,140,255,0.10)",
                color: "#ffffff",
                border: "1px solid rgba(79,140,255,0.20)",
              }}
            >
              No notifications found.
            </Alert>
          )}

          <Stack spacing={2}>
            {currentPageItems.map((item) => (
              <Card key={item.ID} sx={cardStyle}>
                <CardContent>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    spacing={2}
                  >
                    <Box>
                      <Typography
                        variant="h6"
                        fontWeight={800}
                        sx={{ color: "#ffffff" }}
                      >
                        {item.Message}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "#b7c3ff", mt: 0.5 }}>
                        {item.Timestamp}
                      </Typography>
                    </Box>

                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      <Chip
                        label={item.Type}
                        sx={{
                          backgroundColor:
                            item.Type === "Placement"
                              ? "rgba(79,140,255,0.22)"
                              : item.Type === "Result"
                              ? "rgba(255,79,163,0.18)"
                              : "rgba(255,255,255,0.08)",
                          color: "#ffffff",
                          border: "1px solid rgba(255,255,255,0.12)",
                        }}
                      />
                      <Chip
                        label={item.isRead ? "Read" : "Unread"}
                        sx={{
                          backgroundColor: item.isRead
                            ? "rgba(255,255,255,0.08)"
                            : "rgba(79,140,255,0.24)",
                          color: "#ffffff",
                          border: "1px solid rgba(255,255,255,0.12)",
                        }}
                      />
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>

          {totalPages > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", pt: 1 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={(_, value) => setPage(value)}
                sx={{
                  "& .MuiPaginationItem-root": {
                    color: "#ffffff",
                    borderColor: "rgba(79,140,255,0.30)",
                  },
                  "& .Mui-selected": {
                    backgroundColor: "#4f8cff !important",
                    color: "#ffffff",
                  },
                }}
              />
            </Box>
          )}
        </Stack>
      </Container>
    </Box>
  );
}