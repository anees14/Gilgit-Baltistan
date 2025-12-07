function Locomotive() {
    // const scroll = new LocomotiveScroll({
//     el: document.querySelector('.main'),
//     smooth: true
// });


gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector(".main"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the ".main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy(".main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector(".main").style.transform ? "transform" : "fixed"


  
});


var swiper = new Swiper(".mySwiper", {
      navigation: {
        prevEl: ".swiper-button-prev",
        nextEl: ".swiper-button-next",
      },
    });
// --- RED PANEL ---
gsap.from(".line-1", {
  scrollTrigger: {
    trigger: ".line-1",
    scroller: ".main",
    scrub: true,
    start: "top bottom",
    end: "top top",
    onUpdate: self => console.log(self.direction)
  },
  scaleX: 0,
  transformOrigin: "left center", 
  ease: "none"
});


// --- ORANGE PANEL ---
gsap.from(".line-2", {
  scrollTrigger: {
    trigger: ".orange",
    scroller: ".main",
    scrub: true,
    pin: true,
    start: "top top",
    end: "+=100%"
  },
  scaleX: 0, 
  transformOrigin: "left center", 
  ease: "none"
});


// --- PURPLE/GREEN PANEL ---
var tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".purple",
      scroller: ".main",
      scrub: true,
      pin: true,
      start: "top top",
      end: "+=100%"
    }
  });

tl.from(".purple p", {scale: 0.3, rotation:45, autoAlpha: 0, ease: "power2"})
  .from(".line-3", {scaleX: 0, transformOrigin: "left center", ease: "none"}, 0)
  .to(".purple", {backgroundColor: "#28a92b"}, 0);



// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();




}

Locomotive()


let boxCont = document.querySelector(".box-container") 
let imgCont = document.querySelector(".image-cont")
let boxes = document.querySelectorAll(".box")
let BookingNow = document.getElementById("BookingNow")
// console.log(img)

boxCont.addEventListener("mouseenter", function(){
    imgCont.style.display="block";
})

boxCont.addEventListener("mouseleave", function(){
   imgCont.style.display="none";
})

boxes.forEach((e)=>{
  e.addEventListener(("mouseenter"), ()=>{
let img = e.getAttribute("data-image")
imgCont.style.backgroundImage = `url(${img})`;
  })
})

let item= document.querySelectorAll(".item")
let innerItem = document.querySelector(".innerItem")
item.forEach(item => {
    let innerItem = item.querySelector(".innerItem"); 

    if (innerItem) {
        item.addEventListener('mouseenter', () => {
            innerItem.style.top = "0%";
            innerItem.style.opacity = "1";
        });

        item.addEventListener('mouseleave', () => {
            innerItem.style.top = "100%";
            innerItem.style.opacity = "0";
        });
    }
});

BookingNow.addEventListener('click', ()=>{
          window.location.href = "booking.html";

})


let navheadMenu = document.querySelector(".navheadMenu");
let menu = document.querySelector(".menu");
let cancel = document.querySelector(".cancel");
let nav = document.querySelector(".nav");
let body = document.querySelector("body");
let navLinks = document.querySelectorAll(".navheadMenu a");

menu.addEventListener("click", () => {
  navheadMenu.style.opacity = "1";
  cancel.style.display = "block";
  menu.style.display = "none";
  nav.style.background = "#65c168";
  body.style.overflow = "hidden";
});

cancel.addEventListener("click", () => {
  navheadMenu.style.opacity = "0";
  cancel.style.display = "none";
  menu.style.display = "block";
  nav.style.background = "none";
  body.style.overflow = "scroll";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navheadMenu.style.opacity = "0";
    cancel.style.display = "none";
    menu.style.display = "block";
    nav.style.background = "none";
    body.style.overflow = "scroll";
  });
});
