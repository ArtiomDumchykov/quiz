// const answerBtns = document.querySelectorAll(".quiz__btn");

// console.log(answerBtns);

// // answerBtns.forEach(function(answerItem, idx, _arr) {})
// // answerBtns.forEach((answerItem, idx, _arr) => {})
// // answerBtns.forEach(callback)

// // function callback(answerItem, idx, _arr) {
// //     console.log(idx, _arr)
// // }

// // // answerBtns.forEach(answerItem, idx => {})
// // answerBtns.forEach((answerItem, idx) => {})

// // answerBtns.forEach((answerItem) => {})
// answerBtns.forEach(answerItem => {
//     console.log(answerItem)

//     answerItem.addEventListener("click", () => {
//         const answerId = answerItem.dataset.answerId;
//         console.log(answerId)

//         const answerElement = document.querySelector(`#${answerId}`);

        
//             if (answerElement.style.display === "none" || !answerElement.style.display) {
//                 answerElement.style.display = "block"
//             } else {
//                 answerElement.style.display = "none"
//             }
//     })

    
// })


//================================================================================

// const quizListElement = document.querySelector(".quiz__list")


// quizListElement.addEventListener("click", (event) => {
//     // console.log(event)
//     // console.log(event.target)
//     // console.log(event.currentTarget)

//     const target = event.target

//     if (target.nodeName !== "BUTTON") {
//         return
//     }

//     const qyizBtn = target;

//     const answerId = qyizBtn.dataset.answerId;


//     const answerElement = document.querySelector(`#${answerId}`);


//     if (answerElement.style.display === "none" || !answerElement.style.display) {
//         answerElement.style.display = "block";
//     } else {
//         answerElement.style.display = "none";
//     }
// })

//================================================================================

// const quizListElement = document.querySelector(".quiz__list")

// // const DISPLAY_SHOW = "block";
// // const DISPLAY_HIDE = "none";

// quizListElement.addEventListener("click", (event) => {
//     // console.log(event)
//     // console.log(event.target)
//     // console.log(event.currentTarget)

//     const target = event.target

//     if (target.nodeName !== "BUTTON") {
//         return
//     }

//     const qyizBtn = target;

//     const answerId = qyizBtn.dataset.answerId;
//     // console.log(answerId)

//     const answerElement = document.querySelector(`#${answerId}`);

//     const DISPLAY_SHOW = "block";
//     const DISPLAY_HIDE = "none";

//     if (answerElement.style.display === DISPLAY_HIDE || !answerElement.style.display) {
//         answerElement.style.display = DISPLAY_SHOW ;
//     } else {
//         answerElement.style.display = DISPLAY_HIDE;
//     }
// })

//================================================================================

const quizListElement = document.querySelector(".quiz__list")

// const DISPLAY_SHOW = "block";
// const DISPLAY_HIDE = "none";

quizListElement.addEventListener("click", toogleShow)
// quizListElement.addEventListener("click", toogleShow(event))


function toogleShow(event) {
    // console.log(event)
    // console.log(event.target)
    // console.log(event.currentTarget)

    const target = event.target

    if (target.nodeName !== "BUTTON") {
        return
    }

    const qyizBtn = target;

    const answerId = qyizBtn.dataset.answerId;
    // console.log(answerId)

    const answerElement = document.querySelector(`#${answerId}`);

    const DISPLAY_SHOW = "block";
    const DISPLAY_HIDE = "none";

    if (answerElement.style.display === DISPLAY_HIDE || !answerElement.style.display) {
        answerElement.style.display = DISPLAY_SHOW ;
    } else {
        answerElement.style.display = DISPLAY_HIDE;
    }
}