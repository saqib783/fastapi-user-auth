const submitBtn =  document.getElementsByClassName('submit-btn')[0];
const endpoint = "xyz"

submitBtn.addEventListener('click',async function(event){
       event.preventDefault()
       const user_Name = document.getElementById('username').value
       const user_Password = document.getElementById('password').value
       console.log(user_Name,user_Password)
       const data_request = {
        userId : user_Name,
        userPass : user_Password
       }
       try{
        const response =await fetch(endpoint,{
            "method":"POST",
            headers:{
             "content-type":"application/json"
            },
            body: JSON.stringify(data_request)
        }) 
        if(!response.ok){
            console.log(`error${response.status}`)
        }
        const data = await response.JSON()
       }
       catch(error){
        console.log(`error: ${error}
        }`)
       }

})