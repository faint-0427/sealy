//depth2 2차메뉴
$(".gnb > li").hover(function () {
    $(this).find(".depth2").stop().fadeToggle();
});
//search/********************************************** */
$(".btn_search").click(function () {
    $(".search").fadeIn();
});
$(".search_close").click(function () {
    $(".search").fadeOut();
});
/********************************************************* */
/* mgnb */
$(".btn_ham").click(function () {
    $(".dim").fadeIn();
    $(".mgnb_wrap").animate({ "right": "0" }, 1000);
});
$(".mgnb_close").click(function () {
    $(".dim").fadeOut();
    $(".mgnb_wrap").animate({ "right": "-100%" }, 1000);
});

//visual
const visual_list = new Swiper(".visual_list", {
    effect: "fade",
    loop: "true",
    pagination: {
        el: ".swiper-pagination",
        type: "fraction",
    },
});

//about_txt_list 초기화
const about_txt_list = new Swiper(".about_txt_list", {
    effect: "fade",

    fadeEffect: {
        crossFade: true
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    }
});      //[fadeEffect: {crossFade: true},]배경이 투명할 경우 세부 옵션 추가
/* 슬라이드 연결 시 주의사항
1.autoplay는 한쪽 슬라이드에만 준다
2. loop 사용금지[슬라이드가 반복됨] */


//about_img_list 초기화
const about_img_list = new Swiper(".about_img_list", {
    effect: "fade",
    pagination: {
        el: ".swiper-pagination",
        type: "bullets",
    },

});

//슬라이드연결
about_txt_list.controller.control = about_img_list
about_img_list.controller.control = about_txt_list

//prd_list 
const prd_list = new Swiper(".prd_list", {
    slidesPerView: 1,
    breakpoints: {
        750: {
            slidesPerView: 2,
        },
        1200: {
            slidesPerView: 3,
        },
    },
    centeredSlides: true,
    loop: true,

    navigation: {
        nextEl: ".prd-next",
        prevEl: ".prd-prev",
    },
});

// collection
$(".collection ul li").click(function () {
    $(this).addClass("active").siblings().removeClass("active");

});