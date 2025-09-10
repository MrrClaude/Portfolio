var typed = new Typed(".text",{
    strings: ["Frontend Developer","A Student","ICT"],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
})
function animateProgress(bar) {
  let target = parseInt(bar.getAttribute("data-progress"));
  let width = 0;

  let span = bar.querySelector("span");

  let interval = setInterval(() => {
    if (width >= target) {
      clearInterval(interval);
    } else {
      width++;
      bar.style.width = width + "%";
      span.textContent = width + "%";
    }
  }, 20); // speed (20ms per step → slower)
}

const progressBars = document.querySelectorAll(".progress-bar");

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateProgress(entry.target);
      observer.unobserve(entry.target); // run only once
    }
  });
}, { threshold: 0.5 });

progressBars.forEach(bar => {
  observer.observe(bar);
});
