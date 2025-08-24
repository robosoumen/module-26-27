//function to get input value
function getInputValueNumber (id){
    const inputField = document.getElementById(id)
    const inputFieldValue = inputField.value
    const inputFieldValueNumber = parseInt(inputFieldValue)

    return inputFieldValueNumber
}

function getInputValue (id){
    const inputField = document.getElementById(id)
    const inputFieldValue = inputField.value
    return inputFieldValue
}

//innerText access function
function getInnerText (id) {
    const element = document.getElementById(id)
    const elementValue = element.innerText
    const elementValueNumber = parseInt(elementValue)

    return elementValueNumber
    // console.log(elementValueNumber)
}

//function to set innerText
function setInnerText (value) {
    const availableBalanceElement = document.getElementById('available-balance')
    availableBalanceElement.innerText = value
}

//function to toggle
function handleToggle(id){
    const forms = document.getElementsByClassName('form')

    for(const form of forms){
        form.style.display = 'none'
    }
    document.getElementById(id).style.display = 'block'
}

//function to toggle button
function handleButtonToggle(id){
    const formBtns = document.getElementsByClassName('form-btn')
    for(const btn of formBtns){
        btn.classList.remove('border-[#0874f2]','bg-[#0874f20d]')
        btn.classList.add('border-gray-300')


    }
    document.getElementById(id).classList.remove('border-gray-300')
    document.getElementById(id).classList.add('border-[#0874f2]','bg-[#0874f20d]')
}

const validPin = 1234;
const transactionData = []
// add money feature
document.getElementById('Add-Money-btn').addEventListener('click',function (e) {
    e.preventDefault()

    const bank = getInputValue ('bank')

    const accountNumber = document.getElementById('account-number').value

    const amount = getInputValueNumber('add-amount')

    if(amount <= 0){
        alert('invalid amount')
        return;
    }

    const pin = getInputValueNumber('add-pin')

    const availableBalance = getInnerText ('available-balance')


    console.log(availableBalance)

    if(accountNumber.length < 11){
        alert('please provide valid account number')
        return;
    }

    if(pin !== validPin){
        alert('please provide a valid pin number');
        return;
    }

    const totalNewAvailableBalance = amount + availableBalance

    setInnerText(totalNewAvailableBalance)

    const data = {
        name:'Add Money',
        date:new Date().toLocaleTimeString()
    }

    transactionData.push(data)
})

//cash out money feature
document.getElementById('withdraw-btn').addEventListener('click',function (e) {
    e.preventDefault()
    
    const amount = getInputValueNumber('withdraw-amount')

    const availableBalance = getInnerText('available-balance')

    if(amount<=0 || amount>availableBalance){
        alert('invalid');
    }

    const totalNewAvailableBalance = availableBalance - amount
    console.log(totalNewAvailableBalance)

    setInnerText(totalNewAvailableBalance)

    const data = {
        name:'Cash Out',
        date:new Date().toLocaleTimeString()
    }

    transactionData.push(data)
})

document.getElementById('transactions-button').addEventListener('click',function (){
    const transactionContainer = document.getElementById('transaction-container')
    transactionContainer.innerText = ''


    for(const data of transactionData){
        const div = document.createElement('div')
        div.innerHTML = `
        <div class="bg-white rounded-xl p-3 flex justify-between items-center mt-2">
            <div class="flex items-center">
                <div class=" p-3 rounded-full bg-[#f4f5f7]">
                    <img src="./assets/wallet1.png" class="mx-auto" alt="">
                </div>
                <div class="ml-3">
                    <h1>${data.name}</h1>
                    <p>${data.date}</p>
                </div>
                </div>

            <i class="fa-solid fa-ellipsis-vertical"></i>
        </div>

        `
        transactionContainer.appendChild(div)

    }
})

//toggling feature
document.getElementById('add-btn').addEventListener('click',function (){
    handleToggle('add-money-parent')

    handleButtonToggle('add-btn')
    
})
document.getElementById('cash-out-btn').addEventListener('click',function (){
    handleToggle('cash-out-parent')

    handleButtonToggle('cash-out-btn')

})

//transfer money 
document.getElementById('transfer-button').addEventListener('click',function () {
    handleToggle('transfer-money-parent')

    handleButtonToggle('transfer-button')

})
document.getElementById('bonus-button').addEventListener('click',function () {
    handleToggle('get-bonus-parent')

     handleButtonToggle('bonus-button')
   
})
document.getElementById('bill-button').addEventListener('click',function () {
    handleToggle('pay-bill-parent')

    handleButtonToggle('bill-button')

})
document.getElementById('transactions-button').addEventListener('click',function () {
    handleToggle('transaction-parent')

    handleButtonToggle('transactions-button')

})