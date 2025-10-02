let counter = 1;

function addPost() {
  const input = document.getElementById("inputPost");
  const inputValue = input.value.trim(); // Usar trim() para ignorar espacios
  if (inputValue !== "") {
    counter++;
    document.getElementById("count").innerHTML = counter;
    const postDiv = document.createElement('div');
    postDiv.className = "post";
    document.getElementById("posts").appendChild(postDiv); // Agregar al contenedor #posts
    const p = document.createElement('p');
    p.innerHTML = inputValue;
    postDiv.appendChild(p);
    const likeButton = document.createElement("button");
    likeButton.innerHTML = "Like";
    postDiv.appendChild(likeButton);
    const commentButton = document.createElement("button");
    commentButton.innerHTML = "Comment";
    postDiv.appendChild(commentButton);
    input.value = ""; // Limpiar el input
  } else {
    alert("Please enter a post before adding!"); // Mensaje si está vacío
  }
}

function remove() {
  const notificationDiv = document.getElementById("notification");
  notificationDiv.style.display = 'none'; // Ocultar en lugar de remover
}