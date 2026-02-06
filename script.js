let userContainer = document.querySelector(".userContainer");
let searchInput = document.querySelector("#searchInput");

const users = [
  {
    profileUrl:
      "https://media.gettyimages.com/id/1294339577/photo/young-beautiful-woman.jpg?s=612x612&w=gi&k=20&c=THGKzXVD10CLahJ1LhWDar-iTJ2Lgl5M6P20E8nKUtM=",
    name: "Lushi",
    email: "lushisrk@gmail.com",
  },

  {
    profileUrl:
      "https://tiimg.tistatic.com/fp/1/455/indian-male-models-631.jpg",
    name: "Aryan jha",
    email: "arayanjha@gmail.com",
  },

  {
    profileUrl: "https://cdn.mos.cms.futurecdn.net/3E6XZEAtuGD2yCDM7UhyXL.jpg",
    name: "Krishna Tripathy",
    email: "rkishnatripathy@gmail.com",
  },
];

function renderUsers(arr) {
  userContainer.innerHTML = "";

  if (arr.length === 0) {
    userContainer.innerHTML = `
    <p class ="notFound">User not found</p>
    `;
    return;
  }

  arr.map((item) => {
    let { profileUrl, name, email } = item;

    let divElem = document.createElement("div");
    divElem.className = "userItem";
    divElem.innerHTML = `
   <div class="image">
   <img src=${profileUrl} alt="error loading img"></div>
            
           <div class="userDetails" >
            <h3>${name}</h3>
            <p>${email}</p>
        </div> 
  `;

    userContainer.append(divElem);
  });
}

renderUsers(users);

function handleSearch(e) {
  let searchValue = e.target.value;
  let filteredUsers = users.filter((obj) => {
    return (
      obj.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      obj.email.toLowerCase().includes(searchValue.toLowerCase())
    );
  });

  renderUsers(filteredUsers);
}

searchInput.addEventListener("input", handleSearch);
