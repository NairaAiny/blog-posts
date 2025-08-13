 const postsContainer = document.getElementById('posts'); 
  const spinner = document.getElementById('spinner'); 
 
  async function fetchPosts() { 
    try { 
      spinner.classList.remove('hidden'); 
      const response = await fetch('./posts.json'); 
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`); 
      const posts = await response.json(); 
      setTimeout(() => { 
        spinner.classList.add('hidden'); 
        if (posts.length === 0) { 
          postsContainer.innerHTML = '<p>No posts found.</p>'; 
        } else { 
          displayPosts(posts.slice(0, 6)); 
        } 
      }, 2000); 
    } catch (error) { 
      spinner.classList.add('hidden'); 
      console.error('Fetch error:', error); 
      postsContainer.innerHTML = `<p>Error loading posts. Check console for details. 
${error.message}</p>`; 
      // Fallback to JSONPlaceholder API 
      fetchFallback(); 
    } 
  } 

  async function fetchFallback() { 
    try { 
      const response = await fetch('https://jsonplaceholder.typicode.com/posts'); 
      const posts = await response.json(); 
      displayPosts(posts.slice(0, 6)); 
    } catch (error) { 
      postsContainer.innerHTML = '<p>Both local and API fetch failed.</p>'; 
    } 
  } 
 
  function displayPosts(posts) { 
    postsContainer.innerHTML = ''; 
    posts.forEach(post => { 
      const postEl = document.createElement('div'); 
      postEl.className = 'post'; 
      postEl.innerHTML = ` 
        <h3>${post.title || 'No Title'}</h3> 
        <p>${post.body || 'No Content'}</p> 
      `; 
      postsContainer.appendChild(postEl); 
    }); 
  }
   document.addEventListener('DOMContentLoaded', fetchPosts); 
 
 