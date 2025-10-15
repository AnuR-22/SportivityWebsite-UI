
// import { useEffect } from "react";

// const useUserRefresh = ({ email, accessToken, expiryTime, expiryInMinutes }) => {
//   useEffect(() => {
//     if (!email || !accessToken || !expiryTime) return;

//     // Function to refresh the access token
//     const refreshAccessToken = async () => {
//       try {
//         const currentToken = getCookie("access_token"); // Get the latest token
//         const response = await fetch("https://localhost:7096/api/Auth/RefreshToken", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ emailAddress: email, token: currentToken }),
//         });

//         const data = await response.json();
//         console.log("Refresh token response:", data);

//         if (data.success && data.data?.accessToken) {
//           const newToken = data.data.accessToken;
//           const newExpiryTime = new Date().getTime() + expiryInMinutes * 60 * 1000;
//           const expiryDate = new Date(newExpiryTime).toUTCString();

//           // Clear existing cookie and set new one
//           document.cookie = "access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
//           document.cookie = `access_token=${newToken}; expires=${expiryDate}; path=/; secure; samesite=strict`;



//           // Schedule the next refresh
//           const nextRefreshIn = expiryInMinutes * 60 * 1000 - 60 * 1000;
//           setTimeout(refreshAccessToken, nextRefreshIn);
//         }
//       } catch (err) {
//         console.error("Error refreshing token:", err);
//       }
//     };

//     // Function to get the cookie by name
//     const getCookie = (name) => {
//       const value = `; ${document.cookie}`;
//       const parts = value.split(`; ${name}=`);
//       if (parts.length === 2) return parts.pop().split(';').shift();
//       return null;
//     };

//     // Set the initial refresh time
//     const now = new Date().getTime();
//     const timeUntilRefresh = expiryTime - now - 60 * 1000;

//     // Function to reset the refresh timer on user activity
//     const resetRefreshTimer = () => {
//       clearTimeout(refreshTimerId); // Clear the previous timer
//       refreshTimerId = setTimeout(refreshAccessToken, timeUntilRefresh); // Set a new timer
//     };

//     // Add mouse movement event listener to reset timer on activity
//     const handleUserActivity = () => {
//       resetRefreshTimer(); // Reset the timer on mouse move or any user activity
//     };

//     // Add mousemove event to detect user activity
//     window.addEventListener("mousemove", handleUserActivity);
//     window.addEventListener("click", handleUserActivity);
//     window.addEventListener("keydown", handleUserActivity); // Optional: keyboard activity as well

//     // Start the initial refresh timer
//     let refreshTimerId = setTimeout(refreshAccessToken, timeUntilRefresh);

//     // Cleanup event listeners and timers on unmount
//     return () => {
//       clearTimeout(refreshTimerId); // Cleanup timer
//       window.removeEventListener("mousemove", handleUserActivity);
//       window.removeEventListener("click", handleUserActivity);
//       window.removeEventListener("keydown", handleUserActivity);
//     };
//   }, [email, accessToken, expiryTime, expiryInMinutes]);
// };

// export default useUserRefresh;
//------------------------------------
import { useEffect } from "react";

// Helper to manage user interaction events
const addUserInteractionListeners = (onUserActivity) => {
  const events = ["click", "mousemove", "mousedown", "keydown", "scroll", "touchstart"];

  events.forEach(event => {
    window.addEventListener(event, onUserActivity, { passive: true });
  });

  return () => {
    events.forEach(event => {
      window.removeEventListener(event, onUserActivity);
    });
  };
};

const useUserRefresh = ({ email, accessToken, expiryTime, expiryInMinutes }) => {
  useEffect(() => {
    if (!email || !accessToken || !expiryTime) return;

    let refreshTimerId;
    let inactivityTimerId;

    // Helper to get cookie by name
    const getCookie = (name) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop().split(';').shift();
      return null;
    };

    // Function to refresh the access token
    const refreshAccessToken = async () => {
      try {
        const currentToken = getCookie("access_token");
        const response = await fetch("https://localhost:7096/api/Auth/RefreshToken", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ emailAddress: email, token: currentToken }),
        });

        const data = await response.json();
        console.log("Refresh token response:", data);

        if (data.success && data.data?.accessToken) {
          const newToken = data.data.accessToken;
          const newExpiryTime = new Date().getTime() + expiryInMinutes * 60 * 1000;
          const expiryDate = new Date(newExpiryTime).toUTCString();

          // Clear existing cookie and set new one
          document.cookie = "access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
          document.cookie = `access_token=${newToken}; expires=${expiryDate}; path=/; secure; samesite=strict`;

          // Schedule the next refresh
          scheduleRefresh();
        }
      } catch (err) {
        console.error("Error refreshing token:", err);
      }
    };

    // Function to schedule token refresh
    const scheduleRefresh = () => {
      clearTimeout(refreshTimerId);
      const nextRefreshIn = expiryInMinutes * 60 * 1000 - 60 * 1000; // refresh 1 min before expiry
      refreshTimerId = setTimeout(refreshAccessToken, nextRefreshIn);
    };

    // Function to handle session expiration due to inactivity
    const handleSessionTimeout = () => {
      alert("Session expired due to inactivity.");
      window.location.href = "/"; // Redirect to login page
    };

    // Function to reset inactivity timer
    const resetInactivityTimer = () => {
      clearTimeout(inactivityTimerId);
      inactivityTimerId = setTimeout(handleSessionTimeout, expiryInMinutes * 240 * 1000);
    };

    // Main function that handles user activity
    const handleUserActivity = () => {
      console.log("User interacted with the app.");
      resetInactivityTimer(); // Reset inactivity timer
      scheduleRefresh();      // Also reset refresh timer if needed
    };

    // Start initial timers
    resetInactivityTimer();
    scheduleRefresh();

    // Add user interaction listeners
    const removeUserInteractionListeners = addUserInteractionListeners(handleUserActivity);

    // Clean up on unmount
    return () => {
      clearTimeout(refreshTimerId);
      clearTimeout(inactivityTimerId);
      removeUserInteractionListeners();
    };
  }, [email, accessToken, expiryTime, expiryInMinutes]);
};

export default useUserRefresh;
