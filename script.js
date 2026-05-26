/* Notes App LocalStorage */

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function renderNotes(){

const list=document.getElementById("notesList");
list.innerHTML="";

notes.forEach((note,index)=>{

list.innerHTML+=`
<li>
${note}
<button onclick="deleteNote(${index})">Delete</button>
</li>
`;

});

localStorage.setItem("notes",JSON.stringify(notes));

}

function addNote(){

const input=document.getElementById("noteInput");

if(input.value.trim()!==""){
notes.push(input.value);
input.value="";
renderNotes();
}

}

function deleteNote(index){
notes.splice(index,1);
renderNotes();
}

renderNotes();

/* Products */

const products=[
{name:"iPhone",category:"Phone",price:800},
{name:"Samsung",category:"Phone",price:600},
{name:"MacBook",category:"Laptop",price:1200},
{name:"HP Laptop",category:"Laptop",price:700}
];

function renderProducts(){

let filter=document.getElementById("filter").value;
let sort=document.getElementById("sort").value;

let filtered=[...products];

if(filter!=="all"){
filtered=filtered.filter(p=>p.category===filter);
}

filtered.sort((a,b)=>sort==="low"?a.price-b.price:b.price-a.price);

const list=document.getElementById("productList");

list.innerHTML="";

filtered.forEach(p=>{
list.innerHTML+=`
<div>
<h3>${p.name}</h3>
<p>${p.category}</p>
<p>$${p.price}</p>
</div>
`;
});

}

renderProducts();