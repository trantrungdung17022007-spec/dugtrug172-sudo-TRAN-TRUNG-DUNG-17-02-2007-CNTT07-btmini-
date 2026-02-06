
let libraries = ["Toán", "Văn", "Anh"];


const USERNAME = "admin";
const PASSWORD = "12345";
let failCount = 0;
let isLogin = false;

while (!isLogin) {
    let user = prompt("Nhập tài khoản:");
    let pass = prompt("Nhập mật khẩu:");

    if (user === USERNAME && pass === PASSWORD) {
        alert("Đăng nhập thành công!");
        isLogin = true;
    } else {
        failCount++;
        alert(`Sai thông tin! Còn ${3 - failCount} lần`);

        if (failCount >= 3) {
            alert("Tài khoản đã bị khóa");
            throw new Error("Chương trình kết thúc");
        }
    }
}


let running = true;

while (running) {
    let choice = prompt(`
=== QUẢN LÝ THƯ VIỆN ===
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát chương trình
Chọn (1-7):
`);

    switch (choice) {
        case "1":
            addBooks();
            break;
        case "2":
            showBooks();
            break;
        case "3":
            searchBook();
            break;
        case "4":
            updateBook();
            break;
        case "5":
            reverseBooks();
            break;
        case "6":
            importBooks();
            break;
        case "7":
            alert("Hẹn gặp lại!");
            running = false;
            break;
        default:
            alert("Lựa chọn không hợp lệ!");
    }
}


function addBooks() {
    let input = prompt("Nhập tên sách (phân cách bằng dấu phẩy):");
    if (!input) return;

    let bookArray = input.split(",");
    let count = 0;

    for (let book of bookArray) {
        let name = book.trim();
        if (name !== "") {
            libraries.push(name);
            count++;
        }
    }

    alert(`Đã thêm ${count} cuốn sách`);
}


function showBooks() {
    console.clear();
    console.log("=== DANH SÁCH SÁCH ===");

    for (let i = 0; i < libraries.length; i++) {
        console.log(`${i + 1}. ${libraries[i]}`);
    }
}

 * CHỨC NĂNG 3: TÌM KIẾM
 * indexOf()
 *************************/
function searchBook() {
    let name = prompt("Nhập tên sách cần tìm:");
    if (!name) return;

    let foundIndex = -1;

    for (let i = 0; i < libraries.length; i++) {
        if (libraries[i].toLowerCase() === name.toLowerCase()) {
            foundIndex = i;
            break;
        }
    }

    if (foundIndex !== -1) {
        alert(`Sách "${libraries[foundIndex]}" được tìm thấy tại vị trí ${foundIndex}`);
    } else {
        alert("Không tìm thấy sách");
    }
}


function updateBook() {
    let oldName = prompt("Nhập tên sách cần sửa:");
    let newName = prompt("Nhập tên sách mới:");
    if (!oldName || !newName) return;

    let index = libraries.indexOf(oldName);

    if (index !== -1) {
        libraries[index] = newName;
        alert("Cập nhật sách thành công!");
    } else {
        alert("Sách không tồn tại!");
    }
}


function reverseBooks() {
    libraries.reverse();
    console.clear();
    console.log("=== DANH SÁCH SAU KHI ĐẢO ===");

    for (let index in libraries) {
        console.log(`${index}: ${libraries[index]}`);
    }
}


function importBooks() {
    let otherLibrary = ["Sách Kỹ Năng", "Truyện Tranh"];
    libraries = libraries.concat(otherLibrary);
    alert("Đã gộp kho sách thành công");
}
