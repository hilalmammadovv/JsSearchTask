const workers = [
  { name: "Alice Johnson", status: "Active", department: "Engineering" },
  { name: "Bob Smith", status: "Inactive", department: "Marketing" },
  { name: "Charlie Davis", status: "Active", department: "Finance" },
  { name: "Diana Lee", status: "Active", department: "Human Resources" },
  { name: "Ethan Clark", status: "On Leave", department: "Operations" },
  { name: "Fiona White", status: "Active", department: "Engineering" },
  { name: "George Hall", status: "Inactive", department: "Sales" },
  { name: "Hannah Lewis", status: "Active", department: "Customer Support" },
  { name: "Ian Walker", status: "Active", department: "IT" },
  { name: "Julia Roberts", status: "On Leave", department: "Finance" },
  { name: "Kevin Turner", status: "Active", department: "Marketing" },
  { name: "Laura King", status: "Inactive", department: "Operations" },
  { name: "Michael Young", status: "Active", department: "Engineering" },
  { name: "Nina Scott", status: "Active", department: "Sales" },
  { name: "Oliver Adams", status: "On Leave", department: "Human Resources" }
];

const nameInput = document.getElementById('nameInput');
const deptSelect = document.getElementById('deptSelect');
const workerTable = document.getElementById('workerTable');

function renderTable(list) {
  workerTable.innerHTML = '';  
  for (let i = 0; i < list.length; i++) {
    workerTable.innerHTML += '<tr>' +
      '<td>' + list[i].name + '</td>' +
      '<td>' + list[i].status + '</td>' +
      '<td>' + list[i].department + '</td>' +
      '</tr>';
  }
}

function filterWorkers() {
  const nameVal = nameInput.value.toLowerCase();
  const deptVal = deptSelect.value;
  const filtered = [];

  for (let i = 0; i < workers.length; i++) {
    const w = workers[i];
    if ((nameVal === '' || w.name.toLowerCase().includes(nameVal)) &&
        (deptVal === '' || w.department === deptVal)) {
      filtered.push(w);
    }
  }

  renderTable(filtered);
}


renderTable(workers);


nameInput.addEventListener('input', filterWorkers);
deptSelect.addEventListener('change', filterWorkers);
