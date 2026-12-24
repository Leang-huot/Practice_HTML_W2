function reverse(array) {
   let reverseArray= [];
     for(let i = array.length - 1; i >= 0; i--){
       reverseArray.push(array[i]);
     }
     return reverseArray;
 }
 let arr = [5,4,3,2,1,];
 console.log(reverse(arr));
