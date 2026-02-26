let choice;

let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },
    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }
];
const renderdata = (squad) => {
    console.log("=> DANH SÁCH CẦU THỦ:");
    squad.forEach((player) => {
        console.log(
            `Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`
        );
    });
};
const createplayer = (squad, player) => {
    squad.push(player); 
};
const findplay = (squad, id) => {
    const player = squad.find((player) => player.id === id);
    return player;
};
const updategoal = (squad, id) => {
    const playerIndex = squad.findIndex((player) => player.id === id);

    if (playerIndex !== -1) {
        squad[playerIndex].goals += 1;
        alert(
            `Đã cập nhật: ${squad[playerIndex].name} hiện có ${squad[playerIndex].goals} bàn thắng`
        );
    } else {
        alert("Không tìm thấy cầu thủ");
    }
};
const deletePlayer = (squad, id) => {
    const index = squad.findIndex((player) => player.id === id);

    if (index !== -1) {
        const removed = squad[index].name;
        squad.splice(index, 1);
        alert(`Đã xóa cầu thủ ${removed}`);
    } else {
        alert("Không tìm thấy cầu thủ");
    }
};
do {
    choice = prompt(`
--- FOOTBALL MANAGER PRO ---
1. Xem đội hình
2. Thêm cầu thủ
3. Tìm kiếm (theo ID)
4. Cập nhật bàn thắng
5. Xóa cầu thủ (Chuyển nhượng)
0. Thoát
`);

    switch (choice) {
        case "1":
            renderdata(squad);
            break;

        case "2":
            const name = prompt("Nhập tên cầu thủ");
            const goals = Number(prompt("Nhập số bàn thắng"));
            const position = prompt("Nhập vị trí");
            const id = squad.length + 1;

            const newplayer = {
                id,
                name,
                goals,
                position,
            };

            createplayer(squad, newplayer);
            alert("Thêm cầu thủ thành công");
            break;

        case "3":
            const playerid = Number(prompt("Nhập ID cầu thủ cần tìm"));
            const resultfind = findplay(squad, playerid);

            if (resultfind) {
                console.log(
                    `Mã ${resultfind.id} - ${resultfind.name} (${resultfind.position}): ${resultfind.goals} bàn`
                );
            } else {
                alert("Không tìm thấy cầu thủ");
            }
            break;

        case "4":
            const playerIdUpdate = Number(prompt("Nhập ID cầu thủ vừa ghi bàn"));
            updategoal(squad, playerIdUpdate);
            break;

        case "5":
            const deleteId = Number(prompt("Nhập ID cầu thủ cần xóa"));
            deletePlayer(squad, deleteId);
            break;

        case "0":
            alert("Thoát chương trình");
            break;

        default:
            alert("Lựa chọn không hợp lệ");
    }
} while (choice !== "0");