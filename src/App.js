import './App.css';
import Login from './Components/Login'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SignUp from './Components/SignUp'
import NavBar from './Components/NavBar'
import ProfilePage from './Components/ProfilePage';
import MainLayout from './Components/MainLayout';
import ConfirmPopUp from './Components/ConfirmPopUp';
import DashboardPage from './Components/DashboardPage';
import Createactivity from './Components/Createactivity';
import ViewActivity from './Components/ViewActivity';
import ActivityCard from './Components/ActivityCard ';

import { createContext, useEffect, useState } from 'react';
import Cookies from 'js-cookie';

import useUserRefresh from './Components/UserReferesh';

export const MyContext = createContext()
const expiryInMinutes = 2;
function App() {
  let [email, setEmail] = useState("");
  let [userId, setUserId] = useState("");
  let [profilePictureUrl, setProfilePictureUrl] = useState("");
  let [name, setName] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [expiryTime, setExpiryTime] = useState(null);



  let BAG = {
    email,
    setEmail,
    userId,
    setUserId,
    profilePictureUrl,
    setProfilePictureUrl,
    name,
    setName,
    accessToken,
    setAccessToken,
    expiryTime,
    setExpiryTime,

  };



  useEffect(() => {
    const storedEmail = Cookies.get("userEmailId");
    const storedToken = Cookies.get("access_token");

    if (storedEmail && !email) setEmail(storedEmail);
    if (storedToken && !accessToken) {
      setAccessToken(storedToken);
      // Approximate expiryTime since cookies don’t store it
      const estimatedExpiry = new Date().getTime() + expiryInMinutes * 60 * 1000;
      setExpiryTime(estimatedExpiry);
    }
  }, [email, accessToken]);

  // Call the refresh hook
  useUserRefresh({
    email,
    accessToken,
    expiryTime,
    expiryInMinutes,
  });


  return (
    <div>
      <MyContext.Provider value={BAG}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />}> </Route>
            <Route path="/sign" element={<SignUp />}> </Route>
            <Route path="/navbar" element={<NavBar />}></Route>
            <Route path="/confirm" element={<ConfirmPopUp />}></Route>
            <Route
              path="/profilepage"
              element={
                <MainLayout>
                  <ProfilePage />

                </MainLayout>
              }
            />

            <Route
              path="/dashboard"
              element={
                <MainLayout>
                  <DashboardPage />

                </MainLayout>
              }
            />

            <Route
              path="/createactivity"
              element={
                <MainLayout>
                  <Createactivity />

                </MainLayout>
              }
            />
            <Route
              path="/viewActivity/:activityId"
              element={
                <MainLayout>
                  <ViewActivity />

                </MainLayout>
              }
            />

            <Route
              path="/activity"
              element={
                <MainLayout>
                  <ActivityCard />

                </MainLayout>
              }
            />
          </Routes>


        </BrowserRouter>
      </MyContext.Provider>
    </div>
  );
}

export default App;
