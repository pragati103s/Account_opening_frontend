import React, { useState}from "react";
import axios from 'axios';
import { useParams } from "react-router-dom";


const CheckStatus = () => {
  const { referenceNumber } = useParams();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState(referenceNumber);
  const [value, setvalue] = useState();

// let {referenceNumber} = useParams();

//  console.log(refNumber)

  function checkstatusfunc(e){
     e.preventDefault();
     console.log(refNumber)
    // let referenceNumber = parseInt(refNumber)
    
    console.log(referenceNumber)
    console.log("hello check")

    axios.post(`http://localhost:5000/checkStatus/${refNumber}` ).then((response) => {
      console.log(response.data);
      setvalue(response.data);
      setIsSubmitted(true)
    });
    console.log(referenceNumber)
  }
  console.log(value)
  // {value.map(( data, i) => (  console.log(i, data)))}

  return (
    <>
      
      <div className=" container-fluid  w-50">
      <div class=" card shadow px-3 mb-5 bg-white rounded" >
      <div className="App p-4">
        <h3>
        <u> <strong> Check status </strong></u></h3>
       
        

        <form onSubmit={checkstatusfunc}>
          <div className="row g-3 align-items-center ">
            <div className="col-4">
              <label> Enter Reference Number:</label>
            </div>
            <div className="col-4">
              <input
                type="text"
                onChange={(e) => setRefNumber(e.target.value)}
              />
            </div>

           
            <div className="col-4">
              <button type="submit" className="btn btn-info btn-lg">
                Check
              </button>
            </div>
          </div>

          
          <div className="row g-3 align-items-center mb-2">
            <div className="col-4">
              <label>Project Manager:</label>
            </div>
            <div className="col-4">
            {isSubmitted && (
            <div>
             
              {value.map((data, i) => (
                // console.log(data)
                <p key={i}> {data.pm_approval}</p>
              ))}
            </div>
          )}
            </div>
          </div>

          <div className="row g-3 align-items-center mb-2">
            <div className="col-4">
              <label> Division Head:</label>
            </div>
            <div className="col-4">
            {isSubmitted && (
            <div>
             
              {value.map((data, i) => (
                // console.log(data)
                <p key={i}> {data.head_approval}</p>
              ))}
            </div>
          )}
            </div>
          </div>

          <div className="row g-3 align-items-center mb-2">
            <div className="col-4">
              <label> Director Approval:</label>
            </div>
            <div className="col-4">
            {isSubmitted && (
            <div>
             
              {value.map((data, i) => (
                // console.log(data)
                <p key={i}> {data.director_approval}</p>
              ))}
            </div>
          )}
            </div>
          </div>

          <div className="row g-3 align-items-center mb-2">
            <div className="col-4">
              <label> User Name:</label>
            </div>
            <div className="col-4">
            {isSubmitted && (
            <div>
             
              {value.map((data, i) => (
                // console.log(data)
                <p key={i}> {data.user_name}</p>
              ))}
            </div>
          )}
            </div>
          </div>

          <div className="row g-3 align-items-center">
            <div className="col-4">
              <label> Password:</label>
            </div>
            <div className="col-4">
            {isSubmitted && (
            <div>
             
              {value.map((data, i) => (
                // console.log(data)
                <p key={i}> {data.password}</p>
              ))}
            </div>
          )}
            </div>
          </div>
        </form>
      </div>
      </div>
      </div>
    </>
  );
}
export default CheckStatus;
