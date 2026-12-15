const a = document.getElementById("target");

const b = document.createElement("li");

const c = document.createElement("AI");

const d = document.createElement("OA");

b.textContent = `First item`;

c.textContent = `Second item`;

d.textContent = `Third item`;

a.append(b)
a.append(c)
a.append(d)

c.classList.add("my-item")