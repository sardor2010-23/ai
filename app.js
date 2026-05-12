const video = document.getElementById("video");
const button = document.getElementById("startBtn");

let model;

async function startCamera() {

    const stream = await navigator.mediaDevices.getUserMedia({
        video:true
    });

    video.srcObject = stream;
}

async function loadAI(){
    model = await cocoSsd.load();
    console.log("AI tayyor");
}

function speak(text){

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "uz-UZ";

    window.speechSynthesis.speak(speech);
}

async function detectObjects(){

    const predictions = await model.detect(video);

    if(predictions.length > 0){

        const objectName = predictions[0].class;

        speak(objectName);
    }else{
        speak("Hech narsa topilmadi");
    }
}

button.addEventListener("click", detectObjects);

startCamera();
loadAI();
const video = document.getElementById("video");
const button = document.getElementById("startBtn");

let model;

async function startCamera() {

    const stream = await navigator.mediaDevices.getUserMedia({
        video: true
    });

    video.srcObject = stream;
}

async function loadAI() {

    model = await cocoSsd.load();

    console.log("AI tayyor");
}

function speak(text) {

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "uz-UZ";

    window.speechSynthesis.speak(speech);
}

function calculateDistance(width) {

    if(width > 300){
        return "1 metr";
    }

    if(width > 200){
        return "2 metr";
    }

    if(width > 100){
        return "4 metr";
    }

    return "6 metr";
}

async function detectObjects() {

    const predictions = await model.detect(video);

    if(predictions.length > 0){

        const object = predictions[0];

        const objectName = object.class;

        const width = object.bbox[2];

        const distance = calculateDistance(width);

        speak(objectName + " " + distance + " oldinda");
    }
    else{

        speak("Hech narsa topilmadi");
    }
}

button.addEventListener("click", detectObjects);

startCamera();

loadAI();
const names = {
    person: "odam",
    car: "mashina",
    chair: "stul",
    dog: "it",
    cat: "mushuk"
};
const objectName = names[object.class] || object.class;
