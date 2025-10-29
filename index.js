
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDkSiRtDmnCpZID4W-ucPnaHmOG2JcEBOg",
  authDomain: "javascript8-3d46f.firebaseapp.com",
  projectId: "javascript8-3d46f",
  storageBucket: "javascript8-3d46f.firebasestorage.app",
  messagingSenderId: "454791920115",
  appId: "1:454791920115:web:33df32091d50e7e4b63a86",
  measurementId: "G-20E12M0X0R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


import{getDatabase, ref, get, set, child, update, remove}
from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js"

const db = getDatabase();

var namebox = document.getElementById("Namebox")
var rollbox = document.getElementById("Rollbox")
var secbox = document.getElementById("Secbox")
var genbox = document.getElementById("Genbox")

var insBtn = document.getElementById("Insbtn")
var selBtn = document.getElementById("Selbtn")
var updBtn = document.getElementById("Updbtn")
var delBtn = document.getElementById("Delbtn")

function InsertData() {
    set(ref(db, "TheStudents/"+rollbox.value), {
        NameOfStd: namebox.value,
        RollNo: rollbox.value,
        Gender: genbox.value, 
    })
    .then(()=>{
        alert("data saved successfully")
    })
    .catch((error)=>{
        alert("unsuccessful, error"+error)
    })
}

function SelectData(){
    const dbref = ref(db);

    get(child(dbref, "TheStudents/"+rollbox.value)).then((snapshot)=>{
        if(snapshot.exist()){
            namebox.value =snapshot.val().NameOfStd;
            secbox.value =snapshot.val().Section;
            genbox.value =snapshot.val().Gender;

        }

        else {
            alert("No data found")
        }
    })
    .catch((error)=>{
        alert("Unsuccessful, error"+error)
    })
}

function UpdateData(){

    update(ref(db, "TheStudents/"+rollbox.value)),{
        NameOfStd: namebox.value,
        Section: secbox.value,
        Gender: genbox.value
    }
    .then (()=>{
        alert("Data updated successfully")
    })
    .catch((error)=>{
        alert("Unsuccessful, error"+error)
    });

}

function DeleteData(){
    remove(ref(db, "TheStudents/"+rollbox.value))
    .then (()=>{
        alert("Data removed successfully")
    })
    .catch((error)=>{
        alert("Unsuccessful, error"+error)
    });
}




insBtn.addEventListener(`click`, InsertData);
selBtn.addEventListener(`click`, SelectData);
updBtn.addEventListener(`click`, UpdateData);
delBtn.addEventListener(`click`, DeleteData);


