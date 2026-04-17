function reverseString(s) {
    let x = "";
    for (let i = s.length - 1; i >= 0; i--) {
        x += s[i];
    }
    return x;
}

function fizzBuzz(n) {
    let x = [];
    for (let i = 1; i <= n; i++) {
        if (i % 3 == 0 && i % 5 == 0) {
            x.push("FizzBuzz");
        } else if (i % 3 == 0) {
            x.push("Fizz");
        } else if (i % 5 == 0) {
            x.push("Buzz");
        } else {
            x.push(i.toString());
        }
    }
    return x;
}

function findTheLagest(array) {
    let x = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] > x) {
            x = array[i];
        }
    }
    return x;
}

function palindromeCheck(s) {
    let i = 0,
        j = s.length - 1;
    while (i < j) {
        let x0 = s[i];
        let x1 = s[j];
        if (x0 != x1) {
            return false;
        }
        i++;
        j--;
    }
    return true;
}

function sumOfArray(array) {
    let x = 0;
    for (const it of array) {
        x += it;
    }
    return x;
}

function countVowels(s) {
    let x = 0;
    for (const it of s) {
        if (it == "a" || it == "e" || it == "i" || it == "o" || it == "u") {
            x++;
        }
    }
    return x;
}

function factorial(n) {
    let x = 1;
    for (let i = 1; i <= n; i++) {
        x *= i;
    }
    return x;
}

function evenNumbers(array) {
    let x = [];
    for (const it of array) {
        if (it % 2 == 0) {
            x.push(it);
        }
    }
    return x;
}

function fibonacchiSequence(n) {
    let x = [0, 1];
    for (let i = 2; i < n; i++) {
        x.push(x[i - 1] + x[i - 2]);
    }
    return x;
}

function minimumInArray(array) {
    let x = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] < x) {
            x = array[i];
        }
    }
    return x;
}