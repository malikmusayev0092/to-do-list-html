const input = document.getElementById('taskInput');
const btn = document.getElementById('addBtn');
const list = document.getElementById('taskList');

btn.addEventListener('click', () => {
  const value = input.value.trim();

  if (value !== '') {
    const li = document.createElement('li');
    const deleteBtn = document.createElement('button');
    const doneBtn = document.createElement('button');
    const reset = document.createElement('button');

    li.textContent = value + " ";

    deleteBtn.textContent = "Sil";
    doneBtn.textContent = "Okey";
    reset.textContent = "Sıfırla";

    // buttonları əlavə et
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);
    li.appendChild(reset);

    // silmək
    deleteBtn.addEventListener('click', () => {
      li.remove();
      console.log(`Deleted: ${value}`);
    });

    // xətt çək
    doneBtn.addEventListener('click', () => {
      li.style.textDecoration = "line-through";
    });

    // xətti sil
    reset.addEventListener('click', () => {
      li.style.textDecoration = "none";
    });

    list.appendChild(li);
    console.log(`Added: ${value}`);

    input.value = '';
  }
});

// Enter ilə əlavə et
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') btn.click();
});