const cl=console.log

const spinner=document.getElementById('spinner');
const addBtn=document.getElementById('addBtn');

function snackBar(msg,icon){
    Swal.fire({
        title:msg,
        icon:icon,
        timer:3000
    })
}
function hrCall(){
    spinner.classList.remove('d-none')
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success=Math.random() >.5
            if(success){
                let res='Candidate is Selected for First Round!!';
                resolve(res)
                snackBar('Candidate is Selected for First Round!!','success')
            }else{
           
                let err='Looking For another Candidate!!'
                reject(err)
            }
        }, 900);
    })
}

function firstTechInterview(){
    spinner.classList.remove('d-none')
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success=Math.random()>.5
            if(success){
                let res='Candidate is Selected for Second Round!!';
                resolve(res)
                snackBar('Candidate is Selected for Second Round!!','success')
            }else{
            
                let err='Looking For another Candidate!!'
                reject(err)
            }
        }, 700);
    })
}

function secondTechInterview(){
    spinner.classList.remove('d-none')
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success=Math.random()>.5
            if(success){
                let res='Candidate is Selected for Final Round!!';
                resolve(res)
                snackBar('Candidate is Selected for Final Round!!','success')
            }else{
                let err='Looking For another Candidate!!'
                reject(err)
              
            }
        }, 500);
    })
}

function finalInterview(){
    spinner.classList.remove('d-none')
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success=Math.random()>.5
            if(success){
                spinner.classList.add('d-none')
                let res='Congratulations you are Selected';
                resolve(res)
                snackBar('Congratulations you are Selected','success')
            }else{
                let err='Looking For another Candidate!!'
                reject(err)
                
            }
        }, 700);
    })
}

addBtn.addEventListener('click', () => {
    hrCall()
    .then((res)=>{
        cl(res)
        return firstTechInterview()
    })
    .then((res)=>{
        cl(res)
        return secondTechInterview()
    })
    .then((res)=>{
        cl(res)
        return finalInterview()
    })
    .then((res)=>{
        cl(res)
    })
    .catch((err)=>{
        cl(err)
        snackBar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
})