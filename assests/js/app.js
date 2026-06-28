const cl = console.log;
const name = document.getElementById('name')
const inputform = document.getElementById('inputform')
const email = document.getElementById('email')
const body = document.getElementById('body')
const postId = document.getElementById('postId')
const addcomment = document.getElementById('addcomment')
const updatecomment = document.getElementById('updatecomment')
const spinner = document.getElementById('spinner')

let commentArr =[]

let Base_url ='https://crud-b-21-default-rtdb.asia-southeast1.firebasedatabase.app'



function snackbar(msg,icon){
    swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}

function getconfirmation(msg){
    return Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
        })
        
}

function tooltip(){
     $(function () {
        $('[data-toggle="tooltip"]').tooltip()
    })
}




async function fetchproducts (){
try{
    spinner.classList.remove('d-none')
    let getURl = `${Base_url}/comments.json`
    let config_obj = {
        method : "GET",
        body : null,
        headers : {
            "Content-Type"  :"Application/json",
            Auth  : "Token"
        }
    }

    let res = await fetch(getURl,config_obj)
    if(res.ok){
        let data = await res.json()
        for (const key in data) {
         commentArr.unshift({...data[key],id : key})
        }
        createComment(commentArr)
    }

}
catch(err){
    snackbar(err,'error')
}
finally{
    spinner.classList.add('d-none')
}    
}

fetchproducts()



function createComment(arr){
    let result = ''
    arr.forEach(ele =>{
        result +=`<div class="col-md-3 mt-4" id="${ele.id}">
					<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.name}">
							<h2>${ele.name}</h2>
						</div>
						<div class="card-body">
							<h5>PostId  : ${ele.postId}</h5>
							<strong>Email : ${ele.email}</strong>
							<p class="font-italic">${ele.body}</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<button class="btn btn-sm btn-success" onclick="Onedit('${ele.id}')">Edit</button>
							<button class="btn btn-sm btn-danger" onclick="Onremove('${ele.id}')">Remove</button>
						</div>
					</div>
				</div>`
    })

    const cardcontainer = document.getElementById('cardcontainer')
    cardcontainer.innerHTML =result

    tooltip()
}

async function onsubmit(ele){
   try{
     spinner.classList.remove('d-none')
        
        ele.preventDefault()

        let newobj = {
            name : name.value,
            email : email.value,
            body : body.value,
            postId : postId.value,
        }

        let Post_url = `${Base_url}/comments.json`

        let config_obj = {
            method : "POST",
            body : JSON.stringify(newobj),
            headers :{
                "Content-Type" : "Application/json",
                Auth : "Token"
            }
        }

        let res =await fetch(Post_url,config_obj)
        if(res.ok){
            let data = await res.json()
            newobj.id= data.name

            createNewCard(newobj)
        }
        
   }
   catch(err){
    snackbar(err,'error')
   }
   finally{
    spinner.classList.add('d-none')
   }

}


function createNewCard(ele){
    let div = document.createElement('div')
    div.className = 'col-md-3 my-4'
    div.id = ele.id


    div.innerHTML = `<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.name}">
							<h2>${ele.name}</h2>
						</div>
						<div class="card-body">
							<h5>PostId  : ${ele.postId}</h5>
							<strong>Email : ${ele.email}</strong>
							<p class="font-italic">${ele.body}</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<button class="btn btn-sm  btn-success" onclick="Onedit('${ele.id}')">Edit</button>
							<button class="btn btn-sm  btn-danger" onclick="Onremove('${ele.id}')">Remove</button>
						</div>
					</div>`

    const cardcontainer = document.getElementById('cardcontainer')
    cardcontainer.prepend(div)
    inputform.reset()
    tooltip()
    snackbar(`The New Post id ${ele.id} is added successfull!!`,'success')
}


async function Onedit(id){
   try{
     spinner.classList.remove('d-none')
    
        let editId = id
        localStorage.setItem('EditId',editId)
        let Post_url = `${Base_url}/comments/${editId}.json`

        let config_obj = {
            method : "GET",
            body : null,
            headers  :{
                "Content-Type" : "Application/json",
                Auth  : "Token"
            }
        }

        let res = await fetch(Post_url,config_obj)
        if(res.ok){
            let data = await res.json()

            name.value = data.name
            email.value = data.email
            body.value = data.body
            postId.value = data.postId

            addcomment.classList.add('d-none')
            updatecomment.classList.remove('d-none')
            inputform.scrollIntoView({
                behavior :"smooth",
                block :"start"
            })
        }
   }
   catch(err){
    snackbar(err,'error')
   }
   finally{
    spinner.classList.add('d-none')
   }

}


async function onupdate(){
   try{
       spinner.classList.remove('d-none')
        let updateId = localStorage.getItem('EditId')

        let updateObj ={
            name : name.value,
            email : email.value,
            body : body.value,
            postId : postId.value,
            id : updateId
        }

        let PUT_url = `${Base_url}/comments/${updateId}.json`
        let config_obj ={
            method : "PUT",
            body : JSON.stringify(updateObj),
            headers : {
                "content-type" : "Application/json",
                Auth : "Token"
            }
        }
    
        let res = await fetch(PUT_url,config_obj)
        if(res.ok){
            let data = await res.json()

            let div = document.getElementById(updateId)
            div.innerHTML = `<div class="card h-100">
                            <div class="card-header" data-toggle="tooltip" data-placement="top" title="${updateObj.name}">
                                <h2>${updateObj.name}</h2>
                            </div>
                            <div class="card-body">
                                <h5>PostId  : ${updateObj.postId}</h5>
                                <strong>Email : ${updateObj.email}</strong>
                                <p class="font-italic">${updateObj.body}</p>
                            </div>
                            <div class="card-footer d-flex justify-content-between">
                                <button class="btn btn-sm  btn-success" onclick="Onedit('${updateObj.id}')">Edit</button>
                                <button class="btn btn-sm btn-danger" onclick="Onremove('${updateObj.id}')">Remove</button>
                            </div>
					</div>`


            addcomment.classList.remove('d-none')
            updatecomment.classList.add('d-none')

            inputform.reset()

            snackbar(`The Comment With Id ${updateObj.id} is Updated Successfully`,'success')

            tooltip()

            div.scrollIntoView({
                behavior :"smooth",
                block : "center"
            })

            div.classList.add("highlight")

            setTimeout(() => {
                div.classList.remove('highlight')
            }, 4000);
            
        }

   }
   catch(err){
    snackbar(err,'error')

   }
   finally{
    spinner.classList.add('d-none')
   }
  
}


async function Onremove(id){
    try{
        let removeId = id
        let confirm = await getconfirmation(`Are You Sure You Want To Remove Comment with Id ${removeId} ?`)
        if(confirm.isConfirmed){
            spinner.classList.remove('d-none')
            let removeUrl = `${Base_url}/comments/${removeId}.json`
            let config_obj = {
                method  :"DELETE",
                body  : null,
                headers :{
                    "Content-Type" : "Application/json",
                    Auth  : "Token"
                }
            }
            let res = await fetch(removeUrl,config_obj)
            if(res.ok){
                let data = await res.json()

                document.getElementById(removeId).remove()
                snackbar(`The Comment With Id ${removeId} Is Removed`,'success')
            }
        }
    }
    catch(err){
        snackbar(err,'error')
    }
    finally{
        spinner.classList.add('d-none')
    }


}

inputform.addEventListener('submit',onsubmit)
updatecomment.addEventListener('click',onupdate)