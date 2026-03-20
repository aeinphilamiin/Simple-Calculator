let display=document.getElementById("Display");
function appendvalue(value){
    display.value+=value;
}

function clearfn(){
    display.value="";

}
function calculate(){
    try {
        display.value=eval(display.value);
    }catch (error){
        display.value='ERROR';
    }

    }

