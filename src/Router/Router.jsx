import Home from "../Pages/Home/Home";
import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root";
import ErrorPage from "../Pages/ErrorPages/ErrorPages";
import Feed from "../Pages/Feed/Feed";
import AuthLayOut from "../Layout/AuthLayOut";
import Login from "../Pages/Authentication/Login/Login";
import Register from "../Pages/Authentication/Register/Register";
import PrivateRoutes from "../routes/PrivateRoutes";
import DashBoardLayout from "../Layout/DashBoardLayout";


import Classroom from "../Pages/Dashboard/Classroom/Classroom";
import MyClasses from "../Pages/Dashboard/MyClasses/MyClasses";
import Profile from "../Pages/Profile/Profile";
import Settings from "../Pages/Settings/Settings";
import CSE from "../Pages/Academic/Departments/CSE/CSE";
import SWE from "../Pages/Academic/Departments/SWE/SWE";
import Overview from "../Pages/Academic/Sections/Overview";
import Admission from "../Pages/Academic/Sections/Admission";
import MessageFromHead from "../Pages/Academic/Departments/Sidebar/MessageFromHead";
import BSc from "../Pages/Academic/Departments/Sidebar/BSc";
import Faculty from "../Pages/Academic/Departments/Sidebar/Faculty";
import FacultyDetails from "../Pages/Academic/Departments/Sidebar/FacultyDetails";
import EEE from "../Pages/Academic/Departments/EEE/EEE";
import ECO from "../Pages/Academic/Departments/ECO/ECO";
import ENG from "../Pages/Academic/Departments/ENG/ENG";
import LLB from "../Pages/Academic/Departments/LLB/LLB";
import About from "../Pages/About/About";
import TodaysBus from "../Pages/Dashboard/BUS/TodaysBus";
import Routeen from "../Pages/Dashboard/Routeen/Routeen";
import Notice from "../Pages/Dashboard/Notice/Notice";
import UserProfile from "../Pages/Dashboard/USerProfile/UserProfile";
import BBA from "../Pages/Academic/Departments/BBA/BBA";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      { index: true, element: <Home /> },
      {
  path: "/feed",
  element: <Feed />,
},
      {
  path: "/profile",
  element: <Profile></Profile>,
},
  {
  path: "/Settings",
  element: <Settings></Settings>,
},
  {
  path: "/about",
  element: <About></About>,
},
 {
path: "cse",
element: <CSE />,
children: [
  {index: true , element: <Overview></Overview>},
  {path: "overview" , element: <Overview></Overview>},
  
  {path : "message", element: <MessageFromHead></MessageFromHead>},
  {path : "admission", element: <Admission></Admission>},
  {path : "bsc", element: <BSc></BSc>},
   {path : "faculty", element: <Faculty></Faculty>},
{ path: "facultydetails/:id", element: <FacultyDetails /> },
],
},

 {
  path: "swe",
  element: <SWE></SWE>,
  children: [
  {index: true , element: <Overview></Overview>},
   {path: "overview" , element: <Overview></Overview>},
  {path : "message", element: <MessageFromHead></MessageFromHead>},
  {path : "admission", element: <Admission></Admission>},
  {path : "bsc", element: <BSc></BSc>},
  {path : "faculty", element: <Faculty></Faculty>},
{ path: "facultydetails/:id", element: <FacultyDetails /> },
],
},
 {
  path: "eee",
  element: <EEE></EEE>,
  children: [
  {index: true , element: <Overview></Overview>},
   {path: "overview" , element: <Overview></Overview>},
  {path : "message", element: <MessageFromHead></MessageFromHead>},
  {path : "admission", element: <Admission></Admission>},
  {path : "bsc", element: <BSc></BSc>},
  {path : "faculty", element: <Faculty></Faculty>},
{ path: "facultydetails/:id", element: <FacultyDetails /> },
],
},
 {
  path: "eco",
  element: <ECO></ECO>,
  children: [
  {index: true , element: <Overview></Overview>},
   {path: "overview" , element: <Overview></Overview>},
  {path : "message", element: <MessageFromHead></MessageFromHead>},
  {path : "admission", element: <Admission></Admission>},
  {path : "bsc", element: <BSc></BSc>},
  {path : "faculty", element: <Faculty></Faculty>},
{ path: "facultydetails/:id", element: <FacultyDetails /> },
],
},
 {
  path: "eng",
  element: <ENG></ENG>,
  children: [
  {index: true , element: <Overview></Overview>},
   {path: "overview" , element: <Overview></Overview>},
  {path : "message", element: <MessageFromHead></MessageFromHead>},
  {path : "admission", element: <Admission></Admission>},
  {path : "bsc", element: <BSc></BSc>},
  {path : "faculty", element: <Faculty></Faculty>},
{ path: "facultydetails/:id", element: <FacultyDetails /> },
],
},
 {
  path: "llb",
  element: <LLB></LLB>,
  children: [
  {index: true , element: <Overview></Overview>},
   {path: "overview" , element: <Overview></Overview>},
  {path : "message", element: <MessageFromHead></MessageFromHead>},
  {path : "admission", element: <Admission></Admission>},
  {path : "bsc", element: <BSc></BSc>},
  {path : "faculty", element: <Faculty></Faculty>},
{ path: "facultydetails/:id", element: <FacultyDetails /> },
],
},
 {
  path: "bba",
  element: <BBA></BBA>,
  children: [
  {index: true , element: <Overview></Overview>},
   {path: "overview" , element: <Overview></Overview>},
  {path : "message", element: <MessageFromHead></MessageFromHead>},
  {path : "admission", element: <Admission></Admission>},
  {path : "bsc", element: <BSc></BSc>},
  {path : "faculty", element: <Faculty></Faculty>},
{ path: "facultydetails/:id", element: <FacultyDetails /> },
],
},
   
],
  },
 
 {
        path: '/',
        Component: AuthLayOut,
        children: [
          {path: "login", 
            Component: Login,
          },
          {path: "register", 
            Component: Register,
          }
        ]
      },
      {
        path: "/my-activities",
        element: <PrivateRoutes>
          <DashBoardLayout></DashBoardLayout>
          </PrivateRoutes>,
          children: [  
            {
              path : 'userProfile',
             Component : <UserProfile></UserProfile>,
            },
            {
              index : 'classroom',
             Component : Classroom,
            },
             {
              path : 'MyClasses',
             Component : MyClasses,
            }
            //  {
            //   path : 'ManageUSer',
            //  Component : ManageUSer,
            // }
             ,{
              path : 'TodaysBus',
             Component : TodaysBus,
            },
             {
              path : 'Routeen',
             Component : Routeen,
            },
             {
              path : 'Notices',
             Component : Notice,
            }

          ]
      }
    ])




     