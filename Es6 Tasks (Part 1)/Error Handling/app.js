function fetchUserData() {
  return new Promise((resolve, reject) => {
    let user = {
      name: "Abdullah"
    };

    if (user.age) {
      resolve(user);
    } else {
      reject("Age is missing");
    }
  });
}

fetchUserData()
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });