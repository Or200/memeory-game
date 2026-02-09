const arr = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];
const compareArr = [];

const board = document.getElementById("gameBoard");

arr.forEach((num) => {
  const card = document.createElement("div");
  card.innerHTML = num;
  card.className = "card";

  card.addEventListener("click", (elemnt) => {
    card.classList.add("flipped");
    compareArr.push(elemnt);
    if (compareArr.length === 2) {
      if (compareArr[0] !== compareArr[1]) {
        setTimeout(() => {
            console.log(card);
          card.classList.remove("flipped");
        //   card.classList.add("card");
        console.log(compareArr);
        }, 1000);
        compareArr = []
        
      }

    }
  });

  board.appendChild(card);
});
