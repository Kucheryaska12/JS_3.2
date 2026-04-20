const spanList = document.querySelectorAll(".rotator__case");

let indexCurrent = 0;
let interval = 1000;

spanList.forEach((span) => {
    span.style.color = span.dataset.color;
})

const func = function(list) {
    if (indexCurrent < spanList.length) {
        if (indexCurrent > 0) { 
            list[indexCurrent - 1].classList.toggle("rotator__case_active");
            list[indexCurrent].classList.toggle("rotator__case_active");
        };
        interval = list[indexCurrent].dataset.speed;
        indexCurrent++;
    } else {
        list[indexCurrent - 1].classList.toggle("rotator__case_active");
        indexCurrent = 0;
        list[indexCurrent].classList.toggle("rotator__case_active");
    }
    
}

setInterval(() => {func(spanList)}, Number(interval));
