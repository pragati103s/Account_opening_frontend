import React, { useState } from "react";
import axios from 'axios';
import { useParams } from "react-router-dom";

function CreateUserPas(){
    const [values, setValue] = useState({
        username : '',
        password: ''
    })

    const {sid} = useParams(); 
    console.log(sid)
    const handleSubmit = () => {
        // Send an API request to update the data with rowData.id or other unique identifier
        console.log("value")
        console.log(sid)
        const value = {
            user_name : values.username,
            password:  values.password
        }
        console.log(value)
        axios.put(`http://localhost:5000/createUsernamePassword/${sid}`, value )
        .then((response)=>{
           console.log(response.data) 
        }) 
        // Update rowStatus to reflect the new status
      
   
      };
  
      
    return(
        <>
      <div className=" container-fluid  w-50 pt-5">
      <div class=" card shadow px-3 mb-5 bg-white rounded" >
      
        <div className="d-flex vh-70 bg-praimary justify-content-center align-items-center">
            <div className=" bg-white rounded p-5">
                <form className="" onSubmit={handleSubmit} >
                    <h2>Create User Name and Password</h2>
                    <div className="mb-2 py-3">
                        <label >User Name:</label>
                        <input  type="text" placeholder=" username" className="form-control  w-50"
                        onChange={e=> setValue({...values, username: e.target.value})}></input>
                    </div>
                    <div className="mb-2 pb-3">
                        <label >Password:</label>
                        <input type="text" placeholder=" password" className="form-control  w-50"
                        onChange={e=> setValue({...values, password: e.target.value})}></input>
                    </div>
                    <button className="btn btn-success  w-25 "> Submit</button>
                </form>
            </div>
        </div>
        </div>
        </div>
        </>
    )
}
export default CreateUserPas