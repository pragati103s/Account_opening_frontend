import React, {useState} from 'react';
import "./App.css";
import Account_opening_form from "./Components/Account_opening_form";
import Header from "./Components/Header";
import Director from "./Components/Director";
import "bootstrap/dist/css/bootstrap.min.css";
import Headapproval from "./Components/Headapproval";
import Pmapproval from "./Components/Pmapproval";
import {  Route, Routes, BrowserRouter} from 'react-router-dom';  //BrowserRouter,
import Login from "./Components/Login";

import Registration from "./Components/Registration";
import SystemAdmin from './Components/SystemAdmin';
import CreateUserPas from './Components/CreateUserPas';
import Services from './Components/Services';
import Print_form from './Components/print_form/Print_form';
import Pmprint from './Components/print_form/Pmprint';
import Headprint from './Components/print_form/Headprint';
import Sysadminprint from './Components/print_form/Sysadminprint';




// Replace BrowserRouter with HashRouter
import { HashRouter  } from 'react-router-dom';



function App() {

  // pass username to component to get data
  const [user_name, setUser_name] = useState('');
  const [user_category, setUser_category] = useState('');

  // show which user is logged in
  const [user, setUser] = useState(null);
  const [category, setCategory] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (userName, userCategory) => {
    setUser_name(userName);
    setUser_category(userCategory);
    setUser(userName);
    setCategory(userCategory);
    setIsLoggedIn(true);
  };

   // Function to log out
   const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  console.log(category)
  return(
    <>
    
<Header user={user} isLoggedIn={isLoggedIn} ></Header>
{/* <Services></Services> */}
<BrowserRouter> 
 {/* <HashRouter>  */}
<Routes>
  <Route path="/" element={<Login  onLogin={handleLogin}   onLogout={handleLogout} />} ></Route>
  <Route path="/registration" element={<Registration></Registration>}></Route> 
  <Route path="/services" element={ <Services category={category} isLoggedIn={isLoggedIn}></Services>}></Route> 
   <Route path="/accountOpen" element={<Account_opening_form/>}></Route>
   <Route path="/director" element={<Director />}></Route>
  <Route path="/head" element={<Headapproval user_name={user_name} />}></Route>
  <Route path="/pm" element={<Pmapproval user_name={user_name}/>}   ></Route>
  <Route path="/systemadmin" element={<SystemAdmin />}   ></Route>
  <Route path="/createuserpas/:sid" element={<CreateUserPas />}   ></Route>

    {/* print form   */}
    <Route path="/printform" element={<Print_form/>}></Route>
    <Route path="/pmprint" element={<Pmprint user_name={user_name}/>}   ></Route>
    <Route path="/headprint" element={<Headprint user_name={user_name}/>}   ></Route>
    <Route path="/sysadminprint" element={<Sysadminprint user_name={user_name}/>}   ></Route>
</Routes> 
{/* </HashRouter>  */}
 </BrowserRouter> 


   
    </>
  )
}
export default App;
