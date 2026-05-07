function CheckForm()
{
 const name = document.getElementById("name").value;
 const age = document.getElementById("number").value
 const email= document.getElementById("email").value;
 const password= document.getElementById("pass").value;
 const confirmpassword= document.getElementById("pass1").value; 
 const message= document.getElementById("message"); 
 if (name===""|| age==="" ||email===""|| password===""   || confirmpassword === "")
    {
 message.innerText="يرجى تعبئة النص"}
else{
    localStorage.setItem ("emile", email);
    localStorage.setItem ("text", name);
    localStorage.setItem ("password", pass);

     message.innerText("تم انشاء حساب بنجاح ");
     setTimeout(()=>{
        window.location.href="login.html";
     },1000

     );
}
}
