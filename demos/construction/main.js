document.querySelectorAll('form').forEach(form => form.addEventListener('submit', event => { event.preventDefault(); form.querySelector('.result').textContent = '見本のため実際には送られません'; }));
