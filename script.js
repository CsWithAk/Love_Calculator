const form = document.querySelector('form');

form.addEventListener("submit",(e)=>{
    e.preventDefault();     // this used to stop default behaviour of auto refresh web page

    const Boy = document.getElementById("Boy");
    const Girl = document.getElementById("Girl");

    const l1 = Boy.value.length;
    const l2 = Girl.value.length;

    const result = Math.pow(l1+l2,3)%101;

    document.querySelector("h2").textContent = `Your Love: ${result}`;

    form.reset();     // this used to auto reset form after submit the data
})