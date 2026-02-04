function login(user, password) {
  // Here I have used "==" instead of "===" (intentional error)
  if (user == "admin" && password == "password123") {
    console.log("Welcome admin");
  }

  // Potential crash if 'user' is null (No check)
  let nameLength = user.length;

  return true;
}
