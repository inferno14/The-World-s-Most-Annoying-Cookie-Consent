const modalEl = document.getElementById("modal");
const acceptBtn = document.getElementById("btn-accept");
const declineBtn = document.getElementById("btn-decline");
const btnsWrapperEl = document.getElementById("btns-wrapper");
const modalText = document.getElementById("modal-text");
const innerModalEl = document.getElementById("inner-modal");
const closeBtn = document.getElementById("close-btn");
const consentForm = document.getElementById("consent-form");

setTimeout(function(){
    modalEl.style.display = "block";
    },2000);

closeBtn.addEventListener('click', function(){
        modalEl.style.display = "none";
});

declineBtn.addEventListener("mouseenter", function(){
    btnsWrapperEl.classList.toggle("modal-btns-reverse");
})



consentForm.addEventListener("submit", function(e){
    e.preventDefault();

    const consentFormData = new FormData(consentForm);
    const fullNameEl = consentFormData.get('fullName');

    modalText.innerHTML = `
                            <img src="/images/loading.svg">
                            <p id="uploaded-text">Uploading your data to the dark web...</p>`

    setTimeout(function(){
        document.getElementById("uploaded-text").innerText = 'Making the sale...';
    }, 2000);

    setTimeout(function(){
        document.getElementById("inner-modal").innerHTML = `<h2>Thanks <span class="modal-display-name">${fullNameEl}</span>, you are sucker!</h2>
                                 <p>We just sold the rights to your eternal soul.</p>
                                 <img src="/images/pirate.gif" alt="pirate gif" class="idiot-gif">`

        closeBtn.disabled = false;

    }, 4000);



    //closeBtn.style.color = 'white';


})
