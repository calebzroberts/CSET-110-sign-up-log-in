const signUpForm = document.getElementById("signupForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const warningText = document.getElementById("warningText");

let users = JSON.parse(localStorage.getItem("users")) || [];

var currentUser;

warningText.innerText = "";

signUpForm.addEventListener("submit", function(event) {
    //don't allow page refresh
    event.preventDefault();

    //get rid of excess spaces
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();


    //validate fields
    if (email === "" || password === "" || name === "")
    {
        warningText.innerText = "Please fill all the fields out!";
        return;
    }

    if (password.length < 8)
    {
        warningText.innerText = "Password must be more than 8 characters!";
        return;
    }

    if (CheckIfUserExists(email) === true) 
    {
        warningText.innerText = `You already have an account under ${email}`;
        nameInput.value = "";
        emailInput.value = "";
        passwordInput.value = "";
        return;
    }


    AddUser(name, email, password);
})


function CheckIfUserExists(email)
{
    for (let i = 0; i < users.length; i++)
    {
        if (users[i].email === email)
        {
            
            return true;
        }
    }

    return false;
}

function AddUser(name, email, password) 
{
    users.push({name:name, email:email, password:password});
    localStorage.setItem("users", JSON.stringify(users));
    
    currentUser = GetUserIndex(email);
    localStorage.setItem("currentUser", currentUser);

    const formBlock = document.getElementById("formBlock");
    formBlock.classList.add("slide-left");
    window.location.href = "mainpage.html";

}


function GetUserIndex(email)
{
    for (let i = 0; i < users.length; i++)
    {
        if (users[i].email === email)
        {
            return i;
        }
    }
}