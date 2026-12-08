
let email=document.querySelector('#email');
let password=document.querySelector('#password');
let form=document.querySelector('#signupForm');
let result=document.querySelector('#result');
form.addEventListener('submit',(e)=>{
   
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^[A-Za-z]{6}$/;
    const isEmailValid = emailRegex.test(email.value);
    const isPasswordValid = passwordRegex.test(password.value);
    let valid=true;
if(!isEmailValid){
    document.querySelector('#emailError').style.display='block';

    valid=false;
}
else{
    document.querySelector('#emailError').style.display='none';
}
if(!isPasswordValid){
    document.querySelector('#passwordError').style.display='block';
    valid=false;
}
else{
    document.querySelector('#passwordError').style.display='none';
}
if(valid){
     e.preventDefault();
     document.querySelector('#result').textContent = "Account is valid!";
    setTimeout(()=>{
      e.target.submit();
    },1000);
}
else{
      e.preventDefault();
    document.querySelector('#result').textContent = "Account is invalid!";
}
})



 
    