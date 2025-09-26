# Personal Blog Application

This is a simple blog post website application that allows users to create posts with a title and content. The user can enter the title and content in the specified fields and click the "Create Post" button to add it to the blog post content section. The title and content fields include validation: the title must be of type text and cannot be empty, and the content can be at most 200 characters long.

Users can update or delete posts after they are created by clicking the corresponding buttons. When the user clicks the "Edit" button, the blog post is replaced with a form that can be modified and saved by clicking the "Save" button.

All blog posts are stored in the browser's local storage, so they persist between page refreshes or when closing the tab or browser. Editing and deleting posts also update local storage to reflect the most recent version of the blog posts.

The challenges I faced were mainly related to editing (updating) existing posts. Another challenge involved data types: I was trying to add numbers, but I was actually concatenating a string with a number, and it took me a long time to figure out. I would also say that an issue in my code is that it is not as DRY (Don't Repeat Yourself) as I would like it to be. Some parts of the code could probably have been factored into reusable functions.