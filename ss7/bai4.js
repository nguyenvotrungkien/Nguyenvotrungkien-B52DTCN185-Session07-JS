const players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];

const printTeamRoster = () => {
    console.log("DANH SÁCH ĐỘI BÓNG");

    players.forEach((player, index) => {
        const [id, name, viTri] = player.split("-");
        console.log(`${index + 1}. ${id} | ${name} | ${viTri}`);
    });
};
const countPlayerByPosition = (players) => {
    const result = {};

    for (let i = 0; i < players.length; i++) {
        const player = players[i];

        const parts = player.split("-");

        const viTri = parts[2];

        if (result[viTri]) {
            result[viTri] = result[viTri] + 1;
        } 
        else {
            result[viTri] = 1;
        }
    }

    return result;
};
const hasGoalkeeper = () => {
    for (let i = 0; i < players.length; i++) {
        const player = players[i];

        const parts = player.split("-");

        const viTri = parts[2];

        if (viTri === "Thủ môn") {
            return true; 
        }
    }

    return false; 
};

printTeamRoster();

console.log("\n=== SỐ LƯỢNG THEO VỊ TRÍ ===");
const result = countPlayerByPosition(players);
console.log(result);

console.log("\n=== KIỂM TRA THỦ MÔN ===");
const check = hasGoalkeeper();

if (check === true) {
    console.log("Có thủ môn");
} else {
    console.log("Không có thủ môn");
}