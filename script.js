// Array to hold users
let users = [];

// Form element
let userForm = document.getElementById("userForm");
userForm.addEventListener("submit", addUser);

function addUser(event) {
  event.preventDefault(); // prevent form refresh

  // Get values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let age = document.getElementById("age").value.trim();

  if (!name || !email || !age) {
    alert("Please fill all fields!");
    return;
  }

  // Create user object
  let userObj = {
    name: name,
    email: email,
    age: age
  };

  // Push to array
  users.push(userObj);

  // Console log to track data
  console.log("User added:", userObj);
  console.log("Current Users:", users);

  // Display users
  displayUsers();

  // Reset form
  userForm.reset();
}

function displayUsers() {
  let container = document.getElementById("userContainer");
  container.innerHTML = ""; // clear before re-render

  users.forEach((user, index) => {
    let userCard = document.createElement("div");
    userCard.style.border = "1px solid #ccc";
    userCard.style.padding = "10px";
    userCard.style.margin = "5px 0";
    userCard.style.borderRadius = "5px";

    userCard.innerHTML = `
      <p><strong>Name:</strong> ${user.name}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Age:</strong> ${user.age}</p>
    `;

    container.appendChild(userCard);
  } );
}