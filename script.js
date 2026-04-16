// Конфигурация групп
const coursesData = {
    1: ["CS-11-25", "CS-12-25", "CS-13-25", "AI-14-25", "B-15-25"],
    2: ["Группа 201", "Группа 202", "Группа 203", "Группа 204", "Группа 205", "Группа 206", "Группа 207"],
    3: ["Группа 301", "Группа 302", "Группа 303"]
};

let currentGroup = null;

// Показать нужную секцию
function showSection(sectionId) {
    document.querySelectorAll('.tab-content').forEach(s => s.style.display = 'none');
    document.getElementById(sectionId).style.display = 'block';
}

// Показать группы выбранного курса
function renderGroups(courseId) {
    const container = document.getElementById('groups-container');
    container.innerHTML = '';
    document.getElementById('table-wrapper').style.display = 'none';

    coursesData[courseId].forEach(group => {
        const btn = document.createElement('button');
        btn.className = 'group-btn';
        btn.innerText = group;
        btn.onclick = () => loadSchedule(group);
        container.appendChild(btn);
    });
}

// Загрузить расписание для группы
function loadSchedule(groupName) {
    currentGroup = groupName;
    document.getElementById('table-wrapper').style.display = 'block';
    document.getElementById('current-group-title').innerText = "" + groupName;

    const tbody = document.getElementById('schedule-body');
    tbody.innerHTML = '';

    // Пытаемся достать сохраненные данные из localStorage
    const savedData = JSON.parse(localStorage.getItem('schedule_' + groupName));

    for (let i = 1; i <= 5; i++) {
        const rowData = savedData ? savedData[i - 1] : ["", "", "", "", "", "", ""];
        const tr = document.createElement('tr');
        
        // Номер пары
        tr.innerHTML = `<td>${i}</td>`;
        
        // Остальные ячейки (время, каб, дни недели)
        rowData.forEach(cellText => {
            const td = document.createElement('td');
            td.contentEditable = "true";
            td.innerText = cellText;
            tr.appendChild(td);
        });
        
        tbody.appendChild(tr);
    }
}

// Сохранить расписание текущей группы
function saveCurrentSchedule() {
    if (!currentGroup) return;

    const rows = document.querySelectorAll('#schedule-body tr');
    const scheduleToSave = [];

    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const rowData = [];
        // Начинаем с индекса 1, чтобы пропустить номер пары
        for (let i = 1; i < cells.length; i++) {
            rowData.push(cells[i].innerText);
        }
        scheduleToSave.push(rowData);
    });

    localStorage.setItem('schedule_' + currentGroup, JSON.stringify(scheduleToSave));
    alert('Расписание для ' + currentGroup + ' успешно сохранено!');
}

// Функция, которая переключает возможность редактирования
function setReadOnly(isReadOnly) {
    // Выбираем все ячейки твоей таблицы (замени 'td' на свой селектор, если нужно)
    const cells = document.querySelectorAll('td'); 
    cells.forEach(cell => {
        if (isReadOnly) {
            cell.removeAttribute('contenteditable'); // Запрещаем менять текст
        } else {
            cell.setAttribute(); // Разрешаем менять текст
        }
    });
}

window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const role = urlParams.get('user'); // Ищем слово 'user' в ссылке

    const adminPanel = document.getElementById('admin-zone');

    if (role === 'teacher') {
        // Если зашли как учитель
        adminPanel.style.display = 'block';
        console.log("Добро пожаловать, учитель!");
    } else {
        // Если зашли как студент или просто так
        adminPanel.style.display = 'none';
        console.log("Режим студента: только просмотр.");
    }
};
