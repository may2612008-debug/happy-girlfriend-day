/*==========================================================
    HAPPY GIRLFRIEND DAY ❤️
    Version 4
    Part 1 - Core Foundation
==========================================================*/

"use strict";

/*==========================================================
    APPLICATION
==========================================================*/

const App = {

    version: "4.0",

    currentPage: 0,

    totalPages: 0,

    loadingFinished: false,

    typing: false,

    music: {

        current: null,

        playing: false

    },

    selection: {

        bouquet: null,

        jhumka: null,

        chocolate: null,

        note: "",

        dream: ""

    }

};

/*==========================================================
    DOM CACHE
==========================================================*/

const DOM = {

    loadingPage:
        document.getElementById("loadingPage"),

    website:
        document.getElementById("website"),

    loadingFill:
        document.getElementById("loadingFill"),

    startJourneyButton:
        document.getElementById("startJourneyButton"),

    pages:
        document.querySelectorAll(".page"),

    introTyping:
        document.getElementById("introTyping"),

    letterTyping:
        document.getElementById("letterTyping"),

    bouquetMessage:
        document.getElementById("bouquetMessage"),

    dreamMessage:
        document.getElementById("dreamMessage"),

    musicOne:
        document.getElementById("musicOne"),

    musicTwo:
        document.getElementById("musicTwo"),

    playSongOne:
        document.getElementById("playSongOne"),

    playSongTwo:
        document.getElementById("playSongTwo"),

    introContinue:
        document.getElementById("introContinue"),

    musicContinue:
        document.getElementById("musicContinue"),

    bouquetContinue:
        document.getElementById("bouquetContinue"),

    jhumkaContinue:
        document.getElementById("jhumkaContinue"),

    chocolateContinue:
        document.getElementById("chocolateContinue"),

    foodContinue:
        document.getElementById("foodContinue"),

    letterContinue:
        document.getElementById("letterContinue"),

    dreamContinue:
        document.getElementById("dreamContinue"),

    restartJourney:
        document.getElementById("restartJourney")

};

/*==========================================================
    HELPERS
==========================================================*/

function $(id){

    return document.getElementById(id);

}

function $all(selector){

    return document.querySelectorAll(selector);

}

function sleep(ms){

    return new Promise(resolve=>{

        setTimeout(resolve,ms);

    });

}

function random(min,max){

    return Math.random()*(max-min)+min;

}

function clamp(value,min,max){

    return Math.min(

        Math.max(value,min),

        max

    );

}

/*==========================================================
    INITIALIZATION
==========================================================*/

function initialize(){

    App.totalPages = DOM.pages.length;

    console.log(

        "Happy Girlfriend Day",

        App.version,

        "initialized."

    );

}

initialize();
/*==========================================================
    HAPPY GIRLFRIEND DAY ❤️
    Version 4
    Part 2 - Loading Manager
==========================================================*/

/*==========================================================
    LOADING STATE
==========================================================*/

const Loading = {

    progress: 0,

    timer: null,

    speed: 25

};

/*==========================================================
    UPDATE LOADING BAR
==========================================================*/

function updateLoadingBar(){

    DOM.loadingFill.style.width =
    Loading.progress + "%";

}

/*==========================================================
    FINISH LOADING
==========================================================*/

function finishLoading(){

    clearInterval(Loading.timer);

    App.loadingFinished = true;

    DOM.startJourneyButton.style.display = "inline-flex";

    DOM.startJourneyButton.style.opacity = "0";

    DOM.startJourneyButton.style.transform =
    "translateY(20px)";

    requestAnimationFrame(()=>{

        DOM.startJourneyButton.style.transition =
        "opacity .5s ease, transform .5s ease";

        DOM.startJourneyButton.style.opacity = "1";

        DOM.startJourneyButton.style.transform =
        "translateY(0)";

    });

}

/*==========================================================
    START LOADING
==========================================================*/

function startLoading(){

    Loading.progress = 0;

    updateLoadingBar();

    DOM.startJourneyButton.style.display = "none";

    Loading.timer = setInterval(()=>{

        Loading.progress++;

        updateLoadingBar();

        if(Loading.progress >= 100){

            finishLoading();

        }

    },Loading.speed);

}

/*==========================================================
    OPEN WEBSITE
==========================================================*/

async function openWebsite(){

    if(!App.loadingFinished){

        return;

    }

    DOM.loadingPage.style.transition =
    "opacity .8s ease";

    DOM.loadingPage.style.opacity = "0";

    await sleep(800);

    DOM.loadingPage.style.display = "none";

    DOM.website.style.display = "block";

    DOM.website.style.opacity = "0";

    DOM.website.style.transition =
    "opacity .8s ease";

    requestAnimationFrame(()=>{

        DOM.website.style.opacity = "1";

    });

    /* First page will be shown
       by the Page Manager
       in Part 3 */

    if(typeof showPage === "function"){

        showPage(0);

    }

}

/*==========================================================
    EVENTS
==========================================================*/

DOM.startJourneyButton.addEventListener(

    "click",

    openWebsite

);

/*==========================================================
    INITIALIZE LOADING
==========================================================*/

startLoading();
/*=========================================================
    PAGE MANAGER
    Version 4
=========================================================*/

const Page = {

    transitionSpeed: 500

};

/*=========================================================
    HIDE ALL PAGES
=========================================================*/

function hideAllPages(){

    DOM.pages.forEach(page=>{

        page.classList.remove("active");

        page.classList.remove("fadeIn");

        page.classList.remove("fadeOut");

    });

}

/*=========================================================
    SHOW PAGE
=========================================================*/

function showPage(index){

    if(index<0) return;

    if(index>=App.totalPages) return;

    hideAllPages();

    const page=DOM.pages[index];

    page.classList.add("active");

    page.classList.add("fadeIn");

    App.currentPage=index;

    document.dispatchEvent(

        new CustomEvent(

            "pagechange",

            {

                detail:{

                    page:index

                }

            }

        )

    );

}

/*=========================================================
    NEXT PAGE
=========================================================*/

function nextPage(){

    if(App.currentPage>=App.totalPages-1){

        return;

    }

    const current=

    DOM.pages[App.currentPage];

    current.classList.remove("fadeIn");

    current.classList.add("fadeOut");

    setTimeout(()=>{

        showPage(

            App.currentPage+1

        );

    },Page.transitionSpeed);

}

/*=========================================================
    PREVIOUS PAGE
=========================================================*/

function previousPage(){

    if(App.currentPage<=0){

        return;

    }

    const current=

    DOM.pages[App.currentPage];

    current.classList.remove("fadeIn");

    current.classList.add("fadeOut");

    setTimeout(()=>{

        showPage(

            App.currentPage-1

        );

    },Page.transitionSpeed);

}

/*=========================================================
    CONTINUE BUTTONS
=========================================================*/

const continueButtons=[

    DOM.introContinue,

    DOM.musicContinue,

    DOM.bouquetContinue,

    DOM.jhumkaContinue,

    DOM.chocolateContinue,

    DOM.foodContinue,

    DOM.letterContinue,

    DOM.dreamContinue

];

continueButtons.forEach(button=>{

    if(button){

        button.addEventListener(

            "click",

            nextPage

        );

    }

});

/*=========================================================
    INITIAL STATE
=========================================================*/

hideAllPages();
/*=========================================================
    MUSIC MANAGER
    Version 4
=========================================================*/

const Music={

    current:null,

    fadeInterval:null,

    volume:1

};

