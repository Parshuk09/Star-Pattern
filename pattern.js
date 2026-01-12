
// // Print a square of Asterisks

for (i = 1; i <= 4; i++) {
      line=''


for (j = 1; j <= 5; j++) {
    line = line + '*'
}
console.log(line)
}

// //Print a Right Angled Triangle

 console.log("Right angle triangle")

for (i = 1; i <= 4; i++) {
      line=''


for (j = 1; j <= i; j++) {
    line = line + '*'
}
console.log(line)
}


// //Print a Inverted Right Angled Triangle

 console.log(" Inverted Right angle triangle")

for (i = 1; i <= 5; i++) {
      line=''


for (j = 5; j >= i; j--) {
    line = line + '*'
}
console.log(line)
}


// Print a Pyramid

 console.log("Pyramid")

let line = "";

for (let i = 1; i <= 5; i++) {
    line = "";   

    for (let j = 1; j <= 5; j++) {

        if (j <= 5 - i) {
            line = line + " ";
        } else {
            line = line + "* ";
        }

    }

    console.log(line);
}



//Print Diamond

for (i = 1; i <= 5; i++) {
    line = ''


    for (j = 1; j <= 5; j++) {
        line = line + '*'
    }
    console.log(line)
}


