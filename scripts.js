let tasks = [];

// Đọc lại tasks từ Local Storage khi tải trang
const savedTasks = localStorage.getItem('tasks');
if (savedTasks) {
  tasks = JSON.parse(savedTasks);
}

// Thêm công việc
const addTask=()=>  {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();

  if (text) {
    const now = new Date();
    const createdAt = now.toLocaleString(); 
    tasks.push({ text, isCompleted: false, createdAt, completedAt: null });
    //
    input.value = '';
  }
  renderTasks();
}

// Hiển thị danh sách công việc
const renderTasks = () => {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = tasks.map((task, index) => `
  <div class="task-item" style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
    <span style="font-weight:bold;">${index+1}.</span>
    <span style="flex:1; color: ${task.isCompleted ? 'green' : 'orange'};">${task.text}</span>
    <span style="font-size:12px; color:#555;">
      Tạo: ${task.createdAt || ''}
      ${task.completedAt ? `<br>Hoàn thành: ${task.completedAt}` : ''}
    </span>
    
    <div class="task-actions" style="display:flex; gap:4px;">
      <button onclick="toggleTask(${index})" 
    style="background-color: ${task.isCompleted ? 'green' : 'orange'}; color: white; padding: 5px 10px; border: none; border-radius: 5px;">
    ${task.isCompleted ? 'Đã hoàn thành' : 'Chưa hoàn thành'}
    </button>
      <button style="color:white" onclick="editTask(${index})">Sửa</button>
      <button style="color:white" onclick="deleteTask(${index})">Xóa</button>
    </div>
  </div>
`).join('');

  // Tính tổng số công việc
  const Tong = tasks.length;
  const CVHoanThanh = tasks.filter(task => task.isCompleted).length;
  const CVChuaHoanThanh = Tong - CVHoanThanh;

  // Hiển thị thống kê
  let stats = document.getElementById('taskStats');
  if (!stats) {
    stats = document.createElement('div');
    stats.id = 'taskStats';
    stats.style.marginTop = '16px';
    taskList.parentNode.insertBefore(stats, taskList.nextSibling);
  }
  stats.innerHTML = `
    <strong  >Tổng số công việc:</strong> ${Tong} <br>
    <span style="color:green;">Đã hoàn thành: ${CVHoanThanh}</span> <br> 
    <span style="color:orange;">Chưa hoàn thành: ${CVChuaHoanThanh}</span>
  `;

  // Hiển thị từng công việc và index trong console
  console.log('Danh sách công việc:');
  tasks.forEach((task, index) => {
    console.log(`Index ${index}:`, task);
  });

  // Lưu lại tasks vào Local Storage
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Đánh dấu hoàn thành
const toggleTask = (index) => {
  const now = new Date();
  if (!tasks[index].isCompleted) {
    tasks[index].isCompleted = true;
    tasks[index].completedAt = now.toLocaleString(); // Lưu thời gian hoàn thành
  } else {
    tasks[index].isCompleted = false;
    tasks[index].completedAt = null; // Bỏ thời gian hoàn thành nếu hoàn tác
  }
  renderTasks();
}
// Sửa công việc
let editIndex = null; // lưu index đang sửa
const editTask = (index) => {
  editIndex = index;
  document.getElementById('editInput').value = tasks[index].text;
  document.getElementById('editForm').style.display = 'block';
}
// Lưu công việc
document.getElementById('editInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    saveEdit();
  }
});
const saveEdit = () => {
  const newText = document.getElementById('editInput').value.trim();
  if (newText) {
    tasks[editIndex].text = newText;
    renderTasks();
    closeEditForm();
  }
}
// Đóng form sửa
document.getElementById('editInput').addEventListener('keydown', (e) => {
  if (e.key === 'Backspace' && document.getElementById('editInput').value === '') {
    closeEditForm();
  }
});

const closeEditForm = () => {
  document.getElementById('editForm').style.display = 'none';
}


// Xóa công việc
const deleteTask = (index) => {
  tasks.splice(index, 1);
  renderTasks();
}

// Thêm bằng phím Enter
document.getElementById('taskInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});

renderTasks();