/*=========================================================
    PLAY MUSIC
=========================================================*/

function playMusic(audio){

    if(!audio) return;

    stopMusic();

    Music.current=audio;

    audio.currentTime=0;

    audio.volume=1;

    audio.play().catch(()=>{

        console.log("Music autoplay blocked.");

    });

}

/*=========================================================
    STOP MUSIC
=========================================================*/

function stopMusic(){

    if(!Music.current) return;

    Music.current.pause();

    Music.current.currentTime=0;

    Music.current.volume=1;

    Music.current=null;

}

/*=========================================================
    FADE OUT
=========================================================*/

function fadeOutMusic(duration=1000){

    if(!Music.current) return;

    clearInterval(Music.fadeInterval);

    const audio=Music.current;

    const step=0.05;

    const interval=duration/20;

    Music.fadeInterval=setInterval(()=>{

        audio.volume-=step;

        if(audio.volume<=0){

            clearInterval(Music.fadeInterval);

            audio.pause();

            audio.currentTime=0;

            audio.volume=1;

            Music.current=null;

        }

    },interval);

}

/*=========================================================
    BUTTONS
=========================================================*/

if(DOM.playSongOne){

    DOM.playSongOne.addEventListener("click",()=>{

        playMusic(DOM.musicOne);

    });

}

if(DOM.playSongTwo){

    DOM.playSongTwo.addEventListener("click",()=>{

        playMusic(DOM.musicTwo);

    });

}

/*=========================================================
    PAGE EVENTS
=========================================================*/

document.addEventListener(

    "pagechange",

    event=>{

        const page=event.detail.page;

        switch(page){

            case 0:

                stopMusic();

            break;

            case 1:

                /* Music selection page */

            break;

            case 8:

                fadeOutMusic(2000);

            break;

            case 9:

                fadeOutMusic(3000);

            break;

            case 10:

                stopMusic();

            break;

        }

    }

);
/*=========================================================
    SELECTION MANAGER
    Version 4
=========================================================*/

const Selection={

    bouquet:null,

    jhumka:null,

    chocolate:null,

    note:"",

    dream:""

};

/*=========================================================
    ELEMENTS
=========================================================*/

const bouquetCards=$all(".bouquetCard");

const jhumkaCards=$all(".jhumkaCard");

const chocolateCards=$all(".chocolateCard");

/*=========================================================
    REMOVE ACTIVE CLASS
=========================================================*/

function clearSelection(cards){

    cards.forEach(card=>{

        card.classList.remove("selected");

    });

}

/*=========================================================
    BOUQUET
=========================================================*/

bouquetCards.forEach(card=>{

    card.addEventListener("click",()=>{

        clearSelection(bouquetCards);

        card.classList.add("selected");

        Selection.bouquet=

        card.dataset.id;

    });

});

/*=========================================================
    JHUMKA
=========================================================*/

jhumkaCards.forEach(card=>{

    card.addEventListener("click",()=>{

        clearSelection(jhumkaCards);

        card.classList.add("selected");

        Selection.jhumka=

        card.dataset.id;

    });

});

/*=========================================================
    CHOCOLATE
=========================================================*/

chocolateCards.forEach(card=>{

    card.addEventListener("click",()=>{

        clearSelection(chocolateCards);

        card.classList.add("selected");

        Selection.chocolate=

        card.dataset.id;

    });

});

/*=========================================================
    SAVE NOTE
=========================================================*/

if(DOM.bouquetMessage){

    DOM.bouquetMessage.addEventListener(

        "input",

        ()=>{

            Selection.note=

            DOM.bouquetMessage.value.trim();

        }

    );

}

/*=========================================================
    SAVE DREAM
=========================================================*/

if(DOM.dreamMessage){

    DOM.dreamMessage.addEventListener(

        "input",

        ()=>{

            Selection.dream=

            DOM.dreamMessage.value.trim();

        }

    );

}

/*=========================================================
    GETTERS
=========================================================*/

function getBouquet(){

    return Selection.bouquet;

}

function getJhumka(){

    return Selection.jhumka;

}

function getChocolate(){

    return Selection.chocolate;

}

function getNote(){

    return Selection.note;

}

function getDream(){

    return Selection.dream;

}

/*=========================================================
    PAGE EVENTS
=========================================================*/

document.addEventListener(

    "pagechange",

    event=>{

        switch(event.detail.page){

            case 2:

                console.log(

                    "Bouquet Page"

                );

            break;

            case 3:

                console.log(

                    "Jhumka Page"

                );

            break;

            case 4:

                console.log(

                    "Chocolate Page"

                );

            break;

            case 7:

                console.log(

                    "Dream Page"

                );

            break;

        }

    }

);
/*=========================================================
    TYPEWRITER MANAGER
    Version 4
=========================================================*/

const Typewriter={

    typing:false,

    timer:null,

    speed:35

};

/*=========================================================
    TEXT
=========================================================*/

const INTRO_TEXT=

`Welcome ❤️

I made this little surprise only for you.

Every page,
every animation,
every little detail
was made with love.

I hope this makes you smile today. ❤️`;

const LETTER_TEXT=

`Dear Tanu ❤️,

Thank you for always making life brighter.

This website is just a small gift,
but every part of it
was created while thinking about you.

I hope every memory we make together
becomes another beautiful page
in our story.

Happy Girlfriend Day ❤️

Love,
Mayank`;

/*=========================================================
    TYPEWRITER
=========================================================*/

function startTyping(element,text,finishCallback){

    if(!element) return;

    clearTimeout(Typewriter.timer);

    Typewriter.typing=true;

    element.textContent="";

    let index=0;

    function write(){

        if(index>=text.length){

            Typewriter.typing=false;

            if(typeof finishCallback==="function"){

                finishCallback();

            }

            return;

        }

        element.textContent+=text.charAt(index);

        index++;

        Typewriter.timer=

        setTimeout(

            write,

            Typewriter.speed

        );

    }

    write();

}

/*=========================================================
    INTRO
=========================================================*/

function showIntro(){

    if(DOM.introContinue){

        DOM.introContinue.style.display="none";

    }

    startTyping(

        DOM.introTyping,

        INTRO_TEXT,

        ()=>{

            if(DOM.introContinue){

                DOM.introContinue.style.display=

                "inline-flex";

            }

        }

    );

}

/*=========================================================
    LETTER
=========================================================*/

function showLetter(){

    if(DOM.letterContinue){

        DOM.letterContinue.style.display="none";

    }

    startTyping(

        DOM.letterTyping,

        LETTER_TEXT,

        ()=>{

            if(DOM.letterContinue){

                DOM.letterContinue.style.display=

                "inline-flex";

            }

        }

    );

}

/*=========================================================
    PAGE EVENTS
=========================================================*/

document.addEventListener(

    "pagechange",

    event=>{

        switch(event.detail.page){

            case 0:

                showIntro();

            break;

            case 6:

                showLetter();

            break;

        }

    }

);
/*=========================================================
    BACKGROUND ANIMATION MANAGER
    Version 4
=========================================================*/

const Effects={

    heartsInterval:null,

    petalsInterval:null,

    heartsEnabled:true,

    petalsEnabled:true

};

/*=========================================================
    CONTAINERS
=========================================================*/

const heartsContainer=$("floatingHeartsContainer");

const petalsContainer=$("petalsContainer");

const starsContainer=$("starsContainer");

const sparklesContainer=$("sparklesContainer");

/*=========================================================
    HEARTS
=========================================================*/

