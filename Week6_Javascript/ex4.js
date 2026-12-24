//Exercise4 : count char

function countchar(text,char){
    let size = 0;
      for(let i = 0; i < text.length; i++){
        if(text[i] == char){
          size++;
        }
      }
      return size;
}
let text="Hello world";
console.log(countchar(text,'o'));
