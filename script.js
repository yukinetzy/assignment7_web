$(document).ready(function () {
    console.log("jQuery is ready!");

// Text Manipulation
    $("#changeTextBtn").click(function () {
    $("#textDemo").text("Nothing is meaningful");
}); 

// Visibility
$("#hideBtn").click(() => $("#visiblePara").hide());
$("#showBtn").click(() => $("#visiblePara").show());
$("#toggleBtn").click(() => $("#visiblePara").toggle());


// Fade
$("#fadeInBtn").click(() => $("#fadeImg").fadeIn());
$("#fadeOutBtn").click(() => $("#fadeImg").fadeOut());
$("#fadeToggleBtn").click(() => $("#fadeImg").fadeToggle());


// Slide
$("#slideToggleBtn").click(() => $("#slidePanel").slideToggle());


// DOM Manipulation
let members = ["Denji", "Kishibe", "Kobeni", "Quanxi", "Sword-man"];
let index = 0;

$("#addItemBtn").click(() => {
    if (index < members.length) {
        $("#itemList").append(`<li>${members[index++]}</li>`);
    } else {
        alert("All Demon Hunter members are shown...");
    }
});

$("#removeItemBtn").click(() => {
    $("#itemList li:last-child").remove();
    if (index > 0) index--;
});



$("#changeSrcBtn").click(() => {
$("#swapImg").attr("src", "/images/img1.png");
});


$("#changeLinkBtn").click(() => {
$("#linkChange").attr("href", "https://youtube.com");
});



// Live form
$("#nameInput").on("input", function(){
$("#liveName").text($(this).val());
});


$("#emailInput").on("input", function(){
$("#liveEmail").text($(this).val());
});


// Animations
$("#animateBtn").click(function(){
$("#animateBox").animate({ width: "150px", height: "150px", left: "50px" }, 600);
});


$("#sequenceBtn").click(function(){
const box = $("#animateBox");
box.animate({ left: "150px" })
.animate({ top: "150px" })
.animate({ width: "60px", height: "60px" })
.animate({ left: "0px", top: "0px" });
});


$("#combineBtn").click(function(){
$("#animateBox").animate({
opacity: 0.5,
width: "200px",
height: "200px",
left: "100px",
top: "50px"
}, 800);
});


// Mini project: gallery
$("#gallery img").click(function(){
const src = $(this).attr("src");
$("#bigDisplay").fadeOut(200, () => {
$("#bigDisplay").attr("src", src).fadeIn(200);
});
});
});