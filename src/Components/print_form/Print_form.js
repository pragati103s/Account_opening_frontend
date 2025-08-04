import React, { useState } from "react";

import "bootstrap/dist/css/bootstrap.min.css";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Select from "react-select";
import axios from "axios";

import CheckStatusPrint from "./Checkstausprint";

function Print_form() {

  const [requester_name, setName] = useState("");
  const [Designation, setDesignation] = useState("");
  const [Designation_value, setDesignation_value] = useState("");
  const [Project, setProject] = useState("");
  const [Project_value, setProject_value] = useState("");
  const [PrintDetail, setPrintDetail] = useState("");

  const [PageSize, setPageSize] = useState("");
  const [PageSize_value, setPageSize_value] = useState("");

  const [Division, setDivision] = useState("");
  const [Division_value, setDivision_value] = useState("");
  // const [acccount_opening_date, setAcccount_opening_date] = useState("");
  // const [acccount_closing_date, setAcccount_closing_date] = useState("");
  const [username, setUsername] = useState("");
  const [Description, setDescription] = useState("");
  const [diskquota, setDiskquota] = useState("");

  const [isSubmitted, setIsSubmitted] = useState(false);

  const [referenceNumber, setReferenceNumber] = useState(null);

  const handleInputChange_Designation = (value) => {
    console.log(value)
    setDesignation_value(value);
  };
  const handleChange_Designation = (value) => {
    console.log(value)
    setDesignation(value);
  };
  const handleInputChange_Division = (value) => {
    setDivision_value(value);
  };
  const handleChange_Division = (value) => {
    setDivision(value);
  };

  const handleInputChange_PageSize = (value) => {
    console.log(value)
    setPageSize_value(value)
  }
  const handleChange_PageSize = (value) => {
    console.log(value)
     setPageSize(value)
  }
  const handleChange_ProjectName = (value) => {
    console.log(value)
    setProject(value)
  }
  const handleInputChange_Project = (value) => {
    console.log(value)
    setProject_value(value)
  }

  // submit form data in database
  function printFormData(e) {
    e.preventDefault();
    console.log(startDate);
    let division_id = Division.value;
    let designation = Designation.label;
    let project =  Project.value;
    let pageSize = PageSize.label;

    const dateString = startDate;
    const date = new Date(dateString);
    const datestartDate = new Intl.DateTimeFormat("en-ZA", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    }).format(date);


  

    const data = {
      requester_name,
      designation,
      project,
      division_id,
      datestartDate,
      PrintDetail,
      pageSize
      
    };
    console.log(data);
    axios
      .post("http://localhost:5000/printform", data)
      .then((response) => {
        console.log(response.data);
        const { referenceNumber } = response.data;
        console.log(referenceNumber);
        setReferenceNumber(referenceNumber);
      });

    setIsSubmitted(true);
    setName(`"  "`);
    setDesignation(`" "`);
    setDivision(`" "`);
    // setStartDate(`" "`);
    setPrintDetail(`" "`);
    setPageSize(`" "`);

  }
  // submit form data in database

  const Designation_action = [
    { label: "Scientist-SC", value: 1 },
    { label: "Scientist-SD", value: 2 },
    { label: "Scientist-SE", value: 3 },
    { label: "Scientist-SF", value: 4 },
    { label: "Project Scientist", value: 5 },
  ];

  const Divisions = [
    { label: "Computer Image Processing Division", value: 1 },
    { label: "Geo-Spatial Data Bank Division", value: 2 },
    { label: "Agriculture Resources Division", value: 3 },
    
    { label: "Earth Resources Division", value: 4},
    { label: "Forest Resources & Ecology Division", value: 5 },
    { label: "Groundwater Resources Division", value: 6 },
  
    { label: "Land Use And Urban Survey Division", value: 7 },
    { label: "Soil Resources Division", value: 8 },
    { label: "Surface Water Resources Division", value: 9 },
    { label: "Training Division", value: 10 },
    { label: "School of Geo-Informatics", value: 11 },
  ];
  const Page = [
    {label: "A0", value:1 },
    {label: "A1", value:1 },
    {label: "A2", value:2 },
    {label: "A3", value:3 },
    {label: "A4", value:4 },
  ];
 
