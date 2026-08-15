
function checkEmpty(fieldName) {
  if (this.value == "") {
    alert(fieldName + " is empty. Please fill it.");
    return false;
  }
  return true;
}

function createProfile() {

  var fname = document.getElementById("fname");
  var lname = document.getElementById("lname");
  var idno = document.getElementById("idno");
  var mobile = document.getElementById("mobile");
  var email = document.getElementById("email");
  var pass = document.getElementById("pass");

  // using call() - to check first name
  var check1 = checkEmpty.call(fname, "First Name");
  if (check1 == false) return;

  // using call() again for last name
  var check2 = checkEmpty.call(lname, "Last Name");
  if (check2 == false) return;

  // using apply() - same function but argument passed as array
  var check3 = checkEmpty.apply(idno, ["ID No"]);
  if (check3 == false) return;

  var check4 = checkEmpty.apply(mobile, ["Mobile No"]);
  if (check4 == false) return;

  var check5 = checkEmpty.apply(email, ["Email"]);
  if (check5 == false) return;

  // using bind() - it creates a new function first, then we run it
  var checkPassword = checkEmpty.bind(pass, "Password");
  var check6 = checkPassword();
  if (check6 == false) return;

  // if everything is fine, show all data in console
  console.log("First Name: " + fname.value);
  console.log("Last Name: " + lname.value);
  console.log("ID No: " + idno.value);
  console.log("Mobile: " + mobile.value);
  console.log("Email: " + email.value);

  document.getElementById("msg").innerHTML = "Profile Created Successfully!";
}