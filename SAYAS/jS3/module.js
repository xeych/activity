export default fuction getUserInput() {
    const input = prompt("Enter a number:");
    return userInput ? parseInt(userInput) : null;
};

export class Calculator {
    static add(a, b) => a + b;
    static subtract(a, b) => a - b;
}

export function convertToJson = (data) => JSON.stringify(data);
export function saveToLocalStorage = (key, value) => localStorage.setItem(key, value);
export function getFromLocalStorage = (key) => localStorage.getItem(key);
export function isPositive = (number) => ( number >  0 ) ? true : false;
export function operateOnNumbers(a, b, operation) => operation(a, b);
export async function fetchData(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching data:", error);
        
    }