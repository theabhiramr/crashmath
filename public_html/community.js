document.addEventListener('DOMContentLoaded', function () {
    let posts = JSON.parse(localStorage.getItem('posts')) || [
        {
            title: 'How to solve a quadratic equation?',
            author: 'MathWizard',
            date: 'March 12, 2023',
            content: "I'm having trouble understanding how to solve a quadratic equation. Can someone explain the process to me?",
        },
        {
            title: 'Recommendation for Calculus Textbook?',
            author: 'JohnDoe',
            date: 'March 10, 2023',
            content: "I'm looking for a good calculus textbook to help me study for my exam. Any recommendations?",
        },
        {
            title: 'How to graph a trig function?',
            author: 'TrigMaster',
            date: 'March 8, 2023',
            content: "I'm having trouble graphing a trig function. Can someone walk me through the process?",
        }
    ];

    function generateTags(content) {
        const words = content.split(/\W+/);
        const uniqueWords = new Set(words.map(word => word.toLowerCase()));
        return Array.from(uniqueWords);
    }

    posts.forEach(post => {
        post.tags = generateTags(post.content);
    });

    function renderPosts(filteredPosts) {
        const postContainer = document.getElementById('post-container');
        postContainer.innerHTML = '';

        filteredPosts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.classList.add('post');
            postElement.innerHTML = `
                <h3>${post.title}</h3>
                <p class="post-meta">Posted by <a href="#">${post.author}</a> on ${post.date}</p>
                <p class="post-content">${post.content}</p>
                <a href="#" class="read-more-link">Read more &rarr;</a>
            `;
            postContainer.appendChild(postElement);
        });
    }

    function addNewPost(title, author, date, content) {
        const newPost = {
            title,
            author,
            date,
            content,
            tags: generateTags(content)
        };

        posts.push(newPost);
        localStorage.setItem('posts', JSON.stringify(posts));
        renderPosts(posts);
    }

    document.querySelector('#addNewPost').addEventListener('submit', function (event) {
        event.preventDefault();

        const title = document.querySelector('#post-title').value;
        const author = document.querySelector('#post-author').value;
        const date = new Date().toLocaleDateString();
        const content = document.querySelector('#post-content').value;

        if (title && author && content) {
            addNewPost(title, author, date, content);
        }
    });

    document.getElementById('search-bar').addEventListener('input', function (event) {
        const searchTerm = event.target.value.toLowerCase();

        const filteredPosts = posts.filter(post => {
            return post.tags.some(tag => tag.toLowerCase().includes(searchTerm));
        });

        renderPosts(filteredPosts);
    });

    function init() {
        renderPosts(posts);
    }

    init();
});

const activateCreation = () => {
    const newPostButton = document.querySelector("#addNewPost > h4");
    const inputFields = document.querySelector("#addNewPost > div");
    newPostButton.addEventListener("click", ()=>{
        inputFields.classList.toggle("active");
        newPostButton.classList.toggle("active");

        if (inputFields.classList.contains("active")) {
            newPostButton.innerHTML = "close form";
        } else {
            newPostButton.innerHTML = "create new post";
        }
    }); 
}
    
