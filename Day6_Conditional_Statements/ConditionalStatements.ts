/*
class ConditionalExamples {

    checkVoting(age: number): void {
        if (age >= 18) {
            console.log("You are eligible to vote.");
        } else {
            console.log("You are not eligible to vote.");
        }
    }

    checkEvenOdd(num: number): void {
        if (num % 2 === 0) {
            console.log(`${num} is an Even number`);
        } else {
            console.log(`${num} is an Odd number`);
        }
    }

    checkGrade(marks: number): void {
        if (marks < 0 || marks > 100) {
            console.log("Invalid marks");
        } else if (marks >= 90) {
            console.log("Grade A");
        } else if (marks >= 75) {
            console.log("Grade B");
        } else if (marks >= 60) {
            console.log("Grade C");
        } else {
            console.log("Grade D");
        }
    }

    checkBrowser(browser: string): void {
        switch (browser.toLowerCase()) {
            case "chrome":
                console.log("Browser is chrome");
                break;
            case "firefox":
                console.log("Browser is firefox");
                break;
            case "safari":
                console.log("Browser is safari");
                break;
            default:
                console.log("Other browser");
        }
    }

    checkDay(day: number): void {
        switch (day) {
            case 1:
                console.log("Monday");
                break;
            case 2:
                console.log("Tuesday");
                break;
            case 3:
                console.log("Wednesday");
                break;
            case 4:
                console.log("Thursday");
                break;
            case 5:
                console.log("Friday");
                break;
            case 6:
                console.log("Saturday");
                break;
            case 7:
                console.log("Sunday");
                break;
            default:
                console.log("Invalid day");
        }
    }

    checkResult(x: number, y: number): void {
        const result = x - y;

        switch (result) {
            case 0:
                console.log("Result is Zero");
                break;
            case 5:
                console.log("Result is Five");
                break;
            case 10:
                console.log("Result is Ten");
                break;
            default:
                console.log(`Result is ${result}`);
        }
    }
}


// 🔹 Create object and call methods
const obj = new ConditionalExamples();

obj.checkVoting(20);
obj.checkEvenOdd(10);
obj.checkGrade(50);
obj.checkBrowser("chrome");
obj.checkDay(3);
obj.checkResult(20, 5);
*/