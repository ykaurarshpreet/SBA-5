//Global Variables/State: Plan how you’ll manage your posts (e.g., an array of post objects).
const posts = [];

//DOM Element Selection: Get references to your form, input fields, error message elements, post display area, etc.
const postFormEl = document.getElementById('post-form');
const titleInput = document.getElementById('title');
const contentInput = document.getElementById('content');
const submitBtn = document.getElementById('submit');
const postItemsList = document.getElementById('post-items');

const titleError = document.getElementById('title-error');
const contentError = document.getElementById('content-error');


//Load Posts from localStorage: On script load, check localStorage for existing posts. If found, parse them and render them on the page.
//created an eventlistener for when the page is loaded

document.addEventListener('DOMContentLoaded', function(){
    const retrievedPostString = localStorage.getItem('postObjectSet');
   
        if(retrievedPostString) {
            const retrievedPostObject =  JSON.parse(retrievedPostString)
            //render then on the page but you need to make a function for that,
            //ask abraham if you need to add it onto the addpost function or make a new one
        }
});


//Handle New Post Form Submission:Add an event listener to the form’s submit event.




submitBtn.addEventListener('click', addPost);


//Validate the form inputs (title and content are required). Display custom error messages if invalid.

titleInput.addEventListener('input', function(event){
    console.log(titleInput.validity.value);
    if(titleInput.validity.valueMissing){
        titleInput.setCustomValidity('Title is Needed!');
    } else {
        titleInput.setCustomValidity('');
    }

     titleError.textContent = titleInput.validationMessage;
})


contentInput.addEventListener('input', function(event){
    console.log(contentInput.validity.valid);
    if(contentInput.validity.valueMissing){
        contentInput.setCustomValidity('Content is Needed!');
    } else {
        contentInput.setCustomValidity('');
    }

    contentError.textContent = contentInput.validationMessage;
})




//If valid, create a new post object (e.g., with id, title, content, timestamp).

//Add the new post to your local array of posts.
function addPost() {
    const title = titleInput.value;
    const content = contentInput.value;

    if (!title || !content){
        alert('Please fill in all fields');
        return;
    }

    console.log(title, content);

    const postObject = {
        title,
        content
    }

   posts.push(postObject);
   console.log(posts);

    //creating li element and calling it listItem 
    let listItem = document.createElement('li');

    //declaring the inner text of the listItem element to write out task name and deadline
    listItem.innerText = `${postObject.title} - ${postObject.content}`;

    //appending the listItem (li) to the postItemList (UL)
    postItemsList.appendChild(listItem);
    //clear the input field 
    postObject.value = ""; 



    //Create the button element
    let editButton = document.createElement('button');

    editButton.innerHTML = "edit";
    editButton.className = "edit-button";

    postItemsList.appendChild(editButton);

    
    let deleteButton = document.createElement('button');
    deleteButton.innerHTML = "delete";
    editButton.className = "delete-button";

    postItemsList.appendChild(deleteButton);


editButton.addEventListener('click', function() {
    postItemsList.contentEditable = true;
});

deleteButton.addEventListener('click', function() {
    postItemsList.removeChild(listItem);
});


}



//Render Posts Function: Create a function that takes the array of posts and dynamically creates the HTML to display them. Each post should include its title, content, an “Edit” button, and a “Delete” button. Ensure new posts are added to the display without needing a page refresh.


function renderPosts(){


}






//Prevent the default form submission using event.preventDefault().
postFormEl.addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Registration Successful!');
    localStorage.setItem('postObjectSet', JSON.stringify(postObject));
});



//Save the updated array of posts to localStorage (remember to JSON.stringify).

//Re-render the list of posts on the page.

//Clear the form fields.

//Handle Delete Post: Use event delegation or add event listeners to “Delete” buttons.

//When a “Delete” button is clicked, identify the post to be deleted (e.g., using a data attribute for the post ID).

//Remove the post from your local array.

//Update localStorage.

//Re-render the posts.

//Handle Edit Post:Add event listeners to “Edit” buttons.

//When an “Edit” button is clicked, populate the form (or a dedicated edit form/modal) with the selected post’s title and content. You’ll need a way to track which post is being edited.

//Modify the form submission logic (or create a separate update function) to update the existing post in your local array instead of creating a new one.

//Update localStorage.

//Re-render the posts.

//Utility Functions (Optional but Recommended): Consider helper functions for tasks like generating unique IDs, saving to localStorage, loading from localStorage, etc.

//Test All Features Thoroughly:
//Adding new posts with valid and invalid data.
//Display of posts.
//Editing posts (ensure correct post is updated).
//Deleting posts.
//Persistence: Refresh the page, close and reopen the browser to ensure posts are saved and loaded correctly from localStorage.


