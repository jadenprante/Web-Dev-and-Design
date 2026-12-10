let timeoutCount = 0;
let task1Count = 0;
let task2Count = 0;

function timeoutTask() {
    console.log(`Timeout Task ${++timeoutCount}`);

    if (timeoutCount < 5) {
        setTimeout(timeoutTask, 0);
    }
}

function addTask1() {
    console.log(`Task 1: ${++task1Count}`);

    if (task1Count < 5) {
        Promise.resolve().then(addTask1);
    }
}

function addTask2() {
    console.log(`Task 2: ${++task2Count}`);

    if (task2Count < 5) {
        Promise.resolve().then(addTask2);
    }
}

setTimeout(timeoutTask, 0);
addTask1();
addTask2();