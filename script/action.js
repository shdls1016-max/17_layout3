let number = 0


$('.btn_next').click(function(){
    number++   /* number = number + 1  로 작성해주심 */


    if(number == 3){
        number = 0
    }
    $('.hero ul').css({marginLeft:-number*100+'%'});   
    /* 단위 안쓰면 px이라서  %넣는데 문자열이라서 따옴표로 붙임 */
    console.log(number);
})
$('.btn_prev').click(function(){
    number--  /* number =  number - 1  로 작성해주심 */

    if (number == -1){
      number = 2
    }

    $('.hero ul').css({marginLeft:-number*100+'%'})
    console.log(number)
})