const table = [["e", "e", "e"], ["e", "e", "e"], ["e", "e", "e"]];

document.getElementById("tictactoe").addEventListener("click", function (e) {

  square = e.target;

  let parts = square.id.split("_");
  const row = Number(parts[1]);
  const col = Number(parts[0]);

  table[parts[0] - 1, parts[1] - 1] = "f";
  console.log(table[0][1]);
  console.log(parts[1]);
  console.log(parts[0]);

/*
  for (let i = 0; i < 2; i++){
    for (let j = 0; j < 2; j++){
      console.log(table[j][i]);
    }
  }
*/

});


console.log("Hi");
