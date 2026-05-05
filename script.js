fetch('https://jsonplaceholder.typicode.com/posts')
  .then(res => res.json())
  .then(posts => {
    const list = document.getElementById('postList');

    for (let i = 0; i < 5; i++) {
      const li = document.createElement('li');
      li.textContent = posts[i].title;
      list.appendChild(li);
    }
  });