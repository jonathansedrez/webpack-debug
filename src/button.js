import "./button.css";

export function createButton() {
  const btn = document.createElement("button");
  btn.innerText = "Click Me!";
  document.body.appendChild(btn);
}
