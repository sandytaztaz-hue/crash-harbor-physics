// Crash Harbor — game data: venues, challenges, parts, upgrades, crew (own invention)
const CH_VENUES = [
 {name:'Rust Pier', day:1, sky:['#ffe9b0','#ffb36b'], sea:'#3fa7c4', hill:'#c98f4e', accent:'#b34724', note:'dusty morning'},
 {name:'Crane Bay', day:2, sky:['#bfe8ff','#7ec8f2'], sea:'#2f8fb8', hill:'#5e8f6a', accent:'#1f6fb2', note:'river gorge'},
 {name:'Storm Drydock', day:3, sky:['#ffb37a','#e86a5a'], sea:'#4a6a8a', hill:'#7a4a3a', accent:'#c22e2e', note:'storm sunset'},
 {name:'Lantern Market', day:4, sky:['#ffd9a0','#f28bb0'], sea:'#5a7fb8', hill:'#8a5a7a', accent:'#d94f70', note:'festival dusk'},
 {name:'Skyline Harbor', day:5, sky:['#2a3a6e','#7a4a9e'], sea:'#22345e', hill:'#1a2440', accent:'#ffd23f', note:'night city + fireworks'}
];
const CH_CHALLENGES = [
 {n:1, name:'Topple Tower', goal:'Knock the pier tower flat', budget:12, par:800, tip:'Aim the ram at the base, not the top.'},
 {n:2, name:'Bridge Test', goal:'Bridge the gap and roll a wheel across', budget:14, par:900, tip:'Triangles hold. Flat planks snap.'},
 {n:3, name:'Rocket Rover', goal:'Drive the rover past the far buoy', budget:15, par:1000, tip:'Two rockets beat one big one.'},
 {n:4, name:'Balloon Lift', goal:'Lift the cargo crate 200px high', budget:13, par:950, tip:'Balloons lift slow — add a second.'},
 {n:5, name:'Demolition', goal:'Wreck 80% of the derelict ship', budget:16, par:1200, tip:'TNT at the keel, rocket at the mast.'},
 {n:6, name:'Chain Reaction', goal:'Chain 4 breaks in one run', budget:14, par:1100, tip:'Rope the TNT to the tower, then pop it.'},
 {n:7, name:'Quake Survival', goal:'Keep your bridge standing through the quake', budget:15, par:1050, tip:'Springs drink the shake. Pins hold the rest.'},
 {n:8, name:'Grand Finale', goal:'Sink the flagship and rescue the cargo', budget:20, par:1500, tip:'Everything you learned, one run.'}
];
const CH_PARTS = [
 {id:'crate', name:'Crate', cost:1}, {id:'beam', name:'Beam', cost:1}, {id:'plank', name:'Plank', cost:1},
 {id:'wheel', name:'Wheel', cost:2}, {id:'ball', name:'Ball', cost:1}, {id:'rocket', name:'Rocket', cost:3},
 {id:'tnt', name:'TNT', cost:2}, {id:'balloon', name:'Balloon', cost:2}, {id:'spring', name:'Spring', cost:2},
 {id:'rope', name:'Rope', cost:1}, {id:'pin', name:'Pin', cost:1}, {id:'ram', name:'Ram', cost:2},
 {id:'wing', name:'Wing', cost:2}, {id:'anchor', name:'Anchor', cost:1}
];
const CH_TOOLS = ['Grab & throw','Rope link','Spring link','Pin in place','Erase','Slow-mo','Tide-Sight','Wind','Clear yard','Run/Pause'];
const CH_UPGRADES = [
 {id:'budget', name:'Bigger Budget', desc:'+5 scrap every job', price:3},
 {id:'rope', name:'Stronger Rope', desc:'Ropes snap 2x later', price:2},
 {id:'tnt', name:'Extra TNT', desc:'+1 free TNT per job', price:3},
 {id:'sails', name:'Wind Sails', desc:'Balloons ride the wind', price:2},
 {id:'slowmo', name:'Slow-mo Charge', desc:'+1 slow-mo use', price:2},
 {id:'gold', name:'Golden Crate', desc:'+150 bonus points', price:4}
];
const CH_CREW = {
 bram:{name:'Bram "Breaker" Kade', role:'Dockmaster', color:'#b34724'},
 lila:{name:'Lila Rig', role:'Apprentice Rigger', color:'#2a7a4a'},
 tug:{name:'Old Tug', role:'Tugboat Captain', color:'#1f6fb2'},
 nara:{name:'Inspector Nara', role:'Harbor Inspector', color:'#6a2a8a'}
};
const CH_DIALOG = {
 bram:["HA! That tower never stood a chance. Again, crew!","Scrap is cheap, glory is forever. Build it bigger!","I have seen storms weaker than your last run. Do better."],
 lila:["Um... did the beam just bend? Is it supposed to bend?","I tied the rope like you showed me. I think. Maybe.","If the balloon pops, do we still get the cargo?"],
 tug:["Harbor's seen worse. My tug once towed a whole pier.","Wind's picking up. Mind your balloons, kids.","Aye, that wreck sang when it went down."],
 nara:["Grade noted. The harbor remembers every score.","Solid work. The paperwork, however, is immaculate.","I grade the wreck, not the noise. Impressive."]
};
