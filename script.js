// Selecting elements
let btn = document.querySelector("#btn");
let content = document.querySelector("#content");

// Function to make the browser speak
function speak(text) {
    window.speechSynthesis.cancel(); // Stop any ongoing speech
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = "en-GB";
    window.speechSynthesis.speak(text_speak);
}

// Function to greet the user based on the time of day
function wishMe() {
    let day = new Date();
    let hours = day.getHours();
    if (hours >= 0 && hours < 12) {
        speak("Good Morning Sir");
    } else if (hours >= 12 && hours < 16) {
        speak("Good Afternoon Sir");
    } else {
        speak("Good Evening Sir");
    }
}

// Add event listener to greet when the window loads
window.addEventListener('load', () => {
    wishMe();
});

// Initializing speech recognition
let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new speechRecognition();

// Handling the result from speech recognition
recognition.onresult = (event) => {
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript;
    content.innerText = transcript; // Display the recognized text
    takeCommand(transcript.toLowerCase()); // Process the command
};

// Handling recognition errors
recognition.onerror = (event) => {
    console.error("Speech recognition error:", event.error);
    speak("Sorry, I didn't catch that. Please try again.");
};

// Start speech recognition when the button is clicked
btn.addEventListener("click", () => {
    recognition.start();
});

function takeCommand(message) {
    // Greet the user
    if (message.includes("hello") || message.includes("hey")) {
        speak("Hello sir, what can I help you with?");
    } else if (message.includes("who are you")) {
        speak("I am a virtual assistant, created by Namitha, Deepika, Akshata, and Chandan.");
    } else if (message.includes("open youtube")) {
        speak("Opening YouTube...");
        window.open("https://www.youtube.com/", "_blank");
    } else if (message.includes("open whatsapp")) {
        speak("Opening whatsapp...");
        window.open("whatsapp://", "_blank");
    } else if (message.includes("open google")) {
        speak("Opening Google...");
        window.open("https://google.com/", "_blank");
    } else if (message.includes("open facebook")) {
        speak("Opening Facebook...");
        window.open("https://facebook.com/", "_blank");
    } else if (message.includes("open instagram")) {
        speak("Opening Instagram...");
        window.open("https://instagram.com/", "_blank");
    } else if (message.includes("time")) {
        let time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
        speak("The time is " + time);
    } else if (message.includes("date")) {
        let date = new Date().toLocaleString(undefined, { day: "numeric", month: "short" });
        speak("Today is " + date);

    // Weather Information
    } else if (message.includes("weather")) {
        let cityMatch = message.match(/weather in (\w+)/i);
        let city = cityMatch ? cityMatch[1] : "Mysore";
        speak(`Fetching weather information for ${city}...`);
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=98486a4f380cd25c33b1cc4d64bb4766&units=metric`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("City not found");
                }
                return response.json();
            })
            .then(data => {
                let weather = `The temperature in ${city} is ${data.main.temp} degrees Celsius with ${data.weather[0].description}.`;
                speak(weather);
            })
            .catch(error => speak("Unable to retrieve weather information. Please check the city name and try again."));
    
    // News Fetching
    } else if (message.includes("news")) {
        speak("Fetching the latest news...");
        fetch(`https://newsapi.org/v2/top-headlines?country=us&apiKey=7724d09bcd3646e29455ea85121c2565`)
            .then(response => response.json())
            .then(data => {
                data.articles.slice(0, 5).forEach(article => {
                    speak(`Headline: ${article.title}`);
                });
            })
            .catch(error => speak("Sorry, I couldn't fetch the news right now."));

    // Reminders
    } else if (message.includes("remind me to")) {
        let task = message.replace(/remind me to (.*?)( in \d+ (seconds?|minutes?|hours?))?$/, "$1").trim();
        let timeMatch = message.match(/in (\d+) (seconds?|minutes?|hours?)/);
        let delay = 0;

        if (timeMatch) {
            let amount = parseInt(timeMatch[1], 10);
            let unit = timeMatch[2].toLowerCase();
            
            if (unit.includes("second")) {
                delay = amount * 1000;
            } else if (unit.includes("minute")) {
                delay = amount * 60 * 1000;
            } else if (unit.includes("hour")) {
                delay = amount * 60 * 60 * 1000;
            }
        } else {
            delay = 0.5 * 60 * 1000; // Default to 0.5 minutes if no time is specified
        }

        speak(`Okay, I will remind you to ${task} in ${timeMatch ? timeMatch[0] : "30 seconds"}.`);

        setTimeout(() => {
            speak(`Reminder: ${task}`);
        }, delay);

    // Play Song
    } else if (message.includes("play") && message.includes("song")) {
        let song = message.replace("play", "").replace("song", "").trim();
        speak(`Playing ${song} on YouTube.`);
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(song)}`, "_blank");

    // Calculator
    } else if (message.match(/calculate/i)) {
        let calculation = message.replace("calculate", "").trim();
        try {
            let result = eval(calculation);
            speak(`The result is ${result}`);
        } catch (error) {
            speak("I couldn't calculate that. Please try again with a different expression.");
        }

    // Joke Fetching
    } else if (message.includes("tell me a joke")) {
        fetch("https://official-joke-api.appspot.com/random_joke")
            .then(response => response.json())
            .then(data => {
                speak(`${data.setup} ... ${data.punchline}`);
            })
            .catch(error => speak("I couldn't fetch a joke right now."));

    // Search the Web
    } else if (message.includes("search")) {
        let searchQuery = message.replace("search", "").trim();
        if (searchQuery) {
            let finalText = "This is what I found on the internet regarding " + searchQuery;
            speak(finalText);
            window.open(`https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`, "_blank");
        } else {
            speak("I didn't understand that. Could you please try a different command?");
        }
    }
   
   
}

