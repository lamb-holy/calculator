const display = document.getElementById("display")
const buttons = document.querySelectorAll("button")

buttons.forEach((button) => {
    button.addEventListener("click", ()=>{
        const value = button.textContent

        if(value === "C") {
            display.value = ""
        } else if(value === "=") {
            try {
                display.value = eval(display.value.replaceAll("⨯", "*"))
            }
            catch {
                display.value = "Error"
            }
        } else if(value === "$") {
            convert("USD")
        } else if(value === "€") {
            convert("EUR")
        } else {
            display.value += value
        }
    })
})

function convert(currency) {
    const nachinka = display.value

    fetch("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json")
     .then(response => response.json())
     .then(json => {
        const rate = json.find(item => item.cc === currency).rate

        const result = nachinka / rate

        display.value = result.toFixed(2)
     })
}