
/*
DOM: DOCUMENT OBJECT MODEL : MÔ HÌNH TÀI LIỆU DẠNG ĐỐI TƯỢNG
AI TẠO RA DOM? ==> khi trang web được tải lên thì trình duyệt sẽ tạo ra mô hình cây dom
Dựa vào mô hình DOM này chúng ta có thể làm?
thay đổi nội dung trang web
thay đổi các phần tử, thuộc tính, ... của các thẻ HTML
tương tác các sự kiện trong phần tử HTML
CÁC THÀNH PHẦN TRONG DOM
1. ELEMENT
    các cách để lấy element
    1.Lấy theo Id : document.getElementById()=> trẻ về 1 đối tượng duy nhất
    2.Lấy theo clas : document.getElementByClassName()=> trả về kiểu dữ liệu gần giống mảng ( HTML colection)
    2.Lấy theo tên : document.getElementByTagName()=> trả về HTML collection dạng mảng
2. ATTRIBUTE (  thuộc tính )
    Tương tác như tương tác với thuộc tính của đối tượng
3. TEXT (NỘI DUNG)
    Inner HTML
    inner text
    text content
*/
function changcolor() {
    document.getElementById("heading").style.color = "red";
    alert("ấn oke để đổi màu")
}
let h1_element = {
    style: {
        color: "red",
        backgroundColor: "green",
    },
};
// tên class là từ khóa đặc biệt
class Student {
}
console.log("getElementsByClassName", document.getElementsByClassName("title"));
console.log("getElementsByTagName", document.getElementsByTagName("title"));

function incr() {
    console.log("Ấn oke để thực hiện")
    document.getElementById("content").style.fontSize = "60px"
    document.getElementById("content").className = "content_p"
    document.getElementById("content").innerHTML = "học lập trìm dom"
}
function add() {
    console.log("click");
    document.getElementById("list").innerHTML =
        `<li>môn C++</li>
        <li>HTML</li>
        <li>JS</li>`

}