// $(document).ready(function(){
//     $('h1').css('color', 'red');
// });

// $(document).ready(function(){
//     $('button').html('<em>Niriksha</em>');
//     $('button').click(function(){
//         $('button').text('Sudiksha');
//     })
// });
$('a').attr('href','https://www.yahoo.com');
$('input').keypress(function(event){
    $('h1').html(event.key);
})
$('h1').on('mouseover', function(){
    $('h1').css('color','purple');
})
// $('button').click(function(){
//     $('h1').fadeToggle();
// })
$('a').on('click', function(){
    $('a').animate({margin:100});
});
function add(g){
    return g+1;
}
function sub(g){
    return -1+g;
}
function calc(n, b){
    var c = b?sub:add;
    $('.counter').text(c(n));
}
$('.mine').on('click', function(){
    var n = Number($('.counter').text());
    calc(n, $(this).hasClass('prev'));
})