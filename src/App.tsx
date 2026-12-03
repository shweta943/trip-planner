import { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import GenerateTrip from "./pages/GenerateTrip";
import Home from "./pages/Home";
import LoaderAnimation from "./components/UI/LoaderAnimation";
import SnackBar from "./components/UI/SnackBar";
import Navbar from "./components/Navbar/Navbar";
import useAuth from "./hooks/useAuth";
import PrivateRoute from "./components/Routes/PrivateRoute";
import TripDetails from "./pages/TripDetails";

const App = () => {
  const { user, loading } = useAuth();
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "info" | "warning";
  }>({
    open: false,
    message: "",
    severity: "error",
  });

  const showSnackbar = (
    message: string,
    severity: "success" | "error" | "info" | "warning" = "info",
  ) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleClose = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <Router>
      {loading ? (
        <LoaderAnimation />
      ) : (
        <>
          <Navbar showSnackbar={showSnackbar} />
          <Routes>
            <Route path="/" element={<Home showSnackbar={showSnackbar} />} />
            <Route element={<PrivateRoute loading={loading} user={user} />}>
              <Route path="/generate-trip" element={<GenerateTrip />} />
              <Route path="/trips/:tripId" element={<TripDetails />} />
            </Route>
          </Routes>

          <SnackBar
            open={snackbar.open}
            handleClose={handleClose}
            messageToShow={snackbar.message}
            severity={snackbar.severity}
          />
        </>
      )}
    </Router>
  );
};
export default App;
