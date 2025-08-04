import React, { useEffect, useState } from "react";
import axios from "axios";
import "./style/Login.css";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Validation from "./LoginValidation";
import { Link } from "react-router-dom";

function Login( {onLogin}) {
  
  
  const [value, setValue] = useState({
    name: "",
    password: "",
  });

  const [disablePassword, setDisablePassword] = useState(true);
  const [disabledDropdown, setDisabledDropdown] = useState(true);
  const [error, setError] = useState({});
  // selected from drop down
  const [selectCateg, setSelectCateg] = useState();
  // console.log(selectCateg)

  const [checkLogin, setCheckLogin] = useState(false)
  const [logMessage, setLogMessage] = useState('')

  function handleChange(key,e) {
    setValue({ ...value, [key]: e.target.value });
  }

  const handleChangeDropdown = (e) => {
    setSelectCateg(e.target.value);
  };

  useEffect(() => {
    value?.name?.length > 5
      ? setDisablePassword(false)
      : setDisablePassword(true);
    value?.password?.length > 5
      ? setDisabledDropdown(false)
      : setDisabledDropdown(true);
  }, [value]);

  // dropdown option from backend
  const [category, setCategory] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/getLogin").then((response) => {
      const result = response.data
      console.log(result);
      setCategory(response.data);
    })
  }, []);

  const navigate = useNavigate();

  // on login button
 const  login_redirect =  async (e) => {
    e.preventDefault();
    setError(Validation(value));
    console.log(selectCateg)

    const  ary = { "user_name" : value.name,
                 "password" :value.password,
                  "category" : selectCateg 
                }
    try{
            
    const response = await axios.post('http://localhost:5000/login', ary);
  
    console.log(response)
    if (response.status === 200) {
      console.log("check response");
      console.log(response.data); // Assuming you want to log the response data
    } else {
      console.log("Error in response:", response.status, response.statusText);
    }

 
  

    onLogin(value.name, selectCateg);
    setCheckLogin(true)


    if (selectCateg === "Director") {
      navigate("/services");
    } else if (selectCateg === "Project Manager") {
      navigate("/services");
    } else if (selectCateg === "Head") {
      navigate("/services");
    } else if (selectCateg === "Project Scientist") {
      navigate("/services");
    }
     else if (selectCateg === "System Administrator") {
      navigate("/services");
    }
    // if (selectCateg === "Director") {
    //   navigate("/director");
    // } else if (selectCateg === "Project Manager") {
    //   navigate("/pm");
    // } else if (selectCateg === "Head") {
    //   navigate("/head");
    // } else if (selectCateg === "Project Scientist") {
    //   navigate("/accountOpen");
    // }
    //  else if (selectCateg === "System Administrator") {
    //   navigate("/systemadmin");
    // }

  } catch (error) {
    const loginError = error.response.data.message
    setCheckLogin(true)
    console.error('Error during login:', error.response.data.message);
    setLogMessage(error.response.data.message)
  }
  }

 
  return (
    <>
     <div className='App'>
    <h3>Login</h3>
    </div>
      <div className="container">
        <div className="screen">
          <div className="screen__content">
            <form className="login" action="" onSubmit={login_redirect}>
              <div className="login__field">
                {/* <i className="login__icon fas fa-user"></i> */}
                <input
                  type="text"
                  className="login__input"
                  placeholder="User name / Email"
                  value={value.name}
                  name="name"
                  onChange={(e)=>{handleChange("name",e)}}
                />
                {error.name}
              </div>
              <div className="login__field">
                {/* <i className="login__icon fas fa-lock"></i> */}
                <input
                  type="password"
                  className="login__input"
                  placeholder="Password"
                  value={value.password}
                  disabled={disablePassword}
                  name="password"
                  onChange={(e) =>{handleChange("password",e)}}
                />
                {error.password}
              </div>
              <div className="login__field">
                <select
                  className="form-select"
                  title="category"
                  value={selectCateg}
                  onChange={handleChangeDropdown}
                  disabled={disabledDropdown}
                >
                  <option value="">Select Category</option>
                  {category.map(( data, i) => (
                    // console.log(i, data)
                    <option key={i} value={data.category}>{data.category}</option>
                  ))}
                </select>
              </div>
              <button className="button login__submit"> Login </button>
              {checkLogin && ( <p> 
               
                {logMessage}</p>)}

              <Link to='/registration' className="button login__submit"> Registration </Link>
            </form>
            <div className="social-login">
              {/* <h3>log in via</h3> */}
              <div className="social-icons">
            
              </div>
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

export default Login;
