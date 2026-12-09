//task 1
let isPassed=true;
let hasDocs=true;
let isBanned=false;
console.log(isPassed && hasDocs && !isBanned);
console.log(isPassed || false);
// falsy and truthy
let emptyName="";
let studentName="ahmed";
console.log(emptyName && studentName);
console.log(emptyName || studentName);
console.log('\n');

//task 1

let num=prompt('what is your num ?')
if(num %2==0){
document.write('even');
}
else{
document.write('odd');
}
document.write('<br>')

//task 2
let result=prompt('wha is your result?')
if(result>=100||result<0){
    document.write('invalid grade');
}
else if(result>=90){
    document.write('excellent');
}
else if(result>=80){
    document.write('very good');
}
else if(result>=70){
    document.write('good');
}
else if(result>=50){
    document.write('acceptable');
}
else
{
    document.write('fail');

}

document.write('<br>')

//task 3
let year=prompt('Enter a your year?')
if((year%4==0 && year%100!=0)|| year%400==0){
    document.write('leap year');
}
else
    {
    document.write('not a leap year');
    }


document.write('<br>');
//task 4
for(let i=1; i<=100; i++){
  if(i%3==0 && i%5==0){
    console.log('FizzBuzz');
  }
    else if(i%3==0){
        console.log('Fizz');
    }
    else if(i%5==0){
        console.log('Buzz');
    }
    else{
        console.log(i);
    }
}
console.log('\n');

//task 5
let day = Number(prompt('Enter the number of the day?'));
switch(day){
     case 1:
    document.write('saturday');
break;
      case 2:
    document.write('sunday');
break;
       case 3:
    document.write('monday');
break;
        case 4:
    document.write('tuesday');
break;
         case 5:
    document.write('wednesday');
break;
         case 6:
    document.write('thursday');
break;
          case 7:
    document.write('friday');
break;
default:
    document.write('hello user');

}

document.write('<br>')

// task 5
let num1;
let num2;
let num3;

num1=prompt('first number')
num2=prompt('second number')
num3=prompt('third number')
if(num1>=num2 && num1>=num3)
    {
    document.write('the first number is the largest');
}
else  if(num2>=num1 && num2>=num3)
    {
    document.write('the second number is the largest');
}
else{
    document.write('the third number is the largest');
}
