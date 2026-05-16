import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import NotificationsPage from "./page/NotificationsPage";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#4f8cff",
    },
    secondary: {
      main: "#ff4fa3",
    },
    background: {
      default: "#0b1020",
      paper: "#111827",
    },
    text: {
      primary: "#ffffff",
      secondary: "#b7c3ff",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Arial", sans-serif',
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NotificationsPage />
    </ThemeProvider>
  );
}