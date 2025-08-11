// lession button load

function lessionButton() {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((data) => {
            displayLessionButton(data.data);
        })
}

// display all lession button
function displayLessionButton(data) {
    // console.log(data);
    const lessionContainer = document.getElementById("lession-container");

    lessionContainer.innerHTML = "";

    for (let item of data) {

        const div = document.createElement("div");
        div.innerHTML = `
         <button id="btn-${item.level_no}" onclick="lessionWordCard(${item.level_no})" class="btn hover:bg-blue-700 hover:text-white border-[#422AD5] text-[#422AD5] rounded-md">
           <i class="fa-solid fa-book-open"></i> 
           Lesson-${item.level_no}</button>

        `;
        lessionContainer.appendChild(div)

    }

}
// Fetch words for selected lesson
// api-2

let activeButton = null;
const lessionWordCard = (level) => {


    makeShow("spiner")
    document.getElementById("data").style.display = "none";


    const clickedButton = document.getElementById(`btn-${level}`);

    if (activeButton) {

        activeButton.classList.remove("bg-blue-700", "text-white");
        activeButton.classList.add("border-[#422AD5]", "text-[#422AD5]");
    }


    if (clickedButton) {
        clickedButton.classList.add("bg-blue-700", "text-white");
        clickedButton.classList.remove("border-[#422AD5]", "text-[#422AD5]");
        activeButton = clickedButton;
    }
    const url = `https://openapi.programming-hero.com/api/level/${level}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.data) {

                displayPage(data.data);
            }
        })
        .catch(error => {
            console.error("Error fetching data:", error);
        })
        .finally(() => {
            setTimeout(() => {
                makeHide("spiner");
            }, 500);
        });



}


const displayPage = (pages) => {


    const pageContainer = document.getElementById("page-container");

    pageContainer.innerHTML = "";

    if (pages.length === 0) {
        pageContainer.innerHTML = `
        <div class="col-span-full flex flex-col justify-center items-center py-20">
                    <img class="w-[96px] mx-auto" src="./assets/alert-error.png" alt="">

        <h2 class="pb-3 text-sm text-[#79716B] font-semibold">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h2>
        <p class="text-black font-bold text-3xl">নেক্সট Lesson এ যান</p>
                </div>
        `;
        return;
    }
    pages.forEach((page) => {

        const meaning = page.meaning ? page.meaning : "অর্থ নেই";

        const div = document.createElement("div");


        div.innerHTML = `
       
        <div class="shadow-sm p-[56px 154px 168px 153px] bg-[#F8F8F8]">
  
      <div class="card-body text-center font-semibold">
       <h2 class="text-2xl">${page.word}</h2>
     <h2 class="text-2xl">Meaning /Pronounciation</h2>
        
        <p  class="text-xl">${page.pronunciation} /  ${meaning}</p>
       
   
     
       <div class="flex  justify-around">
      <button onclick=loadword(${page.id}) class="bg-[#FFFFFF] rounded-lg p-2" ><i class="fa-solid fa-circle-info" class="w-4"></i></button>
      <button class="bg-[#FFFFFF] rounded-lg  p-2"><i class="fa-solid fa-volume-low "></i></button>
    </div>
    </div>
   </div>
   
         `;
        pageContainer.appendChild(div)

    });

}

const loadword = (pageId) => {

    const url = `https://openapi.programming-hero.com/api/word/${pageId}`
    fetch(url)
        .then(res => res.json())
        .then(data => displayModal(data.data));
}
const displayModal = (data) => {
    console.log(data);
    document.getElementById("word_details").showModal();
    const wordContainers = document.getElementById("word-containers");

    const meaning = data.meaning ? data.meaning : "অর্থ পাওয়া জয়নি";
    const synonyms = data.synonyms && data.synonyms.length > 0 ? data.synonyms : "";



    wordContainers.innerHTML = `
   <div class="card card-border bg-base-100 w-96">
  <div class="card-body">
  <h2 class="card-title text-4xl ">Word / pronunciation</h2>
                   
    <p class="flex text-2xl font-bold"> ${data.word}  (<img class="w-[31px]" src="./assets/fi-ss-microphone.svg" alt=""> : ${data.pronunciation} ) </p>
     
    
    <h2 class="card-title text-base font-bold">Meaning</h2>
     <p class=" text-base font-normal text-[#000]">${meaning}</p>
      <h2 class="card-title">Example</h2>
     <p class="text-[#000]">${data.sentence}</p>
       <h2 class="card-title text-base font-bold">সমার্থক শব্দ গুলো</h2>
     <p class="btn">${synonyms}</p>
   
   
    
  </div>
</div>
    `;

}
const makeHide = (id) => {
    document.getElementById(id).style.display = "none";

}

const makeShow = (id) => {
    document.getElementById(id).style.display = "block";

}






lessionButton()
