document.addEventListener('DOMContentLoaded', () => {
    const postsContainer = document.getElementById('posts');
    const postForm = document.getElementById('postForm');
    const tasksList = document.getElementById('tasksList');

    const tasks = [
        {
            id: 1,
            title: 'Переписать проект на Vue 3',
            description: 'Quia et suscipit nauscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut quas totam nostrum rerum est autem sunt rem eveniet architecto',
            date: '21.10.21',
            time: '14:31',
            status: 'pending'
        },
    ];

    function createTaskElement(task) {
        const statusText = {
            'done': 'Готово',
            'pending': 'В прогрессе',
            'failed': 'Не выполнено'
        };

        const statusClass = {
            'done': 'status-done',
            'pending': 'status-pending',
            'failed': 'status-failed'
        };

        const div = document.createElement('div');
        div.className = 'task-item';
        div.innerHTML = `
            <div class="task-content">
                <div class="task-title">${task.title}</div>
                <div class="task-description">${task.description}</div>
            </div>
            <div class="task-meta">
                <div class="task-date">${task.date}</div>
                <div class="task-time">${task.time}</div>
                <div class="task-status ${statusClass[task.status]}">${statusText[task.status]}</div>
            </div>
        `;
        return div;
    }

    function loadTasks() {
        tasksList.innerHTML = '';
        tasks.forEach(task => {
            const taskElement = createTaskElement(task);
            tasksList.appendChild(taskElement);
        });
    }

    function loadPosts() {
        fetch('http://localhost:3000/posts')
            .then(response => response.json())
            .then(posts => {
                postsContainer.innerHTML = '';
                posts.forEach(post => {
                    const postElement = createPostElement(post);
                    postsContainer.appendChild(postElement);
                });
            })
            .catch(error => console.error('Ошибка:', error));
    }


    function createPostElement(post) {
        const div = document.createElement('div');
        div.className = 'post';
        div.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <div class="post-actions">
                <button onclick="deletePost(${post.id})" class="delete-btn">Удалить</button>
            </div>
        `;
        return div;
    }


    postForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('title').value;
        const content = document.getElementById('content').value;

        fetch('http://localhost:3000/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, content }),
        })
        .then(response => response.json())
        .then(() => {
            loadPosts();
            postForm.reset();
        })
        .catch(error => console.error('Ошибка:', error));
    });

    window.deletePost = (id) => {
        fetch(`http://localhost:3000/posts/${id}`, {
            method: 'DELETE',
        })
        .then(() => loadPosts())
        .catch(error => console.error('Ошибка:', error));
    };

    loadPosts();
    loadTasks();
});