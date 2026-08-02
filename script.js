function showSection(sectionId) {
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}

document.getElementById('studentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const studentData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        cgpa: document.getElementById('cgpa').value,
        skills: document.getElementById('skills').value
    };

    // Store in local storage for quick frontend testing
    let students = JSON.parse(localStorage.getItem('students') || '[]');
    students.push(studentData);
    localStorage.setItem('students', JSON.stringify(students));

    document.getElementById('studentMsg').innerText = "Profile Saved Successfully!";
    this.reset();
});

function loadStudents() {
    const list = document.getElementById('studentList');
    list.innerHTML = '';
    let students = JSON.parse(localStorage.getItem('students') || '[]');
    
    if(students.length === 0) {
        list.innerHTML = '<li>No student data found.</li>';
        return;
    }

    students.forEach(st => {
        let li = document.createElement('li');
        li.textContent = `${st.name} | CGPA: ${st.cgpa} | Skills: ${st.skills}`;
        list.appendChild(li);
    });
}