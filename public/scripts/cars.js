const timelineEntries = document.querySelectorAll(
  ".timeline-entry"
);

function updateTimeline() {
  const triggerPoint = window.innerHeight * 0.45;
  let activeEntry = null;

  timelineEntries.forEach(entry => {
    const position = entry.getBoundingClientRect();

    if (position.top <= triggerPoint) {
      activeEntry = entry;
    }
  });

  timelineEntries.forEach(entry => {
    entry.classList.toggle("active", entry === activeEntry);
  });
}

window.addEventListener("scroll", updateTimeline, {
  passive: true
});

window.addEventListener("resize", updateTimeline);

updateTimeline();