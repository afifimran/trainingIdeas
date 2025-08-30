async function loadData() {
  const res = await fetch("http://localhost:5000/weatherforecast");
  const data = await res.json();
  
  const list = document.getElementById("data-list");
  list.innerHTML = "";
  data.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `Date: ${item.date} | Temp: ${item.temperatureC}°C | Summary: ${item.summary}`;
    list.appendChild(li);
  });
}
