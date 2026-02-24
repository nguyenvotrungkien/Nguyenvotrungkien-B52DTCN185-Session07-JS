let players = [];

let n;
do {
  n = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));
} while (n <= 0);

for (let i = 0; i < n; i++) {
  let id;
  let duplicate;
  do {
    id = prompt("Nhập mã cầu thủ (ví dụ: P001):");

    duplicate = false;
    for (let j = 0; j < players.length; j++) {
      let parts = players[j].split("-");
      if (parts[0] === id) {
        duplicate = true;
        console.log("Mã bị trùng");
        break;
      }
    }
  } while (duplicate);

  let name;
  do {
    name = prompt("Nhập tên cầu thủ:");
  } while (name.trim() === "");

  let choice;
  let viTri;
  do {
    choice = Number(
      prompt(`Chọn vị trí: 1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo `),
    );

    if (choice === 1) {
      viTri = "Thủ môn";
    } else if (choice === 2) {
      viTri = "Hậu vệ";
    } else if (choice === 3) {
      viTri = "Tiền vệ";
    } else if (choice === 4) {
      viTri = "Tiền đạo";
    } else {
      console.log("Lựa chọn không hợp lệ!");
    }
  } while (choice < 1 || choice > 4);

  let player = `${id}-${name}-${viTri}`;

  players.push(player);
}

const printTeamRoster = () => {
  console.log("\nDANH SÁCH CẦU THỦ:");

  for (let i = 0; i < players.length; i++) {
    let parts = players[i].split("-");

    let id = parts[0];
    let name = parts[1];
    let viTri = parts[2];

    console.log(`${i + 1}. Mã: ${id} - Tên: ${name} - Vị trí: ${viTri}`);
  }
};
const pushPlayer = () => {
  let id = prompt(`Nhập ID cầu thủ mới: `);

  let newName = prompt(`Nhập tên cầu thủ mới: `);

  let choice_2;
  do {
    choice_2 = Number(prompt(`Chọn vị trí (1-4): `));
  } while (choice_2 < 1 || choice_2 > 4);

  let viTri;

  if (choice_2 === 1) {
    viTri = "Thủ môn";
  } else if (choice_2 === 2) {
    viTri = "Hậu vệ";
  } else if (choice_2 === 3) {
    viTri = "Tiền vệ";
  } else if (choice_2 === 4) {
    viTri = "Tiền đạo";
  } else {
    viTri = "Không xác định";
  }

  let player = `${id}-${newName}-${viTri}`;

  players.push(player);

  console.log(`Đã thêm cầu thủ mới`);
};
