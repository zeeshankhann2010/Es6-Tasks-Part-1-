function fetchUserData() {
  return new Promise((resolve, reject) => {
    let user = {
      name: "Ali"
    };

    if (user.age) {
      resolve(user);
    } else {
      reject("Age is missing");
    }
  });
}

async function getUserData() {
  try {
    let data = await fetchUserData();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

getUserData();