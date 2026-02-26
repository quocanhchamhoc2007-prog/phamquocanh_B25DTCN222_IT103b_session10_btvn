// khai báo đối tượng
//const user = {
    //key: valude 
//}
const user = {
    fullname: "Nguyễn Văn A",
    age: 18,
    isMarried: false,
    email: "nva@gmail.com",
};
// thao tác đọc 
// 2.1 truy cập qua kí tự "."
console.log("tên",user.fullname);
console.log("age",user.age);
console.log("email",user.email);
console.log("address",user.address);//underfined
//2.2 truy cập thông qua ["key"]
console.log("họ và tên",user["ho ten"]);
//2.3 thao tác đọc tất cả thông tin trong đối tượng
for (const key in user) {
    //console.log("key",key);
    console.log("key - valude",key,user[key]);
    
}
//2.4 lấy ra danh sách các ley của đối tượng(trả về 1 mảng các key)
console.log("danh sách key",Object.keys(user););
console.log("danh sách valude",Object.values[user]);
console.log("danh sách ket +valude",Object.entries[user]);
//3 thêm key và valude vào đối tượng
console.log("user trước khi thêm",user);

user.date = "20/11/1995";
console.log("user sau khi thêm",user);
//4 cập nhật đối tượng
user.fullname = "lê văn b";
console.log("user sau khi cập nhật tên",user);
//5 xoá key trong đối tượng : dùng khí xoá trường không cần thiết trước khi gửi dữ liệu từ form
delete user.isMarried;
console.log("user sau khi xoá key",user);
 











