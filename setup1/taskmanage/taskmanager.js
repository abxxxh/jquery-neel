
    $(document).ready(function(){
        //task adding
          $('#addttask').click(function(){
                // alert('hey its working')
              var task=$('#taskInput').val();
              if(task){
                ///appending
                 $('#tasklist').append(`<li><span class="taskitem">${task}</span> <span class="Editbtn">Edit Button</span>      <span><button class="removebtn">Removetask</button></span></li>`);
                 $('#taskInput').val('');
              }
          


          })
            //////highlight input field
            $('#taskInput').focus(function(){
                $(this).addClass('highlight');
            })

            //remove highlight
                 $('#taskInput').blur(function(){
                $(this).removeClass('highlight');
            })


            ///marktask completed
             
                $('#tasklist').on('click','.taskitem',function(){
                    $(this).toggleClass('completed');
                })

            /////////remove from the list
            $('#tasklist').on('click','.removebtn',function(){
                //closest() = Go upward and find the nearest matching parent.
               $(this).closest('li').remove();
            })

            ///edit task text
             $('#tasklist').on('click','.Editbtn',function(){
                //Prefix with $ if the variable holds a jQuery object.
                var $taskitem = $(this).siblings('.taskitem');

                var currenttext = $taskitem.text();

                var newText = prompt('Edit Task : ', currenttext);

                if(newText){
                    $taskitem.text(newText);
                }

            });


    });