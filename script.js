const workouts = {
    chest: ["Push Ups", "Bench Press", "Chest Flyes", "Incline Press"],
    back: ["Pull Ups", "Bent Over Rows", "Lat Pulldown", "Deadlift"],
    legs: ["Squats", "Lunges", "Leg Press", "Calf Raises"],
    arms: ["Bicep Curls", "Tricep Dips", "Hammer Curls", "Skull Crushers"]
};

function showWorkout(muscle) {
    const section = document.getElementById('workout-section');
    const title = document.getElementById('workout-title');
    const list = document.getElementById('exercise-list');
    const completeMsg = document.getElementById('complete-msg');

    title.innerText = muscle.toUpperCase() + " WORKOUT";
    list.innerHTML = '';
    completeMsg.classList.add('hidden');

    workouts[muscle].forEach(function(exercise) {
        const li = document.createElement('li');
        li.innerHTML = `<input type="checkbox"> ${exercise}`;
        li.querySelector('input').addEventListener('change', checkComplete);
        list.appendChild(li);
    });

    section.classList.remove('hidden');
}

function checkComplete() {
    const checkboxes = document.querySelectorAll('#exercise-list input');
    const allChecked = [...checkboxes].every(cb => cb.checked);
    if (allChecked) {
        document.getElementById('complete-msg').classList.remove('hidden');
    }
}
function checkComplete() {
    const checkboxes = document.querySelectorAll('#exercise-list input');
    const total = checkboxes.length;
    const checked = [...checkboxes].filter(cb => cb.checked).length;

    const percent = (checked / total) * 100;
    document.getElementById('progress-bar').style.width = percent + '%';
    document.getElementById('progress-text').innerText = checked + ' / ' + total + ' completed';

    if (checked === total) {
        document.getElementById('complete-msg').classList.remove('hidden');
    }
}
let timerInterval = null;

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    let seconds = 30;
    document.getElementById('timer-display').innerText = seconds;

    timerInterval = setInterval(function() {
        seconds--;
        document.getElementById('timer-display').innerText = seconds;
        if (seconds <= 0) {
            clearInterval(timerInterval);
            document.getElementById('timer-display').innerText = "Done! 💪";
        }
    }, 1000);
}