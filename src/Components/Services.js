import React from "react";
import { useNavigate } from "react-router-dom";
import { FcPrint } from "react-icons/fc";
import { SiGoogleforms, SiDatabricks } from "react-icons/si";


function Services({ category, isLoggedIn }) {

  // console.log(category)
  // console.log("category")

  const navigate = useNavigate();

  const clickAccOpen = () => {
     if (category === "Director") {
      navigate("/director");
    } else if (category === "Project Manager") {
      navigate("/pm");
    } else if (category === "Head") {
      navigate("/head");
    } else if (category === "Project Scientist") {
      navigate("/accountOpen");
    }
     else if (category === "System Administrator") {
      navigate("/systemadmin");
    }
  }

  const clickPrint = () => {
     if (category === "Director") {
      // navigate("/director");
    } else if (category === "Project Manager") {
      navigate("/pmprint");
    } else if (category === "Head") {
      navigate("/headprint");
    } else if (category === "Project Scientist") {
      navigate("/printform");
    }
     else if (category === "System Administrator") {
      navigate("/sysadminprint");
    }
  }
  return (
    <>
      <div className="App">
        <div className="container-fluid px-4  w-75 " >
          <div className="card shadow p-3 mb-3">
            <div className="row d-flex justify-content-around pb-2">
                <h1 className="pt-2">Services</h1>
              <div className="col-3 d-flex flex-column align-items-center card shadow p-3 mb-3 bg-white rounded" onClick={clickAccOpen}>
                <SiGoogleforms />
              Request Form For Account Opneing 
              </div>
              <div className="col-3 d-flex flex-column align-items-center card shadow p-3 mb-3 bg-white rounded" onClick={clickPrint}>
              <FcPrint />
              Request Form For Printer
              </div>
              <div className="col-3 d-flex flex-column align-items-center card shadow p-3 mb-3 bg-white rounded">
              <SiDatabricks />
              Request Form For Data Migration

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Services;
