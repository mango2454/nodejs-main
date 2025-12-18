async function getUser() {
  try {
    const res = await axios.get("/user");
    const users = res.data;
    const list = document.getElementById("list");
    list.innerHTML = "";

    Object.keys(users).forEach((key) => {
      const userDiv = document.createElement("div");

      const span = document.createElement("span");
      span.textContent = users[key];

      const edit = document.createElement("button");
      edit.textContent = "수정";
      edit.onclick = async () => {
        const name = prompt("바꿀 이름을 입력하세요");
        if (!name) return;
        await axios.put("/user/" + key, { name });
        getUser();
      };

      const remove = document.createElement("button");
      remove.textContent = "삭제";
      remove.onclick = async () => {
        await axios.delete("/user/" + key);
        getUser();
      };

      userDiv.appendChild(span);
      userDiv.appendChild(edit);
      userDiv.appendChild(remove);
      list.appendChild(userDiv);
    });
  } catch (err) {
    console.error(err);
  }
}

window.onload = getUser;

document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = e.target.username.value;
  if (!name) return alert("이름을 입력하세요");

  await axios.post("/user", { name });
  e.target.username.value = "";
  getUser();
});