function createHeart(){

    if(!heartsContainer) return;

    const heart=document.createElement("div");

    heart.className="heart";

    heart.textContent="❤";

    heart.style.left=random(0,100)+"vw";

    heart.style.fontSize=random(18,36)+"px";

    heart.style.animationDuration=random(5,9)+"s";

    heartsContainer.appendChild(heart);

    heart.addEventListener(

        "animationend",

        ()=>{

            heart.remove();

        }

    );

}

/*=========================================================
    PETALS
=========================================================*/

function createPetal(){

    if(!petalsContainer) return;

    const petal=document.createElement("div");

    petal.className="petal";

    petal.textContent="🌸";

    petal.style.left=random(0,100)+"vw";

    petal.style.fontSize=random(18,28)+"px";

    petal.style.animationDuration=random(7,12)+"s";

    petalsContainer.appendChild(petal);

    petal.addEventListener(

        "animationend",

        ()=>{

            petal.remove();

        }

    );

}

/*=========================================================
    STARS
=========================================================*/

function generateStars(){

    if(!starsContainer) return;

    starsContainer.innerHTML="";

    for(let i=0;i<120;i++){

        const star=document.createElement("span");

        star.className="star";

        star.style.left=random(0,100)+"vw";

        star.style.top=random(0,100)+"vh";

        star.style.animationDelay=random(0,4)+"s";

        star.style.animationDuration=random(2,5)+"s";

        starsContainer.appendChild(star);

    }

}

/*=========================================================
    SPARKLES
=========================================================*/

function generateSparkles(){

    if(!sparklesContainer) return;

    sparklesContainer.innerHTML="";

    for(let i=0;i<40;i++){

        const sparkle=document.createElement("span");

        sparkle.className="sparkle";

        sparkle.style.left=random(0,100)+"vw";

        sparkle.style.top=random(0,100)+"vh";

        sparkle.style.animationDelay=random(0,4)+"s";

        sparkle.style.animationDuration=random(1,3)+"s";

        sparklesContainer.appendChild(sparkle);

    }

}

/*=========================================================
    START EFFECTS
=========================================================*/

function startBackgroundEffects(){

    generateStars();

    generateSparkles();

    Effects.heartsInterval=

    setInterval(createHeart,900);

    Effects.petalsInterval=

    setInterval(createPetal,1200);

}

/*=========================================================
    STOP EFFECTS
=========================================================*/

function stopBackgroundEffects(){

    clearInterval(

        Effects.heartsInterval

    );

    clearInterval(

        Effects.petalsInterval

    );

}
/*=========================================================
    DRIVE MANAGER
    Version 6
    Part 8A - Drive Core
=========================================================*/

/*=========================================================
    DRIVE STATE
=========================================================*/

const Drive={

    active:false,

    progress:0,

    duration:15000,

    startTime:0,

    animationFrame:null,

    worldCreated:false

};

/*=========================================================
    DRIVE ELEMENTS
=========================================================*/

Drive.scene=$("driveScene");

Drive.sky=$("driveSky");

Drive.road=$("road");

Drive.dashboard=$("dashboard");

Drive.sun=$("sun");

Drive.moon=$("moon");

Drive.starLayer=$("starLayer");

Drive.cloudLayer=$("cloudLayer");

Drive.treeLayer=$("treeLayer");

Drive.mountainLayer=$("mountainLayer");

/*=========================================================
    INITIALIZE DRIVE
=========================================================*/

function initializeDrive(){

    if(Drive.worldCreated){

        return;

    }

    createWorld();

    Drive.worldCreated=true;

}

/*=========================================================
    START DRIVE
=========================================================*/

function startDrive(){

    if(Drive.active){

        return;

    }

    initializeDrive();

    Drive.active=true;

    Drive.progress=0;

    Drive.startTime=performance.now();

    cancelAnimationFrame(

        Drive.animationFrame

    );

    Drive.animationFrame=

    requestAnimationFrame(

        updateDrive

    );

}

/*=========================================================
    UPDATE DRIVE
=========================================================*/

function updateDrive(time){

    if(!Drive.active){

        return;

    }

    const elapsed=

    time-Drive.startTime;

    Drive.progress=Math.min(

        elapsed/

        Drive.duration,

        1

    );

    updateWorld(

        Drive.progress

    );

    if(Drive.progress>=1){

        finishDrive();

        return;

    }

    Drive.animationFrame=

    requestAnimationFrame(

        updateDrive

    );

}

/*=========================================================
    STOP DRIVE
=========================================================*/

function stopDrive(){

    Drive.active=false;

    cancelAnimationFrame(

        Drive.animationFrame

    );

}

/*=========================================================
    RESET DRIVE
=========================================================*/

function resetDrive(){

    Drive.progress=0;

    Drive.startTime=0;

}

/*=========================================================
    FINISH DRIVE
=========================================================*/

function finishDrive(){

    stopDrive();

    fadeOutMusic(2000);

    setTimeout(

        ()=>{

            nextPage();

        },

        2000

    );

}

/*=========================================================
    PAGE EVENTS
=========================================================*/

document.addEventListener(

    "pagechange",

    event=>{

        if(event.detail.page===8){

            startDrive();

        }

        else if(Drive.active){

            stopDrive();

            resetDrive();

        }

    }

);
/*=========================================================
    DRIVE MANAGER
    Version 6
    Part 8B - World Builder
=========================================================*/

/*=========================================================
    WORLD STORAGE
=========================================================*/

Drive.world={

    roadLines:[],

    trees:[],

    clouds:[],

    mountains:[],

    stars:[]

};

/*=========================================================
    CREATE WORLD
=========================================================*/

function createWorld(){

    createRoad();

    createTrees();

    createClouds();

    createMountains();

    createStars();

}

/*=========================================================
    CREATE ROAD
=========================================================*/

function createRoad(){

    if(!Drive.road) return;

    Drive.road.innerHTML="";

    Drive.world.roadLines=[];

    for(let i=0;i<20;i++){

        const line=document.createElement("div");

        line.className="roadLine";

        line.style.top=(i*120)+"px";

        Drive.road.appendChild(line);

        Drive.world.roadLines.push(line);

    }

}

/*=========================================================
    CREATE TREES
=========================================================*/

function createTrees(){

    if(!Drive.treeLayer) return;

    Drive.treeLayer.innerHTML="";

    Drive.world.trees=[];

    for(let i=0;i<24;i++){

        const tree=document.createElement("div");

        tree.className="driveTree";

        const leftSide=Math.random()<0.5;

        tree.style.left=

        leftSide

        ? random(3,18)+"%"

        : random(82,97)+"%";

        tree.style.top=

        random(-1200,1200)+"px";

        tree.dataset.side=

        leftSide

        ? "left"

        : "right";

        Drive.treeLayer.appendChild(tree);

        Drive.world.trees.push(tree);

    }

}

/*=========================================================
    CREATE CLOUDS
=========================================================*/

function createClouds(){

    if(!Drive.cloudLayer) return;

    Drive.cloudLayer.innerHTML="";

    Drive.world.clouds=[];

    for(let i=0;i<10;i++){

        const cloud=document.createElement("div");

        cloud.className="driveCloud";

        cloud.style.left=

        random(-400,

        window.innerWidth)+"px";

        cloud.style.top=

        random(20,220)+"px";

        cloud.style.opacity=

        random(.45,.9);

        Drive.cloudLayer.appendChild(cloud);

        Drive.world.clouds.push(cloud);

    }

}

