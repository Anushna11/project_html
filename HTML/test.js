let a=10;
if (a > 20){
    console.log("grade:pass");
} 
else if(a==10){
    console.log("grade:netural");
}
else{
    console.log("grade:fail");
}
//Loops
console.log("for loop:");
for(let i=0;i<5;i++){  
        console.log("i=",i);  
}
let j=0;
while(j<=3){
    console.log("j=",j);
    j++;
}
//functions
function func_name(name){
    return " my name is" + name;
}
console.log(func_name("hello"));
let sample_var=func_name("sample");
console.log(sample_var);
