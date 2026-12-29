var myFullpage = new fullpage('#fullpage', {
    anchors: ['firstPage', 'secondPage', 'thirdPage', 'fourthPage',],
    navigation: false,
    navigationPosition: 'right',
    sectionsColor: ['#193498', 'brown', 'black', 'gray'],
    navigationTooltips: ['First page', 'Second page'],
    responsiveWidth: 900,
    scrollOverflow: true,
    afterResponsive: function(isResponsive){

    }

});