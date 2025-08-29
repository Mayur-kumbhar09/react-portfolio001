import React, { useState } from "react";
import Portfolio from "./compo/home/Portfolio";
import { Box, Typography, CssBaseline } from "@mui/material";
const App = () => {
  const [showOverlay, setShowOverlay] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowOverlay(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <CssBaseline />
      {showOverlay ? (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            bgcolor: "#000",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1300,
            flexDirection: "column",
          }}
        >
          <Typography variant="h4">🚧 Under Construction</Typography>
          <Typography variant="body1">
            You can preview limited parts of the site.
          </Typography>
        </Box>
      ) : (
        <Portfolio />
      )}
    </>
  );
};

export default App;
