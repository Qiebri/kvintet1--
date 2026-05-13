// ===== ЧЕК-ЛИСТЫ =====

//  функция загрузки чек-листа
function loadChecklist(prefix, totalItems) {
    for(let i = 0; i < totalItems; i++) {
        const checkbox = document.getElementById(`item${i}`);
        if (checkbox) {
            const checked = localStorage.getItem(`${prefix}_check_${i}`) === 'true';
            checkbox.checked = checked;
            
            const label = document.querySelector(`label[for="item${i}"]`);
            if(label) {
                if(checked) {
                    label.classList.add('completed');
                } else {
                    label.classList.remove('completed');
                }
            }
        }
    }
    updateProgress(prefix, totalItems);
}

// функция обновления прогресса
function updateProgress(prefix, totalItems) {
    let completed = 0;
    for(let i = 0; i < totalItems; i++) {
        if(localStorage.getItem(`${prefix}_check_${i}`) === 'true') completed++;
    }
    const percent = (completed / totalItems) * 100;
    const progressBar = document.getElementById('progressBar');
    const stats = document.getElementById('stats');
    
    if(progressBar) {
        progressBar.style.width = percent + '%';
        progressBar.textContent = Math.round(percent) + '%';
    }
    if(stats) {
        stats.textContent = `Выполнено: ${completed} из ${totalItems}`;
    }
}

// функция инициализации чек-листа
function initChecklist(prefix, totalItems) {
    for(let i = 0; i < totalItems; i++) {
        const checkbox = document.getElementById(`item${i}`);
        if(checkbox) {
            checkbox.addEventListener('change', function() {
                localStorage.setItem(`${prefix}_check_${i}`, this.checked);
                const label = document.querySelector(`label[for="item${i}"]`);
                if(label) {
                    if(this.checked) {
                        label.classList.add('completed');
                    } else {
                        label.classList.remove('completed');
                    }
                }
                updateProgress(prefix, totalItems);
            });
        }
    }
    loadChecklist(prefix, totalItems);
}