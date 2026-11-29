//Challenge 6 : Simulate voting system 

function votewinner(array){
  let a = 0;
  let b = 0;
  let c = 0;
    
    if(array.length == 0){
      return "there's no vote in it";
    }
    for(let i = 0; i <array.length; i++){
      if(array[i] == 'a' || array[i] =='A'){
        a++;
      }else if (array[i] == 'b' ||array[i] == 'B') {
        b++;
      } else {
        c++;
      }
    }
    if (a > b && a > c){
      return "A is winner";
    }
    else if (b> a && a  > c){
      return "B is winner";
    }
    else if (a === b && a > c) {
        return "A and B are winners";
    }
    else if (a === c && a > b) {
        return "A and C are winners";
    }
    else if (b === c && b > a) {
        return "B and C are winners";
    }
    else{
      return "C is winner";
    }
}

let array = ['A', 'B', 'B', 'C', 'A'];

console.log(votewinner(array));