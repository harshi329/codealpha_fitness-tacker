let goal = 10000;

let fitness =
JSON.parse(localStorage.getItem("fitness")) || {
steps:0,
calories:0,
water:0,
activities:[],
history:[]
};

fitness.history = fitness.history || [];
fitness.activities = fitness.activities || [];

let chart;
updateUI();

function openModal(){
document.getElementById("modal").style.display="flex";
}

function saveActivity(){

let steps =
Number(document.getElementById("steps").value);

let calories =
Number(document.getElementById("calories").value);

let water =
Number(document.getElementById("water").value);

let activity =
document.getElementById("activity").value;

fitness.steps += steps;
fitness.calories += calories;
fitness.water += water;

if(activity.trim()!==""){
fitness.activities.push(activity);
}

fitness.history.push(steps);

localStorage.setItem(
"fitness",
JSON.stringify(fitness)
);

localStorage.setItem(
"fitness",
JSON.stringify(fitness)
);

showToast();

document.getElementById("steps").value="";
document.getElementById("calories").value="";
document.getElementById("water").value="";
document.getElementById("activity").value="";

document.getElementById("modal").style.display="none";

updateUI();
}

function updateUI(){

document.getElementById("stepsCount").innerText =
fitness.steps;

document.getElementById("calorieCount").innerText =
fitness.calories;

document.getElementById("waterCount").innerText =
fitness.water + "L";

document.getElementById("workoutCount").innerText =
fitness.activities.length;

let percent =
Math.min((fitness.steps/goal)*100,100);

document.getElementById("percent").innerText =
Math.round(percent)+"%";

document.getElementById("goalSteps").innerText =
fitness.steps + " / " + goal + " Steps";

let circumference = 565;

let offset =
circumference -
(percent/100)*circumference;

document.querySelector(".progress-ring")
.style.strokeDashoffset = offset;

let timeline =
document.getElementById("timeline");

timeline.innerHTML="";

fitness.activities.forEach(item=>{

let li=document.createElement("li");

const time = new Date().toLocaleTimeString();

li.innerHTML =
`🏃 ${item}<br>
<small>${time}</small>`;

timeline.appendChild(li);

});

drawChart();

}
function drawChart(){

const ctx = document.getElementById("chart");

if(chart){
chart.destroy();
}

chart = new Chart(ctx,{
type:"line",
data:{
labels: fitness.history.map((_,i)=>`Entry ${i+1}`),
datasets:[{
data: fitness.history,
borderColor:"#06b6d4",
backgroundColor:"rgba(6,182,212,0.15)",
borderWidth:4,
pointRadius:5,
pointHoverRadius:8,
tension:.4,
fill:true
}]
},
options:{
    responsive:true,
    plugins:{
        legend:{
            display:false
        }
    },
    scales:{
        x:{
            grid:{
                display:false
            }
        },
        y:{
            grid:{
                color:"rgba(255,255,255,0.05)"
            }
        }
    }
}
});

}
function showToast(){

const toast =
document.getElementById("toast");

toast.classList.add("show");

setTimeout(()=>{
toast.classList.remove("show");
},2500);

}