function fetchUser() {
  return Promise.resolve({ name: "Ali", id: 1 });
}

function fetchPosts() {
  return Promise.resolve(["Post 1", "Post 2"]);
}

async function getUserAndPosts() {
  let user = await fetchUser();
  console.log("User:", user);

  let posts = await fetchPosts();
  console.log("Posts:", posts);
}

getUserAndPosts();