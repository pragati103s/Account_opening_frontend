import React, { useEffect, useState,  } from "react";
import axios from "axios";
import "./style/Login.css";
// import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
// import Validation from "./LoginValidation";
import { Link } from "react-router-dom";

function Registration() {
  const [value, setValue] = useState({
    name: "",
    designation: "",
    user_name: "",
    password: "",
  });

  

  const [isSubmitted, setIsSubmitted] = useState(false);


  // selected from drop down
  const [selectCateg, setSelectCateg] = useState();
  // console.log(selectCateg)

  function handleChange(key, e) {
    setValue({ ...value, [key]: e.target.value });
  }

  const handleChangeDropdown = (e) => {
    setSelectCateg(e.target.value);
  };



  // dropdown option from backend
  const [category, setCategory] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/getLogin").then((response) => {
      console.log(response.data);
      setCategory(response.data);
    });
  }, []);

  // on login button
  const login_redirect = async (e) => {
    e.preventDefault();
   
    const ary = {
      name: value.name,
      designation: value.designation,
      user_name: value.user_name,
      password: value.password,
      category: selectCateg,
    };
    console.log(ary);

    const response = await axios.post(
      "http://localhost:5000/registration",
      ary
    );
    console.log(response);


    setIsSubmitted(true);
    setValue({
      name: "",
      designation: "",
      user_name: "",
      password: "",
    });  
    
    
  };

  return (
    <>
      <div className="App" >
        <h3>Registration Form</h3>
      </div>
      <div className="container" >
        <div className="screen">
          <div className="screen__content">
            <form
              className="login"
              action=""
              style={{ paddingTop: " 36px;" }}
              onSubmit={login_redirect}
            >
              <div className="login__field">
                {/* <i className="login__icon fas fa-user"></i> */}
                <input
                  type="text"
                  className="login__input"
                  style={{ padding: "2px" }}
                 
                  placeholder="Name"
                  value={value.name}
                  name="name"
                  onChange={(e) => {
                    handleChange("name", e);
                  }}
                />
              </div>
              <div className="login__field">
                <input
                  type="text"
                  className="login__input"
                
                  placeholder="Designation"
                  style={{ padding: "2px" }}
                 
                  value={value.designation}
                  name="designation"
                  onChange={(e) => {
                    handleChange("designation", e);
                  }}
                />
              </div>
              <div className="login__field">
                <input
                  type="text"
                  className="login__input"
                  
                  placeholder="User name / Email"
                  style={{ padding: "2px" }}
                 
                  value={value.user_name}
                  name="user_name"
                  onChange={(e) => {
                    handleChange("user_name", e);
                  }}
                />
              </div>
              <div className="login__field">
                {/* <i className="login__icon fas fa-lock"></i> */}
                <input
                  type="password"
                  className="login__input"
                  style={{ padding: "2px" }}
                  
                  placeholder="Password"
                  value={value.password}
                  name="password"
                  onChange={(e) => {
                    handleChange("password", e);
                  }}
                />
              </div>
              <div className="login__field">
                <select
                  className="form-select"
                  title="category"
                  value={selectCateg}
                  style={{ padding: "2px 0px;" }}
                  onChange={handleChangeDropdown}
                >
                  <option value="">Select Category</option>
                  {category.map((data) => (
                    <option value={data.category}>{data.category}</option>
                  ))}
                </select>
              </div>
              <button className="button login__submit"> Submit </button>
              <Link to="/" className="button login__submit">
                {" "}
                Login{" "}
              </Link>
              
      {isSubmitted && <p>Form submitted successfully!</p>}
            </form>
            <div className="social-login">
              {/* <h3>log in via</h3> */}
              
            </div>
          </div>
          <div className="screen__background">
            <span className="screen__background__shape screen__background__shape4"></span>
            <span className="screen__background__shape screen__background__shape3"></span>
            <span className="screen__background__shape screen__background__shape2"></span>
            <span className="screen__background__shape screen__background__shape1"></span>
          </div>
        </div>
      </div>
      
    </>
  );
}

export default Registration;
