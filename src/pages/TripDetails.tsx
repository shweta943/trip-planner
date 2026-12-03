import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { apiClient } from "../config/backendAPI/apiClient";
import type { TripResponse } from "../types/trip.types";

const TripDetails = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const tripQuery = useQuery({
    queryKey: ["trip", tripId],
    queryFn: () => apiClient<TripResponse>(`/api/trips/${tripId}`),
    enabled: Boolean(tripId),
  });

  if (tripQuery.isPending) {
    return (
      <Box display="flex" justifyContent="center" mt={12}>
        <CircularProgress aria-label="Loading trip" />
      </Box>
    );
  }

  if (tripQuery.isError) {
    return (
      <Alert severity="error" sx={{ maxWidth: 720, mx: "auto", mt: 12 }}>
        {tripQuery.error instanceof Error
          ? tripQuery.error.message
          : "Unable to load this trip."}
      </Alert>
    );
  }

  const trip = tripQuery.data.trip;

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", p: { xs: 2, md: 5 }, mt: 10 }}>
      <Paper elevation={1} sx={{ p: { xs: 3, md: 5 }, borderRadius: 3 }}>
        <Typography variant="overline" color="text.secondary">
          Saved trip
        </Typography>
        <Typography variant="h4" component="h1" fontWeight={700} gutterBottom>
          {trip.destination}
        </Typography>
        <Stack spacing={1.5}>
          <Typography>
            <strong>Dates:</strong> {trip.startDate} – {trip.endDate}
          </Typography>
          <Typography>
            <strong>Travelers:</strong> {trip.travelers} · {trip.tripType}
          </Typography>
          {trip.budget !== undefined && (
            <Typography>
              <strong>Budget:</strong> ₹{trip.budget.toLocaleString("en-IN")}
            </Typography>
          )}
          <Typography>
            <strong>Vibe:</strong> {trip.vibe || "Not specified"}
          </Typography>
          <Box>
            <Typography component="span" fontWeight={700} mr={1}>
              Interests:
            </Typography>
            {trip.interests.length > 0 ? (
              <Stack
                direction="row"
                gap={1}
                flexWrap="wrap"
                display="inline-flex"
              >
                {trip.interests.map((interest) => (
                  <Chip key={interest} label={interest} size="small" />
                ))}
              </Stack>
            ) : (
              <Typography component="span">Not specified</Typography>
            )}
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default TripDetails;
