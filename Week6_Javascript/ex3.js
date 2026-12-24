//Exercise 3 : Calculate average student 
function average(student) {
    let sum = 0;
      for (let i = 0;  i <student.length; i++){
        sum+=student[i];
      }
    return sum/student.length;
}
array = [10,20,30];
console.log(average(array));
array = [85, 90, 78, 92];
console.log(average(array));


