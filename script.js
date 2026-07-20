function submitform()
{
    var name=document.getElementById('name').value;
    var email=document.getElementById('email').value;
    var phone=document.getElementById('phone').value;
    if(name && email && phone)
    {
        document.getElementById('Confirmation').innerText='Thank You'+name+'You hv registered succesfully';
        console.log('Registartion Details:',{name:name,email:email,phone:phone});
    }
    else{
        alert('Please fill all the fields');
    }
}