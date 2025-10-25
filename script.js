const text_in =document.getElementById('input1')
const add_btn =document.getElementById('add')
const display_list=document.getElementById('display_todo')
// make const for input and button

let next_item =1
add_btn.addEventListener('click',function () {
            let user_input=text_in.value
            
            if (user_input){
                let list_item=document.createElement('li')
                let del_btn=document.createElement('button')
                del_btn.textContent='done&delete'
                del_btn.className='del_button'
                list_item.textContent=user_input
                list_item.id=`todo-${next_item++}`
                list_item.addEventListener('click',function(){
                            list_item.classList.toggle('done')
                })
                del_btn.addEventListener('click',function(){
                    list_item.remove()
                })
                display_list.appendChild(list_item)
                list_item.appendChild(del_btn)
                text_in.value=''
            }  
})



