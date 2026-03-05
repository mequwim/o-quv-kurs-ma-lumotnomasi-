// Yoshni aniqlash
function yoshi(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    return age || 0;
}

// Sahifa yuklanganda LocalStorage-dan o'qish
document.addEventListener("DOMContentLoaded", () => {
    const students = JSON.parse(localStorage.getItem("students")) || [];
    students.forEach(s => createCard(s));
});

// Yangi talaba qo'shish
function addStudent() {
    const data = {
        id: Date.now(),
        ism: document.getElementById("fname").value,
        kurs: document.getElementById("kurs").value,
        tugilgan: document.getElementById("tugilgan").value,
        telefon: document.getElementById("telefon").value,
        kun: document.getElementById("kun").value,
        jins: document.getElementById("jins").value,
        vaqt: document.getElementById("vaqt").value
    };

    if (!data.ism || !data.kurs || !data.tugilgan) {
        alert("Asosiy ma'lumotlarni to'ldiring!");
        return;
    }

    const students = JSON.parse(localStorage.getItem("students")) || [];
    students.push(data);
    localStorage.setItem("students", JSON.stringify(students));

    createCard(data);
    resetForm();
}

// Kartani vizual yaratish
function createCard(student) {
    const container = document.getElementById("students");
    const card = document.createElement("div");
    card.className = "card";
    card.id = `std-${student.id}`;

    card.innerHTML = `
        <strong>${student.ism}</strong><br>
        <small>Yoshi: ${yoshi(student.tugilgan)} | ${student.jins}</small><hr>
        Kurs: ${student.kurs}<br>
        Vaqt: ${student.vaqt} (${student.kun})<br>
        Tel: ${student.telefon}
        <div class="card-btns">
            <button class="edit-btn" onclick="editStudent(${student.id})">Tahrirlash</button>
            <button class="delete-btn" onclick="deleteStudent(${student.id})">O'chirish</button>
        </div>
    `;
    container.appendChild(card);
}

// O'chirish
function deleteStudent(id) {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    students = students.filter(s => s.id !== id);
    localStorage.setItem("students", JSON.stringify(students));
    document.getElementById(`std-${id}`).remove();
}

// Tahrirlash (Ma'lumotni formaga qaytaradi)
function editStudent(id) {
    const students = JSON.parse(localStorage.getItem("students")) || [];
    const s = students.find(item => item.id === id);

    if (s) {
        document.getElementById("fname").value = s.ism;
        document.getElementById("kurs").value = s.kurs;
        document.getElementById("tugilgan").value = s.tugilgan;
        document.getElementById("telefon").value = s.telefon;
        document.getElementById("kun").value = s.kun;
        document.getElementById("jins").value = s.jins;
        document.getElementById("vaqt").value = s.vaqt;

        deleteStudent(id); // Eskisini o'chiradi, "Qo'shish"ni bossangiz yangi bo'lib tushadi
        window.scrollTo(0, 0);
    }
}

function resetForm() {
    ["fname", "kurs", "tugilgan", "telefon", "vaqt"].forEach(id => {
        document.getElementById(id).value = "";
    });
}