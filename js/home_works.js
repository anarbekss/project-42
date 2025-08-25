const characte = document.querySelector('.characters-list')

async function fetchCards() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!response.ok) {
        throw new Error('Ошибка загрузки данных');
      }

      const data = await response.json();

      // берем только первые 12 карточек, чтобы не было слишком много
      const posts = data.slice(0, 12);

      posts.forEach(post => {
        const card = document.createElement('div');
        card.classList.add('character-card');

        card.innerHTML = `
          <div class="character-photo">
          <img src="https://picsum.photos/300/150" alt="Картинка">
          </div>
          <h3>${post.title}</h3>
          <p>${post.body}</p>
        `;

        characte.appendChild(card);
      });
    } catch (error) {
      console.error(error);
      characte.innerHTML = "<p>Ошибка загрузки карточек :(</p>";
    }
  }

  fetchCards();