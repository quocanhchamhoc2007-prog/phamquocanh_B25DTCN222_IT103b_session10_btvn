const products = [
    {
        id:1,
        productsName:"cam",
        Price:100000,
    },
    {
        id:2,
        productsName:"táo",
        Price:200000,
    },
];
// đọc dữ liêu
products.forEach((product) => {
    console.log(product);
    console.log(`tên sản phẩm ${product.productsName} , giá ${product.Price} `);
    
    
});
// tên sản phẩm : xoài - giá : 100000
const foramatcurrency = (price) => {
  return price.toLocaleString("it-IT", {style: "currency" , currency: "VND"});
};
// hàm format định dạng tiền tệ 
//@param {*} price 
//@returns 
// thêm dữ liệu vào mảng
// tạo đối tượng mới
const newproducts = {
    id:1,
    productsName:"dua hấu",
    Price:36000,
}
products.push(newproducts);
console.log("danh sách sp sau khi thêm");
products.forEach((product) => {
    console.log(` tên sản phẩm ${products.productsName} - giá ${products.Price}`);
    
});
//cấp nhật dữ liệu
products[0].Price = 123445;
console.log("danh sách sản phẩm sau khi cập nhật");
products.forEach((product)=> {
     console.log(` tên sản phẩm ${products.productsName} - giá ${products.Price}`);
    
});
// xoá dữ liệu
products.splice(0, 1);
console.log("danh sách sản phẩm sau khi cập nhật");
products.forEach((product)=> {
     console.log(` tên sản phẩm ${products.productsName} - giá ${products.Price}`);
    
});
console.table(products);
