function openFeatures() {
    var allElems = document.querySelectorAll('.elem');
    var allFullElems = document.querySelectorAll('.fullElem');
    var backs = document.querySelectorAll('.back');

    allElems.forEach((elem) => {
        elem.addEventListener('click', () => {
            allFullElems[elem.id].style.display = 'block';
        })
    })

    backs.forEach((elem) => {
        elem.addEventListener('click', () => {
            allFullElems[elem.id].style.display = 'none'
        })
    })
}

openFeatures()

let form = document.querySelector('.addTask form')
let taskInput = document.querySelector('.addTask form #task-input')
let taskDetailsInput = document.querySelector('.addTask form textarea')
let taskCheckbox = document.querySelector('.addTask form #check')
let dayPlanner = document.querySelector('.daily-planner-fullpage .day-planner')

let allTask = document.querySelector('.allTask')
var tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTask() {
    let sum = ''
    for (let i = 0; i < tasks.length; i++) {
        sum += `<div class="task" data-index=${i}>
                       <div>
                            <button class="bin-btn"><i class="ri-delete-bin-6-line"></i></button>
                            <h5>${tasks[i].task} <span class='${tasks[i].imp}'>Imp</span></h5>
                       </div>
                       <button>Mark as Completed</button>
                </div>`;
    }
    allTask.innerHTML = sum;

    let bins = document.querySelectorAll('.bin-btn');
    bins.forEach((bin) => {
        bin.addEventListener('click', () => {
            const index = parseInt(bin.closest('.task').dataset.index)
            tasks.splice(index, 1)
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTask()
        })
    })
}

function addTask() {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        tasks.push({
            task: taskInput.value,
            details: taskDetailsInput.value,
            imp: taskCheckbox.checked
        })
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTask();
        form.reset();
    })
}

function dailyPlanner() {
    let dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {};

    var hours = Array.from({ length: 18 }, (elem, idx) => {
        return `${6 + idx}:00 - ${7 + idx}:00`
    })

    let wholeDaySum = '';
    hours.forEach((hour, idx) => {
        wholeDaySum += `<div class="day-planner-time">
                    <p>${hour}</p>
                    <input data-index=${idx} type="text" placeholder="..." value="${dayPlanData[idx] ?? ''}">
                </div>`
        dayPlanner.innerHTML = wholeDaySum;
    })
    let dayPlannerInputs = document.querySelectorAll('.day-planner .day-planner-time input')
    dayPlannerInputs.forEach((input) => {
        input.addEventListener('input', () => {
            dayPlanData[input.dataset.index] = input.value
            localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData))
        })

    })
}

function motivationalQuote() {
    var motivationQuote = document.querySelector('.motivation-2 h4');
    var motivationAuthor = document.querySelector('.motivation-3 h4');
    async function fetchQuote(params) {
        let response = await fetch('https://dummyjson.com/quotes/random')
        let data = await response.json()
        motivationQuote.innerText = data.quote;
        motivationAuthor.innerText = '- ' + data.author;
    }
    fetchQuote()
}

addTask()
renderTask()
dailyPlanner()
motivationalQuote()

let totalSeconds = 1200;
let timer = document.querySelector('.pomo-timer h1');
let startTimer = document.querySelector('.start-timer');
let pauseTimer = document.querySelector('.pause-timer');
let resetTimer = document.querySelector('.reset-timer');
let session = document.querySelector('.pomodoro-fullpage .session');
let header1 = document.querySelector('header .header1');
let header2 = document.querySelector('header .header2');


function updateTime() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    timer.innerText = `${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
}

function timerPomo() {
    let intervalId = null;
    let isBreak = false;

    startTimer.addEventListener('click', () => {
        if (intervalId) return;
        intervalId = setInterval(() => {
            if (totalSeconds <= 0) {
                clearInterval(intervalId);
                intervalId = null;
                if (!isBreak) {
                    // switch to break
                    isBreak = true;
                    totalSeconds = 300;
                    session.innerHTML = "Take a break.";
                    session.style.backgroundColor = 'var(--blue)';
                } else {
                    // switch to work session
                    isBreak = false;
                    totalSeconds = 1200;
                    session.innerHTML = "Work Session";
                    session.style.backgroundColor = 'var(--green)';
                }
                updateTime();
                return;
            }
            totalSeconds--;
            updateTime();
        }, 1000);
    });
    pauseTimer.addEventListener('click', () => {
        clearInterval(intervalId);
        intervalId = null;
    });
    resetTimer.addEventListener('click', () => {
        clearInterval(intervalId);
        intervalId = null;
        isBreak = false;
        totalSeconds = 1200;
        updateTime();
    });
}

async function weatherAPICall() {
    const apiKey = '895f1ec6ce88451cb24112332262901';
    let city = 'Hyderabad, Sindh'
    let response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`);
    let data = await response.json();


    const totalWeekDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    setInterval(() => {

        var date = new Date();
        var dayOfWeek = totalWeekDays[date.getDay()];
        var hour = date.getHours();
        if (hour > 12) {
            hour = String(hour - 12).padStart(2, "0");
        }
        var minutes = String(date.getMinutes()).padStart(2, "0");
        var seconds = String(date.getSeconds()).padStart(2, "0");
        var dateToday = date.getDate();
        var month = months[date.getMonth()];
        var year = date.getFullYear();

        header1.innerHTML = `<h1>${dayOfWeek} ${hour}:${minutes}:${seconds}</h1>
                        <h1>${data.location.name}, ${data.location.region}, ${data.location.country}</h1>
                        <br>
                        <h2>${dateToday} ${month}, ${year}</h2>
                        <h2>Time Zone: ${data.location.tz_id}</h2>`;
    }, 1000)
    header2.innerHTML = `<h2>${data.current.temp_c} °C</h2>
                        <h4>${data.current.condition.text}<img src="${data.current.condition.icon}"></h4>
                        <h3>Precipitation: ${data.current.precip_in}%</h3>
                        <h3>Humidity: ${data.current.humidity}%</h3>
                        <h3>Wind Direction: ${data.current.wind_dir}</h3>
                        <h3>Wind: ${data.current.wind_kph} km/h</h3>`;
}

function themeChanger() {
    var theme = document.querySelector('.theme');
    var rootElement = document.documentElement;
    var flag = 0;
    theme.addEventListener('click', () => {
        if (flag == 0) {
            rootElement.style.setProperty('--pri', '#DFD0B8')
            rootElement.style.setProperty('--sec', '#222831')
            rootElement.style.setProperty('--tri1', '#948979')
            rootElement.style.setProperty('--tri2', '#393E46')
            flag = 1
        }
        else if (flag == 1) {
            rootElement.style.setProperty('--pri', '#F8F4E1')
            rootElement.style.setProperty('--sec', '#381C0A')
            rootElement.style.setProperty('--tri1', '#FEBA17')
            rootElement.style.setProperty('--tri2', '#74512D')
            flag = 0
        }
    })
}

updateTime()
timerPomo()
weatherAPICall()
themeChanger()