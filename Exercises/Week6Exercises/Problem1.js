const output = document.getElementById("output");

// getElementById
let element1 = document.getElementById("SampleText");
let item1 = document.createElement("li");
item1.textContent = element1.textContent.replace("#method#", "document.getElementById");
output.appendChild(item1);

// getElementsByTagName
let element2 = document.getElementsByTagName("span")[0];
let item2 = document.createElement("li");
item2.textContent = element2.textContent.replace("#method#", "document.getElementsByTagName");
output.appendChild(item2);

// getElementsByClassName
let element3 = document.getElementsByClassName("Text")[0];
let item3 = document.createElement("li");
item3.textContent = element3.textContent.replace("#method#", "document.getElementsByClassName");
output.appendChild(item3);

// querySelector
let element4 = document.querySelector(".Text");
let item4 = document.createElement("li");
item4.textContent = element4.textContent.replace("#method#", "document.querySelector");
output.appendChild(item4);