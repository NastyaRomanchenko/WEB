// 1
const students = [
   { name: 'Павел', age: 20 },
   { name: 'Иван', age: 20 },
   { name: 'Эдем', age: 20 },
   { name: 'Денис', age: 20 },
   { name: 'Виктория', age: 20 },
   { age: 40 },
]

const result = pickPropArray(students, 'name')

console.log(result) 
// [ 'Павел', 'Иван', 'Эдем', 'Денис', 'Виктория' ]

function pickPropArray(arr, prop) {
    const result = []
    for (const i of arr) {
        if (i.hasOwnProperty(prop)) {
            result.push(i[prop])
        }
    }
    return result
}


// 2
function createCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  }
}

const counter1 = createCounter()
counter1() // 1
counter1() // 2

const counter2 = createCounter()
counter2() // 1
counter2() // 2


// 3
function spinWords(string) {
    const words = string.split(' ')
    const result = words.map(word => {
        if (word.length >= 5) {
            return word.split('').reverse().join('')
        }
        return word
    })
    return result.join(' ')
}

const result1 = spinWords( "Привет от Legacy" )
console.log(result1) // тевирП от ycageL

const result2 = spinWords( "This is a test" )
console.log(result2) // This is a test


// 4
function NumIndex(nums, target) {
    const result = []
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                result.push(i, j)
            }
        }
    }
    return result
}
const resultnum = NumIndex([2,7,11,15], 9)
console.log(resultnum) // [0, 1]


// 5
function LongString(strs) {
    if (strs.length === 0) return "";
    
    const first = strs[0];
    let longest = "";
    
    for (let len = 2; len <= first.length; len++) {
        for (let i = 0; i <= first.length - len; i++) {
            const sub = first.substring(i, i + len);
            
            if (strs.every(word => word.includes(sub))) {
                if (sub.length > longest.length) {
                    longest = sub;
                }
            }
        }
    }
    
    return longest;
}

console.log(LongString(["цветок", "поток", "хлопок"])); 
console.log(LongString(["собака", "гоночная машина", "машина"])); 
console.log(LongString(["flower", "tower", "power"])); 