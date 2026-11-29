function challenge1(width, height) {
    let rectangleString = '';
    for(let column = 1; column<= height; column++){
        for(let row = 1; row <=width; row++){
         rectangleString+= "*";
        }
        rectangleString+="\n";
    }
    return rectangleString;
}
console.log(challenge1(3,4));
console.log("\n");
console.log(challenge1(5,2));
console.log(challenge1(5,-2))

