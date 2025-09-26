//form and input objects
const blogPost = document.getElementById("blog-post");
const postTitle = document.getElementById("post-title");
const blogContent = document.getElementById("blog-content");
const titleError = document.getElementById("title-error");
const contentError = document.getElementById("content-error");
const postBP = document.querySelector('div[data-id="-1"]');

//The main section of where posts are
const postContent = document.getElementById("post-content");

//a counter for id
let idCounter = 0;

//posts array
let posts = [];

//loading previous posts
document.addEventListener("DOMContentLoaded", () => {
  let prevPosts = localStorage.getItem("posts");
  prevPosts = JSON.parse(prevPosts);
  if (prevPosts && prevPosts.length) {
    prevPosts.forEach((postObject) => {
      const post = postBP.cloneNode(true);
      post.style.display = "block";
      const newTitle = post.querySelector("h3");
      const newContent = post.querySelector("p");
      newTitle.textContent = postObject.title;
      newContent.textContent = postObject.content;
      post.dataset.id = postObject.id;
      idCounter = Number(postObject.id) + 1;
      postContent.appendChild(post);
      posts.push(postObject)
    });
  }
});

//initalizing the custom validity object with inital text that the field can not be empty
postTitle.setCustomValidity("The title can not be empty!");
blogContent.setCustomValidity("The content can not be empty!");

//helper function for title validation
function titleValidation(element) {
  if (element.validity.typeMismatch) {
    element.setCustomValidity("The title must be a text entry!");
  } else if (element.validity.valueMissing) {
    element.setCustomValidity("The title can not be empty!");
  } else {
    element.setCustomValidity("");
  }

  return element.validationMessage;
}

//title input validation
postTitle.addEventListener("input", () => {
  titleError.textContent = titleValidation(postTitle);
});

//helper function for content validation
function contentValidation(element) {
  if (element.validity.valueMissing) {
    element.setCustomValidity("The content can not be empty!");
  } else if (element.validity.tooLong) {
    element.setCustomValidity(
      "The content can be at most 200 characters long!"
    );
  } else {
    element.setCustomValidity("");
  }

  return element.validationMessage;
}

//content input validation
blogContent.addEventListener("input", () => {
  contentError.textContent = contentValidation(blogContent);
});

//creating new blogs
blogPost.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!blogPost.checkValidity()) {
    const firstError = blogPost.querySelector(":invalid");
    firstError.focus();
    firstError.nextElementSibling.textContent = firstError.validationMessage;
    return;
  }

  const post = postBP.cloneNode(true);
  post.style.display = "block";
  const newTitle = post.querySelector("h3");
  const newContent = post.querySelector("p");

  newTitle.textContent = postTitle.value;
  newContent.textContent = blogContent.value;

  post.dataset.id = idCounter;
  idCounter++;
  postContent.appendChild(post);
  posts.push({
    title: newTitle.textContent,
    content: newContent.textContent,
    id: post.dataset.id,
    timestamp: new Date(),
  });
  localStorage.setItem("posts", JSON.stringify(posts));
  blogPost.reset();
});

//edit form boilerPlate
const editPostBP = document.querySelector(".form-edit-bp");

postContent.addEventListener("click", (event) => {
  event.preventDefault();
  if (event.target.classList.contains("btn-edit")) {
    const editPost = editPostBP.cloneNode(true);
    editPost.setAttribute("class", "form-edit");

    const editPostTitle = editPost.querySelector("input");
    editPostTitle.value = event.target
      .closest("div[data-id]")
      .querySelector("h3").textContent;
    const editPostContent = editPost.querySelector("textarea");
    editPostContent.value = event.target
      .closest("div[data-id]")
      .querySelector("p").textContent;

    editPost.dataset.id = event.target.closest("div[data-id]").dataset.id;
    event.target.closest("div[data-id]").replaceWith(editPost);
  }

  if (event.target.classList.contains("btn-save")) {
    if (!event.target.closest(".form-edit").checkValidity()) {
      const firstError = event.target
        .closest(".form-edit")
        .querySelector(":invalid");
      firstError.focus();
      firstError.nextElementSibling.textContent = firstError.validationMessage;
      return;
    }
    const savePost = postBP.cloneNode(true);
    savePost.style.display = "block";
    const newTitle = savePost.querySelector("h3");
    const newContent = savePost.querySelector("p");

    newTitle.textContent = event.target
      .closest("form")
      .querySelector("input").value;
    newContent.textContent = event.target
      .closest("form")
      .querySelector("textarea").value;

    savePost.dataset.id = event.target.closest(".form-edit").dataset.id;
    event.target.closest("form[data-id]").replaceWith(savePost);

    //local storage updating
    posts.forEach((post) => {
      console.log("hello");
      if (post.id === savePost.dataset.id) {
        post.title = newTitle.textContent;
        post.content = newContent.textContent;
        post.timestamp = new Date();
      }
    });
    localStorage.setItem("posts", JSON.stringify(posts));
  }

  if (event.target.classList.contains("btn-delete")) {
    //update local storage
    console.log(posts)
    console.log(event.target.closest('div'))
    posts = posts.filter(
      (post) => post.id !== event.target.closest("div").dataset.id
    );
    console.log(posts)
    localStorage.setItem("posts", JSON.stringify(posts));
    event.target.closest("div").remove();
  }
});

postContent.addEventListener("input", (event) => {
  if (event.target.classList.contains("edit-input")) {
    event.target.nextElementSibling.textContent = titleValidation(event.target);
  }
  if (event.target.classList.contains("edit-textarea")) {
    event.target.nextElementSibling.textContent = contentValidation(
      event.target
    );
  }
});
