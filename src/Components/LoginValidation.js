const Validation = (value) =>{

    let errors ={}
    if(!value.name){
        errors.name =" Name is Required!"
    }
    if(!value.password){
        errors.password =" Name is Required!"
    }
    // else if(value.password.length<5 ){
    //     errors.password =" Password must be more than 5 character!"
    // }

    if(!value.selectCateg){
        errors.selectCateg =" Category is Required!"
    }
    return errors;
}


export default Validation;