/*=========================================================
    CREATE MOUNTAINS
=========================================================*/

function createMountains(){

    if(!Drive.mountainLayer) return;

    Drive.mountainLayer.innerHTML="";

    Drive.world.mountains=[];

    for(let i=0;i<7;i++){

        const mountain=document.createElement("div");

        mountain.className="mountain";

        mountain.style.left=(i*16)+"%";

        mountain.style.height=

        random(180,320)+"px";

        Drive.mountainLayer.appendChild(mountain);

        Drive.world.mountains.push(mountain);

    }

}

/*=========================================================
    CREATE STARS
=========================================================*/

function createStars(){

    if(!Drive.starLayer) return;

    Drive.starLayer.innerHTML="";

    Drive.world.stars=[];

    for(let i=0;i<140;i++){

        const star=document.createElement("span");

        star.className="star";

        star.style.left=

        random(0,100)+"vw";

        star.style.top=

        random(0,60)+"vh";

        star.style.opacity="0";

        Drive.starLayer.appendChild(star);

        Drive.world.stars.push(star);

    }

}
/*=========================================================
    DRIVE MANAGER
    Version 6
    Part 8C-1
    WORLD ANIMATION
=========================================================*/

/*=========================================================
    UPDATE WORLD
=========================================================*/

function updateWorld(progress){

    updateRoad(progress);

    updateTrees(progress);

    updateClouds(progress);

    updateMountains(progress);

    updateSky(progress);

    updateSun(progress);

    updateMoon(progress);

    updateStars(progress);

    updateDashboard(progress);

}

/*=========================================================
    ROAD ANIMATION
=========================================================*/

function updateRoad(progress){

    Drive.world.roadLines.forEach(line=>{

        let y=parseFloat(line.style.top);

        y+=22;

        if(y>2200){

            y=-120;

        }

        line.style.top=y+"px";

    });

}

/*=========================================================
    TREE ANIMATION
=========================================================*/

function updateTrees(progress){

    Drive.world.trees.forEach(tree=>{

        let y=parseFloat(tree.style.top);

        y+=15;

        if(y>

        window.innerHeight+180){

            y=-180;

            const left=

            Math.random()<0.5;

            tree.style.left=

            left

            ? random(3,18)+"%"

            : random(82,97)+"%";

        }

        tree.style.top=y+"px";

    });

}

/*=========================================================
    CLOUD ANIMATION
=========================================================*/

function updateClouds(progress){

    Drive.world.clouds.forEach(cloud=>{

        let x=parseFloat(

            cloud.style.left

        );

        x+=0.35;

        if(

            x>

            window.innerWidth+300

        ){

            x=-300;

            cloud.style.top=

            random(20,220)+"px";

        }

        cloud.style.left=x+"px";

    });

}
/*=========================================================
    DRIVE MANAGER
    Version 6
    Part 8C-2
    SKY & ENVIRONMENT ANIMATION
=========================================================*/

/*=========================================================
    MOUNTAINS
=========================================================*/

function updateMountains(progress){

    if(!Drive.world.mountains) return;

    Drive.world.mountains.forEach((mountain,index)=>{

        const offset=progress*40+(index*2);

        mountain.style.transform=
        `translateX(${-offset}px)`;

    });

}

/*=========================================================
    SKY
=========================================================*/

function updateSky(progress){

    if(!Drive.sky) return;

    const topHue=210-(progress*170);

    const bottomHue=35-(progress*15);

    const topLight=68-(progress*45);

    const bottomLight=88-(progress*55);

    Drive.sky.style.background=`

        linear-gradient(

            to bottom,

            hsl(${topHue},75%,${topLight}%),

            hsl(${bottomHue},85%,${bottomLight}%)

        )

    `;

}

/*=========================================================
    SUN
=========================================================*/

function updateSun(progress){

    if(!Drive.sun) return;

    const x=progress*120;

    const y=progress*320;

    Drive.sun.style.transform=

    `translate(${x}px,${y}px)`;

    Drive.sun.style.opacity=

    1-progress;

}

/*=========================================================
    MOON
=========================================================*/

function updateMoon(progress){

    if(!Drive.moon) return;

    if(progress<0.55){

        Drive.moon.style.opacity=0;

        return;

    }

    const value=(progress-0.55)/0.45;

    Drive.moon.style.opacity=value;

    Drive.moon.style.transform=

    `translateY(${80-(value*80)}px)`;

}

/*=========================================================
    STARS
=========================================================*/

function updateStars(progress){

    if(!Drive.world.stars) return;

    const opacity=

    Math.max(

        0,

        progress-0.55

    )*2.2;

    Drive.world.stars.forEach(star=>{

        star.style.opacity=

        opacity;

    });

}

/*=========================================================
    DASHBOARD
=========================================================*/

function updateDashboard(progress){

    if(!Drive.dashboard) return;

    const shakeX=

    Math.sin(

        performance.now()/90

    )*1.2;

    const shakeY=

    Math.cos(

        performance.now()/120

    )*1.2;

    const glow=

    progress*16;

    Drive.dashboard.style.transform=

    `translate(${shakeX}px,${shakeY}px)`;

    Drive.dashboard.style.boxShadow=

    `0 0 ${glow}px rgba(255,170,70,.45)`;

}
/*=========================================================
    DRIVE MANAGER
    Version 6
    Part 8D
    DRIVE ENDING
=========================================================*/

const DriveEnding={

    completed:false,

    transitionTime:2200

};

/*=========================================================
    COMPLETE DRIVE
=========================================================*/

function completeDriveSequence(){

    if(DriveEnding.completed){

        return;

    }

    DriveEnding.completed=true;

    stopDrive();

    fadeDriveAudio();

    fadeDriveScene();

    window.setTimeout(

        transitionToSunset,

        DriveEnding.transitionTime

    );

}

/*=========================================================
    AUDIO
=========================================================*/

function fadeDriveAudio(){

    if(typeof fadeOutMusic==="function"){

        fadeOutMusic(

            DriveEnding.transitionTime

        );

    }

}

/*=========================================================
    SCENE FADE
=========================================================*/

function fadeDriveScene(){

    if(!Drive.scene){

        return;

    }

    Drive.scene.style.transition=

    "opacity 2.2s ease";

    Drive.scene.style.opacity="0";

}

/*=========================================================
    NEXT PAGE
=========================================================*/

function transitionToSunset(){

    resetDriveState();

    nextPage();

}

/*=========================================================
    RESET
=========================================================*/

function resetDriveState(){

    Drive.progress=0;

    Drive.startTime=0;

    Drive.active=false;

    DriveEnding.completed=false;

}
/*=========================================================
    SUNSET MANAGER
    Version 6
    Part 9A
=========================================================*/

/*=========================================================
    SUNSET STATE
=========================================================*/

const Sunset={

    active:false,

    progress:0,

    duration:12000,

    startTime:0,

    animationFrame:null,

    fireworksStarted:false,

    messageShown:false

};

/*=========================================================
    ELEMENT CACHE
=========================================================*/

Sunset.scene=$("sunsetScene");

Sunset.sky=$("sunsetSky");

Sunset.sun=$("sunsetSun");

Sunset.moon=$("sunsetMoon");

Sunset.stars=$("sunsetStars");

Sunset.message=$("sunsetGreeting");

Sunset.fireworks=$("fireworksLayer");

/*=========================================================
    START SUNSET
=========================================================*/

