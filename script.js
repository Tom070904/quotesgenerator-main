const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("Author");
const getQuoteBtn = document.getElementById("getQuote");

console.log("Elements found:", { quoteText, quoteAuthor, getQuoteBtn }); // verify elements exist

async function fetchQuote() {
 
  try {
    const url = "https://dummyjson.com/quotes/random";
  
    const response = await fetch(url);
   
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    const data = await response.json();
    
    const quote = data[0] || data  ; // handle both object and array responses
    
    quoteText.innerText = quote.quote ;
    quoteAuthor.innerText = `- ${quote.author}`;
    
  } catch (err) {
    console.error("Error details:", err.name, err.message);
    quoteText.innerText = "Sorry, we couldn't fetch a quote at this time.";
    quoteAuthor.innerText = "- Unknown";
  }
}

getQuoteBtn.addEventListener("click", function() {
  console.log("Button clicked!"); 
  fetchQuote();
});

fetchQuote();
   

