const res = await fetch("https://api.ipify.org?format=json");
const data = await res.json();
console.log("IP:", data.ip);