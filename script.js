let rounds = {

  r16: new Array(16).fill(null),

  r8: new Array(8).fill(null),

  r4: new Array(4).fill(null),

  r2: new Array(2).fill(null),

  winner: [null]

}

function shuffle(arr){

  return arr.sort(()=>Math.random()-0.5)

}

function generate(){

  let names = document.getElementById("names").value

    .split("\n")

    .map(n=>n.trim())

    .filter(n=>n)

  if(names.length !== 16){

    alert("Debes introducir exactamente 16 nombres")

    return

  }

  rounds.r16 = shuffle(names)

  rounds.r8.fill(null)

  rounds.r4.fill(null)

  rounds.r2.fill(null)

  rounds.winner[0] = null

  render()

  // Animar jugadores de octavos

  let players = document.querySelectorAll("#r16 .player")

  players.forEach(p => {

    p.classList.remove("animate-shuffle")

    void p.offsetWidth

    p.classList.add("animate-shuffle")

  })

}

function clearAll(){

  document.getElementById("names").value=""

  for(let r in rounds){

    rounds[r].fill(null)

  }

  render()

}

function advance(roundName,index){

  let nextMap={

    r16:"r8",

    r8:"r4",

    r4:"r2",

    r2:"winner"

  }

  let player=rounds[roundName][index]

  if(!player) return

  let nextRound=nextMap[roundName]

  let nextIndex=Math.floor(index/2)

  rounds[nextRound][nextIndex]=player

  render()

  // Animar jugador que avanzó

  let nextContainerId = {

    r8: "r8",

    r4: "r4",

    r2: "r2",

    winner: "winner"

  }[nextRound]

  let nextMatch = document.querySelectorAll(`#${nextContainerId} .player`)[nextIndex]

  if(nextMatch){

    nextMatch.classList.remove("animate-advance")

    void nextMatch.offsetWidth

    nextMatch.classList.add("animate-advance")

  }

}

function renderRound(containerId,data,roundName){

  let container=document.getElementById(containerId)

  container.innerHTML=""

  for(let i=0;i<data.length;i+=2){

    let match=document.createElement("div")

    match.className="match"

    let p1=document.createElement("div")

    p1.className="player"

    p1.textContent=data[i] || "-"

    p1.onclick=()=>advance(roundName,i)

    let p2=document.createElement("div")

    p2.className="player"

    p2.textContent=data[i+1] || "-"

    p2.onclick=()=>advance(roundName,i+1)

    match.appendChild(p1)

    match.appendChild(p2)

    container.appendChild(match)

  }

}

function renderWinner(){

  let container=document.getElementById("winner")

  container.innerHTML=""

  let div=document.createElement("div")

  div.className="match"

  div.textContent=rounds.winner[0] || "-"

  container.appendChild(div)

}

function render(){

  renderRound("r16",rounds.r16,"r16")

  renderRound("r8",rounds.r8,"r8")

  renderRound("r4",rounds.r4,"r4")

  renderRound("r2",rounds.r2,"r2")

  renderWinner()

}

render()