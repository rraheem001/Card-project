

// // +=

const reviews = [
    {
        id: 1,
        name: "Aden Ross",
        job: "Youtber",
        p: " Abstraction is one of the key concepts of object-oriented programming (OOP) languages. Its main goal is to handle complexity by hiding ",
        img: "Adin.jpg"
    },

    {
        id: 2,
        name: "Anthony Joshh",
        job: "Boxer",
        p: " For If we consider a dog, then its state is - name, breed, color, and the behavior is - barking, wagging the tail, runnin, people do not think of a car as a set of tens of thousands of individual parts. They think of it ",
        img: "Anthony.jpg"
    },

    {
        id: 3,
        name: "Ishaya Gambo",
        job: "Lecturer",
        p: " If we consider the real-world, we can find many objects around us, cars, dogs, humans, etc. All  example, people do not think of a car as a set of tens of thousands of individual parts. They think of it ",
        img: "Gambo.jpg"
    },

    {
        id: 4,
        name: "Kylian Mbappe",
        job: "Baller",
        p: " the details of how the engine, transmission, and braking the details of how the engine, transmission, and braking systems work.systems work. ",
        img: "Mbappe.jpg"
    },

    {
        id: 5,
        name: "Ishow Speed",
        job: "Streamer",
        p: "  without worrying about the complexity of the parts that form the car. They can ignore do not think of a car as a set of tens of thousands of individual parts. They think of it ",
        img: "Speed.jpg"
    },

    {
        id: 6,
        name: "Alan Walker",
        job: "Artist",
        p: " For example, people do not well-defined object with its own unique behavior. This abstraction allows people to use a car to drive to the desired location of a car as a set of tens of thousands of individual parts. They think of it ",
        img: "Alan.jpg"
    },


]

const light = document.getElementById('light');
const dark = document.getElementById('dark');
const box = document.querySelector('.box');
const header = document.getElementById('head')


window.addEventListener('DOMContentLoaded' ,() => {
    document.body.style.backgroundColor = "black";
    box.style.backgroundColor = "gray"
    header.style.color = "White"
} )

dark.addEventListener("click", () => {
    document.body.style.backgroundColor = "black";
    box.style.backgroundColor = "gray";
    header.style.color = "White"
    box.style.boxShadow  = "10px 10px 5px wheat";
})

light.addEventListener("click", () => {
    document.body.style.backgroundColor = "white";
    box.style.backgroundColor = "wheat"
    box.style.boxShadow  = "10px 10px 5px #0a0a0a";
    header.style.color = "black"

})

const image = document.getElementById("emg");
const boss = document.getElementById("boss");
const title = document.getElementById("job");
const paragraph = document.getElementById("pg");


const left = document.getElementById("left");
const right = document.getElementById("right");
const random = document.getElementById("random");

let nextPerson = 0;

window.addEventListener('DOMContentLoaded' , ()=> {
    newFace(nextPerson);
})

function newFace() {
    const item = reviews[nextPerson]
    image.src = item.img
    boss.textContent = item.name
    title.textContent = item.job
    paragraph.textContent = item.p
}

right.addEventListener("click", () => {
    nextPerson++;

    if (nextPerson > reviews.length) {
        nextPerson = 0
    }

    newFace()
})


left.addEventListener("click", () => {
    nextPerson--;

    if (nextPerson < 0) {
        nextPerson = reviews.length -1
    }

    newFace()
})

random.addEventListener("click", () => {
    nextPerson = Math.floor(Math.random() * reviews.length);
    newFace()
})