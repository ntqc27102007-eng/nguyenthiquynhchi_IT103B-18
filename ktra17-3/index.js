let products = [];

let form = document.getElementById("productForm");
let codeInput = document.getElementById("code");
let nameInput = document.getElementById("name");
let priceInput = document.getElementById("price");
let tableBody = document.getElementById("productTable");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let code = codeInput.value.trim();
    let name = nameInput.value.trim();
    let price = priceInput.value.trim();

    // Validate mã
    if (code === "") {
        alert("Mã sản phẩm không được để trống!");
        return;
    }

    let check = products.find(p => p.code === code);
    if (check) {
        alert("Mã sản phẩm đã tồn tại!");
        return;
    }

    // Validate tên
    if (name === "") {
        alert("Tên sản phẩm không được để trống!");
        return;
    }

    if (name.length < 3) {
        alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
        return;
    }

    // Validate giá
    if (price === "") {
        alert("Giá sản phẩm không được để trống!");
        return;
    }

    if (isNaN(price) || price <= 0 || price < 1000) {
        alert("Giá sản phẩm phải là số dương và tối thiểu 1,000đ!");
        return;
    }

    let product = {
        code: code,
        name: name,
        price: Number(price)
    };

    products.push(product);

    renderTable();

    form.reset();

    alert("Thêm sản phẩm thành công!");
});

function renderTable() {
    tableBody.innerHTML = "";

    products.forEach((p, index) => {
        let row = `
        <tr>
            <td>${index + 1}</td>
            <td>${p.code}</td>
            <td>${p.name}</td>
            <td>${p.price.toLocaleString()} đ</td>
            <td>
                <button onclick="deleteProduct(${index})">Xóa</button>
            </td>
        </tr>
        `;

        tableBody.innerHTML += row;
    });
}

function deleteProduct(index) {
    products.splice(index, 1);
    renderTable();
}