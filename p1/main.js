// console.log(123);

function toogleAnswer(id) {
    // const answerElement = document.querySelector("#" + id)
    const answerElement = document.querySelector(`#${id}`)

    // console.log(answerElement)

    // console.log(getComputedStyle(answerElement, null))
    // console.log(getComputedStyle(answerElement, null).display)
    // console.log(answerElement.style)
    // console.log(answerElement.style.display)
    
    if (answerElement.style.display === "none" || !answerElement.style.display) {
        answerElement.style.display = "block"
    } else {
        answerElement.style.display = "none"
    }
}