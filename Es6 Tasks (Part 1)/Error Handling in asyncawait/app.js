function fetchUser() {
  return new Promise((resolve, reject) => {
    let user = null;

    if (user) {
      resolve(user);
    } else {
      reject("User not found");
    }
  });
}

async function getUserInfo() {
  try {
    let user = await fetchUser();
    console.log(user);
  } catch (error) {
    console.log(error);
  }
}

getUserInfo();