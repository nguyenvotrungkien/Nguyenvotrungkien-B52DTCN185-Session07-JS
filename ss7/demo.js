// // tính tổng các các phần tử trong mảng sau
// const firstArray = [10, 43, 98, 34, 19, 40];
// let result = 0;
// for (let i = 0; i < firstArray.length; i++) {
//     result += firstArray[i];
// }
// const secondArray = [10, 43, 28, 44, 11, 20];
// let result2 = 0;
// for (let i = 0; i < secondArray.length; i++) {
//     result2 += secondArray[i];
// }
// const thirdArray = [140, 4243, 98, 34, 19, 240];
// let result3 = 0;
// for (let i = 0; i < thirdArray.length; i++) {
//     result3 += thirdArray[i];
// }
// console.log("result 1 : ", result);
// console.log("result 2 : ", result2);
// console.log("result 3 : ", result3);

// gọi hàm
const fullName = getFullName("Nguyễn Văn", "Tâm");
console.log("fullName: ", fullName);

// các loại function trong js
// 1. function declaration
function getFullName(firstName, lastName = "Nam") {
console.log(firstName ,lastName);

return `${firstName} ${lastName}`;
}
function getFullName(firstName, lastName = "Nam") {
console.log(firstName ,lastName);

return `${firstName} - ${lastName}`;
}
function getFullName(firstName, lastName = "Nam") {
console.log(firstName ,lastName);

return `${firstName} + ${lastName}`;
}

// 2. function expression
const getEmail = function(email) {
return email;
};
console.log("Email của tôi là: ", getEmail("nva@gmail.com"));

// 3. arrow function
const getFullAddress = ( addressDetail, province, ward, country) => {
return `${addressDetail}, ${ward}, ${province}, ${country}`;
};
console.log("Địa chỉ của tôi là: ", getFullAddress("123/5A Lê Văn Sỹ", "TP HCM", "Phú Nhuận", "Việt Nam"));

const sum = (fisrtNumber, secondNumber) => {
return fisrtNumber + secondNumber;
}
console.log("Tổng hai số là: ", sum(10, 20));

// tính tổng các các phần tử trong mảng sau
const firstArray = [10, 43, 98, 34, 19, 40];
// Yêu cầu: xây dựng hàm, có tham số là mảng cần tính, trả về tổng các phần tử
const calculateArraySum = (array) => {
    // tạo 1 biến lưu trữ kết quả
    let result = 0;
    // duyệt mảng
    for (let i = 0; i < array.length; i++) {
        // cộng dồn giá trị vào biến kết quả
        result += array[i];
    }
    // quay về kết quả
    return result;
}
// gọi hàm
console.log("Tổng mảng firstArray: ", calculateArraySum(firstArray));