function startSunset(){

    if(Sunset.active){

        return;

    }

    Sunset.active=true;

    Sunset.progress=0;

    Sunset.fireworksStarted=false;

    Sunset.messageShown=false;

    Sunset.startTime=performance.now();

    cancelAnimationFrame(

        Sunset.animationFrame

    );

    Sunset.animationFrame=

    requestAnimationFrame(

        updateSunset

    );

}

/*=========================================================
    UPDATE
=========================================================*/

function updateSunset(time){

    if(!Sunset.active){

        return;

    }

    const elapsed=

    time-Sunset.startTime;

    Sunset.progress=Math.min(

        elapsed/

        Sunset.duration,

        1

    );

    updateSunsetSky();

    updateSunsetSun();

    updateSunsetMoon();

    updateSunsetStars();

    if(

        Sunset.progress>.65 &&

        !Sunset.fireworksStarted

    ){

        Sunset.fireworksStarted=true;

        startFireworks();

    }

    if(

        Sunset.progress>.82 &&

        !Sunset.messageShown

    ){

        Sunset.messageShown=true;

        showSunsetMessage();

    }

    if(Sunset.progress>=1){

        finishSunset();

        return;

    }

    Sunset.animationFrame=

    requestAnimationFrame(

        updateSunset

    );

}

/*=========================================================
    FINISH
=========================================================*/

function finishSunset(){

    Sunset.active = false;

    cancelAnimationFrame(

        Sunset.animationFrame

    );

    stopFireworks();

    stopFloatingHearts();

    stopSparkles();

    nextPage();

}

/*=========================================================
    PAGE EVENT
=========================================================*/

document.addEventListener(

    "pagechange",

    event=>{

        if(event.detail.page===9){

            startSunset();

        }

    }

);
/*=========================================================
    SUNSET MANAGER
    Version 6
    Part 9B
    SUNSET ANIMATIONS
=========================================================*/

/*=========================================================
    SKY
=========================================================*/

function updateSunsetSky(){

    if(!Sunset.sky) return;

    const p=Sunset.progress;

    const topHue=35+(p*185);

    const topLight=70-(p*45);

    const bottomHue=18+(p*210);

    const bottomLight=85-(p*60);

    Sunset.sky.style.background=

    `linear-gradient(

        to bottom,

        hsl(${topHue},85%,${topLight}%),

        hsl(${bottomHue},90%,${bottomLight}%)

    )`;

}

/*=========================================================
    SUN
=========================================================*/

function updateSunsetSun(){

    if(!Sunset.sun) return;

    const p=Sunset.progress;

    const y=p*340;

    const scale=1-(p*0.15);

    Sunset.sun.style.transform=

    `translateY(${y}px) scale(${scale})`;

    Sunset.sun.style.opacity=

    Math.max(

        0,

        1-p

    );

}

/*=========================================================
    MOON
=========================================================*/

function updateSunsetMoon(){

    if(!Sunset.moon) return;

    const p=Sunset.progress;

    if(p<0.45){

        Sunset.moon.style.opacity=0;

        return;

    }

    const rise=(p-0.45)/0.55;

    Sunset.moon.style.opacity=rise;

    Sunset.moon.style.transform=

    `translateY(${120-(rise*120)}px)`;

}

/*=========================================================
    STARS
=========================================================*/

function updateSunsetStars(){

    if(!Sunset.stars) return;

    const p=Sunset.progress;

    const opacity=

    Math.max(

        0,

        (p-0.50)*2

    );

    Sunset.stars.style.opacity=

    opacity;

}
/*=========================================================
    SUNSET MANAGER
    Version 7
    Part 9C-1
    FIREWORKS SYSTEM
=========================================================*/

/*=========================================================
    FIREWORK STATE
=========================================================*/

Sunset.fireworksRunning = false;
Sunset.fireworkTimer = null;

/*=========================================================
    START FIREWORKS
=========================================================*/

function startFireworks(){

    if(Sunset.fireworksRunning){

        return;

    }

    Sunset.fireworksRunning = true;

    launchFirework();

    Sunset.fireworkTimer = setInterval(

        launchFirework,

        800

    );

}

/*=========================================================
    STOP FIREWORKS
=========================================================*/

function stopFireworks(){

    Sunset.fireworksRunning = false;

    clearInterval(

        Sunset.fireworkTimer

    );

}

/*=========================================================
    LAUNCH ONE FIREWORK
=========================================================*/

function launchFirework(){

    if(!Sunset.fireworks){

        return;

    }

    const burst = document.createElement("div");

    burst.className = "fireworkBurst";

    burst.style.left =

    random(15,85)+"%";

    burst.style.top =

    random(10,45)+"%";

    Sunset.fireworks.appendChild(

        burst

    );

    createExplosion(

        burst

    );

    setTimeout(()=>{

        burst.remove();

    },1000);

}

/*=========================================================
    CREATE EXPLOSION
=========================================================*/

function createExplosion(

    burst

){

    const particleCount = 24;

    for(

        let i=0;

        i<particleCount;

        i++

    ){

        const particle =

        document.createElement("span");

        particle.className =

        "fireworkParticle";

        particle.style.background =

        getFireworkColor();

        particle.style.setProperty(

            "--angle",

            (360/particleCount)*i+"deg"

        );

        particle.style.setProperty(

            "--distance",

            random(

                80,

                150

            )+"px"

        );

        burst.appendChild(

            particle

        );

    }

}

/*=========================================================
    RANDOM COLOR
=========================================================*/

function getFireworkColor(){

    const colors=[

        "#ff4d6d",

        "#ffd93d",

        "#ffffff",

        "#5dd6ff",

        "#8b5cf6",

        "#7cffb2",

        "#ff914d",

        "#ff66ff"

    ];

    return colors[

        Math.floor(

            Math.random()

            *colors.length

        )

    ];

}
/*=========================================================
    SUNSET MANAGER
    Version 7
    Part 9C-2
    MESSAGE & CELEBRATION
=========================================================*/

/*=========================================================
    CELEBRATION STATE
=========================================================*/

Sunset.heartTimer = null;
Sunset.sparkleTimer = null;

/*=========================================================
    FINAL MESSAGE
=========================================================*/

const SUNSET_MESSAGE =
`Happy Girlfriend Day ❤️

Thank you for making every moment
beautiful.

I hope this little surprise
makes you smile forever.

— Mayank`;

/*=========================================================
    SHOW MESSAGE
=========================================================*/

function showSunsetMessage(){

    if(!Sunset.message){

        return;

    }

    Sunset.message.style.opacity = "1";

    Sunset.message.textContent = "";

    startFloatingHearts();

    startSparkles();

    typeMessage(

        SUNSET_MESSAGE

    );

}

/*=========================================================
    TYPING EFFECT
=========================================================*/

function typeMessage(text){

    let index = 0;

    function typeNext(){

        if(index >= text.length){

            return;

        }

        Sunset.message.textContent =

        text.slice(

            0,

            index + 1

        );

        index++;

        setTimeout(

            typeNext,

            35

        );

    }

    typeNext();

}

/*=========================================================
    FLOATING HEARTS
=========================================================*/

function startFloatingHearts(){

    stopFloatingHearts();

    Sunset.heartTimer =

    setInterval(

        createHeart,

        450

    );

}

