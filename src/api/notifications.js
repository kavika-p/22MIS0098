import axios from "axios";

const TOKEN = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrYXZpa2EucDIwMjJAdml0c3R1ZGVudC5hYy5pbiIsImV4cCI6MTc3ODkzNDMyMiwiaWF0IjoxNzc4OTMzNDIyLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZThiODkyODYtZDRlNi00Nzg1LTg0OWQtYmQwNWY1OTRkM2RjIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoia2F2aWthIHAiLCJzdWIiOiJlZjk2YzBiNy1jODlkLTQzMDYtODFiNC0wNTVlMTY5NDcwMmQifSwiZW1haWwiOiJrYXZpa2EucDIwMjJAdml0c3R1ZGVudC5hYy5pbiIsIm5hbWUiOiJrYXZpa2EgcCIsInJvbGxObyI6IjIybWlzMDA5OCIsImFjY2Vzc0NvZGUiOiJTZkZ1V2ciLCJjbGllbnRJRCI6ImVmOTZjMGI3LWM4OWQtNDMwNi04MWI0LTA1NWUxNjk0NzAyZCIsImNsaWVudFNlY3JldCI6ImNzeXFKdnl2cVJLZWFxWlYifQ.VB67Y1Km2rYq47Aj0Qt51AaR2dc3oZmScM7x6YXpg24`
  .replace(/\s+/g, "");

export const getNotifications = async (limit = 10, page = 1, type = "") => {
  const response = await axios.get("/evaluation-service/notifications", {
    params: {
      limit,
      page,
      notification_type: type || undefined,
    },
    headers: {
      Authorization: `Bearer ${TOKEN}`,
    },
  });

  return response.data.notifications || [];
};