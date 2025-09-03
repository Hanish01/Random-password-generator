let pass1=document.getElementById("password-1")
let pass2=document.getElementById("password-2")
let len=document.getElementById("length")
const letters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
const numbers="0123456789"
const special="~`!@#$%^&*()-+={}[]|:;<>.,?/"


function random(list)
{
    return list[Math.floor(Math.random()*list.length)]
}
function length()
{
    let num=Number(len.value)
    if(!isNaN(num) && (num >3 && num<=15))
    {
       return true
    }
    else{
        alert("Enter a valid length between 4 and 15")
        return false
    }
}
function chars()
{
    let list="";
    if(document.getElementById("letters").checked)
    {
        list+=letters
    }
    if(document.getElementById("numbers").checked)
    {
        list+=numbers
    }
    if(document.getElementById("special").checked)
    {
        list+=special
    }
    return list
}

function generate()
{
    let charlist=chars()
    if(length())
    {
        let one=""
        let two=""
        for(let i=0;i<len.value;i++)
        {
            one+=random(charlist)
            two+=random(charlist)
        }

        pass1.textContent=one
        pass2.textContent=two
    }
   
}