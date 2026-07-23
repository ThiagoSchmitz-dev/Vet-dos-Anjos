/* ==========================================================
   VET DOS ANJOS
   JAVASCRIPT
========================================================== */


/* ==========================================================
   ELEMENTOS
========================================================== */

const header = document.querySelector(".header");

const backTop = document.querySelector(".back-top");

const mobileActions = document.querySelector(".mobile-actions");

const faqItems = document.querySelectorAll(".faq-item");

const menuButton = document.querySelector(".menu-mobile");

const navbar = document.querySelector(".navbar");


/* ==========================================================
   FUNÇÕES
========================================================== */
function headerScroll(){

    if(window.scrollY > 40){

        header.classList.add("active");

    }else{

        header.classList.remove("active");

    }

}function toggleBackTop(){

    if(window.scrollY > 500){

        backTop.classList.add("show");

    }else{

        backTop.classList.remove("show");

    }

}
function toggleFaq(item){

    faqItems.forEach(faq=>{

        if(faq!==item){

            faq.classList.remove("active");

        }

    });

    item.classList.toggle("active");

}
function toggleMobileActions(){

    const footer = document.querySelector(".footer");

    const footerTop = footer.getBoundingClientRect().top;

    const viewportHeight = window.innerHeight;

    if(window.innerWidth <= 768){

        if(footerTop <= viewportHeight){

            mobileActions.style.opacity = "0";
            mobileActions.style.pointerEvents = "none";

        }else{

            mobileActions.style.opacity = "1";
            mobileActions.style.pointerEvents = "auto";

        }

    }

}
function smoothScroll(){

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link=>{

        link.addEventListener("click",(e)=>{

            const target = document.querySelector(

                link.getAttribute("href")

            );

            if(!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        });

    });

}
/* ==========================================================
   EVENTOS
========================================================== */
window.addEventListener("scroll", headerScroll);
window.addEventListener("scroll", toggleBackTop);
backTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
faqItems.forEach(item=>{

    const question=item.querySelector(".faq-question");

    const answer=item.querySelector(".faq-answer");

    question.addEventListener("click",()=>{

        toggleFaq(item);

        if(item.classList.contains("active")){

            answer.style.maxHeight=

            answer.scrollHeight+"px";

        }else{

            answer.style.maxHeight=0;

        }

        faqItems.forEach(other=>{

            if(other!==item){

                other.querySelector(".faq-answer").style.maxHeight=0;

            }

        });

    });

});
function toggleMobileActions(){

    const footer = document.querySelector(".footer");

    const footerTop = footer.getBoundingClientRect().top;

    const viewportHeight = window.innerHeight;

    if(window.innerWidth <= 768){

        if(footerTop <= viewportHeight){

            mobileActions.style.opacity = "0";
            mobileActions.style.pointerEvents = "none";

        }else{

            mobileActions.style.opacity = "1";
            mobileActions.style.pointerEvents = "auto";

        }

    }

}
smoothScroll();
headerScroll();

toggleBackTop();

toggleMobileActions();

smoothScroll();