function createHeart(){

    if(!Sunset.scene){

        return;

    }

    const heart =

    document.createElement("div");

    heart.className =

    "floatingHeart";

    heart.textContent = "❤️";

    heart.style.left =

    random(8,92)+"%";

    heart.style.bottom = "-40px";

    heart.style.fontSize =

    random(20,34)+"px";

    Sunset.scene.appendChild(

        heart

    );

    heart.animate(

        [

            {

                transform:

                "translateY(0) scale(.6)",

                opacity:0

            },

            {

                opacity:1,

                offset:.2

            },

            {

                transform:

                "translateY(-110vh) scale(1.2)",

                opacity:0

            }

        ],

        {

            duration:

            random(3500,5500),

            easing:"linear"

        }

    ).onfinish=()=>{

        heart.remove();

    };

}

function stopFloatingHearts(){

    clearInterval(

        Sunset.heartTimer

    );

}

/*=========================================================
    SPARKLES
=========================================================*/

function startSparkles(){

    stopSparkles();

    Sunset.sparkleTimer =

    setInterval(

        createSparkle,

        180

    );

}

function createSparkle(){

    if(!Sunset.scene){

        return;

    }

    const sparkle =

    document.createElement("div");

    sparkle.className =

    "sparkle";

    sparkle.style.left =

    random(10,90)+"%";

    sparkle.style.top =

    random(15,80)+"%";

    Sunset.scene.appendChild(

        sparkle

    );

    sparkle.animate(

        [

            {

                transform:"scale(.2)",

                opacity:0

            },

            {

                transform:"scale(1)",

                opacity:1,

                offset:.5

            },

            {

                transform:"scale(.2)",

                opacity:0

            }

        ],

        {

            duration:1000,

            easing:"ease-out"

        }

    ).onfinish=()=>{

        sparkle.remove();

    };

}

function stopSparkles(){

    clearInterval(

        Sunset.sparkleTimer

    );

}
/*=========================================================
    SUNSET MANAGER
    Version 7
    Part 9D
    CLEANUP & TRANSITION
=========================================================*/

/*=========================================================
    CLEANUP SUNSET
=========================================================*/

function cleanupSunset(){

    stopFireworks();

    stopFloatingHearts();

    stopSparkles();

    if(Sunset.animationFrame){

        cancelAnimationFrame(

            Sunset.animationFrame

        );

    }

    Sunset.active=false;

    Sunset.progress=0;

    Sunset.fireworksRunning=false;

    Sunset.fireworksStarted=false;

    Sunset.messageShown=false;

}

/*=========================================================
    RESET VISUALS
=========================================================*/

function resetSunsetScene(){

    if(Sunset.message){

        Sunset.message.textContent="";

        Sunset.message.style.opacity="0";

    }

    if(Sunset.stars){

        Sunset.stars.style.opacity="0";

    }

    if(Sunset.sun){

        Sunset.sun.style.opacity="1";

        Sunset.sun.style.transform="translateY(0)";

    }

    if(Sunset.moon){

        Sunset.moon.style.opacity="0";

        Sunset.moon.style.transform="translateY(120px)";

    }

}

/*=========================================================
    TRANSITION TO SCRAPBOOK
=========================================================*/

function goToScrapbook(){

    cleanupSunset();

    resetSunsetScene();

    if(Sunset.scene){

        Sunset.scene.style.transition=

        "opacity .8s ease";

        Sunset.scene.style.opacity="0";

    }

    setTimeout(()=>{

        nextPage();

    },800);

}

/*=========================================================
    REPLACE finishSunset()
=========================================================*/

function finishSunset(){

    goToScrapbook();

}
/*=========================================================
    SCRAPBOOK MANAGER
    Version 7
    Part 10A
=========================================================*/

/*=========================================================
    SCRAPBOOK STATE
=========================================================*/

const Scrapbook={

    active:false,

    currentPage:0,

    totalPages:8,

    turning:false

};

/*=========================================================
    ELEMENT CACHE
=========================================================*/

Scrapbook.book=$("scrapbookBook");

Scrapbook.pages=[

    ...document.querySelectorAll(

        ".scrapPage"

    )

];

Scrapbook.leftButton=$("pageLeft");

Scrapbook.rightButton=$("pageRight");

Scrapbook.counter=$("pageCounter");

/*=========================================================
    START SCRAPBOOK
=========================================================*/

function startScrapbook(){

    if(Scrapbook.active){

        return;

    }

    Scrapbook.active=true;

    Scrapbook.currentPage=0;

    initializeScrapbook();

}

/*=========================================================
    UPDATE UI
=========================================================*/

function updateScrapbook(){

    Scrapbook.pages.forEach(

        (page,index)=>{

            page.classList.remove(

                "pageActive",

                "pagePassed"

            );

            if(

                index<

                Scrapbook.currentPage

            ){

                page.classList.add(

                    "pagePassed"

                );

            }

            else if(

                index===

                Scrapbook.currentPage

            ){

                page.classList.add(

                    "pageActive"

                );

            }

        }

    );

    if(

        Scrapbook.counter

    ){

        Scrapbook.counter.textContent=

        (Scrapbook.currentPage+1)

        +" / "+

        Scrapbook.totalPages;

    }

}

/*=========================================================
    NEXT PAGE
=========================================================*/

function nextScrapPage(){

    if(

        Scrapbook.turning ||

        Scrapbook.currentPage>=

        Scrapbook.totalPages-1

    ){

        return;

    }

    Scrapbook.turning=true;

    Scrapbook.currentPage++;

    updateScrapbook();

    setTimeout(()=>{

        Scrapbook.turning=false;

    },900);

}

/*=========================================================
    PREVIOUS PAGE
=========================================================*/

function previousScrapPage(){

    if(

        Scrapbook.turning ||

        Scrapbook.currentPage<=0

    ){

        return;

    }

    Scrapbook.turning=true;

    Scrapbook.currentPage--;

    updateScrapbook();

    setTimeout(()=>{

        Scrapbook.turning=false;

    },900);

}

/*=========================================================
    PAGE EVENTS
=========================================================*/

document.addEventListener(

    "pagechange",

    event=>{

        if(

            event.detail.page===10

        ){

            startScrapbook();

        }

    }

);

/*=========================================================
    BOOK CONTROLS
=========================================================*/

if(

    Scrapbook.rightButton

){

    Scrapbook.rightButton

    .addEventListener(

        "click",

        nextScrapPage

    );

}

if(

    Scrapbook.leftButton

){

    Scrapbook.leftButton

    .addEventListener(

        "click",

        previousScrapPage

    );

}
/*=========================================================
    SCRAPBOOK MANAGER
    Version 7
    Part 10B
    SCRAPBOOK DATA
=========================================================*/

/*=========================================================
    SCRAPBOOK CONTENT
=========================================================*/

