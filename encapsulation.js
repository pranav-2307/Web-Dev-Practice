class BankAccount{
#balance = 0;

deposit (amount){
    this.#balance +=this.amount;
    return this.#balance;
}
    getBalance() {
        return `Rs ${this.#balance}`;
    }


}

let account = new BankAccount();
console.log(account.getBalance());
