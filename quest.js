const form = document.querySelector("#site-form");
const result = document.querySelector("#site-result");

function makeLink(label, address) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = address;
  link.textContent = address;
  item.append(label + " ", link);
  return item;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = new FormData(form).get("username");
  const domain = username.toLowerCase() + ".github.io";
  const message = document.createElement("p");
  message.textContent = "Links built. Check Pages settings to confirm your site is live.";
  const links = document.createElement("ul");
  links.append(
    makeLink("Website", "https://" + domain + "/"),
    makeLink("GitHub repository", "https://github.com/" + username + "/" + domain)
  );
  result.replaceChildren(message, links);
  result.focus();
});

function clearLinks() {
  result.replaceChildren();
}

form.addEventListener("input", clearLinks);
form.addEventListener("reset", clearLinks);
