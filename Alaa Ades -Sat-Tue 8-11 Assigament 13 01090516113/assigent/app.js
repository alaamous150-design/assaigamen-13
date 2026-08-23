
document.getElementById('save-task-btn').addEventListener('click', function() {
    // 1. استخراج القيم المدخلة من حقول الـ Modal
    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const status = document.getElementById('taskStatus').value;

    if (!title.trim()) {
        alert('يرجى إدخال عنوان المهمة!');
        return;
    }

    console.log('إضافة مهمة جديدة:', { title, description, status });

    const modalElement = document.getElementById('taskModal');
    const modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
    modal.hide();

    document.getElementById('taskForm').reset();
});
 document.getElementById('save-task-btn').addEventListener('click', function() {
    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const status = document.getElementById('taskStatus').value;
    if (!title.trim()) {
        alert('يرجى إدخال عنوان المهمة!');
        return;
    }
    const taskCard = document.createElement('div');
    taskCard.className = 'card mb-3 shadow-sm task-card';
    taskCard.innerHTML = `
        <div class="card-body">
            <h5 class="card-title fw-bold">${escapeHtml(title)}</h5>
            <p class="card-text text-muted small">${escapeHtml(description)}</p>
            <div class="d-flex justify-content-between align-items-center mt-2">
                <button class="btn btn-sm btn-outline-danger delete-task-btn">حذف</button>
            </div>
        </div>
    `;
    taskCard.querySelector('.delete-task-btn').addEventListener('click', function() {
        taskCard.remove();
        updateTaskCounts();
    });
    let targetColumnContainer = null;
    
    if (status === 'todo') {
        targetColumnContainer = document.querySelector('#todo-column .task-container') || document.querySelector('#todo-column');
    } else if (status === 'in-progress') {
        targetColumnContainer = document.querySelector('#in-progress-column .task-container') || document.querySelector('#in-progress-column');
    } else if (status === 'completed') {
        targetColumnContainer = document.querySelector('#completed-column .task-container') || document.querySelector('#completed-column');
    }

    if (targetColumnContainer) {
        const emptyState = targetColumnContainer.querySelector('.empty-state');
        if (emptyState) {
            emptyState.style.display = 'none';
        }

        targetColumnContainer.appendChild(taskCard);
    }

    const modalElement = document.getElementById('taskModal');
    const modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
    modal.hide();

    document.getElementById('taskForm').reset();
    updateTaskCounts();
});

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}

function updateTaskCounts() {
}
document.getElementById('save-task-btn').addEventListener('click', function() {
    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const status = document.getElementById('taskStatus').value; 
    if (!title.trim()) {
        alert('يرجى إدخال عنوان المهمة!');
        return;
    }
    const taskCard = document.createElement('div');
    taskCard.className = 'card mb-3 shadow-sm task-card border-0 rounded-3';
    taskCard.innerHTML = `
        <div class="card-body">
            <h5 class="card-title fw-bold text-dark">${title}</h5>
            <p class="card-text text-muted small mb-2">${description}</p>
            <button class="btn btn-sm btn-outline-danger delete-btn">حذف المهمة</button>
        </div>
    `;

    taskCard.querySelector('.delete-btn').addEventListener('click', function() {
        taskCard.remove();
        updateTaskCounts();
    });

    let targetContainer = document.getElementById(`${status}-column`);

    if (targetContainer) {
        const emptyState = targetContainer.querySelector('.empty-state');
        if (emptyState) {
            emptyState.style.display = 'none';
        }

        targetContainer.appendChild(taskCard);
        updateTaskCounts();
    } else {
        console.error("لم يتم العثور على حاوية العمود:", `${status}-column`);
    }

    const modalElement = document.getElementById('taskModal');
    const modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
    modal.hide();

    document.getElementById('taskForm').reset();
});

function updateTaskCounts() {
    const columns = ['todo', 'in-progress', 'completed'];
    
    columns.forEach(colId => {
        const container = document.getElementById(`${colId}-column`);
        const countElement = document.getElementById(`${colId}-count`);
        
        if (container && countElement) {
            const cards = container.querySelectorAll('.task-card');
            countElement.textContent = `${cards.length} tasks`;
            
            const emptyState = container.querySelector('.empty-state');
            if (emptyState) {
                if (cards.length === 0) {
                    emptyState.style.display = 'block';
                }
            }
        }
    });
}