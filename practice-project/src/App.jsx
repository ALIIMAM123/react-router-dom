import { useEffect, useLayoutEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Welcome from "./pages/Welcome";
import RoleAllocation from "./pages/RoleAllocation";
import RoleAcceptance from "./pages/RoleAcceptance";
import RoleClarity from "./pages/RoleClarity";
import Profile from "./pages/Profile";
import RoleClarityLayout from "./Layouts/RoleClarityLayout";
import DashboardWrapper from "./components/DashboardWrapper";
import RoleClaritySection from "./components/RoleClaritySection";
import ReportOverview from "./pages/ReportOverview";
import { Counter } from "./features/counter/counter";
import JobDashboard from "./pages/jobDashboard/JobDashboard";
import JobLogin from "./pages/jobDashboard/JobLogin";
import ProtectedRoute from "./protectedRoute/ProtectedRoute";
import Dashboard from "./pages/jobDashboard/JobDashboard";
import Navbar from "./components/Navbar/Navbar";
import NewDashboard from "./pages/jobDashboard/NewDashboard";
import NewDashboardLayout from "./Layouts/NewDashboardLayout";

// function App() {
//   return (
//     <>
//       <Router>
//         <Routes>
//           <Route path="/login" element={<Login />} />
//           <Route path="/" element={<Welcome />} />
//           <Route path="/profile" element={<Profile />} />
//           <Route path="/counter" element={<Counter />} />
//           <Route path="/rc/role-allocation" element={<RoleAllocation />} />
//           <Route
//             path="/bcg-bom/role-acceptance/getkra-details/:empId"
//             element={<RoleAcceptance />}
//           />
//           {/* <Route element={<RoleClarityLayout />}>
//           <Route path="/bcg-bom/role-acceptance/getkra-details/:empId" element={<RoleAcceptance />}>
//           <Route path=":sectionId" element={<RoleClaritySection />} />
//           </Route>
//         </Route> */}

//           {/* ✅ Proper nested structure for Role Clarity */}
//           {/* <Route element={<RoleClarityLayout />}>
//           <Route path="/rc/role-clarity" element={<DashboardWrapper />}>
//             <Route path=":sectionId" element={<RoleClaritySection />} />
//           </Route>
//         </Route> */}
//           <Route path="/rc/role-clarity" element={<RoleClarityLayout />}>
//             <Route index element={<ReportOverview />} />{" "}
//             {/* renders for /rc/role-clarity */}
//             <Route path="overview" element={<ReportOverview />} />{" "}
//             {/* renders for /rc/role-clarity/overview */}
//             <Route path=":sectionId" element={<RoleClaritySection />} />
//           </Route>

//           {/* JOB DASHBOARD  */}
//           <Route path='/loginJob' element={<JobLogin />} /> 
//           <Route path = '/JobDashboard' element={<JobDashboard />} />
//         </Routes>
//       </Router>
//     </>
//   );
// }

// export default App;


// =============================  Protected Route ==================== 


const AppRoutes = () => {
  const [showNavbar,setShowNavbar] = useState(false)
    const  location = useLocation();
  console.log(location ,'localiton')

  useLayoutEffect(() => {
       if(location.pathname === '/login'){
         setShowNavbar(false)
       }else{
        setShowNavbar(true)
       }
  },[location.pathname])
return (
    <>
       {showNavbar &&  <Navbar/>}
        <Routes>
          {/* Public */}
          <Route path="/login" element={<JobLogin />} />
          <Route path="/" element={<Welcome />} />
          {/* Private Routes */}
          <Route element={<ProtectedRoute />}  >
          <Route path = '/dashboard' element={<Dashboard />} />
          </Route>
          {/* <Route path='/new-dashboard' element={<NewDashboard />} />
           <Route path="/rc/role-clarity" element={<RoleClarityLayout />}>
                     <Route index element={<ReportOverview />} />{" "}
          <Route path="overview" element={<ReportOverview />} />{" "}
           <Route path=":sectionId" element={<RoleClaritySection />} />
        </Route> */}
        {/* <Route path = 'new-dashboard' element={<NewDashboard />} /> */}
        <Route path='/new-dashboard' element={<NewDashboardLayout />} >
           
        </Route>
        </Routes>

    </>
)
}

function App() {
  return (
    <Router>
    < AppRoutes />
    </Router>
   );
}

export default App;
