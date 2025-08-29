// logic to display current year
document.querySelector(".year").innerHTML = new Date().getFullYear()

// logic to  show nav
const menu_btn = document.querySelector(".menu-btn")
const nav = document.querySelector("nav")

menu_btn.addEventListener("click", display_nav)

function display_nav(){
      nav.classList.toggle("show-nav")
      menu_btn.classList.toggle("change-bg")
}

// logic to slide theme-btn
const theme_btn = document.querySelector(".theme-btn")
const theme_ball = document.querySelector(".theme-ball")

theme_btn.addEventListener("click", slide_theme_ball)

function slide_theme_ball(){
         theme_ball.classList.toggle("slide-theme-ball")
        //  change the header theme
        document.querySelector("header").classList.toggle("header-dark-theme")
        menu_btn.classList.toggle("menu-btn-dark-theme")

        nav.classList.toggle("nav-dark-theme")
        document.querySelectorAll("nav a img").forEach(function(img){
                img.classList.toggle("white-icon")
        })

         document.querySelectorAll("nav a").forEach(function(a){
                a.classList.toggle("white-text")
        })
}


// logic to display the game arena
const start_game = document.querySelector(".start-btn")
const game_arena = document.querySelector(".game-arena")
const close_arena_btn = document.querySelector(".close-arena-btn")

start_game.addEventListener('click', display_game_arena)
function display_game_arena(){
    game_arena.style.display = "flex"
}

close_arena_btn.addEventListener("click", close_game_arena)
function close_game_arena(){
       game_arena.style.display = "none"
       window.location.reload()
}

// logic to generate player balls
let player_balls = []
let computer_balls = []


const gen_btn = document.querySelector(".gen-btn")
const player_balls_box = document.querySelector(".player-balls")
const computer_balls_box = document.querySelector(".computer-balls")
const player_container = document.querySelector(".player-container")
const computer_container = document.querySelector(".computer-container")
const stake_btn = document.querySelector(".stake-btn")

gen_btn.addEventListener("click", generate_player_balls)

function generate_player_balls(){
        player_balls = []
        player_balls_box.innerHTML = ""

        player_container.style.display = "flex"
        // 5balls
for(let i=0; i<5; i++){
          let random_ball = Math.floor(Math.random() * 90) + 1
          player_balls.push(random_ball)
}
    //  create a ball for each number in the player balls array
    player_balls.forEach(function(no){
               let ball = `<span>${no}</span>`
               player_balls_box.innerHTML += ball
    })

    // show the stake btn
    stake_btn.style.display = "flex"
}


stake_btn.addEventListener("click", generate_computer_balls)

function generate_computer_balls(){
      
    stake_btn.style.display = "none"
    computer_balls = []
    computer_balls_box.innerHTML = ""
    computer_container.style.display = "flex"

       // 5balls
for(let i=0; i<5; i++){
          let random_ball = Math.floor(Math.random() * 90) + 1
          computer_balls.push(random_ball)
}
    //  create a ball for each number in the player balls array
    computer_balls.forEach(function(no){
               let ball = `<span>${no}</span>`
               computer_balls_box.innerHTML += ball
    })


    // check if player matches any ball
    const all_player_ball_spans = document.querySelectorAll(".player-balls span")

    all_player_ball_spans.forEach(function(span){
       
           computer_balls.forEach(function(ball){
                if(Number(span.innerHTML) === ball){
                      span.classList.add("match")
                }
           })
    })

}