const ScrapbookContent=[

{

    title:"Letter",

    type:"letter",

    heading:"To My Favorite Person ❤️",

    text:

`Every moment with you has become
one of my favorite memories.

This little scrapbook is only a small
gift, but every page is filled with love.

Happy Girlfriend Day ❤️`

},

{

    title:"Favorite Things",

    type:"favorites",

    items:[

        {

            icon:"🍫",

            title:"Dark Chocolate",

            note:"Your favorite sweet treat."

        },

        {

            icon:"💍",

            title:"Jhumka",

            note:"You always look beautiful wearing them."

        },

        {

            icon:"🍦",

            title:"Ice Cream",

            note:"Especially when we enjoy it together."

        },

        {

            icon:"💄",

            title:"Lip Gloss",

            note:"One of your favorite little essentials."

        }

    ]

},

{

    title:"Favorite Bouquet",

    type:"bouquet",

    asset:"assets/bouquet/bouquet_selected.png",

    caption:

"The bouquet you loved the most ❤️"

},

{

    title:"Chocolate Collection",

    type:"chocolates",

    chocolate:[

        {

            asset:"assets/chocolate/chocolate1.png",

            message:"You're my sweetest happiness."

        },

        {

            asset:"assets/chocolate/chocolate2.png",

            message:"Every bite reminds me of you."

        },

        {

            asset:"assets/chocolate/chocolate3.png",

            message:"Made with lots of love."

        },

        {

            asset:"assets/chocolate/chocolate4.png",

            message:"You're my favorite addiction."

        },

        {

            asset:"assets/chocolate/chocolate5.png",

            message:"Sweet memories never melt."

        },

        {

            asset:"assets/chocolate/chocolate6.png",

            message:"Happy Girlfriend Day ❤️"

        }

    ]

},

{

    title:"Favorite Jhumka",

    type:"jhumka",

    asset:"assets/jhumka/jhumka_selected.png",

    caption:

"My favorite choice for my favorite girl."

},

{

    title:"Reunion Day",

    type:"reunion",

    heading:"Counting the Days...",

    text:

`One day,

this distance will disappear,

and we'll finally meet again.

I'm waiting for that day ❤️`

},

{

    title:"Favorite Person",

    type:"favoritePerson",

    name:"Mayank ❤️",

    badge:"Forever Favorite"

},

{

    title:"Your Card",

    type:"card",

    caption:

"The beautiful card you made for me."

},

{

    title:"Final Message",

    type:"ending",

    heading:"Happy Girlfriend Day ❤️",

    text:

`Thank you

for every smile,

every memory,

and every moment.

I hope this little surprise

stays with you forever.

Love,

Mayank ❤️`

}

];
/*=========================================================
    SCRAPBOOK MANAGER
    Version 7
    Part 10C-1
    SCRAPBOOK RENDERER
=========================================================*/

/*=========================================================
    CONTAINER
=========================================================*/

Scrapbook.pageContainer = $("scrapbookPages");

/*=========================================================
    BUILD BOOK
=========================================================*/

function buildScrapbook(){

    if(!Scrapbook.pageContainer){

        return;

    }

    Scrapbook.pageContainer.innerHTML="";

    ScrapbookContent.forEach(

        createScrapPage

    );

}

/*=========================================================
    CREATE PAGE
=========================================================*/

function createScrapPage(

    data,

    index

){

    const page=

    document.createElement("section");

    page.className=

    "scrapPage";

    page.dataset.index=index;

    switch(data.type){

        case "letter":

            page.appendChild(

                createLetterPage(data)

            );

        break;

        case "favorites":

            page.appendChild(

                createFavoritesPage(data)

            );

        break;

        case "bouquet":

            page.appendChild(

                createBouquetPage(data)

            );

        break;

        case "chocolates":

            page.appendChild(

                createChocolatePage(data)

            );

        break;

        case "jhumka":

            page.appendChild(

                createJhumkaPage(data)

            );

        break;

        case "reunion":

            page.appendChild(

                createReunionPage(data)

            );

        break;

        case "favoritePerson":

            page.appendChild(

                createFavoritePersonPage(data)

            );

        break;

        case "card":

            page.appendChild(

                createCardPage(data)

            );

        break;

        case "ending":

            page.appendChild(

                createEndingPage(data)

            );

        break;

    }

    Scrapbook.pageContainer.appendChild(

        page

    );

}
/*=========================================================
    LETTER PAGE
=========================================================*/

function createLetterPage(data){

    const wrapper=

    document.createElement("div");

    wrapper.className=

    "letterPage";

    wrapper.innerHTML=

    `

    <h2>${data.heading}</h2>

    <p>${data.text}</p>

    `;

    return wrapper;

}

/*=========================================================
    FAVORITES PAGE
=========================================================*/

function createFavoritesPage(data){

    const wrapper=

    document.createElement("div");

    wrapper.className=

    "favoritesPage";

    data.items.forEach(

        item=>{

            const card=

            document.createElement("div");

            card.className=

            "favoriteCard";

            card.innerHTML=

            `

            <span>${item.icon}</span>

            <h3>${item.title}</h3>

            <p>${item.note}</p>

            `;

            wrapper.appendChild(card);

        }

    );

    return wrapper;

}
/*=========================================================
    BOUQUET
=========================================================*/

function createBouquetPage(data){

    const wrapper=

    document.createElement("div");

    wrapper.className=

    "bouquetPage";

    wrapper.innerHTML=

    `

    <img

    src="${data.asset}"

    class="bouquetImage">

    <p>${data.caption}</p>

    `;

    return wrapper;

}

/*=========================================================
    CHOCOLATES
=========================================================*/

function createChocolatePage(data){

    const wrapper=

    document.createElement("div");

    wrapper.className=

    "chocolatePage";

    data.chocolates.forEach(

        chocolate=>{

            const card=

            document.createElement("div");

            card.className=

            "chocolateCard";

            card.innerHTML=

            `

            <img

            src="${chocolate.asset}">

            <p>${chocolate.message}</p>

            `;

            wrapper.appendChild(card);

        }

    );

    return wrapper;

}
/*=========================================================
    JHUMKA
=========================================================*/

function createJhumkaPage(data){

    const wrapper=

    document.createElement("div");

    wrapper.className=

    "jhumkaPage";

    wrapper.innerHTML=

    `

    <img

    src="${data.asset}"

    class="jhumkaImage">

    <p>${data.caption}</p>

    `;

    return wrapper;

}

/*=========================================================
    REUNION
=========================================================*/

function createReunionPage(data){

    const wrapper=

    document.createElement("div");

    wrapper.className=

    "reunionPage";

    wrapper.innerHTML=

    `

    <h2>${data.heading}</h2>

    <p>${data.text}</p>

    `;

    return wrapper;

}
/*=========================================================
    FAVORITE PERSON
=========================================================*/

function createFavoritePersonPage(data){

    const wrapper=

    document.createElement("div");

    wrapper.className=

    "favoritePersonPage";

    wrapper.innerHTML=

    `

    <h2>❤️ Favorite Person ❤️</h2>

    <h1>${data.name}</h1>

    <p>${data.badge}</p>

    `;

    return wrapper;

}

/*=========================================================
    CARD
=========================================================*/

/*=========================================================
    CARD PAGE
=========================================================*/

function createCardPage(data){

    const wrapper = document.createElement("div");

    wrapper.className = "cardPage";

    wrapper.innerHTML = `

        <div class="memoryCardContainer">

            <div id="scrapbookGreetingCard"></div>

            <p>${data.caption}</p>

        </div>

    `;

    return wrapper;

}

/*=========================================================
    ENDING
=========================================================*/

function createEndingPage(data){

    const wrapper=

    document.createElement("div");

    wrapper.className=

    "endingPage";

    wrapper.innerHTML=

    `

    <h2>${data.heading}</h2>

    <p>${data.text}</p>

    `;

    return wrapper;

}

/*=========================================================
    INITIALIZE
=========================================================*/

buildScrapbook();
/*=========================================================
    SCRAPBOOK MANAGER
    Version 7
    Part 10D-1
    BOOK OPENING
=========================================================*/

/*=========================================================
    BOOK STATE
=========================================================*/

Scrapbook.bookOpened=false;

Scrapbook.opening=false;

/*=========================================================
    OPEN BOOK
=========================================================*/

