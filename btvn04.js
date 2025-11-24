let input = prompt("Hãy nhậpp vào một dãy số bất kỳ!!!");

// chuyển từ string-->array
let inputSplit = input.split("");

// duyệt các phần tử và tìm giá trị lớn nhất 
for (i=0; i<inputSplit.length; i++) {  
    inputSplit[i] = +inputSplit[i];
}
let max = inputSplit[0];
for (i=0; i<inputSplit.length; i++) {
    if(inputSplit[i] > max) {
        max = inputSplit[i];
    }
}

alert (`Số lớn nhất trong dãy là: ` + max);






