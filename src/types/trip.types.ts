export interface CreateTripPayload {
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  tripType: "solo" | "couple" | "family" | "group";
  budget?: number;
  interests: string[];
  vibe: string;
}

export interface Trip extends CreateTripPayload {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface TripResponse {
  trip: Trip;
}
