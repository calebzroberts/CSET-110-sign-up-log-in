const currentUserIndex = localStorage.getItem("currentUser");
const users = JSON.parse(localStorage.getItem("users")) || [];
const currentUserName = users[currentUserIndex].name;
if (currentUserName) {
    document.getElementById("welcomeText").innerHTML = `
        <img class="logo" src="Power-Train-Sports-Logo-All-Black.png">
        <h1>Welcome to your training page, ${currentUserName}!</h1>
        <h2>This is where you can start workouts and <br>schedule gym training sessions.</h2>
        <p>When you are done, you can log out here:</p>
        <button id="logoutBtn" onclick="Logout();">Logout</button>
        `;
}

function Logout()
{
    const mainBlock = document.getElementById("mainpageBlock");
    mainBlock.classList.add("slide-right");
    window.location.href='login.html';

}