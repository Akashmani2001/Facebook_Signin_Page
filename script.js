$(document).ready(function(){
  $('.signup').validate({
    rules:{
      Fname:{
        required: true,
        minlength: 5,
      },
      Sname:{
        required: true,
        minlemght: 5,  
      },
      Pnumber:{
        required: true,
        minlemght: 10, 
      },
      password:{
        required: true,
        minlemght: 8,
      },
      Days:{
        required: true,
      },
      Months:{
        required: true,
      },
      Years:{
        required: true,
      },
      malebtn:{
        required: true,
      },
      Femalebtn:{
        required: true,
      },
      custombtn:{
        required: true,
      }

    },
    messages:{
      Fname:{
        required: "please enter the first name"
      }
    }

  })

});