var x=1;

a();
b();

console.log(x);

function a(){
    var x=20;
    console.log (x);
}

function b(){
    var x=100;
    console.log(x);
}
console.log(window.x);
console.log(window===this);