const quotes = ["Success is not final, failure is not fatal: It is the courage to continue that counts.", "Happiness depends upon ourselves.", "In the middle of every difficulty lies opportunity.", "Do what you can, with what you have, where you are.", "Dream big and dare to fail.", "The best way to predict the future is to create it.", "Don’t count the days, make the days count.", "What you get by achieving your goals is not as important as what you become by achieving your goals.", "Act as if what you do makes a difference. It does.", "Fall seven times and stand up eight."]

const usedIndexes = new Set()
const quoteElement = document.getElementById('quote')

function generateQuote(){
    if(usedIndexes.size >= quotes.length){
        usedIndexes.clear()
    }
    while(true){
         const randomIdx = Math.floor(Math.random() * quotes.length) 

         if(usedIndexes.has(randomIdx))continue

    const quote = quotes[randomIdx]
    quoteElement.innerHTML = quote;
    usedIndexes.add(randomIdx)
    break
    }
   
}