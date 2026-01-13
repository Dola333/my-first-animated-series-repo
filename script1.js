const scenes = [
  {src: "Scene 1.PNG", name: "Scene 1: Miami Beach Night"},
  {src: "Scene 2.PNG", name: "Scene 2: Maya Searching for Pendant"},
  {src: "scene 3.PNG", name: "Scene 3: Alex Appears"},
  {src: "scene 4.PNG", name: "Scene 4: Magical Starfish & Pendant"},
  {src: "scene5.PNG", name: "Scene 5: Mojito Scene"},
  {src: "scene 6.PNG", name: "Scene 6: Sunrise Ending"}
];

let index = 0;
const img = document.getElementById("sceneImage");
const voice = document.getElementById("voice"); // optional

function changeScene() {
  // Fade out
  img.style.opacity = 0;

  setTimeout(() => {
    img.src = scenes[index].src;
    img.alt = scenes[index].name;
    img.style.opacity = 1;

    console.log("Now showing:", scenes[index].name);

    // Optional: Play voice per scene (one audio per scene)
    // voice.src = `audio/scene${index+1}.mp3`;
    // voice.play();

    index = (index + 1) % scenes.length;
  }, 1000); // matches CSS fade transition
}

// Change scene every 7 seconds
setInterval(changeScene, 7000);
