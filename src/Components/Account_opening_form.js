import React, { useState } from "react";

import "bootstrap/dist/css/bootstrap.min.css";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Select from "react-select";
import axios from "axios";

import CheckStatus from "./Check_status";

function Account_opening_form() {

  const [requester_name, setName] = useState("");
  const [Designation, setDesignation] = useState("");
  const [Designation_value, setDesignation_value] = useState("");
  const [Project, setProject] = useState("");
  const [Division, setDivision] = useState("");
  const [Division_value, setDivision_value] = useState("");
  // const [acccount_opening_date, setAcccount_opening_date] = useState("");
  // const [acccount_closing_date, setAcccount_closing_date] = useState("");
  const [username, setUsername] = useState("");
  const [diskquota, setDiskquota] = useState("");

  const [isSubmitted, setIsSubmitted] = useState(false);

  const [referenceNumber, setReferenceNumber] = useState(null);

  const handleInputChange_Designation = (value) => {
    setDesignation_value(value);
  };
  const handleChange_Designation = (value) => {
    setDesignation(value);
  };
  const handleInputChange_Division = (value) => {
    setDivision_value(value);
  };
  const handleChange_Division = (value) => {
    setDivision(value);
  };

  // submit form data in database
  function getFormData(e) {
    e.preventDefault();
    console.log(startDate);
    let division_id = Division.value;
    let designation = Designation.label;

    const dateString = startDate;
    const date = new Date(dateString);
    const datestartDate = new Intl.DateTimeFormat("en-ZA", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    }).format(date);

    const dateString2 = endDate;
    const date2 = new Date(dateString2);
    const dateendDate = new Intl.DateTimeFormat("en-ZA", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    }).format(date2);

    const checkedValues = Object.entries(checkboxes)
      .filter(([_, isChecked]) => isChecked)
      .map(([name, _]) => name);

    console.log("Checked Values:", checkedValues);
    const facility_required = checkedValues.join(",");
    console.log("Checked Values:", facility_required);

    const data = {
      requester_name,
      designation,
      Project,
      division_id,
      datestartDate,
      dateendDate,
      diskquota,
      facility_required,
    };
    console.log(data);
    axios
      .post("http://localhost:5000/account_request", data)
      .then((response) => {
        console.log(response.data);
        const { referenceNumber } = response.data;
        console.log(referenceNumber);
        setReferenceNumber(referenceNumber);
      });

    setIsSubmitted(true);
    setName(`" "`);

    setProject(`" "`);
    setDiskquota(`" "`);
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

  const [checkboxes, setCheckboxes] = useState({
    checkbox1: false,
    checkbox2: false,
    checkbox3: false,
  });

  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;
    setCheckboxes({
      ...checkboxes,
      [name]: checked,
    });
  };

  // for date
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());

  return (
    <>
      
      <div className=" container-fluid px-4  w-75">
      <div class=" card shadow p-3 mb-5 bg-white rounded" >
      <div className="App ">
        <h3 className="">
          <u> <b> Request form to Open / Extend User Account in CIP & DM Division </b></u>
        </h3>
      </div>

     
        {/* <FormControl className=" border border-info rounded-4" onSubmit={getFormData}> */}
        <form className=" " onSubmit={getFormData}>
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
                <div className="col-4">
                  <input
                    type="text"
                    onChange={(e) => setProject(e.target.value)}
                  />
                </div>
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
                  <label>Account Opening Date:</label>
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
                  <label>Expiry Date:</label>
                </div>
                <div className="col-4">
                  <DatePicker
                    selected={endDate}
                    onChange={(date) => setEndDate(date)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="row px-5">
            <div className="col-6  g-3">
              <div className="row g-3 align-items-center">
                <div className="col-4">
                  <label> User Name:</label>
                </div>
                <div className="col-4">
                  <input
                    type="text"
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="col-6  g-3">
              <div className="row g-3 align-items-center">
                <div className="col-4">
                  <label> Disk Quota Required:</label>
                </div>
                <div className="col-4">
                  <input
                    type="text"
                    onChange={(e) => setDiskquota(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="row px-5 pt-4">
            <label>Facility Required:</label>
          </div>
          <div className="row px-5 pt-2">
            <div className="col-4 form-check">
              <input
                className="form-check-input"
                type="checkbox"
                name="ERDAS_ER_MAPPER"
                checked={checkboxes.ERDAS_ER_MAPPER}
                onChange={handleCheckboxChange}
                value="ERDAS ER MAPPER"
              />
              <label className="form-check-label"> ERDAS ER MAPPER </label>
            </div>
            <div className="col-4 form-check">
              <label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="ERDAS_Imagine"
                  checked={checkboxes.ERDAS_Imagine}
                  onChange={handleCheckboxChange}
                  value="ERDAS Imagine"
                />
                ERDAS Imagine
              </label>
            </div>
            <div className="col-4 form-check">
              <label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="Geomatica"
                  checked={checkboxes.Geomatica}
                  onChange={handleCheckboxChange}
                  value="Geomatica"
                />
                Geomatica
              </label>
            </div>
          </div>
          <div className="row px-5 pb-3">
            <div className="col-4 form-check">
              <label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="TNT_Mips"
                  checked={checkboxes.TNT_Mips}
                  onChange={handleCheckboxChange}
                  value="TNT-Mips"
                />
                TNT-Mips
              </label>
            </div>
            <div className="col-4 form-check">
              <label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="ArcGIS"
                  checked={checkboxes.ArcGIS}
                  onChange={handleCheckboxChange}
                  value="ArcGIS"
                />
                ArcGIS
              </label>
            </div>
            <div className="col-4 form-check">
              <label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="AutoCAD"
                  checked={checkboxes.AutoCAD}
                  onChange={handleCheckboxChange}
                  value="AutoCAD"
                />
                AutoCAD
              </label>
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
        <CheckStatus></CheckStatus>
      
      
    
    </>

    
  );
}

export default Account_opening_form;
