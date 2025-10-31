const loginForm = document.getElementById("loginForm");
const loginEmailInput = document.getElementById("loginEmail");
const loginPasswordInput = document.getElementById("loginPassword");
const warningText = document.getElementById("warningText");

let users = JSON.parse(localStorage.getItem("users")) || [];

warningText.innerText = "";

loginForm.addEventListener("submit", function(event) {
    //don't allow page refresh
    event.preventDefault();

    //get rid of excess spaces
    const email = loginEmailInput.value.trim();
    const password = loginPasswordInput.value.trim();


    //validate fields
    if (email === "" || password === "")
    {
        warningText.innerText = "Please fill all the fields out!";
        return;
    }

    if (CheckIfUserExists(email) === false) 
    {
        warningText.innerText = `No account for ${email}`;
        loginEmailInput.value = "";
        loginPasswordInput.value = "";
        return;
    }

    if (CheckPassword(email, password) === false) return;

    LogInUser(email, password);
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

function CheckPassword(email, password)
{
    for (let i = 0; i < users.length; i++)
    {
        if (users[i].email === email)
        {
            if (users[i].password === password)
            {
                return true;
            }

            warningText.innerText = `Incorrect password!`;
            return false;
        }
    }

    return false;
}

function LogInUser(email) 
{
    const currentUser = GetUserIndex(email);
    localStorage.setItem("currentUser", currentUser); // optional, for a welcome page later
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