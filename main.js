const students = [
  { 
    id: 1,
    name: "Tom", 
    age: 18, 
    city: "Bishkek",
    grades: [5, 4, 3, 5],
    hobbies: ["football", "gaming"],
    isGraduated: false
  },
  { 
    id: 2,
    name: "Anna", 
    age: 20, 
    city: "Osh",
    grades: [3, 2, 4, 3],
    hobbies: ["reading", "painting", "yoga"],
    isGraduated: true
  },
  { 
    id: 3,
    name: "Bob", 
    age: 19, 
    city: "Karakol",
    grades: [5, 5, 5, 4],
    hobbies: [],
    isGraduated: false
  },
  { 
    id: 4,
    name: "Lisa", 
    age: 22, 
    city: "Bishkek",
    grades: [4, 5, 5, 5],
    hobbies: ["volleyball", "travel"],
    isGraduated: true
  },
  { 
    id: 5,
    name: "John", 
    age: 21, 
    city: "Talas",
    grades: [2, 3, 2, 4],
    hobbies: ["movies", "football"],
    isGraduated: false
  },
  { 
    id: 6,
    name: "Mila", 
    age: 23, 
    city: "Osh",
    grades: [5, 4, 4, 5],
    hobbies: ["reading", "cooking"],
    isGraduated: true
  },
  { 
    id: 7,
    name: "Alex", 
    age: 19, 
    city: "Naryn",
    grades: [3, 3, 4, 3],
    hobbies: ["music", "football"],
    isGraduated: false
  },
  { 
    id: 8,
    name: "Kate", 
    age: 20, 
    city: "Bishkek",
    grades: [4, 4, 5, 5],
    hobbies: ["dance", "photography"],
    isGraduated: true
  },
  { 
    id: 9,
    name: "Nick", 
    age: 18, 
    city: "Talas",
    grades: [5, 5, 4, 5],
    hobbies: ["gaming", "reading"],
    isGraduated: false
  },
  { 
    id: 10,
    name: "Sara", 
    age: 21, 
    city: "Osh",
    grades: [4, 5, 3, 4],
    hobbies: ["travel", "yoga"],
    isGraduated: true
  }
];

const container = document.querySelector('.container');
const allCards = document.createElement('div');
allCards.classList.add('all-cards');
container.appendChild(allCards);
students.forEach(student => {
  const studentDiv = document.createElement('div');
  studentDiv.classList.add('student-card');
  studentDiv.innerHTML = `
    <h2>${student.name}</h2>
    <p>Age: ${student.age}</p>
    <p>City: ${student.city}</p>
    <p>Grades: ${student.grades.join(', ')}</p>
    <p>Hobbies: ${student.hobbies.length ? student.hobbies.join(', ') : 'None'}</p>
    <div class="statusCircle"><p>Status:</p>
    <p class="circle"></p>
    </div>
  `;
  
const StatusCircle = studentDiv.querySelector('.circle');
if(student.isGraduated === true){
    StatusCircle.classList.add('green');
} else {
    StatusCircle.classList.add('red');
}
allCards.appendChild(studentDiv);

});
const button = document.querySelector('button');
const input = document.querySelector('input');
button.addEventListener('click', () => {
    const searchName = input.value.toLowerCase();
    const foundIndex = students.findIndex(student => student.name.toLowerCase() === searchName);
    
    if (foundIndex !== -1) {
        alert(foundIndex);
    } else {
        alert('Пользователь не найден');
    }
    input.value = '';
});





students.forEach((stud) => {
    return console.log(stud.name);
    
});

console.log(students.filter((stud) => {
    return stud.age <= 19
})
);
const total = students.map((stud) => {
    const gpa = stud.grades.reduce((sum, grade) => sum + grade, 0);
    return {
        id: stud.id,
        name: stud.name,
        grade: gpa / stud.grades.length
    };
});
console.log(total);

console.log(
    students.sort((a, b) => {
    return b.age - a.age;})[0].age - students.sort((a, b) => {
    return a.age - b.age;})[0].age
)

console.log(students.filter(stud => stud.isGraduated === true).length);

console.log(students.reverse());


