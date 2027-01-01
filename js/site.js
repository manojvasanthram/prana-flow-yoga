// Keep navigation expanded without JavaScript. CSS handles the More dropdown.
const menu = document.querySelector("#menu");
const nav = document.querySelector("#primary");
const more = nav.querySelector("details");
const desktop = matchMedia("(min-width: 72rem)");
function setMenu(open) {
  menu.hidden = desktop.matches;
  nav.hidden = !desktop.matches && !open;
  menu.setAttribute("aria-expanded", String(!nav.hidden));
  more.open = false;
}
setMenu(false);
desktop.addEventListener("change", () => setMenu(false));
menu.addEventListener("click", () => setMenu(nav.hidden));
document.addEventListener("click", (event) => {
  if (!more.contains(event.target)) more.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (more.open) {
    more.open = false;
    more.querySelector("summary").focus();
  } else if (!desktop.matches && !nav.hidden) {
    setMenu(false);
    menu.focus();
  }
});

// Use the studio's calendar day even if the visitor is in another time zone.
const pacific = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Los_Angeles" }).format(new Date());
const today = new Date(pacific + "T12:00:00");
const dateLabel = document.querySelector("#today");
const sessions = document.querySelectorAll(".session");
function showDay(day) {
  const label = day.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  dateLabel.textContent = label;
  for (const row of sessions) {
    row.querySelector("a").href =
      "contact.html?class=" + row.dataset.style + "&date=" + encodeURIComponent(label);
  }
}
if (dateLabel) showDay(today);

/* Contact Form page */
/* Can't get it to work...still trying to figure it out */

$(document).ready(function(){
  $('.button').click(function(){
    alert('Thank you for your submission! We will reach out shortly.');
  });
});
