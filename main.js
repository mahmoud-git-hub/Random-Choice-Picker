const tagsEl = document.getElementById("tages");
const textarea = document.getElementById("textarea");

textarea.focus();

textarea.addEventListener("keyup", (e) => {
  createTags(e.target.value);
  if( e.key === 'Enter' ) {
    setTimeout(() => {
        e.target.value = '';
    }, 10);
    randomSelect();
  }
});

function randomSelect() {
    const times = 30;

    const interval = setInterval(() => {
        const randomTag = pickRandomTag();
        highlightTag(randomTag);
        setTimeout(() => {
            unHighlightTag(randomTag);
        }, 100);
    }, 100);

    setTimeout(() => {
        clearInterval(interval);
        setTimeout(() => {
            const randomTag = pickRandomTag();
            highlightTag(randomTag);
            
        }, 100);
    }, times * 100);
}

function highlightTag(tag) {
    tag.classList.add('!bg-[#273c75]');
}

function unHighlightTag(tag) {
    tag.classList.remove('!bg-[#273c75]');
}

function pickRandomTag() {
    const tags =document.querySelectorAll('span');

    return tags[Math.floor(Math.random() * tags.length)];
}
function createTags(input) {
  const tags = input
    .split(",")
    .filter((tag) => tag.trim() !== "")
    .map((tag) => tag.trim());
  tagsEl.innerHTML = '';

  tags.forEach((tag) => {
    const tagEl = document.createElement("span");
    tagEl.classList.add(
      "bg-[#f0932b]" , "text-white" , "rounded-[50px]" , "pt-[10px]" , "pb-[10px]" , "pr-[20px]" , "pl-[20px]" , "mt-0" , "mr-[5px]" , "mb-[10px]" , "ml-0" , "text-[14px]" , "inline-block"
    );
    tagEl.innerText = tag;
    tagsEl.appendChild(tagEl);
  });
}