function openScrapbook(){

    if(

        Scrapbook.bookOpened ||

        Scrapbook.opening

    ){

        return;

    }

    Scrapbook.opening=true;

    Scrapbook.book.classList.add(

        "opening"

    );

    setTimeout(()=>{

        Scrapbook.book.classList.remove(

            "opening"

        );

        Scrapbook.book.classList.add(

            "opened"

        );

        Scrapbook.bookOpened=true;

        Scrapbook.opening=false;

        showCurrentPage();

    },1200);

}

/*=========================================================
    SHOW CURRENT PAGE
=========================================================*/

function showCurrentPage(){

    Scrapbook.pages.forEach(

        page=>{

            page.classList.remove(

                "pageVisible"

            );

        }

    );

    if(

        Scrapbook.pages[

            Scrapbook.currentPage

        ]

    ){

        Scrapbook.pages[

            Scrapbook.currentPage

        ].classList.add(

            "pageVisible"

        );

    }

    updateCounter();

}

/*=========================================================
    UPDATE COUNTER
=========================================================*/

function updateCounter(){

    if(

        !Scrapbook.counter

    ){

        return;

    }

    Scrapbook.counter.textContent=

    (Scrapbook.currentPage+1)

    +" / "+

    Scrapbook.totalPages;

}

/*=========================================================
    START
=========================================================*/

buildScrapbook();

Scrapbook.pages=[

    ...document.querySelectorAll(

        ".scrapPage"

    )

];

bindScrapbookEvents();

openScrapbook();

/*=========================================================
    SCRAPBOOK MANAGER
    Version 7
    Part 10D-2
    PAGE FLIP SYSTEM
=========================================================*/

/*=========================================================
    TURN NEXT PAGE
=========================================================*/

function nextScrapPage(){

    if(

        Scrapbook.turning ||

        !Scrapbook.bookOpened

    ){

        return;

    }

    if(

        Scrapbook.currentPage>=

        Scrapbook.totalPages-1

    ){

        closeScrapbook();

        return;

    }

    Scrapbook.turning=true;

    const current=

    Scrapbook.pages[

        Scrapbook.currentPage

    ];

    current.classList.add(

        "pageFlipForward"

    );

    setTimeout(()=>{

        current.classList.remove(

            "pageVisible"

        );

        current.classList.remove(

            "pageFlipForward"

        );

        current.classList.add(

            "pagePassed"

        );

        Scrapbook.currentPage++;

        showCurrentPage();

        Scrapbook.turning=false;

    },900);

}

/*=========================================================
    TURN PREVIOUS PAGE
=========================================================*/

function previousScrapPage(){

    if(

        Scrapbook.turning ||

        !Scrapbook.bookOpened

    ){

        return;

    }

    if(

        Scrapbook.currentPage<=0

    ){

        return;

    }

    Scrapbook.turning=true;

    Scrapbook.currentPage--;

    const page=

    Scrapbook.pages[

        Scrapbook.currentPage

    ];

    page.classList.remove(

        "pagePassed"

    );

    page.classList.add(

        "pageFlipBack"

    );

    showCurrentPage();

    setTimeout(()=>{

        page.classList.remove(

            "pageFlipBack"

        );

        Scrapbook.turning=false;

    },900);

}

/*=========================================================
    CLICK CONTROLS
=========================================================*/

Scrapbook.pages.forEach(

    page=>{

        page.addEventListener(

            "click",

            event=>{

                const x=

                event.clientX-

                page.getBoundingClientRect()

                .left;

                if(

                    x>

                    page.offsetWidth/2

                ){

                    nextScrapPage();

                }

                else{

                    previousScrapPage();

                }

            }

        );

    }

);

/*=========================================================
    KEYBOARD SUPPORT
=========================================================*/

document.addEventListener(

    "keydown",

    event=>{

        if(

            !Scrapbook.active

        ){

            return;

        }

        if(

            event.key===

            "ArrowRight"

        ){

            nextScrapPage();

        }

        if(

            event.key===

            "ArrowLeft"

        ){

            previousScrapPage();

        }

    }

);
/*=========================================================
    SCRAPBOOK MANAGER
    Version 7
    Part 10D-3
    EVENTS & BOOK CLOSING
=========================================================*/

/*=========================================================
    BIND PAGE EVENTS
=========================================================*/

function bindScrapbookEvents(){

    Scrapbook.pages.forEach(

        page=>{

            page.onclick=function(event){

                if(

                    Scrapbook.turning ||

                    !Scrapbook.bookOpened

                ){

                    return;

                }

                const rect=

                page.getBoundingClientRect();

                const clickX=

                event.clientX-

                rect.left;

                if(

                    clickX>

                    rect.width/2

                ){

                    nextScrapPage();

                }

                else{

                    previousScrapPage();

                }

            };

        }

    );

}

/*=========================================================
    CLOSE BOOK
=========================================================*/

function closeScrapbook(){

    if(

        Scrapbook.turning ||

        !Scrapbook.bookOpened

    ){

        return;

    }

    Scrapbook.turning=true;

    Scrapbook.book.classList.remove(

        "opened"

    );

    Scrapbook.book.classList.add(

        "closing"

    );

    setTimeout(()=>{

        Scrapbook.book.classList.remove(

            "closing"

        );

        Scrapbook.bookOpened=false;

        Scrapbook.turning=false;

        finishExperience();

    },1200);

}

/*=========================================================
    EXPERIENCE FINISHED
=========================================================*/

function finishExperience(){

    if(

        typeof showEndingScreen===

        "function"

    ){

        showEndingScreen();

    }

}
/*=========================================================
    SCRAPBOOK MANAGER
    Version 7
    Part 10D-4
    FINAL ENDING
=========================================================*/

/*=========================================================
    ENDING STATE
=========================================================*/

Scrapbook.finished=false;

/*=========================================================
    SHOW ENDING SCREEN
=========================================================*/

function showEndingScreen(){

    if(

        Scrapbook.finished

    ){

        return;

    }

    Scrapbook.finished=true;

    const ending=

    $("endingScreen");

    if(!ending){

        return;

    }

    ending.classList.add(

        "endingVisible"

    );

    createEndingHearts();

    fadeBackgroundMusic();

}

/*=========================================================
    HEART BURST
=========================================================*/

function createEndingHearts(){

    const container=

    $("endingHearts");

    if(!container){

        return;

    }

    for(

        let i=0;

        i<35;

        i++

    ){

        const heart=

        document.createElement("div");

        heart.className=

        "endingHeart";

        heart.textContent="❤️";

        heart.style.left=

        random(5,95)+"%";

        heart.style.bottom="-30px";

        heart.style.fontSize=

        random(20,45)+"px";

        heart.style.animationDelay=

        (i*0.08)+"s";

        container.appendChild(

            heart

        );

        setTimeout(()=>{

            heart.remove();

        },6000);

    }

}

/*=========================================================
    MUSIC FADE
=========================================================*/

function fadeBackgroundMusic(){

    if(

        !window.backgroundMusic

    ){

        return;

    }

    let volume=

    backgroundMusic.volume;

    const fade=

    setInterval(()=>{

        volume-=0.03;

        if(

            volume<=0

        ){

            backgroundMusic.pause();

            backgroundMusic.volume=1;

            clearInterval(

                fade

            );

            return;

        }

        backgroundMusic.volume=

        volume;

    },150);

}

/*=========================================================
    RESTART EXPERIENCE
=========================================================*/

function restartExperience(){

    location.reload();

}


