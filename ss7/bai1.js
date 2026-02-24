let playerIds = [];
let playerPositions = [];

let player;
do {
  player = Number(prompt(`Có bao nhiêu cầu thủ cần nhập vào đội bóng? :`));
  if (player <= 0) {
    console.log("Vui lòng nhập số nguyên dương!");
  }
} while (player <= 0);

for (let i = 0; i < player; i++) {
  let id;
  let trungLap;
  do {
    trungLap = 0;
    id = prompt(`Mã cầu thủ : `);

    for (let j = 0; j < playerIds.length; j++) {
      if (playerIds[j] === id) {
        trungLap = 1;
        console.log(`Mã cầu thủ đã tồn tại!`);
        break;
      }
    }
  } while (trungLap === 1);
  playerIds.push(id);

  let choice;
  let viTri;
  do {
    choice = Number(
      prompt(`Vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo) :`),
    );
    if (choice === 1) {
      viTri = "Thủ môn";
    } else if (choice === 2) {
      viTri = "Hậu vệ";
    } else if (choice === 3) {
      viTri = "Tiền vệ";
    } else if (choice === 4) {
      viTri = " Tiền đạo";
    } else {
      console.log(` Lựa chọn không hợp lệ `);
    }
  } while (choice < 1 || choice > 4);
  playerPositions.push(viTri);
}

const printTeamRoster = () => {
  console.log(`Đội bóng hiện tại (${playerIds.length} cầu thủ) :`);
  for (let i = 0; i < playerIds.length; i++) {
    console.log(`${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`);
  }
};

const findPlayersByPosition = (viTri) => {
  let result = [];

  for (let i = 0; i < playerPositions.length; i++) {
    if (playerPositions[i] === viTri) {
      result.push(i);
    }
  }
  return result;
};

let choice_2, viTriTimKiem;

do {
  choice_2 = Number(
    prompt(
      ` Nhập vị trí muốn đếm (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):`,
    ),
  );
  if (choice_2 === 1) {
    viTriTimKiem = "Thủ môn";
  } else if (choice_2 === 2) {
    viTriTimKiem = " Hậu vệ";
  } else if (choice_2 === 3) {
    viTriTimKiem = "Tiền vệ";
  } else if (choice_2 === 4) {
    viTriTimKiem = "Tiền đạo";
  } else {
    console.log(`Lựa chọn không hợp lệ`);
  }
} while (choice_2 < 1 || choice_2 > 4);

printTeamRoster();

let result = findPlayersByPosition(viTriTimKiem);

console.log(`\nSố cầu thủ ở vị trí ${viTriTimKiem}: ${result.length}`);
console.log(
  `Các chỉ số cầu thủ ở vị trí ${viTriTimKiem}: ${result.join(",")}`,
);
