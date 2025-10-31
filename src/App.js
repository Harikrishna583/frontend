import { BrowserRouter, Route, Routes } from "react-router-dom";
import ErrorPage from "./pages/ErrorPage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import TableDataPage from "./pages/TableDataPage";
import RouteScrollToTop from "./helper/RouteScrollToTop";
import HomePageEight from "./pages/HomePageEight";
import PrivateRoute from "./components/PrivateRoute"; // <-- Import it
import ChatMessagePage from "./pages/ChatMessagePage";
import User_healthprofile from "./pages/User_healthprofile";
import Clientdailydata_dashboard from "./pages/Clientdailydata_dashboard";
import Healthdata from "./pages/dailydata/Healthdata";
import Snacks from "./pages/dailydata/Snacks";
import Dietpics from "./pages/dailydata/Dietpics";
import Clientweeklydata_dashboard from "./pages/Clientweeklydata_dashboard";

import WeeklyForms from "./pages/weeklydata/WeeklyFormsPage";


//Coach Paths
import CoachSignInPage from './pages/coach/CoachSignInPage';
import CoachDashboard from "./pages/coach/CoachDashboard";
import CoachLoginHistory from "./pages/coach/CoachLoginHistory";
import CoachTotalUsers from "./pages/coach/CoachTotalUsers";
import CoachChat from "./pages/coach/CoachChat";

// Admim paths
import AdminSignInPage from "./pages/admin/setting/AdminSignInPage";
import AdminDashboard from "./pages/admin/dashboard/Dashboard";



function App() {
  return (
    <BrowserRouter>
      <RouteScrollToTop />
      <Routes>
        <Route exact path='/' element={<SignInPage />} />
        <Route exact path='/sign-up' element={<SignUpPage />} />
        <Route exact path='/coach-login' element={<CoachSignInPage />} />
        <Route exact path='/admin-login' element={<AdminSignInPage />} />
        

        


        {/* Protected Routes */}
        <Route
          exact
          path='/dashboard'
          element={
            <PrivateRoute>
              <HomePageEight />
            </PrivateRoute>
          }
        />
        

        <Route
          exact
          path='/user_healthprofile'
          element={
            <PrivateRoute>
              <User_healthprofile />
            </PrivateRoute>
          }
        />
        <Route
          exact
          path='/clientdailydata_dashboard'
          element={
            <PrivateRoute>
              <Clientdailydata_dashboard />
            </PrivateRoute>
          }
        />

<Route
          exact
          path='/healthdata'
          element={
            <PrivateRoute>
              <Healthdata />
            </PrivateRoute>
          }
        />


<Route
          exact
          path='/snacks'
          element={
            <PrivateRoute>
              <Snacks />
            </PrivateRoute>
          }
        />

<Route
          exact
          path='/dietpics'
          element={
            <PrivateRoute>
              <Dietpics />
            </PrivateRoute>
          }
        />

<Route
          exact
          path='/clientweeklydata_dashboard'
          element={
            <PrivateRoute>
              <Clientweeklydata_dashboard />
            </PrivateRoute>
          }
        />
        <Route
          exact
          path='/WeeklyForms'
          element={
            <PrivateRoute>
              <WeeklyForms />
            </PrivateRoute>
          }
        />

        <Route
          exact
          path='/chat-message'
          element={
            <PrivateRoute>
              <ChatMessagePage />
            </PrivateRoute>
          }
        />
        <Route
          exact
          path='/table-data'
          element={
            <PrivateRoute>
              <TableDataPage />
            </PrivateRoute>
          }
        />

          <Route
          exact
          path='/coach-dashboard'
          element={
            <PrivateRoute>
              <CoachDashboard />
            </PrivateRoute>
          }
        />
        <Route 
          exact
          path='/login-history'
          element={
            <PrivateRoute>
              <CoachLoginHistory />
            </PrivateRoute>
          }
        />
        <Route 
          exact
          path='/coach-users'
          element={
            <PrivateRoute>
              <CoachTotalUsers />
            </PrivateRoute>
          }
        />
        <Route 
          exact
          path='/coach-chat'
          element={
            <PrivateRoute>
              <CoachChat />
            </PrivateRoute>
          }
        />


        {/* Admin Routes */}
         <Route 
          exact
          path='/admin-dashboard'
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />


        



        

        <Route exact path='*' element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