const ProjectName = [
    { label: 'Gati Shakti', value:1},
    { label: 'upcog', value:2},
    { label: 'Geoinformatics', value:3},
    { label: 'Space Based Information Support for Decentralized Planning-Update (SISDP-U)', value:4},
    { label: 'One District One Crop', value:5},
    { label: 'Potato Crop Acreage Estimation at Block Level Using Remote Sensing and GIS Techniques, Sponsored by Govt. of U.P.', value:6},
]
 

  // for date
  const [startDate, setStartDate] = useState(new Date());
  

  return (
    <>
      
      <div className=" container-fluid px-4  w-75">
      <div class=" card shadow p-3 mb-5 bg-white rounded" >
      <div className="App ">
        <h3 className="">
          <u> <b> Request form For Scanner/Plotter/Color Laser Printer in CIP & DM Division </b></u>
        </h3>
      </div>

     
        {/* <FormControl className=" border border-info rounded-4" onSubmit={getFormData}> */}
        <form className=" " onSubmit={printFormData}>
          <div className="row  px-5 pt-1 ">
            <div className="col-6  g-3">
              <div className="row g-3 align-items-center">
                <div className="col-4">
                  <label>Enter your name:</label>
                </div>
                <div className="col-4">
                  <input
                    type="text"
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="col-6  g-3">
              <div className="row g-3 align-items-center">
                <div className="col-4">
                  <label>Designation:</label>
                </div>
                <div className="col-6">
                  <Select
                    options={Designation_action}
                    value={Designation}
                    onInputChange={handleInputChange_Designation}
                    onChange={handleChange_Designation}
                  />
                </div>
                <div className="col-4"></div>
              </div>
            </div>
          </div>

          <div className="row  px-5">
          <div className="col-6  g-3">
              <div className="row g-3 align-items-center">
                <div className="col-4">
                  <label>Project:</label>
                </div>
                <div className="col-6">
                  <Select
                    options={ProjectName}
                    value={Project}
                    onInputChange={handleInputChange_Project}
                    onChange={handleChange_ProjectName}
                  />
                </div>
                <div className="col-4"></div>
              </div>
            </div>
            <div className="col-6  g-3">
              <div className="row g-3 align-items-center">
                <div className="col-4">
                  <label>Division:</label>
                </div>
                <div className="col-6">
                  <Select
                    options={Divisions}
                    value={Division}
                    onInputChange={handleInputChange_Division}
                    onChange={handleChange_Division}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="row px-5 py-2">
            <div className="col-6  g-3 ">
              <div className="row g-3 align-items-center">
                <div className="col-4">
                  <label> Date:</label>
                </div>
                <div className="col-4">
                  <DatePicker
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                  />
                </div>
              </div>
            </div>

            <div className="col-6  g-3">
              <div className="row g-3 align-items-center">
                <div className="col-4">
                  <label>Details of Print:</label>
                </div>
                <div className="col-4">
                  <input
                    type="text"
                    onChange={(e) => setPrintDetail(e.target.value)}
                  />
                </div>
              </div>
            </div>
         
          </div>

          <div className="row px-5">
            <div className="col-6  g-3">
              <div className="row g-3 align-items-center">
                <div className="col-4">
                  <label> Page Size</label>
                </div>
                <div className="col-6">
                  <Select
                    options={Page}
                    value={PageSize}
                    onInputChange={handleInputChange_PageSize}
                    onChange={handleChange_PageSize}
                  />
                </div>
              </div>
            </div>
            
          </div>
        
          <div className="App pb-2">
            <button type="submit" className="btn btn-info btn-lg">
              Submit
            </button>
          </div>
          {isSubmitted && (
            <p>
              Form submitted successfully! and Reference Number:
              {referenceNumber}
            </p>
          )}
          {/* </FormControl> */}
        </form>
        </div>
        </div>
        <CheckStatusPrint></CheckStatusPrint>
      
      
    
    </>

    
  );
}

export default Print_form;
