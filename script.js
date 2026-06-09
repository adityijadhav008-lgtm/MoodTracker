function setMood(mood){

    document.getElementById("mood").innerText =
    "Mood: " + mood;

    if(mood==="Happy"){
        document.getElementById("message").innerText =
        "Keep smiling today!";
    }

    else if(mood==="Excited"){
        document.getElementById("message").innerText =
        "Enjoy the energy!";
    }

    else if(mood==="Calm"){
        document.getElementById("message").innerText =
        "Peace looks good on you.";
    }

    else if(mood==="Tired"){
        document.getElementById("message").innerText =
        "Take some rest.";
    }

    else{
        document.getElementById("message").innerText =
        "Tomorrow is a new day.";
    }

}