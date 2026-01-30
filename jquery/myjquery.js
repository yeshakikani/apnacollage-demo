$(document).ready(function () {
    console.log('hyyy yesha');


    console.log("we are using jquery");
    // $('p').click();
    $('p').click(function () {
        console.log('you clicked on p', this)
        //  $(this).hide();
        // $('.class').hide();

    });


    $('p').dblclick(function () {
        console.log('you  double clicked on p', this)
        //  $(this).hide();
        // $('.class').hide();

    });

    $('p').mouseenter(function () {
        console.log('you rentered: ', this)
        //  $(this).hide();
        // $('.class').hide();

    });


    //there are three main types of selector in jquery
    // 1. element selector
    // 2. id selector
    // 3. class selector

    // 1. element selector - this is a example of click on all package
    // $('p').click();

    // // 2. id selector - this is an exam of id selector
    // $('#second').click();

    // // 3. class selector -this is an example of id selector
    // $('.odd').click();

    // 4 . other selector
    // $('*').click() // click all element
    // $('p.odd').click() 
    $('p:first').click()

    // event jquery
    // mouse event=click, dblclick, mouseenter, mouseleave
    // KeyboardEvent=keypress, keydown, MediaKeyStatusMap
    // form events=submit, change, focus, blur
    // document/window events= FontFaceSetLoadEvent, resize, scroll, unload

    //demoing 
    $('p').on(
        {
            click: function () {
                console.log('thanks for clicking', this);

            },
            mouseleave: function () {
                console.log("mouseleave");
            }
        })

        // $('#wiki').hide(1000, function(){
        //     console.log("hidden");
        // })
        // $('#wiki').show(1000, function(){
        //     console.log("show");
        // })
        $('#but').click(function(){
            $('#wiki').fadeout(1000);
        })



});
