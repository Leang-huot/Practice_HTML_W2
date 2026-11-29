//Exercise 5: Count number of word in a sentence

function countword(text){
  let words = 1;
    for(let i = 0; i<=text.length; i++){
      if(text[i] == " "){
        words++;
      }
    }
    return words;
}
let word = "hello world";
console.log(countword(word));
let word1 = "this is the best day";
console.log(countword(word1));
